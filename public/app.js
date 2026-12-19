const icons = {
  gemini: '<path d="M12 3c.6 4.6 3.4 7.4 8 8-4.6.6-7.4 3.4-8 9-.6-5.6-3.4-8.4-8-9 4.6-.6 7.4-3.4 8-8Z"/>',
  qwen: '<path d="m12 3 7.8 4.5v9L12 21l-7.8-4.5v-9L12 3Z"/><path d="m8 10 4 2.4 4-2.4m-4 2.4V17"/>',
  brand: '<path d="M20 10.8a7.2 7.2 0 0 1-7.6 7.1 9 9 0 0 1-2.1-.3L6 20l.8-3.5A6.6 6.6 0 0 1 4.5 11 7.3 7.3 0 0 1 12.3 4a7.2 7.2 0 0 1 7.7 6.8Z"/><path d="M8.5 11h.1m3.7 0h.1m3.7 0h.1" stroke-width="2.5"/>',
  chat: '<path d="M20 11.2A7.8 7.8 0 0 1 9 18l-4.5 1 .9-3.5A7.5 7.5 0 1 1 20 11.2Z"/><path d="M8.5 11h.1m3.4 0h.1m3.4 0h.1" stroke-width="2.4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/>',
  back: '<path d="m14 5-7 7 7 7"/>',
  invite: '<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m4-13v6m-3-3h6"/>',
  chart: '<path d="M5 4v15h15M9 15v-4m4 4V7m4 8v-6"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2.4 6M20 5v6h-6"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  clip: '<path d="m20 11.5-7.9 7.9a5 5 0 0 1-7.1-7.1l8.3-8.3a3.3 3.3 0 0 1 4.7 4.7l-8.3 8.3a1.7 1.7 0 0 1-2.4-2.4l7.6-7.6"/>',
  at: '<circle cx="11.5" cy="12" r="3"/><path d="M14.5 9v5a1.5 1.5 0 0 0 3 0v-2a6 6 0 1 0-2 4.6"/>',
  loop: '<path d="M5 10a7 7 0 0 1 12-3l2 2m0-4v4h-4M19 14a7 7 0 0 1-12 3l-2-2m0 4v-4h4"/>',
  send: '<path d="m21 3-6.9 18-3.6-7.5L3 10l18-7Zm0 0L10.5 13.5"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  shield: '<path d="M12 3 4.5 6v5c0 4.7 2.9 8 7.5 10 4.6-2 7.5-5.3 7.5-10V6L12 3Z"/><path d="m9 12 2 2 4-4"/>',
  trash: '<path d="M4 7h16m-10-3h4m4 3-1 13H7L6 7m4 4v5m4-5v5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>',
  retry: '<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15m0 5v-5h5"/>',
  download: '<path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/>',
  summary: '<path d="M6 4h12v16H6z"/><path d="M9 8h6m-6 4h6m-6 4h3"/>',
  gpt: '<path d="M12 3v5m0 8v5M3 12h5m8 0h5M5.6 5.6l3.3 3.3m6.2 6.2 3.3 3.3m0-12.8-3.3 3.3m-6.2 6.2-3.3 3.3"/><circle cx="12" cy="12" r="2"/>',
  claude: '<path d="m12 3 .8 5.5L17 5l-2 5.1 5.7-1.2-4.6 3.4 5 2.3-5.7.2 2.7 4.7-4.8-2.8-.1 5.3-2.1-5-3.2 4.5 1-5.3-5.2 1.8 3.9-3.9-5.4-1 5.5-1.4-4-3.8 5.1 2-1-5.3 3.3 4.3Z"/>',
};

const modelNames = { gpt: 'GPT', claude: 'Claude', qwen: 'Qwen', gemini: 'Gemini' };
const geminiWarning = 'Gemini는 무료 계정이면 대화 내용이 구글 모델 학습에 쓰일 수 있습니다. 회사 작업에는 초대하지 마세요. 채팅 전용이며 PC 접근과 이미지는 주어지지 않습니다.';
const models = Object.keys(modelNames);
const pcModels = ['gpt', 'claude'];
const accessOptions = {
  chat: ['PC 접근 끔', '채팅 메시지로만 답변합니다.'],
  ask: ['승인 요청', '도구가 추가 권한을 요청하면 명령과 경로를 보고 직접 승인합니다.'],
  auto: ['나 대신 승인', '지원되는 작업은 모델의 자동 검토가 판단합니다. 직접 승인이 필요한 요청은 여기에 표시합니다.'],
  full: ['전체 권한', '현재 Windows 계정 권한으로 파일을 변경하거나 명령을 실행할 수 있습니다.'],
};
const presetOptions = {
  free: ['자유 토론', '참가자들이 같은 지시를 받고 자유롭게 의견을 주고받습니다.'],
  critic: ['제안 / 비판 (+ 중재)', '한 명이 제안하고 다른 한 명이 약점을 짚습니다. 3명이면 세 번째가 쟁점을 정리하는 중재자가 됩니다.'],
  debate: ['찬성 / 반대 (+ 판정)', '찬성과 반대 입장을 끝까지 유지합니다. 3명이면 세 번째가 어느 쪽 근거가 강한지 판정합니다.'],
  diverge: ['발산 → 수렴', '앞쪽 절반은 아이디어를 최대한 넓히고, 뒤쪽 절반은 묶고 걸러 상위 3개를 고릅니다.'],
};
// Role names by number of participants, in speaking order. Mirrors the server's presets.
const presetRoles = {
  critic: { 2: ['제안자', '비판자'], 3: ['제안자', '비판자', '중재자'] },
  debate: { 2: ['찬성', '반대'], 3: ['찬성', '반대', '판정자'] },
};
const $ = id => document.getElementById(id);
// Studio staff catalog comes from the server (staff.mjs).
const staffRole = id => state.staff?.roles?.[id];
// "이하늘 · 레벨 디자이너" for an AI with a job in this room, else the AI's name.
function staffOf(current, provider) {
  return staffRole(current?.staff?.[provider]);
}
function displayName(current, provider) {
  const role = staffOf(current, provider);
  return role ? `${role.name} · ${role.title}` : modelNames[provider] || provider;
}
function staffSelect(selected) {
  const select = element('select');
  select.append(new Option('직무 없음 (일반 AI)', ''));
  for (const [dept, label] of Object.entries(state.staff?.departments || {})) {
    const group = document.createElement('optgroup');
    group.label = label;
    for (const [id, role] of Object.entries(state.staff.roles)) {
      if (role.dept === dept) group.append(new Option(`${role.title} · ${role.name}`, id));
    }
    select.append(group);
  }
  select.value = staffRole(selected) ? selected : '';
  return select;
}
const number = new Intl.NumberFormat('ko-KR');
const time = new Intl.DateTimeFormat('ko-KR', { hour: 'numeric', minute: '2-digit' });
const date = new Intl.DateTimeFormat('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' });
const workspace = document.querySelector('.workspace');
const dialog = $('dialog');
const thread = $('thread');
const timeline = $('timeline');
const composer = $('message');
const selectedTarget = $('target');
const drafts = new Map();
const deciding = new Set();
// Images waiting to be sent, per room. Each is { data (base64), type, name, url (data URL for preview) }.
const attached = new Map();
const maxImages = 4;
const maxImageBytes = 4.5 * 1024 * 1024;
const imageMimes = ['image/png', 'image/jpeg', 'image/gif', 'image/webp'];
const expanded = new Set();
let logOpen = false;
const clock = new Intl.DateTimeFormat('ko-KR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
let state = { rooms: [], accounts: {}, studio: {}, staff: { departments: {}, roles: {}, teams: {} } };
let activeId = localStorage.getItem('ai-chat-room');
let usageOpen = !matchMedia('(max-width: 820px)').matches;
let bubbleElements = new Map();
let modal;
let busy = false;
let stopping = false;
let toastTimer;
const resetFormat = new Intl.DateTimeFormat('ko-KR', { month: 'numeric', day: 'numeric', hour: 'numeric', minute: '2-digit' });

function iconMarkup(name) {
  return `<svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || ''}</svg>`;
}

for (const element of document.querySelectorAll('[data-icon]')) element.innerHTML = iconMarkup(element.dataset.icon);

function element(tag, cssClass, text) {
  const node = document.createElement(tag);
  if (cssClass) node.className = cssClass;
  if (text != null) node.textContent = text;
  return node;
}

function avatar(model) {
  const node = element('span', `avatar ${model}`);
  node.innerHTML = iconMarkup(model);
  return node;
}

function actionButton(cssClass, label, icon, action) {
  const node = element('button', cssClass);
  node.type = 'button';
  if (icon) node.innerHTML = iconMarkup(icon);
  node.append(document.createTextNode(label));
  node.onclick = action;
  return node;
}

function room() {
  return state.rooms.find(item => item.id === activeId);
}

function alertUser(text) {
  clearTimeout(toastTimer);
  $('toast').textContent = text;
  $('toast').hidden = false;
  toastTimer = setTimeout(() => { $('toast').hidden = true; }, 4800);
}

async function post(path, data) {
  const response = await fetch('/api/' + path, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result;
}

const roomPost = (id, action, data = {}) => post(`rooms/${id}/${action}`, data);

function scrollDown() {
  thread.scrollTop = thread.scrollHeight;
}

function atBottom() {
  return thread.scrollHeight - thread.scrollTop - thread.clientHeight < 90;
}

function pendingImages() {
  return attached.get(activeId) || [];
}

function resizeComposer() {
  composer.style.height = 'auto';
  composer.style.height = Math.min(composer.scrollHeight, 145) + 'px';
  $('send').disabled = !room() || busy || (!composer.value.trim() && !pendingImages().length);
}

function readAsDataURL(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('이미지를 읽지 못했습니다.'));
    reader.readAsDataURL(blob);
  });
}

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('이미지를 열 수 없습니다.'));
    image.src = url;
  });
}

// Large screenshots are scaled down so they fit the size limit. Small images stay as they are.
async function prepareImage(file) {
  if (!imageMimes.includes(file.type)) throw new Error('PNG, JPG, GIF, WebP 이미지만 첨부할 수 있습니다.');
  let url = await readAsDataURL(file);
  const image = await loadImage(url);
  const longest = Math.max(image.naturalWidth, image.naturalHeight);
  if (file.size > maxImageBytes || longest > 2560) {
    if (file.type === 'image/gif') throw new Error('GIF는 4.5MB, 2560px 이하만 첨부할 수 있습니다.');
    const scale = Math.min(1, 2560 / longest);
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(image.naturalWidth * scale);
    canvas.height = Math.round(image.naturalHeight * scale);
    const context = canvas.getContext('2d');
    context.imageSmoothingEnabled = scale < 1;
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    url = canvas.toDataURL('image/png');
    if (url.length * 0.75 > maxImageBytes) url = canvas.toDataURL('image/jpeg', 0.9);
    if (url.length * 0.75 > maxImageBytes) url = canvas.toDataURL('image/jpeg', 0.75);
    if (url.length * 0.75 > maxImageBytes) throw new Error('이미지가 너무 큽니다.');
  }
  const [head, data] = url.split(',');
  return { data, type: head.slice(5).split(';')[0], name: file.name && file.name !== 'image.png' ? file.name : '', url };
}

async function addImages(files) {
  const current = room();
  const list = [...files].filter(file => file.type.startsWith('image/'));
  if (!current || !list.length) return false;
  const pending = [...pendingImages()];
  try {
    for (const file of list) {
      if (pending.length >= maxImages) throw new Error(`이미지는 한 번에 ${maxImages}장까지 첨부할 수 있습니다.`);
      pending.push(await prepareImage(file));
    }
  } catch (error) {
    alertUser(error.message);
  }
  attached.set(current.id, pending);
  drawAttachments();
  resizeComposer();
  return true;
}

function attachmentStrip(target) {
  const pending = pendingImages();
  target.hidden = !pending.length;
  target.replaceChildren(...pending.map((image, index) => {
    const item = element('div', 'attachment');
    const preview = element('img');
    preview.src = image.url;
    preview.alt = image.name || `첨부 이미지 ${index + 1}`;
    const remove = element('button', 'attachment-remove');
    remove.type = 'button';
    remove.innerHTML = iconMarkup('close');
    remove.setAttribute('aria-label', '첨부 이미지 빼기');
    remove.onclick = () => {
      attached.set(activeId, pendingImages().filter(entry => entry !== image));
      drawAttachments();
      resizeComposer();
    };
    item.append(preview, remove);
    return item;
  }));
}

function drawAttachments() {
  attachmentStrip($('attachments'));
  const inDialog = document.getElementById('dialog-attachments');
  if (inDialog) attachmentStrip(inDialog);
}

function outgoingImages() {
  return pendingImages().map(({ data, name }) => ({ data, ...(name ? { name } : {}) }));
}

function selectRoom(id) {
  if (activeId !== id) {
    if (activeId) drafts.set(activeId, composer.value);
    activeId = id;
    if (id) localStorage.setItem('ai-chat-room', id);
    else localStorage.removeItem('ai-chat-room');
    composer.value = drafts.get(id) || '';
    selectedTarget.value = '';
  }
  workspace.classList.remove('show-rooms');
  render(true);
}

function drawRooms() {
  const matching = [...state.rooms].sort((a, b) => b.updatedAt - a.updatedAt)
    .filter(item => item.name.toLocaleLowerCase().includes($('search').value.trim().toLocaleLowerCase()));
  $('room-count').textContent = state.rooms.length;
  $('rooms').replaceChildren(...matching.map(item => {
    const node = element('button', `room-list-item ${item.id === activeId ? 'active' : ''}`);
    node.type = 'button';
    if (item.id === activeId) node.setAttribute('aria-current', 'true');
    const symbol = element('span', 'room-symbol');
    symbol.innerHTML = iconMarkup('chat');
    const info = element('span', 'room-list-info');
    const preview = item.messages.findLast(msg => msg.text && msg.status !== 'streaming');
    const plain = preview?.text.replace(/```[^\n]*|^\s*(?:#{1,6}|>|[-*+]|\d+[.)])\s+|\[([^\]]*)\]\([^)]*\)|[*_~`]+/gm, '$1');
    info.append(element('strong', '', item.name), element('small', '', plain?.trim() || '아직 메시지가 없어요'));
    node.append(symbol, info);
    node.onclick = () => selectRoom(item.id);
    return node;
  }));
  if (!matching.length && state.rooms.length) $('rooms').append(element('div', 'rooms-empty', '검색 결과가 없습니다.'));
}

function renderUsage() {
  workspace.classList.toggle('usage-closed', !usageOpen);
  $('usage-panel').hidden = !usageOpen;
  $('toggle-usage').setAttribute('aria-expanded', usageOpen);
  if (!usageOpen) return;
  $('usage-cards').replaceChildren(...models.map(model => {
    const account = state.accounts?.[model];
    const card = element('section', 'usage-card');
    const head = element('div', 'usage-card-head');
    head.append(avatar(model), element('strong', '', modelNames[model]));
    card.append(head);
    if (account?.unavailable) {
      // This participant cannot answer on this PC. It is skipped in chats, not shown as an error.
      const missing = account.unavailable === 'missing';
      const how = {
        gpt: missing ? 'Codex CLI를 설치하세요.' : 'PowerShell에서 codex login 실행',
        claude: missing ? 'Claude Code를 설치하세요.' : 'PowerShell에서 claude auth login 실행',
        qwen: 'Ollama와 qwen3 모델을 설치하세요.',
        gemini: missing ? 'Gemini CLI를 설치하세요.' : 'PowerShell에서 gemini 실행 후 로그인 설정',
      }[model];
      card.classList.add('unavailable');
      card.append(element('p', 'unavailable-state', missing ? '설치 안 됨 · 사용할 수 없음' : '로그인 안 됨 · 사용할 수 없음'),
        element('p', 'unavailable-hint', `${how} 이 모델은 대화에서 자동으로 빠집니다.`));
      return card;
    }
    if (model === 'gemini') {
      card.append(element('p', 'local-quota', '채팅 전용 · 한도 정보 없음'));
      card.append(element('p', 'quota-warning', '학습에 쓰일 수 있음 · 회사 작업 금지'));
      if (account?.error) card.append(element('p', 'quota-error', account.error));
      return card;
    }
    if (model === 'qwen') {
      card.append(element('p', 'local-quota', '로컬 모델 · 구독 한도 없음'));
      if (account?.error) card.append(element('p', 'quota-error', account.error));
      return card;
    }
    let checkedAt = 0;
    for (const [key, label] of [['fiveHour', '5시간 한도'], ['week', '주간 한도']]) {
      const quota = account?.limits?.[key];
      const known = Number.isFinite(quota?.remaining);
      const expired = known && quota.resetsAt != null && quota.resetsAt <= Date.now();
      const row = element('div', 'quota-row');
      const line = element('div', 'quota-line');
      line.append(element('span', '', label), element('strong', '', known && !expired ?
        `${number.format(Math.round(quota.remaining))}% 남음` : expired ? '갱신 필요' : '확인 중'));
      if (!known && account?.error) line.lastChild.textContent = '조회 불가';
      if (!known && account?.limits && key in account.limits && !account.error) line.lastChild.textContent = '한도 미제공';
      row.append(line);
      if (known && !expired) {
        const meter = element('meter', 'quota-meter');
        meter.max = 100;
        meter.value = quota.remaining;
        meter.low = 20;
        meter.high = 55;
        meter.optimum = 100;
        meter.setAttribute('aria-label', label + ' 남은 비율');
        row.append(meter);
        if (quota.resetsAt) row.append(element('small', 'quota-reset', `${resetFormat.format(quota.resetsAt)} 초기화`));
        checkedAt = Math.max(checkedAt, quota.checkedAt || 0);
      }
      card.append(row);
    }
    if (account?.error) card.append(element('p', 'quota-error', checkedAt ?
      `마지막 확인 ${resetFormat.format(checkedAt)} · 새로고침 실패` : account.error));
    return card;
  }));
}

function modelLabel(provider, id) {
  return state.accounts?.[provider]?.models?.find(model => model.id === id)?.label || id;
}

function populateModelChoices(select, provider, selected) {
  const available = state.accounts?.[provider]?.models || [];
  const options = available.map(model => new Option(model.label, model.id));
  if (selected && !available.some(model => model.id === selected)) options.unshift(new Option(selected, selected));
  select.replaceChildren(new Option('자동 선택', ''), ...options);
  select.value = selected || '';
}

// Minimal Markdown renderer. It only creates elements and text nodes (never HTML strings),
// and only http(s) links become anchors, so model output cannot inject markup or scripts.
const MD = {
  fence: /^\s{0,3}(`{3,}|~{3,})\s*([^`\s]*)/,
  heading: /^\s{0,3}(#{1,6})\s+(.*?)(?:\s+#+)?\s*$/,
  rule: /^\s{0,3}([-*_])(?:\s*\1){2,}\s*$/,
  quote: /^\s{0,3}>\s?(.*)$/,
  item: /^(\s*)([-*+]|\d{1,9}[.)])\s+(.*)$/,
  divider: /^\s*\|?\s*:?-{2,}:?\s*(?:\|\s*:?-{2,}:?\s*)*\|?\s*$/,
  inline: /(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)|\*\*(?=\S)([\s\S]*?\S)\*\*|__(?=\S)([\s\S]*?\S)__(?![\p{L}\p{N}_])|~~(?=\S)([\s\S]*?\S)~~|\*(?=[^\s*])([\s\S]*?[^\s*])\*(?!\*)|(?<![\p{L}\p{N}_])_(?=[^\s_])([\s\S]*?[^\s_])_(?![\p{L}\p{N}_])|\[([^\]\n]+)\]\((https?:\/\/[^\s()<>]+(?:\([^\s()<>]*\)[^\s()<>]*)*)\)|(https?:\/\/[^\s<>()]+[^\s<>().,;:!?'"\]])/gu,
};

function renderMarkdown(source) {
  const fragment = document.createDocumentFragment();
  renderBlocks(source.replace(/\r\n?/g, '\n').split('\n'), fragment, 0);
  return fragment;
}

function startsBlock(line, next) {
  return MD.fence.test(line) || MD.heading.test(line) || MD.rule.test(line) || MD.quote.test(line) ||
    MD.item.test(line) || (line.includes('|') && next != null && MD.divider.test(next));
}

function splitRow(row) {
  let text = row.trim();
  if (text.startsWith('|')) text = text.slice(1);
  if (text.endsWith('|') && !text.endsWith('\\|')) text = text.slice(0, -1);
  return text.split(/(?<!\\)\|/).map(cell => cell.trim().replace(/\\\|/g, '|'));
}

function renderBlocks(lines, parent, depth) {
  if (depth > 8) { parent.append(element('p', '', lines.join('\n'))); return; }
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    let match;
    if (!line.trim()) { i++; continue; }
    if ((match = line.match(MD.fence))) {
      const close = match[1][0].repeat(match[1].length);
      const body = [];
      for (i++; i < lines.length && !lines[i].trim().startsWith(close); i++) body.push(lines[i]);
      i++;
      const pre = element('pre', 'md-code');
      pre.append(element('code', '', body.join('\n')));
      parent.append(pre);
    } else if ((match = line.match(MD.heading))) {
      const heading = element(`h${Math.min(6, match[1].length + 2)}`, 'md-heading');
      inline(match[2], heading);
      parent.append(heading);
      i++;
    } else if (MD.rule.test(line)) {
      parent.append(element('hr'));
      i++;
    } else if (MD.quote.test(line)) {
      const body = [];
      for (; i < lines.length && (match = lines[i].match(MD.quote)); i++) body.push(match[1]);
      const quote = element('blockquote');
      renderBlocks(body, quote, depth + 1);
      parent.append(quote);
    } else if (line.includes('|') && MD.divider.test(lines[i + 1] ?? '')) {
      const head = splitRow(line);
      const align = splitRow(lines[i + 1]).map(cell =>
        cell.endsWith(':') ? (cell.startsWith(':') ? 'align-center' : 'align-right') : '');
      const table = element('table');
      const headRow = element('tr');
      head.forEach((cell, index) => { const th = element('th', align[index]); inline(cell, th); headRow.append(th); });
      const thead = element('thead');
      thead.append(headRow);
      const tbody = element('tbody');
      for (i += 2; i < lines.length && lines[i].trim() && lines[i].includes('|'); i++) {
        const row = element('tr');
        const cells = splitRow(lines[i]);
        head.forEach((_, index) => { const td = element('td', align[index]); inline(cells[index] ?? '', td); row.append(td); });
        tbody.append(row);
      }
      table.append(thead, tbody);
      const wrap = element('div', 'md-table');
      wrap.append(table);
      parent.append(wrap);
    } else if (MD.item.test(line)) {
      i = renderList(lines, i, parent, depth);
    } else {
      const paragraph = element('p');
      for (let n = 0; i < lines.length && lines[i].trim() && !(n && startsBlock(lines[i], lines[i + 1])); i++, n++) {
        if (n) paragraph.append(element('br'));
        inline(lines[i].trim(), paragraph);
      }
      parent.append(paragraph);
    }
  }
}

function leadingSpaces(line) {
  return line.match(/^\s*/)[0].replace(/\t/g, '    ').length;
}

function renderList(lines, start, parent, depth) {
  const first = lines[start].match(MD.item);
  const ordered = /\d/.test(first[2]);
  const indent = first[1].length;
  const list = element(ordered ? 'ol' : 'ul');
  if (ordered && parseInt(first[2], 10) !== 1) list.start = parseInt(first[2], 10);
  let item = null;
  let contentIndent = 0;
  const flush = () => {
    if (!item) return;
    const li = element('li');
    const task = item[0].match(/^\[( |x|X)\]\s+(.*)$/);
    if (task) {
      li.className = 'task';
      li.append(element('span', 'task-box', task[1] === ' ' ? '☐' : '☑'));
      item[0] = task[2];
    }
    renderBlocks(item, li, depth + 1);
    list.append(li);
  };
  let i = start;
  while (i < lines.length) {
    const line = lines[i];
    const match = line.match(MD.item);
    if (match && Math.abs(match[1].length - indent) <= 1) {
      if (/\d/.test(match[2]) !== ordered) break;
      flush();
      item = [match[3]];
      contentIndent = match[1].length + match[2].length + 1;
      i++;
    } else if (!line.trim()) {
      let next = i + 1;
      while (next < lines.length && !lines[next].trim()) next++;
      const after = lines[next];
      const sibling = after?.match(MD.item);
      if (after == null || !(leadingSpaces(after) > indent + 1 ||
        (sibling && Math.abs(sibling[1].length - indent) <= 1 && /\d/.test(sibling[2]) === ordered))) break;
      item.push('');
      i++;
    } else if (leadingSpaces(line) > indent + 1 || (match && match[1].length > indent)) {
      item.push(line.replace(/\t/g, '    ').slice(Math.min(leadingSpaces(line), contentIndent)));
      i++;
    } else if (!startsBlock(line, lines[i + 1])) {
      item.push(line.trim());
      i++;
    } else {
      break;
    }
  }
  flush();
  parent.append(list);
  return i;
}

function link(url) {
  const anchor = element('a', 'md-link');
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer nofollow';
  anchor.title = url;
  return anchor;
}

function inline(text, parent, depth = 0, inLink = false) {
  if (depth > 6) { parent.append(text); return; }
  let last = 0;
  for (const match of text.matchAll(MD.inline)) {
    if (match.index > last) parent.append(text.slice(last, match.index));
    last = match.index + match[0].length;
    let node;
    if (match[1]) {
      node = element('code', 'md-inline-code', match[2].replace(/^ (.+) $/, '$1'));
    } else if (match[3] != null || match[4] != null) {
      node = element('strong');
      inline(match[3] ?? match[4], node, depth + 1, inLink);
    } else if (match[5] != null) {
      node = element('del');
      inline(match[5], node, depth + 1, inLink);
    } else if (match[6] != null || match[7] != null) {
      node = element('em');
      inline(match[6] ?? match[7], node, depth + 1, inLink);
    } else if (inLink) {
      node = document.createTextNode(match[0]);
    } else if (match[8] != null) {
      node = link(match[9]);
      inline(match[8], node, depth + 1, true);
    } else {
      node = link(match[10]);
      node.textContent = match[10];
    }
    parent.append(node);
  }
  if (last < text.length) parent.append(text.slice(last));
}

function paintBubble(bubble, msg) {
  const fallback = { streaming: '응답 작성 중…', stopped: '응답을 중지했어요.', error: '응답을 받지 못했어요.' };
  bubble.classList.toggle('typing', msg.status === 'streaming' && !msg.text);
  if (msg.text && msg.role !== 'user') bubble.replaceChildren(renderMarkdown(msg.text));
  else bubble.textContent = msg.text || fallback[msg.status] || '';
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = element('textarea');
    area.value = text;
    document.body.append(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
  alertUser('복사했어요.');
}

function authorName(msg) {
  const role = staffRole(msg.staff);
  return role ? `${role.name} ${role.title} (${modelNames[msg.role]})` : modelNames[msg.role];
}

function speakerTitle(msg) {
  if (msg.role === 'user') return '대표 (나)';
  if (msg.kind === 'summary') return `결론 카드 (${authorName(msg)} 정리)`;
  return [authorName(msg), msg.roleLabel].filter(Boolean).join(' · ');
}

function exportMarkdown(current, runId) {
  const stamp = new Intl.DateTimeFormat('ko-KR', { dateStyle: 'medium', timeStyle: 'short' });
  const list = runId ? current.messages.filter(msg => msg.runId === runId) : current.messages;
  const lines = [`# ${current.name}`, '', `> 내보낸 시각: ${stamp.format(Date.now())}`, ''];
  for (const msg of list) {
    if (!msg.text || msg.status === 'streaming') continue;
    lines.push(`## ${speakerTitle(msg)} · ${stamp.format(msg.createdAt)}`, '', msg.text.trim(), '');
    if (msg.status === 'stopped') lines.push('_(응답 중지됨)_', '');
  }
  const name = current.name.replace(/[\\/:*?"<>|\u0000-\u001f]+/g, '_').trim().slice(0, 50) || '대화';
  const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = element('a');
  anchor.href = url;
  anchor.download = `${name}${runId ? '-토론' : ''}-${new Date().toISOString().slice(0, 10)}.md`;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function messageActions(current, msg) {
  if (msg.role === 'user' || msg.status === 'streaming') return null;
  const bar = element('div', 'msg-actions');
  const add = (icon, label, action) => {
    const button = actionButton('msg-action', label, icon, action);
    button.title = label;
    bar.append(button);
  };
  if (msg.text) add('copy', '복사', () => copyText(msg.text));
  if (current.messages.at(-1) === msg && !current.running && current.models.includes(msg.role)) {
    add('retry', '다시 생성', async () => {
      try { await roomPost(current.id, 'regenerate', { id: msg.id }); }
      catch (error) { alertUser(error.message); }
    });
  }
  if (msg.kind === 'summary' && msg.runId) add('download', '이 토론 내보내기', () => exportMarkdown(current, msg.runId));
  return bar.childElementCount ? bar : null;
}

function messageMeta(msg, content) {
  if (msg.error) content.append(element('div', 'msg-meta error', msg.error));
  if (msg.status === 'stopped' && msg.text) content.append(element('div', 'msg-meta', '응답 중지됨'));
  if (msg.usage) content.append(element('div', 'msg-meta',
    `입력 ${number.format(msg.usage.input)} · 출력 ${number.format(msg.usage.output)} 토큰`));
}

function drawSummary(current, msg) {
  const card = element('article', 'summary-card');
  const head = element('div', 'summary-head');
  const badge = element('span', 'summary-icon');
  badge.innerHTML = iconMarkup('summary');
  head.append(badge, element('strong', '', '결론 카드'),
    element('span', 'summary-by', `${authorName(msg)} 정리${msg.model ? ` · ${modelLabel(msg.role, msg.model)}` : ''}`));
  const body = element('div', `summary-body md${msg.status === 'streaming' ? ' streaming' : ''}`);
  paintBubble(body, msg);
  bubbleElements.set(msg.id, body);
  const foot = element('div', 'summary-foot');
  messageMeta(msg, foot);
  const actions = messageActions(current, msg);
  if (actions) foot.append(actions);
  card.append(head, body, foot);
  return card;
}

function drawMessage(msg, current) {
  if (msg.kind === 'summary') return drawSummary(current, msg);
  const mine = msg.role === 'user';
  const row = element('article', `message-row ${mine ? 'mine' : ''}`);
  if (!mine) row.append(avatar(msg.role));
  const content = element('div', 'message-content');
  if (!mine) {
    const role = staffRole(msg.staff);
    const name = element('span', 'model-name', role ? role.name : modelNames[msg.role]);
    if (role) name.append(element('span', 'staff-tag', role.title), element('span', 'engine-tag', modelNames[msg.role]));
    if (msg.roleLabel) name.append(element('span', 'role-tag', msg.roleLabel));
    if (msg.model) name.append(element('span', 'actual-model', modelLabel(msg.role, msg.model)));
    content.append(name);
  }
  if (msg.images?.length) {
    const gallery = element('div', 'message-images');
    for (const image of msg.images) {
      const link = element('a', 'message-image');
      link.href = `/api/rooms/${current.id}/images/${image.id}`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.title = image.name || '이미지 크게 보기';
      const picture = element('img');
      picture.src = link.href;
      picture.alt = image.name || '첨부 이미지';
      picture.loading = 'lazy';
      link.append(picture);
      gallery.append(link);
    }
    content.append(gallery);
  }
  const line = element('div', 'message-line');
  const bubble = element('div', `bubble${mine ? '' : ' md'}${msg.status === 'streaming' ? ' streaming' : ''}`);
  paintBubble(bubble, msg);
  if (mine && !msg.text && msg.images?.length) bubble.hidden = true;
  bubbleElements.set(msg.id, bubble);
  const stamp = element('time', 'msg-time', time.format(msg.createdAt));
  stamp.dateTime = new Date(msg.createdAt).toISOString();
  line.append(bubble, stamp);
  content.append(line);
  messageMeta(msg, content);
  const actions = messageActions(current, msg);
  if (actions) content.append(actions);
  row.append(content);
  return row;
}

function drawTimeline(current) {
  bubbleElements = new Map();
  const messages = current?.messages || [];
  if (!messages.length) {
    const empty = element('div', 'empty-state');
    const decoration = element('div', 'empty-illustration');
    decoration.innerHTML = iconMarkup('brand');
    empty.append(decoration, element('h2', '', current?.models.some(model => staffOf(current, model)) ? '팀원들이 대표님의 지시를 기다리고 있어요' : '대화를 시작해 보세요'),
      element('p', '', current?.models.length ?
        '아래에 업무 지시나 회의 안건을 입력하세요. @이름 또는 @직무로 한 명을 지목할 수 있어요.' :
        'GPT, Claude, Qwen, Gemini 중 대화에 참여할 AI를 초대하세요.'));
    if (current && !current.models.length) empty.append(actionButton('primary', '참가자 초대', 'invite', openInvite));
    timeline.replaceChildren(empty);
    return;
  }
  let previousDay = '';
  const nodes = [];
  for (const msg of messages) {
    const day = date.format(msg.createdAt);
    if (day !== previousDay) nodes.push(element('div', 'day-marker', day));
    previousDay = day;
    nodes.push(drawMessage(msg, current));
  }
  timeline.replaceChildren(...nodes);
}

function drawLog(current) {
  const panel = $('activity-log');
  const entries = current?.log || [];
  panel.hidden = !logOpen || !current;
  if (panel.hidden) return;
  const follow = panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 8;
  const head = element('div', 'log-head', `작업 내역 · ${entries.length}건${current.running ? '' : ' (마지막 작업)'}`);
  const close = actionButton('secondary', '닫기', null, () => { logOpen = false; render(); });
  head.append(close);
  const rows = entries.length ? entries.map(entry => {
    const row = element('div', 'log-row');
    row.append(element('span', 'log-time', clock.format(entry.at)),
      element('span', 'log-who', displayName(current, entry.speaker)),
      element('span', 'log-tool', entry.tool));
    if (entry.detail) row.append(element('pre', 'log-detail', entry.detail));
    return row;
  }) : [element('div', 'log-empty', '아직 기록된 도구 작업이 없습니다. 글만 쓰는 중이면 여기에 표시되지 않습니다.')];
  panel.replaceChildren(head, ...rows);
  if (follow) panel.scrollTop = panel.scrollHeight;
}

function drawActivity(current) {
  const progress = current?.progress;
  const activity = $('activity');
  drawLog(current);
  activity.hidden = !current?.running;
  if (!current?.running) return;
  const label = stopping || current.deleting ? '응답 중지 중…' : progress ?
    progress.summary ? `${displayName(current, progress.speaker)} 결론 카드 정리 중` :
    `${displayName(current, progress.speaker)} ${current.approvals?.length ? '승인 대기 중' : progress.tool || '응답 중'}${progress.total > 1 ? ` · ${progress.current}/${progress.total}` : ''}` : '응답 준비 중…';
  const stop = actionButton('secondary', '중지', 'stop', async () => {
    if (stopping) return;
    stopping = true;
    drawActivity(room());
    try { await roomPost(current.id, 'stop'); }
    catch (error) { alertUser(error.message); }
    finally { stopping = false; drawActivity(room()); }
  });
  stop.disabled = stopping || current.deleting;
  const toggle = element('button', 'activity-toggle', `${logOpen ? '▾' : '▸'} ${label}`);
  toggle.type = 'button';
  toggle.title = '눌러서 지금 하고 있는 작업 내역 보기';
  toggle.setAttribute('aria-expanded', String(logOpen));
  toggle.onclick = () => { logOpen = !logOpen; render(); };
  activity.replaceChildren(toggle, stop);
}

function drawApprovals(current) {
  const pending = current?.approvals || [];
  const panel = $('approvals');
  panel.hidden = !pending.length;
  panel.replaceChildren(...pending.map(request => {
    const card = element('article', 'approval-card');
    card.append(element('strong', '', `${displayName(current, request.speaker)} · ${request.tool}`));
    if (request.cwd) card.append(element('div', 'approval-folder', request.cwd));
    if (request.reason) card.append(element('div', 'approval-reason', request.reason));
    if (request.detail) {
      const detail = element('pre', 'approval-detail', request.detail);
      detail.classList.toggle('expanded', expanded.has(request.id));
      card.append(detail);
      if (request.detail.length > 400 || request.detail.split('\n').length > 6) {
        const more = element('button', 'link-button', expanded.has(request.id) ? '접기' : `전체 내용 펼치기 (${(request.length || request.detail.length).toLocaleString()}자)`);
        more.type = 'button';
        more.onclick = () => {
          if (expanded.has(request.id)) expanded.delete(request.id);
          else expanded.add(request.id);
          drawApprovals(room());
        };
        card.append(more);
      }
    }
    if (request.tooLong) card.append(element('div', 'approval-reason', '요청이 너무 길어(40만 자 초과) 전체 내용을 확인할 수 없어 승인할 수 없습니다.'));
    async function decide(allow, scope = 'once') {
      if (deciding.has(request.id)) return;
      if (scope === 'full' && !confirm(`${modelNames[request.speaker]}의 PC 권한을 '전체 권한'으로 올립니다.\n현재 Windows 계정 권한으로 승인 없이 파일을 바꾸고 명령을 실행할 수 있게 됩니다. 계속할까요?`)) return;
      deciding.add(request.id);
      drawApprovals(room());
      try { await roomPost(current.id, 'approval', { id: request.id, allow, scope }); }
      catch (error) { alertUser(error.message); }
      finally { deciding.delete(request.id); drawApprovals(room()); }
    }
    const deny = actionButton('secondary', '거부', null, () => decide(false));
    const allow = actionButton('primary', '이번 요청 승인', null, () => decide(true));
    const run = actionButton('secondary', '이번 작업 동안 모두 승인', null, () => decide(true, 'run'));
    run.title = '이 작업이 끝날 때까지 이 모델의 요청을 묻지 않고 승인합니다. 저장된 권한은 바뀌지 않습니다.';
    const full = actionButton('secondary', '전체 권한으로 올리기', null, () => decide(true, 'full'));
    full.title = '이번 작업은 모두 자동 승인하고, 이 대화방에서 이 모델의 PC 권한을 전체 권한으로 저장합니다.';
    deny.disabled = deciding.has(request.id) || current.deleting;
    for (const button of [allow, run, full]) button.disabled = deny.disabled || !request.canApprove;
    const actions = element('div', 'approval-actions');
    actions.append(deny, run);
    if (current.access?.[request.speaker] !== 'full') actions.append(full);
    actions.append(allow);
    card.append(actions);
    return card;
  }));
}

function render(forceScroll = false) {
  const follow = forceScroll || atBottom();
  const current = room();
  drawRooms();
  $('room-name').textContent = current?.name || '대화방';
  $('invite').disabled = !current || current.running;
  $('automatic').disabled = !current || current.running;
  $('pc-access').disabled = !current || current.deleting;
  $('remove-room').disabled = !current || current.deleting;
  $('export-room').disabled = !current?.messages.some(msg => msg.text);
  $('pc-access').classList.toggle('enabled', !!current && pcModels.some(model => (current.access?.[model] || 'chat') !== 'chat'));
  composer.disabled = !current;
  $('members').replaceChildren(...(current ? [element('span', 'member', '대표 (나)'),
    ...current.models.map(model => {
      const id = current.modelIds?.[model];
      const role = staffOf(current, model);
      const engine = id ? `${modelNames[model]} · ${modelLabel(model, id)}` : modelNames[model];
      const chip = element('span', `member ${model}`, role ? `${role.name} ${role.title} · ${engine}` : engine);
      if (role) chip.title = role.duty;
      return chip;
    })] : []));
  const previous = selectedTarget.value;
  selectedTarget.replaceChildren(new Option(current?.models.length ? '참가자 전체' : '참가자 없음', ''),
    ...(current?.models || []).map(model => new Option(displayName(current, model), model)));
  selectedTarget.value = current?.models.includes(previous) ? previous : '';
  selectedTarget.disabled = !current?.models.length;
  $('effort-wrap').hidden = !current?.models.includes('qwen');
  $('qwen-effort').value = current?.qwenEffort || 'fast';
  composer.placeholder = current?.running ? '새 메시지를 보내면 진행 중인 응답을 멈춥니다' : '메시지를 입력하세요';
  drawActivity(current);
  drawApprovals(current);
  drawAttachments();
  drawTimeline(current);
  renderUsage();
  resizeComposer();
  if (follow) scrollDown();
}

function showDialog(title, confirm, content, execute) {
  modal = execute;
  $('dialog-title').textContent = title;
  $('dialog-confirm').textContent = confirm;
  $('dialog-confirm').classList.remove('danger');
  $('dialog-error').hidden = true;
  $('dialog-body').replaceChildren(...content);
  dialog.showModal();
}

function field(label, input) {
  const node = element('label', 'field', label);
  node.append(input);
  return node;
}

function openInvite() {
  const current = room();
  if (!current || current.running) return;
  const checks = models.map(model => {
    const label = element('label', 'model-choice');
    const input = element('input');
    input.type = 'checkbox';
    input.value = model;
    input.checked = current.models.includes(model);
    label.append(avatar(model), element('strong', '', modelNames[model]), input);
    const select = element('select');
    select.dataset.modelPicker = model;
    populateModelChoices(select, model, current.modelIds?.[model]);
    const job = staffSelect(current.staff?.[model]);
    const duty = element('p', 'permission-hint');
    const showDuty = () => { duty.textContent = staffRole(job.value)?.duty || '직무 없이 일반 AI로 답합니다.'; };
    job.onchange = () => { showDuty(); if (job.value) input.checked = true; };
    showDuty();
    return { model, label, input, select, job, duty };
  });
  showDialog('참가자·직무·모델', '저장', checks.flatMap(({ model, label, select, job, duty }) => [
    label, field(`${modelNames[model]} 직무`, job), duty, field(`${modelNames[model]} 모델`, select),
    ...(model === 'gemini' ? [element('p', 'gemini-warning', geminiWarning)] : []),
  ]), async () => {
    await roomPost(current.id, 'models', {
      models: checks.filter(check => check.input.checked).map(check => check.model),
      modelIds: Object.fromEntries(checks.map(check => [check.model, check.select.value])),
      staff: Object.fromEntries(checks.map(check => [check.model, check.job.value])),
    });
  });
}

function openDelete(current) {
  if (!current) return;
  if (dialog.open) dialog.close();
  showDialog('대화방 삭제', '대화방 삭제', [
    element('p', 'dialog-text', `“${current.name}”의 메시지, 미전송 내용, 앱의 실행 기록과 컨텍스트를 지웁니다. 진행 중인 응답도 중지됩니다.`),
    element('p', 'dialog-text', 'PC의 작업 폴더와 문서 파일은 그대로 둡니다.'),
  ], async () => {
    await roomPost(current.id, 'delete');
    drafts.delete(current.id);
    if (activeId === current.id) composer.value = '';
  });
  $('dialog-confirm').classList.add('danger');
}

function openPCSettings() {
  const current = room();
  if (!current) return;
  const readonly = current.running;
  const modes = pcModels.map(model => {
    const select = element('select');
    select.replaceChildren(...Object.entries(accessOptions).map(([value, [label]]) => new Option(label, value)));
    select.value = current.access?.[model] || 'chat';
    select.disabled = readonly;
    const hint = element('p', 'permission-hint', accessOptions[select.value][1]);
    select.onchange = () => { hint.textContent = accessOptions[select.value][1]; };
    return { model, select, hint };
  });
  const directory = element('input');
  directory.value = current.workDir || '';
  directory.placeholder = '기본 작업 폴더 또는 E:\\문서 경로';
  directory.maxLength = 1024;
  directory.disabled = readonly;
  showDialog('이 대화방의 PC 권한', readonly ? '닫기' : '저장', [
    ...modes.flatMap(({ model, select, hint }) => [field(`${modelNames[model]} 권한`, select), hint]),
    field('작업 폴더', directory),
    ...(readonly ? [element('p', 'dialog-text', '응답을 중지하면 권한과 폴더를 변경할 수 있습니다.')] : []),
  ], async () => {
    if (readonly) return;
    await roomPost(current.id, 'access', {
      workDir: directory.value.trim(),
      access: Object.fromEntries(modes.map(({ model, select }) => [model, select.value])),
    });
  });
}

function openAutomatic() {
  const current = room();
  if (!current || current.running) return;
  if (current.models.length < 2) {
    alertUser('자동 대화를 하려면 AI를 두 명 이상 초대하세요.');
    openInvite();
    return;
  }
  warmRoom(current);
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem('ai-chat-auto') || '{}') || {}; } catch { /* Use defaults. */ }
  const topic = element('textarea');
  topic.maxLength = 10000;
  topic.value = composer.value || current.messages.findLast(msg => msg.role === 'user')?.text || '';
  topic.placeholder = '참가자가 따라야 할 주제나 지시를 입력하세요 (캡처를 붙여넣으면 이미지가 첨부됩니다)';
  const dialogImages = element('div', 'attachments in-dialog');
  dialogImages.id = 'dialog-attachments';
  attachmentStrip(dialogImages);
  const preset = element('select');
  preset.replaceChildren(...Object.entries(presetOptions).map(([value, [label]]) => new Option(label, value)));
  preset.value = presetOptions[saved.preset] ? saved.preset : 'critic';
  const presetHint = element('p', 'permission-hint', presetOptions[preset.value][1]);
  preset.onchange = () => { presetHint.textContent = presetOptions[preset.value][1]; };
  // Speaking order and roles. Two or three of the invited models can take part.
  const invited = models.filter(model => current.models.includes(model));
  const savedOrder = Array.isArray(saved.order) ? saved.order.filter(model => invited.includes(model)) : [];
  let order = savedOrder.length >= 2 ? [...new Set(savedOrder)] : invited.slice(0, 3);
  const cast = element('div', 'cast');
  const castHint = element('p', 'permission-hint');
  const rounds = element('select');
  const roundsValue = [1, 2, 3, 4, 5].includes(saved.rounds) ? saved.rounds : 2;
  const summarizer = element('select');
  let summarizerValue = saved.summarizer || 'auto';
  const roleName = index => presetRoles[preset.value]?.[order.length]?.[index] ||
    (preset.value === 'diverge' ? '발산 → 수렴' : preset.value === 'free' ? '자유 발언' : '검토자');
  const drawCast = () => {
    cast.replaceChildren(...Array.from({ length: Math.min(invited.length, 3) }, (_, slot) => {
      const row = element('div', 'cast-row');
      const select = element('select');
      select.setAttribute('aria-label', `${slot + 1}번째 발언자`);
      select.append(...invited.map(model => new Option(displayName(current, model), model)));
      // The third seat can stay empty, so a three-model room can still run a two-person discussion.
      if (slot === 2) select.append(new Option('참여 안 함', ''));
      select.value = order[slot] || '';
      select.onchange = () => {
        const next = [...order];
        const previous = next[slot];
        const chosen = select.value;
        const other = next.indexOf(chosen);
        if (!chosen) next.splice(slot, 1);
        else if (other >= 0) [next[slot], next[other]] = [chosen, previous];
        else if (previous) next[slot] = chosen;
        else next.push(chosen);
        order = next.filter(Boolean);
        drawCast();
      };
      const label = element('span', 'cast-role', order[slot] ? roleName(slot) : '—');
      row.append(element('span', 'cast-turn', String(slot + 1)), label, select);
      return row;
    }));
    castHint.textContent = `${order.length}명이 위 순서대로 돌아가며 답합니다.` +
      (order.includes('qwen') ? ' Qwen은 이 PC의 작은 모델이라 답변이 느리고 짧을 수 있습니다.' : '') +
      (order.includes('gemini') ? ' Gemini에는 이 토론의 지시와 다른 참가자 답변이 전달되며, 학습에 쓰일 수 있습니다.' : '');
    const kept = rounds.value ? Number(rounds.value) : roundsValue;
    rounds.replaceChildren(...[1, 2, 3, 4, 5].map(count => new Option(`${count}라운드 · 답변 ${count * order.length}개`, count)));
    rounds.value = String(kept);
    summarizer.replaceChildren(new Option('자동 (마지막 발언자가 아닌 GPT/Claude)', 'auto'),
      ...order.map(model => new Option(displayName(current, model), model)));
    summarizer.value = order.includes(summarizerValue) ? summarizerValue : 'auto';
  };
  summarizer.onchange = () => { summarizerValue = summarizer.value; };
  preset.addEventListener('change', drawCast);
  drawCast();
  const option = (label, checked, disabled = false) => {
    const input = element('input');
    input.type = 'checkbox';
    input.checked = checked && !disabled;
    input.disabled = disabled;
    const wrap = element('label', 'model-choice', label);
    wrap.append(input);
    return { input, wrap };
  };
  const summary = option('끝나면 결론 카드 만들기 (합의점 · 이견 · 추천안 · 다음 액션)', saved.summary !== false);
  const summarizerField = field('결론 카드 작성자', summarizer);
  const syncSummary = () => { summarizer.disabled = !summary.input.checked; };
  summary.input.onchange = syncSummary;
  syncSummary();
  const history = option('이 방의 이전 대화도 참고하기', false, !current.messages.some(msg => msg.text && msg.status === 'done'));
  const consensus = option('모든 참가자가 합의하면 일찍 종료', saved.consensus === true);
  showDialog('자동 대화', '시작', [
    element('p', 'dialog-text', '초대된 AI는 아래 지시와 화면에 공개된 답변을 바탕으로 차례대로 답합니다.'),
    field('주제', topic), dialogImages, field('토론 방식', preset), presetHint,
    field('발언 순서와 역할', cast), castHint, field('대화 길이', rounds),
    summary.wrap, summarizerField, history.wrap, consensus.wrap,
  ], async () => {
    if (order.length < 2) throw new Error('토론에는 두 명 이상이 필요합니다.');
    const choice = { preset: preset.value, rounds: Number(rounds.value), summary: summary.input.checked, consensus: consensus.input.checked,
      order: [...order], summarizer: summarizer.value };
    localStorage.setItem('ai-chat-auto', JSON.stringify(choice));
    const { order: participants, ...rest } = choice;
    if (!topic.value.trim() && !pendingImages().length) throw new Error('먼저 대화 주제를 입력하세요.');
    await roomPost(current.id, 'send', { target: 'auto', text: topic.value, history: history.input.checked, participants, images: outgoingImages(), ...rest });
    attached.delete(current.id);
    drawAttachments();
    if (activeId === current.id) { composer.value = ''; resizeComposer(); }
  });
}

// Ask the server to start the invited models' CLIs while the user is still typing.
const warmedAt = new Map();
function warmRoom(current) {
  if (!current?.models.length || current.running || current.deleting) return;
  if (Date.now() - (warmedAt.get(current.id) || 0) < 45000) return;
  warmedAt.set(current.id, Date.now());
  roomPost(current.id, 'warm').catch(() => {});
}

$('new-room').onclick = () => {
  const kind = element('select');
  kind.append(new Option('팀 채널 (부서 회의실)', 'team'), new Option('직원과 1:1 대화', 'direct'), new Option('빈 대화방 (직접 초대)', 'empty'));
  const team = element('select');
  team.append(...Object.entries(state.staff.teams).map(([id, item]) => new Option(item.name, id)));
  const teamHint = element('div', 'team-preview');
  const drawTeam = () => {
    const item = state.staff.teams[team.value];
    if (!item) { teamHint.replaceChildren(); return; }
    teamHint.replaceChildren(element('p', 'permission-hint', item.note), ...Object.entries(item.staff).map(([model, id]) => {
      const row = element('div', 'team-member');
      row.append(avatar(model), element('strong', '', `${staffRole(id).name} · ${staffRole(id).title}`), element('span', 'engine-tag', modelNames[model]));
      return row;
    }));
  };
  team.onchange = drawTeam;
  drawTeam();
  const job = staffSelect('pd');
  job.firstChild.remove();
  const engine = element('select');
  engine.append(...models.map(model => new Option(modelNames[model], model)));
  engine.value = 'claude';
  const duty = element('p', 'permission-hint');
  job.onchange = () => { duty.textContent = staffRole(job.value)?.duty || ''; };
  job.onchange();
  const input = element('input');
  input.maxLength = 50;
  const teamFields = [field('팀 채널', team), teamHint];
  const directFields = [field('직원 (직무)', job), duty, field('담당 AI', engine)];
  const nameField = field('대화방 이름', input);
  const sync = () => {
    for (const node of teamFields) node.hidden = kind.value !== 'team';
    for (const node of directFields) node.hidden = kind.value !== 'direct';
    input.required = kind.value === 'empty';
    input.placeholder = kind.value === 'empty' ? '예: 오늘의 아이디어' : '비워 두면 자동으로 이름을 붙입니다';
  };
  kind.onchange = sync;
  sync();
  showDialog('새 대화방', '만들기', [field('종류', kind), ...teamFields, ...directFields, nameField], async () => {
    const name = input.value.trim();
    let data;
    if (kind.value === 'team') data = { team: team.value, ...(name ? { name } : {}) };
    else if (kind.value === 'direct') {
      const role = staffRole(job.value);
      data = { name: name || `${role.name} ${role.title} 1:1`, models: [engine.value], staff: { [engine.value]: job.value } };
    } else data = { name };
    const result = await post('rooms', data);
    selectRoom(result.id);
  });
};

function openStudio() {
  const name = element('input');
  name.maxLength = 60;
  name.value = state.studio?.name || '';
  name.placeholder = '예: 별빛 스튜디오 · 퍼즐 어드벤처';
  const brief = element('textarea');
  brief.maxLength = 6000;
  brief.rows = 10;
  brief.value = state.studio?.brief || '';
  brief.placeholder = '장르, 핵심 재미, 타깃 유저, 플랫폼(iOS 먼저 → Android 포팅), 엔진, 현재 진행 단계, 정해진 결정 사항 등을 적어 두면 모든 직원이 참고합니다.';
  const roster = element('div', 'roster');
  for (const [dept, label] of Object.entries(state.staff.departments)) {
    roster.append(element('strong', 'roster-dept', label));
    for (const role of Object.values(state.staff.roles).filter(item => item.dept === dept)) {
      const row = element('div', 'roster-row');
      row.append(element('span', 'roster-name', `${role.name} · ${role.title}`), element('small', '', role.duty));
      roster.append(row);
    }
  }
  showDialog('스튜디오·프로젝트 정보', '저장', [
    element('p', 'dialog-text', '여기 적은 내용은 직무가 배정된 모든 직원(AI)이 답할 때 함께 받습니다.'),
    field('스튜디오 / 프로젝트 이름', name), field('프로젝트 소개 (공유 컨텍스트)', brief),
    field('직원 명단', roster),
  ], async () => {
    await post('studio', { name: name.value, brief: brief.value });
  });
}
$('studio').onclick = openStudio;
$('invite').onclick = openInvite;
$('pc-access').onclick = openPCSettings;
$('remove-room').onclick = () => openDelete(room());
$('automatic').onclick = openAutomatic;
$('qwen-effort').onchange = async () => {
  const current = room();
  if (!current) return;
  try { await roomPost(current.id, 'effort', { qwenEffort: $('qwen-effort').value }); }
  catch (error) { alertUser(error.message); render(); }
};
$('search').oninput = drawRooms;
$('back').onclick = () => workspace.classList.add('show-rooms');
$('toggle-usage').onclick = () => { usageOpen = !usageOpen; renderUsage(); };
$('close-usage').onclick = () => { usageOpen = false; renderUsage(); };
$('refresh-accounts').onclick = async () => {
  const button = $('refresh-accounts');
  button.disabled = true;
  button.setAttribute('aria-busy', 'true');
  try { applyAccounts((await post('accounts/refresh', {})).accounts); }
  catch (error) { alertUser(error.message); }
  finally { button.disabled = false; button.removeAttribute('aria-busy'); }
};
for (const button of document.querySelectorAll('[data-close]')) button.onclick = () => dialog.close();
dialog.addEventListener('close', () => {
  if (dialog.open) return;
  modal = undefined;
  $('dialog-body').replaceChildren();
  $('dialog-error').textContent = '';
  $('dialog-error').hidden = true;
});

$('dialog-form').onsubmit = async event => {
  event.preventDefault();
  const execute = modal;
  if (!execute) return;
  const confirm = $('dialog-confirm');
  confirm.disabled = true;
  $('dialog-error').hidden = true;
  try { await execute(); if (modal === execute && dialog.open) dialog.close(); }
  catch (error) {
    if (modal === execute && dialog.open) {
      $('dialog-error').textContent = error.message;
      $('dialog-error').hidden = false;
    } else {
      alertUser(error.message);
    }
  }
  finally { confirm.disabled = false; }
};

composer.oninput = () => {
  resizeComposer();
  if (composer.value.trim()) warmRoom(room());
};
$('export-room').onclick = () => { if (room()) exportMarkdown(room()); };
composer.onkeydown = event => {
  if (event.key === 'Enter' && !event.shiftKey && !event.isComposing && event.keyCode !== 229) {
    event.preventDefault();
    if (!$('send').disabled) $('composer').requestSubmit();
  }
};

$('composer').onsubmit = async event => {
  event.preventDefault();
  const current = room();
  const text = composer.value.trim();
  const images = outgoingImages();
  if (!current || busy || (!text && !images.length)) return;
  const mention = text.match(/^@(gpt|claude|qwen|gemini|클로드|클로두|코덱스|큐웬|큐원|쿠웬|퀜|제미나이|제미니)(?=\s|$)/i)?.[1].toLowerCase();
  // "@하늘", "@레벨디자이너", "@pd" pick the invited AI that holds that job in this room.
  const word = !mention && text.match(/^@(\S+)/)?.[1].toLowerCase();
  const staffTarget = word && current.models.find(model => {
    const role = staffOf(current, model);
    return role && [role.name, role.name.slice(1), role.title.replace(/\s+/g, ''), ...role.aliases]
      .some(alias => alias.toLowerCase() === word || word.startsWith(alias.toLowerCase()));
  });
  const target = staffTarget || (mention ? ({
    gpt: 'gpt', 코덱스: 'gpt', claude: 'claude', 클로드: 'claude', 클로두: 'claude',
    qwen: 'qwen', 큐웬: 'qwen', 큐원: 'qwen', 쿠웬: 'qwen', 퀜: 'qwen',
    gemini: 'gemini', 제미나이: 'gemini', 제미니: 'gemini',
  })[mention] : selectedTarget.value);
  busy = true;
  resizeComposer();
  try {
    if (current.running) await roomPost(current.id, 'stop');
    await roomPost(current.id, 'send', { text, target, ...(images.length ? { images } : {}) });
    attached.delete(current.id);
    drawAttachments();
    if (current.id === activeId && composer.value.trim() === text) composer.value = '';
    if (current.id !== activeId && drafts.get(current.id)?.trim() === text) drafts.delete(current.id);
  } catch (error) {
    alertUser(error.message);
  } finally {
    busy = false;
    resizeComposer();
  }
};

function setState(next) {
  const existing = new Set(next.rooms.map(item => item.id));
  for (const id of drafts.keys()) if (!existing.has(id)) drafts.delete(id);
  if (activeId && !existing.has(activeId)) {
    if (dialog.open) dialog.close();
    activeId = undefined;
    localStorage.removeItem('ai-chat-room');
    composer.value = '';
  }
  state = next;
  if (!room()) selectRoom(state.rooms[0]?.id);
  else render();
}

function applyAccounts(accounts) {
  state.accounts = accounts;
  renderUsage();
  if (dialog.open) {
    for (const select of dialog.querySelectorAll('[data-model-picker]')) {
      populateModelChoices(select, select.dataset.modelPicker, select.value);
    }
  }
}

setInterval(renderUsage, 30000);

const events = new EventSource('/api/events');
events.onopen = () => {
  $('connection').classList.add('online');
  $('connection').lastElementChild.textContent = '로컬 앱 연결됨';
};
events.onerror = () => {
  $('connection').classList.remove('online');
  $('connection').lastElementChild.textContent = '다시 연결 중';
};
events.addEventListener('state', event => setState(JSON.parse(event.data)));
events.addEventListener('accounts', event => applyAccounts(JSON.parse(event.data)));
events.addEventListener('notice', event => alertUser(JSON.parse(event.data).text));
events.addEventListener('delta', event => {
  const { roomId, id, text } = JSON.parse(event.data);
  const current = state.rooms.find(item => item.id === roomId);
  const msg = current?.messages.find(item => item.id === id);
  if (!msg) return;
  msg.text = text;
  const bubble = bubbleElements.get(id);
  if (roomId === activeId && bubble) {
    const follow = atBottom();
    paintBubble(bubble, msg);
    if (follow) scrollDown();
  }
});
render();

// Image attachments: paste a screenshot, drop files, or pick them with the clip button.
document.addEventListener('paste', event => {
  const files = [...(event.clipboardData?.files || [])].filter(file => file.type.startsWith('image/'));
  if (!files.length || !room()) return;
  if (!event.clipboardData.types.includes('text/plain')) event.preventDefault();
  addImages(files);
});
for (const zone of [$('composer-area'), dialog]) {
  zone.addEventListener('dragover', event => {
    if ([...(event.dataTransfer?.items || [])].some(item => item.kind === 'file')) {
      event.preventDefault();
      zone.classList.add('dropping');
    }
  });
  zone.addEventListener('dragleave', event => { if (!zone.contains(event.relatedTarget)) zone.classList.remove('dropping'); });
  zone.addEventListener('drop', event => {
    zone.classList.remove('dropping');
    if (!event.dataTransfer?.files.length) return;
    event.preventDefault();
    addImages(event.dataTransfer.files);
  });
}
$('attach').onclick = () => $('image-input').click();
$('image-input').onchange = async () => {
  await addImages($('image-input').files);
  $('image-input').value = '';
};
