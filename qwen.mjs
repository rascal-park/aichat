import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { Readable } from 'node:stream';
import { createInterface } from 'node:readline';
import { setTimeout as delay } from 'node:timers/promises';

const qa = 'E:/qa_agent_workspace';
const installedRunner = join(qa, '.tools', 'ollama', 'ollama.exe');
const runner = process.env.aiChatOllama || (existsSync(installedRunner) ? installedRunner : undefined);
const modelDir = process.env.aiChatOllamaModels || (runner === installedRunner ? join(qa, '.runtime', 'models') : undefined);
const privateUrl = 'http://127.0.0.1:11439';
const explicitUrl = process.env.aiChatOllamaUrl;
let daemon;
let starting;

function loopback(input) {
  const url = new URL(input);
  if (url.protocol !== 'http:' || !['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname) ||
    url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('Ollama 주소는 이 PC의 로컬 HTTP 주소여야 합니다.');
  }
  return url.origin;
}

async function catalog(url) {
  const response = await fetch(url + '/api/tags', { signal: AbortSignal.timeout(5000), redirect: 'error' });
  if (!response.ok) throw new Error('Ollama 모델 목록을 불러오지 못했습니다.');
  const { models } = await response.json();
  if (!Array.isArray(models)) throw new Error('Ollama 모델 목록 형식이 올바르지 않습니다.');
  return models.filter(item => {
    const name = item.name || item.model;
    return typeof name === 'string' && name.length <= 150 && /qwen/i.test(name) &&
      !/embed|(?:^|[.:/-])cloud(?:$|[.:/-])/i.test(name) && !item.remote_host && !item.remote_model &&
      Number(item.size) > 0;
  }).map(item => {
    const id = item.name || item.model;
    return { id, label: id, default: id === 'qwen3:4b' };
  }).sort((a, b) => Number(b.default) - Number(a.default) || a.id.localeCompare(b.id));
}

function startLocalOllama() {
  if (starting) return starting;
  starting = (async () => {
    if (!daemon) {
      // Use the installed model files without pulling models or modifying the QA app.
      daemon = spawn(runner, ['serve'], {
        windowsHide: true, stdio: 'ignore',
        env: {
          ...process.env, OLLAMA_HOST: new URL(privateUrl).host, OLLAMA_NO_CLOUD: '1',
          OLLAMA_NOPRUNE: '1', OLLAMA_NUM_PARALLEL: '1', OLLAMA_MAX_LOADED_MODELS: '1',
          ...(modelDir ? { OLLAMA_MODELS: modelDir } : {}),
        },
      });
      const child = daemon;
      child.on('error', () => { if (daemon === child) daemon = undefined; });
      child.on('exit', () => { if (daemon === child) daemon = undefined; });
      child.unref();
    }
    for (let attempt = 0; attempt < 20 && daemon; attempt++) {
      try { return await catalog(privateUrl); }
      catch { await delay(350); }
    }
    throw new Error('설치된 Ollama를 시작하지 못했습니다.');
  })().finally(() => { starting = undefined; });
  return starting;
}

process.once('exit', () => daemon?.kill());

async function connection() {
  if (explicitUrl) {
    const url = loopback(explicitUrl);
    return { url, models: await catalog(url) };
  }
  if (runner) {
    try {
      const models = await catalog(privateUrl).catch(() => startLocalOllama());
      if (models.length) return { url: privateUrl, models };
    } catch { /* Try an already running installation as well. */ }
  }
  for (const url of ['http://127.0.0.1:11435', 'http://127.0.0.1:11434']) {
    const models = await catalog(url).catch(() => []);
    if (models.length) return { url, models };
  }
  throw new Error('로컬 Ollama에서 채팅용 Qwen 모델을 찾지 못했습니다.');
}

export async function inspectQwen() {
  try {
    const { models } = await connection();
    return models.length ? { models } : { models, error: '채팅용 Qwen 모델이 설치되어 있지 않습니다.' };
  } catch (error) {
    return { models: [], error: error.message === 'fetch failed' ?
      '로컬 Ollama 서버에 연결할 수 없습니다.' : error.message };
  }
}

// The installed qwen3 model always starts in thinking mode and ignores think:false
// and /no_think. Build the ChatML prompt ourselves, give the model a short thinking
// budget, then close the thinking block so it answers. Thinking is never shown or relayed.
// Thinking tokens allowed per reasoning level. About 10 tokens per second on this PC's CPU.
// Discussions need a little more thought, so "fast" uses the normal budget there.
const thinkingBudget = {
  chat: { fast: 24, normal: 96, deep: 512 },
  discussion: { fast: 160, normal: 160, deep: 512 },
};
const answerBudget = 1024;
const stops = ['<|im_start|>', '<|im_end|>', '<|endoftext|>'];
const capabilities = new Map();

// Text from the user or other models must not be able to open a new ChatML turn.
function plain(text) {
  return String(text).replace(/<\|[^|>\s]{1,40}\|>|<\/?think>/gi, '');
}

async function thinks(url, model) {
  const key = url + ' ' + model;
  if (!capabilities.has(key)) {
    const response = await fetch(url + '/api/show', {
      method: 'POST', headers: { 'content-type': 'application/json' }, redirect: 'error',
      signal: AbortSignal.timeout(5000), body: JSON.stringify({ model }),
    });
    if (!response.ok) throw new Error('Qwen 모델 정보를 확인하지 못했습니다.');
    const info = await response.json();
    capabilities.set(key, Array.isArray(info.capabilities) && info.capabilities.includes('thinking'));
  }
  return capabilities.get(key);
}

async function generate(url, model, prompt, limit, signal, onText) {
  const response = await fetch(url + '/api/generate', {
    method: 'POST', headers: { 'content-type': 'application/json' }, signal, redirect: 'error',
    body: JSON.stringify({
      model, prompt, raw: true, stream: true, keep_alive: '3m',
      options: { num_ctx: 8192, num_predict: limit, stop: stops },
    }),
  });
  if (!response.ok) {
    const failure = await response.json().catch(() => ({}));
    throw new Error(failure.error || `Ollama 요청이 실패했습니다 (${response.status}).`);
  }
  let output = '';
  let thinking = '';
  for await (const line of createInterface({ input: Readable.fromWeb(response.body) })) {
    if (!line.trim()) continue;
    const event = JSON.parse(line);
    if (event.error) throw new Error(event.error);
    // Ollama splits the model's thinking into its own field, even for raw prompts.
    if (event.thinking) thinking += event.thinking;
    if (event.response) { output += event.response; onText(output); }
    if (event.done) return { output, thinking, reason: event.done_reason, input: event.prompt_eval_count, generated: event.eval_count };
  }
  signal.throwIfAborted();
  throw new Error('Qwen 응답이 완료되기 전에 연결이 끊겼습니다.');
}

// Load the model ahead of a likely question. No prompt is sent.
export async function warmQwen(selectedModel) {
  try {
    const { url, models } = await connection();
    const model = selectedModel && models.some(item => item.id === selectedModel) ? selectedModel : models[0]?.id;
    if (!model) return;
    await fetch(url + '/api/generate', {
      method: 'POST', headers: { 'content-type': 'application/json' }, redirect: 'error',
      signal: AbortSignal.timeout(60000), body: JSON.stringify({ model, keep_alive: '3m' }),
    });
  } catch { /* Warming is optional. */ }
}

export async function askQwen(prompt, { signal, update, selectedModel, onCatalog, instructions, status, effort = 'fast' }) {
  let text = '';
  let model = selectedModel;
  const usage = { input: 0, output: 0 };
  const requestSignal = AbortSignal.any([signal, AbortSignal.timeout(300000)]);
  const count = result => {
    if (Number.isFinite(result.input)) usage.input += result.input;
    if (Number.isFinite(result.generated)) usage.output += result.generated;
  };
  try {
    requestSignal.throwIfAborted();
    const { url, models } = await connection();
    if (!models.length) throw new Error('채팅용 Qwen 모델이 설치되어 있지 않습니다.');
    onCatalog?.(models);
    model ||= models[0].id;
    if (!models.some(item => item.id === model)) throw new Error('선택한 Qwen 모델이 로컬에 설치되어 있지 않습니다.');
    // A direct chat arrives as turns; an automatic discussion arrives as one framed prompt.
    const turns = typeof prompt === 'string' ? [{ role: 'user', content: prompt }] : prompt.turns;
    const latest = turns.at(-1).content;
    const korean = /[\u3131-\u318E\uAC00-\uD7A3]/.test(latest);
    const language = korean ? 'Korean' : 'the same language the user wrote in';
    const system = plain(instructions) + (typeof prompt === 'object' && prompt.persona ? '\n' + plain(prompt.persona) : '') + (korean ? ' The user writes in Korean and may use Korean chat abbreviations made of consonants; read them as casual Korean. Always reply in Korean.' : '');
    const head = `<|im_start|>system\n${system}<|im_end|>\n` +
      turns.map(turn => `<|im_start|>${turn.role === 'assistant' ? 'assistant' : 'user'}\n${plain(turn.content)}<|im_end|>\n`).join('') +
      '<|im_start|>assistant\n';
    const level = Object.hasOwn(thinkingBudget.chat, effort) ? effort : 'fast';
    const budget = thinkingBudget[typeof prompt === 'string' ? 'discussion' : 'chat'][level];
    const show = output => { text = output.trim().replace(/^Qwen\s*[:：]\s*/i, ''); if (text) update(text); };
    if (!await thinks(url, model)) {
      const result = await generate(url, model, head, answerBudget, requestSignal, show);
      count(result);
      return { text, model, usage };
    }
    status?.('Qwen 생각 중');
    let answering = false;
    const first = await generate(url, model, head + '<think>\n', budget, requestSignal, output => {
      if (!answering) status?.('Qwen 답변 중');
      answering = true;
      show(output);
    });
    count(first);
    if (first.reason !== 'length') {
      if (!first.output.trim()) throw new Error('Qwen이 답변을 마치지 못했습니다.');
      return { text, model, usage };
    }
    // Close the thinking block if the budget ran out, or continue an answer cut by the budget.
    const started = first.output;
    const thinking = first.thinking.trimEnd() +
      (started ? '' : `\n\nI have thought enough. Now I will reply briefly in ${language}.`);
    status?.('Qwen 답변 중');
    const rest = await generate(url, model, head + '<think>\n' + plain(thinking) + '\n</think>\n\n' + started,
      answerBudget, requestSignal, output => show(started + output));
    count(rest);
    if (!text) throw new Error('Qwen이 답변을 마치지 못했습니다.');
    return { text, model, usage };
  } catch (error) {
    if (signal.aborted) return { text, model, usage, stopped: true };
    return { text, model, usage, error: requestSignal.aborted ? 'Qwen 응답 시간이 초과됐습니다.' : error.message };
  }
}
