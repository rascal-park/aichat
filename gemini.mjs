// Gemini CLI as a text-only chat participant.
// The free Google-account tier may use prompts to improve Google's models, so the app keeps
// Gemini chat-only: every tool is denied, and no files, images, or PC access are given to it.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { homedir } from 'node:os';
import { readFileSync } from 'node:fs';
import { createInterface } from 'node:readline';

const { aiChatGemini, APPDATA } = process.env;
const npmGemini = APPDATA && join(APPDATA, 'npm', 'node_modules', '@google', 'gemini-cli', 'bundle', 'gemini.js');
// Run the CLI's own script with this Node, never through a .cmd shell wrapper.
const script = aiChatGemini || (npmGemini && existsSync(npmGemini) ? npmGemini : null);

export const geminiModels = [
  { id: 'pro', label: 'Pro' },
  { id: 'flash', label: 'Flash' },
  { id: 'flash-lite', label: 'Flash Lite' },
];

let files;

// App-owned configuration, written fresh at start. The settings sit in the workspace folder
// Gemini runs in, so they override the user's own Gemini settings for these keys. (Gemini
// ignores a system-settings file in a folder that an administrator does not own.)
// The policy denies every tool, built-in or MCP.
function configFiles(runtime, rules) {
  if (files) return files;
  const folder = join(runtime, 'gemini');
  mkdirSync(folder, { recursive: true });
  // Gemini runs in its own empty folder, so trusting that folder loads nothing from elsewhere.
  const working = join(folder, "working");
  mkdirSync(working, { recursive: true });
  files = {
    folder,
    working,
    settings: join(working, '.gemini', 'settings.json'),
    policy: join(folder, 'deny-all-tools.toml'),
    system: join(folder, 'system.md'),
  };
  mkdirSync(join(working, '.gemini'), { recursive: true });
  writeFileSync(files.settings, JSON.stringify({
    privacy: { usageStatisticsEnabled: false },
    telemetry: { enabled: false, logPrompts: false },
    general: { enableAutoUpdate: false, enableAutoUpdateNotification: false, checkpointing: { enabled: false } },
    tools: { exclude: ['run_shell_command', 'write_file', 'replace', 'read_file', 'read_many_files', 'glob',
      'search_file_content', 'grep_search', 'list_directory', 'web_fetch', 'google_web_search', 'save_memory'] },
    mcpServers: {},
    skills: { enabled: false },
    hooksConfig: { enabled: false },
    experimental: { enableAgents: false },
    context: { fileName: ['AI_CHAT_NO_CONTEXT_FILE.md'] },
    security: { folderTrust: { enabled: true } },
  }, null, 2));
  writeFileSync(files.policy, '[[rule]]\ntoolName = "*"\ndecision = "deny"\npriority = 999\n');
  writeFileSync(files.system, `${rules} Your name is Gemini.\n`);
  return files;
}

// Gemini CLI reads any "@path" in its input as a file to attach, and runs input that starts
// with "/" as a command. Text from the chat must never do either.
function inert(text) {
  return String(text).replace(/@/g, '＠').replace(/^\s*\//, '／');
}

function readable(detail) {
  const text = String(detail || '').trim();
  if (/no longer supported for Gemini Code Assist for individuals/i.test(text)) return '구글 계정 무료 로그인은 더 이상 Gemini CLI에서 지원되지 않습니다. Gemini API 키를 설정해야 합니다.';
  if (/GEMINI_API_KEY|API key not valid|auth|login|credential|sign in|oauth/i.test(text)) return 'Gemini에 로그인되어 있지 않습니다. 터미널에서 gemini 를 실행해 로그인 방법을 설정하세요.';
  if (/quota|rate.?limit|429|resource.?exhausted/i.test(text)) return 'Gemini 무료 사용 한도에 도달했습니다. 잠시 뒤 다시 시도하세요.';
  return text.split(/\r?\n/).filter(Boolean).at(-1)?.slice(0, 300) || 'Gemini 응답을 받지 못했습니다.';
}

function start(args, cwd, config) {
  const env = { ...process.env, NO_COLOR: '1', GEMINI_SYSTEM_MD: config.system };
  for (const key of ['CLAUDECODE', 'CLAUDE_CODE_ENTRYPOINT', 'CODEX_THREAD_ID']) delete env[key];
  const child = spawn(process.execPath, [script, ...args], { cwd, env, windowsHide: true });
  child.stdin.on('error', () => {});
  return child;
}

function baseArgs(config, model) {
  return ['--skip-trust', '--output-format', 'stream-json', '--approval-mode', 'plan', '--policy', config.policy,
    '--extensions', 'none', ...(model && model !== 'auto' ? ['--model', model] : [])];
}

// Whether a usable sign-in method is set up. Only the chosen method's name is read, never a key.
function signInMethod() {
  const env = process.env;
  if (env.GEMINI_API_KEY || env.GOOGLE_API_KEY || env.GOOGLE_GENAI_USE_VERTEXAI || env.GOOGLE_CLOUD_PROJECT) return 'env';
  try {
    const home = env.GEMINI_CLI_HOME || homedir();
    return JSON.parse(readFileSync(join(home, '.gemini', 'settings.json'), 'utf8'))?.security?.auth?.selectedType || null;
  } catch { return null; }
}

export function inspectGemini() {
  if (!script) return Promise.resolve({ models: [], error: 'Gemini CLI가 설치되어 있지 않습니다.' });
  const method = signInMethod();
  // Free Google sign-in for personal accounts no longer works in Gemini CLI.
  if (!method || method === 'oauth-personal') {
    return Promise.resolve({ models: geminiModels, error: 'Gemini 로그인 방법(API 키 등)이 설정되지 않았습니다.' });
  }
  return Promise.resolve({ models: geminiModels });
}

export function askGemini(prompt, { signal, update, selectedModel, cwd, runtime, rules, onActivity }) {
  if (!script) return Promise.resolve({ text: '', error: 'Gemini CLI가 설치되어 있지 않습니다.' });
  const config = configFiles(runtime, rules);
  return new Promise(resolve => {
    const child = start([...baseArgs(config, selectedModel), '--prompt', 'Reply to the message above now.'], config.working, config);
    const lines = createInterface({ input: child.stdout });
    let text = '';
    let model;
    let usage;
    let error;
    let stderr = '';
    let done = false;
    const finish = detail => {
      if (done) return;
      done = true;
      clearTimeout(timeout);
      signal?.removeEventListener('abort', abort);
      lines.close();
      if (child.exitCode === null) child.kill();
      const failure = signal?.aborted ? undefined : detail ?? (text ? undefined : error || readable(stderr));
      resolve({ text, model, usage, ...(failure ? { error: failure } : {}), ...(signal?.aborted ? { stopped: true } : {}) });
    };
    const abort = () => finish();
    const timeout = setTimeout(() => finish('Gemini 응답 시간이 초과됐습니다.'), 180000);
    signal?.addEventListener('abort', abort, { once: true });
    child.on('error', err => finish(err.message));
    child.stderr.on('data', chunk => { stderr = (stderr + chunk).slice(-3000); });
    child.on('close', code => finish(code && !text ? readable(error || stderr) : undefined));
    lines.on('line', line => {
      let event;
      try { event = JSON.parse(line); } catch { return; }
      if (event.type === 'init') model = event.model || model;
      else if (event.type === 'message' && event.role === 'assistant' && typeof event.content === 'string') {
        text = event.delta ? text + event.content : event.content;
        update(text);
      } else if (event.type === 'tool_use') {
        // Tools are denied by policy. Record any attempt so the user can see it.
        onActivity?.('도구 요청 차단', String(event.tool_name || event.name || ''));
      } else if (event.type === 'error' && event.severity === 'error') {
        error = readable(event.message);
      } else if (event.type === 'result') {
        const stats = event.stats || {};
        usage = { input: stats.input_tokens || 0, output: stats.output_tokens || 0 };
        model = Object.keys(stats.models || {})[0] || model;
        if (event.status === 'error' && !text) error = error || readable(stderr);
      }
    });
    if (signal?.aborted) return finish();
    child.stdin.end(inert(prompt));
  });
}
