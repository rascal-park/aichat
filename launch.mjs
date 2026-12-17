import { spawn, spawnSync } from 'node:child_process';
import { closeSync, mkdirSync, openSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';

const root = fileURLToPath(new URL('.', import.meta.url));
const port = Number(process.env.aiChatPort || 4387);
const url = `http://127.0.0.1:${port}`;

async function ready() {
  try {
    const response = await fetch(url + '/api/health', { signal: AbortSignal.timeout(1000) });
    if (!response.ok) return false;
    const state = await response.json();
    return state.app === 'ai-chat' && state.version === 4;
  } catch { return false; }
}

async function upgradeLegacy() {
  let legacy;
  try {
    const response = await fetch(url + '/api/state', { signal: AbortSignal.timeout(1000) });
    if (response.ok) legacy = await response.json();
  } catch { return; }
  if (!Array.isArray(legacy?.rooms) || (!legacy.usage && !legacy.accounts)) return;
  if (legacy.rooms.some(room => room.running)) {
    throw new Error('Wait for the current conversation to finish, then open Start AI Chat again.');
  }
  const script = `
    $ErrorActionPreference = 'Stop'
    $appPort = [int]$env:AI_CHAT_UPGRADE_PORT
    $appEntry = [regex]::Escape($env:AI_CHAT_UPGRADE_ENTRY)
    $listeners = @(Get-NetTCPConnection -LocalAddress 127.0.0.1 -LocalPort $appPort -State Listen)
    if ($listeners.Count -ne 1) { throw 'The existing AI Chat server could not be identified.' }
    $appPid = $listeners[0].OwningProcess
    $process = Get-CimInstance -ClassName Win32_Process -Filter "ProcessId=$appPid"
    $pattern = '^(?:"[^"]+\\.exe"|[^ ]+\\.exe)\\s+(?:"' + $appEntry + '"|' + $appEntry + ')\\s*$'
    if ($process.Name -ne 'node.exe' -or $process.CommandLine -notmatch $pattern) {
      throw 'The existing listener was not started by this copy of AI Chat.'
    }
    if ((Invoke-RestMethod "http://127.0.0.1:$appPort/api/state").rooms.running -contains $true) {
      throw 'An AI Chat response is still running.'
    }
    Stop-Process -Id $appPid
  `;
  const result = spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-EncodedCommand',
    Buffer.from(script, 'utf16le').toString('base64')], {
    env: { ...process.env, AI_CHAT_UPGRADE_PORT: String(port), AI_CHAT_UPGRADE_ENTRY: join(root, 'server.mjs') },
    windowsHide: true, stdio: 'ignore', timeout: 12000,
  });
  if (result.status !== 0) throw new Error('The previous AI Chat server is still running. Close that server and open Start AI Chat again.');
  await delay(400);
}

if (!await ready()) {
  try { await upgradeLegacy(); }
  catch (error) { console.error(error.message); process.exit(1); }
  const data = join(root, 'data');
  mkdirSync(data, { recursive: true });
  const log = openSync(join(data, 'server.log'), 'a');
  const server = spawn(process.execPath, [join(root, 'server.mjs')], {
    cwd: root, windowsHide: true, detached: true, stdio: ['ignore', log, log],
  });
  closeSync(log);
  server.unref();
  for (let attempt = 0; attempt < 30; attempt++) {
    await delay(200);
    if (await ready()) break;
  }
}

if (!await ready()) {
  console.error('AI Chat could not start. See data\\server.log for details.');
  process.exitCode = 1;
} else {
  console.log(url);
  const browser = spawn('rundll32.exe', ['url.dll,FileProtocolHandler', url], {
    windowsHide: true, detached: true, stdio: 'ignore',
  });
  browser.on('error', () => console.log('Open the URL above in a browser.'));
  browser.unref();
}
