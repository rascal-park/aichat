// Antigravity CLI (`agy`) as the design desk's worker.
// `agy -p` runs one prompt without a terminal UI, using the same Google account and quota as the
// Antigravity app. The room's work folder is its working directory and file edits are auto-approved
// (`--mode accept-edits`). Terminal commands still need approval, which a headless run cannot give,
// so they are refused unless the room allows them. `--dangerously-skip-permissions` is only used
// when the room's Antigravity permission is set to full.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, delimiter } from 'node:path';

function findAgy() {
  if (process.env.aiChatAgy) return process.env.aiChatAgy;
  const exe = process.platform === 'win32' ? 'agy.exe' : 'agy';
  const home = join(homedir(), '.local', 'bin', exe);
  if (existsSync(home)) return home;
  for (const folder of (process.env.PATH || '').split(delimiter)) {
    if (folder && existsSync(join(folder, exe))) return join(folder, exe);
  }
  return null;
}

const environment = () => {
  const env = { ...process.env, NO_COLOR: '1' };
  for (const key of ['CLAUDECODE', 'CLAUDE_CODE_ENTRYPOINT', 'CODEX_THREAD_ID']) delete env[key];
  return env;
};

// Runs a short command and collects its output.
function run(bin, args, timeout = 30000) {
  return new Promise(resolve => {
    let child;
    try { child = spawn(bin, args, { env: environment(), windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] }); }
    catch (error) { return resolve({ code: -1, out: '', err: error.message }); }
    let out = '';
    let err = '';
    const timer = setTimeout(() => child.kill(), timeout);
    child.stdout.on('data', chunk => { out = (out + chunk).slice(-20000); });
    child.stderr.on('data', chunk => { err = (err + chunk).slice(-4000); });
    child.on('error', error => { clearTimeout(timer); resolve({ code: -1, out, err: error.message }); });
    child.on('close', code => { clearTimeout(timer); resolve({ code, out, err }); });
  });
}

const readable = detail => {
  const text = String(detail || '').trim();
  if (/login|sign.?in|auth|credential|token|unauthenticated/i.test(text)) return '안티그라비티에 로그인되어 있지 않습니다. 터미널에서 agy 를 실행해 로그인하세요.';
  if (/quota|rate.?limit|429|exhausted|limit/i.test(text)) return '안티그라비티 사용 한도에 도달했습니다. 한도가 초기화된 뒤 다시 시도하세요.';
  return text.split(/\r?\n/).filter(Boolean).at(-1)?.slice(0, 300) || '안티그라비티 응답을 받지 못했습니다.';
};

// Whether agy is installed and signed in, plus the quota line of `agy usage`.
export async function inspectAgy() {
  const bin = findAgy();
  if (!bin) return { error: 'agy가 설치되어 있지 않습니다. curl -fsSL https://antigravity.google/cli/install.sh | bash' };
  const result = await run(bin, ['usage']);
  if (result.code !== 0 && !result.out.trim()) return { bin, error: readable(result.err) };
  // "Gemini Models<TAB>Weekly Limit Remaining<TAB>81%<TAB>2026-12-31T02:12:09Z"
  const limits = {};
  for (const line of result.out.split(/\r?\n/)) {
    const cells = line.split('\t').map(cell => cell.trim());
    const percent = cells.find(cell => /^\d+(\.\d+)?%$/.test(cell));
    if (!percent) continue;
    const reset = Date.parse(cells.find(cell => /^\d{4}-\d\d-\d\dT/.test(cell)) || '');
    // Two model groups are listed ("Gemini Models", "Claude and GPT models"). The Gemini group is the main one.
    const other = /claude|gpt/i.test(cells[0] || '');
    const slot = /week/i.test(line) ? 'week' : /5.?h|hour/i.test(line) ? 'fiveHour' : 'week';
    const value = { remaining: Number.parseFloat(percent), ...(Number.isFinite(reset) ? { resetsAt: reset } : {}), checkedAt: Date.now() };
    if (other) (limits.other ||= {})[slot] = value;
    else limits[slot] = value;
  }
  return { bin, limits };
}

// Runs one prompt in `cwd` and resolves with { text, usage, conversationId, error, stopped }.
// access: 'chat' reads only, 'ask' edits files and runs only the commands in `allow`,
// 'auto' lets agy's own reviewer decide, 'full' approves everything.
// conversation: id of an earlier agy conversation to continue. onText(text) gets the reply so far, onTool(label) what agy is doing.
export function askAgy(prompt, { cwd, signal, timeoutMs = 15 * 60 * 1000, hardLimitMs = 60 * 60 * 1000, onChild, model, effort, access = 'ask', allow = [], conversation, onText, onTool, onActivity, addDirs = [], browser = false } = {}) {
  const bin = findAgy();
  if (!bin) return Promise.resolve({ text: '', error: 'agy가 설치되어 있지 않습니다.' });
  const rules = allow.filter(item => typeof item === 'string' && item.trim()).map(item => `command(${item.trim()})`);
  // Screen control: agy's browser agent opens pages in the CEO's own Chrome (remote debugging must be on). Opening addresses is allowed only when the room switched it on.
  const browserRules = browser && access !== 'chat' ? ['execute_url(*)'] : [];
  const args = ['-p', prompt, '--output-format', 'stream-json',
    ...(access === 'full' ? ['--dangerously-skip-permissions'] : ['--mode', { chat: 'plan', auto: 'auto' }[access] || 'accept-edits']),
    ...((rules.length && (access === 'ask' || access === 'chat')) || browserRules.length ? ['--settings', JSON.stringify({ permissions: { allow: [...(access === 'ask' || access === 'chat' ? rules : []), ...browserRules] } })] : []),
    ...(conversation ? ['--conversation', conversation] : []),
    ...addDirs.flatMap(folder => ['--add-dir', folder]),
    ...(model ? ['--model', model] : []), ...(effort ? ['--effort', effort] : [])];
  return new Promise(resolve => {
    let child;
    try { child = spawn(bin, args, { cwd, env: environment(), windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] }); }
    catch (error) { return resolve({ text: '', error: error.message }); }
    onChild?.(child);
    let buffer = '';
    let stderr = '';
    let text = '';
    let step = -1;
    let result;
    const denied = [];
    let done = false;
    const finish = detail => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      clearTimeout(hardTimer);
      signal?.removeEventListener('abort', abort);
      if (child.exitCode === null) child.kill();
      const response = typeof result?.response === 'string' ? result.response.trim() : text.trim();
      const failure = signal?.aborted ? undefined : detail ?? (result?.status && result.status !== 'SUCCESS' ? readable(result.error || result.status) : undefined);
      const usage = result?.usage ? { input: result.usage.input_tokens || 0, output: result.usage.output_tokens || 0 } : undefined;
      resolve({ text: response, usage, conversationId: result?.conversation_id, ...(denied.length ? { denied } : {}),
        ...(failure ? { error: failure } : {}), ...(signal?.aborted ? { stopped: true } : {}) });
    };
    const abort = () => finish();
    // timeoutMs is the longest silence allowed: any output from agy restarts it, so a long job that keeps working
    // is not cut off. The hard limit stops one that never ends.
    let timer;
    const arm = () => {
      clearTimeout(timer);
      timer = setTimeout(() => finish(`${Math.round(timeoutMs / 60000)}분 동안 안티그라비티에서 새 출력이 없어 멈췄습니다. 지금까지의 내용은 남아 있으니 "이어서 해 줘"라고 보내면 같은 대화를 이어갑니다.`), timeoutMs);
    };
    const hardTimer = setTimeout(() => finish('안티그라비티 작업이 1시간을 넘겨 멈췄습니다. 지금까지의 내용은 남아 있으니 "이어서 해 줘"라고 보내면 이어갑니다.'), hardLimitMs);
    arm();
    signal?.addEventListener('abort', abort, { once: true });
    if (signal?.aborted) return finish();
    child.on('error', error => finish(error.message));
    child.stderr.on('data', chunk => { stderr = (stderr + chunk).slice(-3000); });
    child.on('close', code => finish(code && !result && !text ? readable(stderr) : undefined));
    child.stdout.on('data', chunk => {
      arm();
      buffer += chunk;
      let index;
      while ((index = buffer.indexOf('\n')) >= 0) {
        const line = buffer.slice(0, index);
        buffer = buffer.slice(index + 1);
        let event;
        try { event = JSON.parse(line); } catch { continue; }
        if (event.event === 'result') result = event.result;
        else if (event.event === 'step_update' && event.step_update?.step_type === 'tool' && event.step_update.state === 'ERROR' &&
          /permission/i.test(JSON.stringify(event.step_update.tool_info?.error || ''))) {
          const command = String(event.step_update.tool_info?.parameters?.CommandLine || '').trim().slice(0, 300);
          if (command && !denied.includes(command)) denied.push(command);
        }
        else if (event.event === 'step_update' && event.step_update?.step_type === 'agent_response' && typeof event.step_update.text_delta === 'string') {
          const update = event.step_update;
          // A new reply step after tool use starts a new paragraph.
          if (update.step_index !== step && text && update.text_delta.trim()) text += '\n\n';
          if (update.text_delta.trim()) step = update.step_index;
          text += update.text_delta;
          onText?.(text);
        } else if (event.event === 'step_update' && event.step_update?.step_type === 'tool' && event.step_update.state === 'ACTIVE') {
          onTool?.(String(event.step_update.tool_name || '').slice(0, 40));
          onActivity?.(String(event.step_update.tool_name || ''), event.step_update.tool_info?.parameters, 'start');
        } else if (event.event === 'step_update' && event.step_update?.step_type === 'tool' && event.step_update.state === 'ERROR') {
          onActivity?.(String(event.step_update.tool_name || ''), event.step_update.tool_info?.parameters, 'error', event.step_update.tool_info?.error?.message);
        }
      }
    });
  });
}

export const agyEfforts = ['none', 'low', 'medium', 'high', 'xhigh', 'max'];

// Models `agy models` lists: "id<TAB>label" per line.
export async function listAgyModels() {
  const bin = findAgy();
  if (!bin) return [];
  const result = await run(bin, ['models']);
  return result.out.split(/\r?\n/).map(line => line.split('\t').map(cell => cell.trim()))
    .filter(cells => cells.length >= 2 && /^[\w.-]+$/.test(cells[0]) && cells[1]).map(([id, label]) => ({ id, label }));
}
