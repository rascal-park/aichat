const icons = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4m0-12.8L17 7M7 17l-1.4 1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"/>',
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
  more: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/>',
  board: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 4v16M9 10h11"/>',
  bell: '<path d="M6 17V11a6 6 0 0 1 12 0v6l1.5 2h-15L6 17Zm4 4h4"/>',
  clear: '<path d="M4 7h16M7 7l1 12h8l1-12M10 4h4"/><path d="m10 11 4 5m0-5-4 5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>',
  retry: '<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15m0 5v-5h5"/>',
  reply: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 6 6v3"/>',
  download: '<path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/>',
  summary: '<path d="M6 4h12v16H6z"/><path d="M9 8h6m-6 4h6m-6 4h3"/>',
  gpt: '<path d="M12 3v5m0 8v5M3 12h5m8 0h5M5.6 5.6l3.3 3.3m6.2 6.2 3.3 3.3m0-12.8-3.3 3.3m-6.2 6.2-3.3 3.3"/><circle cx="12" cy="12" r="2"/>',
  agy: '<path d="M12 3 4.5 7.5v9L12 21l7.5-4.5v-9z"/><path d="M12 8.5v7M8.8 10.3 12 12l3.2-1.7"/>',
  claude: '<path d="m12 3 .8 5.5L17 5l-2 5.1 5.7-1.2-4.6 3.4 5 2.3-5.7.2 2.7 4.7-4.8-2.8-.1 5.3-2.1-5-3.2 4.5 1-5.3-5.2 1.8 3.9-3.9-5.4-1 5.5-1.4-4-3.8 5.1 2-1-5.3 3.3 4.3Z"/>',
};

const modelNames = { gpt: 'GPT', claude: 'Claude', qwen: 'Qwen', gemini: 'Gemini', agy: '안티그라비티' };
const geminiWarning = 'Gemini는 무료 계정이면 대화 내용이 구글 모델 학습에 쓰일 수 있습니다. 회사 작업에는 초대하지 마세요. 채팅 전용이며 PC 접근과 이미지는 주어지지 않습니다.';
// Only Claude and GPT staff the studio. Qwen and Gemini stay supported by the server but are hidden here.
const models = ['claude', 'gpt'];
const pcModels = ['gpt', 'claude'];
const accessOptions = {
  chat: ['PC 접근 끔', '채팅 메시지로만 답변합니다.'],
  ask: ['승인 요청', '도구가 추가 권한을 요청하면 명령과 경로를 보고 직접 승인합니다.'],
  auto: ['나 대신 승인', '지원되는 작업은 모델의 자동 검토가 판단합니다. 직접 승인이 필요한 요청은 여기에 표시합니다.'],
  full: ['전체 권한', '현재 PC 계정 권한으로 파일을 변경하거나 명령을 실행할 수 있습니다.'],
};
// Antigravity (agy) runs headless, so it cannot ask while it works. The mode is fixed when a request starts.
const agyAccessOptions = {
  chat: ['읽기만', '파일을 고치지 않고 답변만 합니다. 명령도 실행하지 않습니다.'],
  ask: ['파일 수정 · 명령은 승인', '파일은 바로 고치고, 터미널 명령은 아래 허용 목록에 있는 것만 실행합니다. 거부된 명령은 요청 카드에서 허용하고 다시 실행할 수 있습니다.'],
  auto: ['나 대신 승인', '안티그라비티의 자동 검토가 파일 수정과 명령을 판단합니다.'],
  full: ['전체 권한', '모든 도구를 묻지 않고 승인합니다. 신뢰하는 프로젝트에서만 쓰세요.'],
};
const $ = id => document.getElementById(id);
// The studio (staff.mjs): Claude holds the production jobs, the designers sit at the Antigravity desk.
const staffRole = id => state.staff?.roles?.[id] || state.staff?.roles?.[state.staff?.legacy?.[id]];
function staffOf(current, provider) {
  return staffRole(current?.staff?.[provider]);
}
function displayName(current, provider) {
  const role = staffOf(current, provider);
  return role ? `${modelNames[provider]} · ${role.title}` : modelNames[provider] || provider;
}
// Who does what. Shown when a room is created and in the studio dialog.
function roleTable(concept = 'game') {
  const table = element('div', 'role-table');
  const seats = state.staff?.concepts?.[concept]?.seats || {};
  for (const [seat, info] of Object.entries(seats)) {
    const card = element('div', `role-card ${seat}`);
    const head = element('div', 'role-head');
    head.append(avatar(seat), element('strong', '', info.label), element('span', 'staff-tag', seat === 'agy' ? (state.accounts?.agy?.ready ? '바로 대화 (agy 연결됨)' : state.accounts?.agy?.checked ? '디자인 데스크 (파일 주고받기)' : '연결 확인 중') : '채팅으로 바로 답변'));
    card.append(head);
    for (const id of info.roles) {
      const role = staffRole(id);
      if (!role) continue;
      const list = element('ul', 'role-areas');
      list.append(...role.areas.map(area => element('li', '', area)));
      card.append(element('div', 'role-job', `@${role.short} · ${role.title}`), list);
    }
    table.append(card);
  }
  const leadName = concept === 'si' ? 'PM' : '총괄 PD';
  table.append(element('p', 'permission-hint', `@개발, @디자이너처럼 직무를 지목하면 그 직무가 답합니다. 지목하지 않으면 ${leadName}가 받아서 필요하면 디자이너에게 요청서를 보냅니다. @모든 사용자(@회의)는 전체 회의입니다. 안티그라비티는 요청서 파일로 일을 받고, 저장한 답변이 채팅에 자동으로 나타납니다.`));
  return table;
}
// Native folder chooser on this PC, for the work folder fields.
function folderField(input) {
  const row = element('div', 'folder-row');
  const pick = actionButton('secondary', '찾아보기', null, async () => {
    pick.disabled = true;
    try {
      const { path } = await post('pick-folder', {});
      if (path) input.value = path;
    } catch (error) {
      alertUser(error.message);
    } finally { pick.disabled = false; }
  });
  row.append(input, pick);
  return row;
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
const maxImages = 20;
const maxImageBytes = 4.5 * 1024 * 1024;
const maxTotalImageBytes = 17 * 1024 * 1024;
const imageMimes = ['image/png', 'image/jpeg', 'image/gif', 'image/webp'];
const expanded = new Set();
let logOpen = false;
const clock = new Intl.DateTimeFormat('ko-KR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
let state = { rooms: [], accounts: {}, studio: {}, staff: { roles: {}, concepts: {}, legacy: {} }, commands: [] };
let activeId = localStorage.getItem('ai-chat-room');
let usageOpen = !matchMedia('(max-width: 820px)').matches;
let bubbleElements = new Map();
let modal;
let boardOpen = false;
let boardTab = 'tasks';
let boardSig = '';
let pinMode = false;
let gallery = { roomId: null, files: null, error: '', picked: new Set(), loading: false };
let notifyOn = localStorage.getItem('ai-chat-notify') === '1';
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
      const prepared = await prepareImage(file);
      const total = pending.reduce((sum, item) => sum + item.data.length * 0.75, 0) + prepared.data.length * 0.75;
      if (total > maxTotalImageBytes) throw new Error('이미지는 한 번에 합쳐서 17MB까지 첨부할 수 있습니다. 장수를 줄여서 나눠 보내세요.');
      pending.push(prepared);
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
  const needle = $('search').value.trim().toLocaleLowerCase();
  // Pinned rooms first; the search looks at the room name and at what was said in it.
  const matching = [...state.rooms].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.updatedAt - a.updatedAt)
    .filter(item => !needle || item.name.toLocaleLowerCase().includes(needle) ||
      item.messages.some(msg => msg.text && msg.role !== 'system' && msg.text.toLocaleLowerCase().includes(needle)));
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
    const title = element('strong', '', item.name);
    if (item.pinned) title.prepend(element('span', 'pin-mark', '📌'));
    const hit = needle && !item.name.toLocaleLowerCase().includes(needle) ? item.messages.findLast(msg => msg.text && msg.role !== 'system' && msg.text.toLocaleLowerCase().includes(needle)) : null;
    const hitText = hit && hit.text.replace(/\s+/g, ' ');
    info.append(title, element('small', '', hitText ? '…' + hitText.slice(Math.max(0, hitText.toLocaleLowerCase().indexOf(needle) - 12), hitText.toLocaleLowerCase().indexOf(needle) + 40) : plain?.trim() || '아직 메시지가 없어요'));
    node.append(symbol, info);
    node.onclick = () => selectRoom(item.id);
    return node;
  }));
  if (!matching.length && state.rooms.length) $('rooms').append(element('div', 'rooms-empty', '검색 결과가 없습니다.'));
}

// The designers (Antigravity) work in their own app, so there is no quota to read. Show the desk instead.
function deskUsageCard(current) {
  const requests = current.desk?.requests || [];
  const count = status => requests.filter(item => item.status === status).length;
  const card = element('section', 'usage-card');
  const head = element('div', 'usage-card-head');
  head.append(avatar('agy'), element('strong', '', '안티그라비티'));
  const agy = state.accounts?.agy;
  // Same layout as the other AI cards: name, this room's PC permission, then the quota rows.
  card.append(head, element('p', 'access-line', `이 방의 PC 권한: ${agyAccessOptions[current.access?.agy || 'ask'][0]}`));
  if (!agy?.ready) card.append(element('p', 'access-line', `작업 중 ${requests.filter(item => item.running).length}건 · 대기 ${count('pending')}건 · 답변 도착 ${count('done')}건`));
  // Pro plans have a five-hour and a weekly limit; show every one agy reports.
  // agy lists two model groups, each with its own limits: Gemini (Helium, Neon, Carbon...) and Claude/GPT.
  const hasOther = Boolean(agy?.limits?.other);
  const rows = [['fiveHour', hasOther ? 'Gemini · 5시간 한도' : '5시간 한도', agy?.limits], ['week', hasOther ? 'Gemini · 주간 한도' : '주간 한도', agy?.limits],
    ...(hasOther ? [['fiveHour', 'Claude·GPT · 5시간 한도', agy.limits.other], ['week', 'Claude·GPT · 주간 한도', agy.limits.other]] : [])];
  for (const [key, label, source] of rows) {
    const quota = source?.[key];
    if (!agy?.ready) continue;
    if (!Number.isFinite(quota?.remaining)) {
      const row = element('div', 'quota-row');
      const line = element('div', 'quota-line');
      line.append(element('span', '', label), element('strong', '', '확인 중'));
      row.append(line);
      card.append(row);
      continue;
    }
    const expired = quota.resetsAt != null && quota.resetsAt <= Date.now();
    const row = element('div', 'quota-row');
    const line = element('div', 'quota-line');
    line.append(element('span', '', label), element('strong', '', expired ? '갱신 필요' : `${number.format(Math.round(quota.remaining))}% 남음`));
    row.append(line);
    if (!expired) {
      const meter = element('meter', 'quota-meter');
      meter.max = 100; meter.value = quota.remaining; meter.low = 20; meter.high = 55; meter.optimum = 100;
      meter.setAttribute('aria-label', label + ' 남은 비율');
      row.append(meter);
      if (quota.resetsAt) row.append(element('small', 'quota-reset', `${resetFormat.format(quota.resetsAt)} 초기화`));
    }
    card.append(row);
  }
  if (!agy?.ready) card.append(element('p', 'unavailable-hint', agy?.checked ? `${agy.error || 'agy를 사용할 수 없습니다.'} 지금은 요청서 파일로 주고받습니다.` : 'agy 상태를 확인하는 중입니다.'));
  return card;
}

function renderUsage() {
  workspace.classList.toggle('usage-closed', !usageOpen);
  $('usage-panel').hidden = !usageOpen;
  $('toggle-usage').setAttribute('aria-expanded', usageOpen);
  if (!usageOpen) return;
  const here = room();
  // Concept rooms (studio, SI) are staffed by Claude and the Antigravity desk; GPT is not part of them.
  const shown = here?.studio ? models.filter(model => model === 'claude') : models;
  const desk = here?.studio && state.staff?.concepts?.[here.concept]?.seats?.agy ? deskUsageCard(here) : null;
  $('usage-cards').replaceChildren(...shown.map(model => {
    const account = state.accounts?.[model];
    const card = element('section', 'usage-card');
    const head = element('div', 'usage-card-head');
    head.append(avatar(model), element('strong', '', modelNames[model]));
    card.append(head);
    // What this AI may do on the PC in the current room ("나 대신 승인" and so on).
    if (here && pcModels.includes(model) && here.models.includes(model)) {
      const mode = accessOptions[here.access?.[model] || 'chat'];
      card.append(element('p', 'access-line', `이 방의 PC 권한: ${mode[0]}`));
    }
    if (account?.unavailable) {
      // This participant cannot answer on this PC. It is skipped in chats, not shown as an error.
      const missing = account.unavailable === 'missing';
      const how = {
        gpt: missing ? 'Codex CLI를 설치하세요.' : '터미널에서 codex login 실행',
        claude: missing ? 'Claude Code를 설치하세요.' : '터미널에서 claude auth login 실행',
        qwen: 'Ollama와 qwen3 모델을 설치하세요.',
        gemini: missing ? 'Gemini CLI를 설치하세요.' : '터미널에서 gemini 실행 후 로그인 설정',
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
  }), ...(desk ? [desk] : []));
}

function modelLabel(provider, id) {
  return state.accounts?.[provider]?.models?.find(model => model.id === id)?.label || id;
}

const reasoningOptions = { claude: ['low', 'medium', 'high', 'xhigh', 'max'], gpt: ['low', 'medium', 'high', 'xhigh'] };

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

// "@Claude", "@GPT", "@모든 사용자" and job tags are shown as highlighted chips.
function paintMentions(node, text) {
  const words = ['모든 사용자', '모든사용자', '모두', '전체', '회의', '팀', 'everyone', 'all', '안티그라비티', 'antigravity', 'agy', 'claude', '클로드', '클로두', 'gpt', 'codex', '코덱스', '지피티',
    ...Object.values(state.staff?.roles || {}).flatMap(role => [role.title.replace(/\s+/g, ''), role.short, ...role.aliases])]
    .sort((a, b) => b.length - a.length).map(word => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const parts = [];
  let last = 0;
  for (const match of text.matchAll(new RegExp(`@(?:${words.join('|')})`, 'gi'))) {
    parts.push(document.createTextNode(text.slice(last, match.index)), element('span', 'mention', match[0]));
    last = match.index + match[0].length;
  }
  parts.push(document.createTextNode(text.slice(last)));
  node.replaceChildren(...parts);
}

// Files an AI mentions (in `code` or as a plain absolute path) become links when they exist in the
// room's work folder. Click opens the file; the small folder button shows it in the file manager.
const fileCache = new Map();
const looksLikePath = text => text.length <= 260 && !/\s|:\/\//.test(text) &&
  (/^(?:~|\.{0,2})\/[\w.@+\-가-힣\/]+$/.test(text) || /^[\w.@+\-가-힣]+(?:\/[\w.@+\-가-힣]+)+\/?$/.test(text) || /^[\w@+\-가-힣]+\.[A-Za-z][A-Za-z0-9]{0,9}$/.test(text));
const cleanPath = text => text.trim().replace(/:\d+(?::\d+)?$/, '');
async function openFile(roomId, path, reveal) {
  try { await roomPost(roomId, 'open', { path, reveal }); }
  catch (error) { alertUser(error.message); }
}
// ---- Right-hand preview ----
let previewFile = null; // { roomId, rel, phone, nonce }
const previewKinds = { html: 'frame', htm: 'frame', svg: 'frame', png: 'frame', jpg: 'frame', jpeg: 'frame', gif: 'frame', webp: 'frame',
  md: 'markdown', txt: 'text', json: 'text', csv: 'text', css: 'text', js: 'text', yml: 'text', yaml: 'text' };
const previewKind = path => previewKinds[String(path).split('.').pop().toLowerCase()];
const previewUrl = (roomId, rel) => `/api/rooms/${roomId}/preview/${rel.split('/').map(encodeURIComponent).join('/')}`;

function openPreview(roomId, rel, compare) {
  previewFile = { roomId, rel, compare, phone: previewFile?.phone ?? /\.html?$/.test(rel), nonce: Date.now() };
  pinMode = false;
  renderPreview();
}
function closePreview() { previewFile = null; pinMode = false; renderPreview(); }
// Switching rooms closes the preview (it belongs to one room's folder).
function syncPreviewRoom() { if (previewFile && previewFile.roomId !== activeId) closePreview(); }

const previewFrames = () => [...$('preview-body').querySelectorAll('iframe')];
function sendPinMode() { for (const frame of previewFrames()) frame.contentWindow?.postMessage({ type: 'aichat-pin-mode', on: pinMode }, '*'); }

async function renderPreview() {
  workspace.classList.toggle('preview-open', !!previewFile);
  $('preview-panel').hidden = !previewFile;
  renderBoard();
  if (!previewFile) return;
  const { roomId, rel, phone, nonce, compare } = previewFile;
  $('preview-title').textContent = compare ? `${compare[0]}  ↔  ${compare[1]}` : rel;
  $('preview-title').title = compare ? compare.join(' ↔ ') : rel;
  $('preview-phone').setAttribute('aria-pressed', phone);
  $('preview-phone').hidden = !compare && previewKind(rel) !== 'frame';
  $('preview-pin').hidden = !compare && !/\.html?$/.test(rel);
  $('preview-pin').setAttribute('aria-pressed', pinMode);
  $('preview-back').hidden = !boardOpen;
  const body = $('preview-body');
  body.classList.toggle('phone', phone && !compare);
  body.classList.toggle('compare', !!compare);
  const kind = previewKind(rel);
  const url = previewUrl(roomId, rel);
  if (compare) {
    body.replaceChildren(...compare.map(name => {
      const frame = element('iframe');
      frame.title = name;
      frame.src = `${previewUrl(roomId, name)}?v=${nonce}`;
      frame.onload = sendPinMode;
      return frame;
    }));
    return;
  }
  if (kind === 'frame') {
    const frame = element('iframe');
    // The server answers with a CSP `sandbox` header, so the page has no origin of its own: it cannot read this
    // app's data or call its API, and it has no network access.
    frame.title = rel;
    frame.src = `${url}?v=${nonce}`;
    frame.onload = sendPinMode;
    body.replaceChildren(frame);
    return;
  }
  body.replaceChildren(element('p', 'preview-note', '불러오는 중…'));
  try {
    const response = await fetch(`${url}?v=${nonce}`);
    if (!response.ok) throw new Error((await response.json().catch(() => ({}))).error || '파일을 열 수 없습니다.');
    const text = (await response.text()).slice(0, 200000);
    if (!previewFile || previewFile.nonce !== nonce) return;
    if (kind === 'markdown') {
      const box = element('div', 'md');
      box.append(renderMarkdown(text));
      body.replaceChildren(box);
      linkifyFiles(box, roomId);
    } else body.replaceChildren(element('pre', '', text));
  } catch (error) {
    if (previewFile?.nonce === nonce) body.replaceChildren(element('p', 'preview-note', error.message));
  }
}

function fileLink(roomId, path, label, directory) {
  const anchor = element('a', 'file-link');
  anchor.href = '#';
  anchor.title = `${path}\n눌러서 열기`;
  anchor.append(element('span', 'file-name', label));
  anchor.onclick = event => {
    event.preventDefault();
    const rel = fileCache.get(`${roomId}\n${path}`)?.rel;
    if (rel && !directory && previewKind(rel)) openPreview(roomId, rel);
    else openFile(roomId, path, false);
  };
  const reveal = element('button', 'file-reveal', directory ? '열기' : '폴더');
  reveal.type = 'button';
  reveal.title = '파일 관리자에서 보기';
  reveal.onclick = event => { event.preventDefault(); event.stopPropagation(); openFile(roomId, path, true); };
  const wrap = element('span', 'file-chip');
  wrap.append(anchor, reveal);
  return wrap;
}
async function linkifyFiles(root, roomId) {
  if (!roomId) return;
  const targets = [];
  for (const code of root.querySelectorAll('code.md-inline-code')) {
    if (code.closest('a')) continue;
    const path = cleanPath(code.textContent);
    if (looksLikePath(path)) targets.push({ node: code, path });
  }
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const texts = [];
  while (walker.nextNode()) if (!walker.currentNode.parentElement.closest('a, code, pre, .file-chip')) texts.push(walker.currentNode);
  for (const node of texts) {
    for (const match of node.textContent.matchAll(/(?<![\w.\/~-])(?:~|\/(?:Users|Volumes|private|home|tmp|var))\/[^\s`'"<>()\[\]，。]+/g)) {
      const raw = match[0].replace(/[.,;:!?]+$/, '');
      if (looksLikePath(cleanPath(raw))) targets.push({ node, path: cleanPath(raw), text: raw, index: match.index });
    }
  }
  const missing = [...new Set(targets.map(item => item.path))].filter(path => !fileCache.has(`${roomId}\n${path}`));
  if (missing.length) {
    try {
      const { found } = await roomPost(roomId, 'files', { paths: missing });
      for (const path of missing) fileCache.set(`${roomId}\n${path}`, found[path] || null);
    } catch { return; }
    if (!root.isConnected) return;
  }
  // Replace from the end so earlier offsets in the same text node stay valid.
  for (const item of targets.reverse()) {
    const info = fileCache.get(`${roomId}\n${item.path}`);
    if (!info || !item.node.isConnected) continue;
    if (item.text == null) item.node.replaceWith(fileLink(roomId, item.path, item.node.textContent.trim(), info.directory));
    else {
      const full = item.node.textContent;
      const after = full.slice(item.index + item.text.length);
      item.node.textContent = full.slice(0, item.index);
      item.node.after(fileLink(roomId, item.path, item.text, info.directory), document.createTextNode(after));
    }
  }
}

function paintBubble(bubble, msg) {
  const fallback = { streaming: '응답 작성 중…', stopped: '응답을 중지했어요.', error: '응답을 받지 못했어요.' };
  bubble.classList.toggle('typing', msg.status === 'streaming' && !msg.text);
  if (msg.text && msg.role !== 'user') {
    bubble.replaceChildren(renderMarkdown(msg.text));
    if (msg.status !== 'streaming') linkifyFiles(bubble, activeId).catch(() => {});
  }
  else if (msg.text) paintMentions(bubble, msg.text);
  else bubble.textContent = fallback[msg.status] || '';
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
  return role ? `${modelNames[msg.role]} (${msg.meeting ? '전체 회의' : role.title})` : modelNames[msg.role];
}

function speakerTitle(msg) {
  if (msg.role === 'system') return '앱 안내';
  if (msg.kind === 'compact') return `대화 요약 메모 (${authorName(msg)})`;
  if (msg.role === 'user') return msg.to ? `대표 (나) → ${[].concat(msg.to).map(model => modelNames[model]).join('·')}` : '대표 (나)';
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
  if (msg.role === 'system' || msg.status === 'streaming') return null;
  const bar = element('div', 'msg-actions');
  const add = (icon, label, action) => {
    const button = actionButton('msg-action', label, icon, action);
    button.title = label;
    bar.append(button);
    return button;
  };
  if (msg.text && msg.role !== 'user' && msg.kind !== 'compact') {
    add('reply', '답장', () => addReply(current, [msg]));
    // Several answers to one question: reply to all of them at once.
    const group = answerGroup(current, msg);
    if (group.length > 1) add('reply', `모두에게 답장 (${group.length})`, () => addReply(current, group));
  }
  if (msg.text) add('copy', '복사', () => copyText(msg.text));
  if (msg.text && msg.kind !== 'compact') add('summary', '결정으로 기록', () => openDecision(current, msg.text));
  // A reply cut off by closing the app can be continued.
  if (msg.interrupted && msg.status === 'stopped' && current.messages.at(-1) === msg && !current.running && msg.role !== 'user') {
    add('retry', '이어서 하기', async () => {
      const tag = current.studio ? (msg.role === 'agy' ? '@디자이너 ' : '@claude ') : `@${modelNames[msg.role]} `;
      try { await roomPost(current.id, 'send', { text: `${tag}앱이 꺼져서 답변이 중간에 끊겼습니다. 하던 작업을 처음부터 다시 하지 말고 이어서 마무리해 주세요.` }); }
      catch (error) { alertUser(error.message); }
    }).classList.add('resume');
  }
  if (msg.role === 'user') return bar.childElementCount ? bar : null;
  if (current.messages.at(-1) === msg && !current.running && current.models.includes(msg.role) && msg.kind !== 'compact') {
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
  const compact = msg.kind === 'compact';
  const card = element('article', `summary-card${compact ? ' compact-card' : ''}`);
  const head = element('div', 'summary-head');
  const badge = element('span', 'summary-icon');
  badge.innerHTML = iconMarkup('summary');
  head.append(badge, element('strong', '', compact ? '대화 요약 메모 (/compact)' : '결론 카드'),
    element('span', 'summary-by', `${authorName(msg)} ${compact ? '작성' : '정리'}${msg.model ? ` · ${modelLabel(msg.role, msg.model)}` : ''}`));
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

// A work request handed to the designers (the Antigravity seat) through files in the project folder.
function drawDeskCard(msg, current) {
  const request = current.desk?.requests?.find(item => item.id === msg.deskId);
  const card = element('article', `system-note desk-card ${request?.status || ''}`);
  const waiting = request?.running ? '안티그라비티가 작업 중입니다 · 끝나면 여기에 자동으로 나타납니다'
    : request?.error ? `자동 실행 실패: ${request.error} · 아래 방법으로 직접 전달할 수 있습니다`
    : '답변 대기 중 · 안티그라비티가 처리해 답변 파일을 저장하면 여기에 자동으로 나타납니다';
  const status = { pending: waiting, done: request?.how?.startsWith('agy') ? '안티그라비티가 직접 답변했습니다' : '답변이 도착했습니다', cancelled: '취소했습니다' }[request?.status] || '';
  card.append(element('strong', '', `요청서 #${msg.deskId} · ${msg.text}`), element('div', 'desk-status', status));
  if (request?.denied?.length && !request.running) {
    card.append(element('div', 'desk-status', request.status === 'done'
      ? '일부 명령이 허용되지 않아 실행되지 못했습니다. 허용하면 같은 요청을 다시 실행합니다.'
      : '허용되지 않은 명령 때문에 멈췄습니다.'));
    const list = element('ul', 'denied-list');
    for (const command of request.denied) {
      const item = element('li');
      item.append(element('code', '', command));
      list.append(item);
    }
    card.append(list);
    if ((current.access?.agy || 'ask') === 'ask') {
      const bar = element('div', 'desk-actions');
      bar.append(actionButton('primary', '허용하고 다시 실행', null, async () => {
        try { await roomPost(current.id, 'desk', { id: request.id, allow: true }); }
        catch (error) { alertUser(error.message); }
      }));
      card.append(bar);
    } else card.append(element('div', 'desk-status', 'PC 권한에서 안티그라비티를 "파일 수정 · 명령은 승인"으로 두면 여기서 허용할 수 있습니다.'));
  }
  if (request?.status === 'pending') {
    const bar = element('div', 'desk-actions');
    bar.append(
      ...(request.running ? [] : [actionButton('secondary', '안티그라비티에 보낼 문장 복사', 'copy', () => copyText(request.prompt)),
      actionButton('secondary', '요청서 열기', null, () => openFile(current.id, request.file, false)),
      actionButton('secondary', '폴더', null, () => openFile(current.id, request.file, true))]),
      ...(request.running ? [] : [actionButton('secondary', '답변 직접 붙여넣기', null, () => {
        const text = element('textarea');
        text.rows = 10;
        text.placeholder = '안티그라비티 채팅의 답변을 붙여 넣으세요';
        showDialog(`요청서 #${request.id} 답변 붙여넣기`, '채팅에 올리기', [field('안티그라비티의 답변', text)], async () => {
          await roomPost(current.id, 'desk', { id: request.id, text: text.value });
        });
      })]),
      actionButton('secondary', '취소', null, async () => {
        try { await roomPost(current.id, 'desk', { id: request.id, cancel: true }); }
        catch (error) { alertUser(error.message); }
      }));
    card.append(bar);
  }
  return card;
}

// Commands agy was refused in a reply, with a button to allow them and let it carry on.
function drawDenied(current, msg) {
  const box = element('div', 'denied-box');
  box.append(element('p', 'desk-status', '허용되지 않은 명령이 있어 일부 작업을 못 했습니다.'));
  const list = element('ul', 'denied-list');
  for (const command of msg.denied) {
    const item = element('li');
    item.append(element('code', '', command));
    list.append(item);
  }
  box.append(list);
  if ((current.access?.agy || 'ask') === 'ask') {
    const bar = element('div', 'desk-actions');
    bar.append(actionButton('primary', '허용하고 이어서 하기', null, async () => {
      try { await roomPost(current.id, 'agyallow', { id: msg.id }); }
      catch (error) { alertUser(error.message); }
    }));
    box.append(bar);
  } else box.append(element('p', 'desk-status', 'PC 권한에서 안티그라비티를 "파일 수정 · 명령은 승인"으로 두면 여기서 허용할 수 있습니다.'));
  return box;
}

function drawMessage(msg, current) {
  if (msg.kind === 'desk') return drawDeskCard(msg, current);
  if (msg.role === 'system') {
    const note = element('article', 'system-note md');
    note.append(renderMarkdown(msg.text));
    return note;
  }
  if (msg.kind === 'summary' || msg.kind === 'compact') return drawSummary(current, msg);
  const mine = msg.role === 'user';
  const row = element('article', `message-row ${mine ? 'mine' : ''}`);
  if (!mine) row.append(avatar(msg.role));
  const content = element('div', 'message-content');
  if (mine && msg.to) content.append(element('span', 'to-tag', `→ ${[].concat(msg.to).map(model => modelNames[model]).join('·')}에게`));
  if (!mine) {
    const role = staffRole(msg.staff);
    const name = element('span', 'model-name', modelNames[msg.role]);
    if (role) name.append(element('span', 'staff-tag', msg.meeting ? '전체 회의' : role.title));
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
  const split = mine ? splitReply(msg.text) : null;
  if (split?.quotes.length) content.append(...split.quotes.map(quote => element('div', 'reply-quote', quote)));
  paintBubble(bubble, split ? { ...msg, text: split.body } : msg);
  if (mine && !split?.body && msg.images?.length) bubble.hidden = true;
  bubbleElements.set(msg.id, bubble);
  const stamp = element('time', 'msg-time', time.format(msg.createdAt));
  stamp.dateTime = new Date(msg.createdAt).toISOString();
  line.append(bubble, stamp);
  content.append(line);
  messageMeta(msg, content);
  if (msg.files?.length && msg.status !== 'streaming') content.append(drawMadeFiles(current, msg));
  if (msg.role === 'agy' && msg.denied?.length) content.append(drawDenied(current, msg));
  const actions = messageActions(current, msg);
  if (actions) content.append(actions);
  row.append(content);
  return row;
}

const revealed = new Set();

function drawTimeline(current) {
  bubbleElements = new Map();
  let messages = (current?.messages || []).filter(msg => msg.kind !== 'compact');
  // "화면 지우기" only hides what is above the marker. The AIs keep seeing everything.
  const marker = current?.viewFrom ? messages.findIndex(msg => msg.id === current.viewFrom) : -1;
  let divider = null;
  if (marker >= 0) {
    const hidden = messages.slice(0, marker + 1).filter(msg => msg.role !== 'system').length;
    const open = revealed.has(current.id);
    if (hidden) {
      const toggle = element('button', 'secondary clear-divider', open ? '여기까지 지운 화면 · 다시 숨기기' : `지운 이전 대화 ${hidden}개 보기`);
      toggle.type = 'button';
      toggle.onclick = () => { open ? revealed.delete(current.id) : revealed.add(current.id); drawTimeline(room()); };
      divider = toggle;
    }
    if (!open) messages = messages.slice(marker + 1);
  }
  if (!messages.length) {
    const empty = element('div', 'empty-state');
    const decoration = element('div', 'empty-illustration');
    decoration.innerHTML = iconMarkup('brand');
    empty.append(decoration, element('h2', '', current?.studio ? '대표님의 지시를 기다리고 있어요' : '대화를 시작해 보세요'),
      element('p', '', current?.models.length ?
        (current.studio ? (current.concept === 'si' ? '아래에 요청을 입력하면 PM이 받습니다. @PL · @기획 · @개발 · @퍼블 · @디자인처럼 직무를 지목하거나 @회의로 모두의 의견을 들을 수 있어요.' : '아래에 요청을 입력하면 총괄 PD가 받습니다. @개발 · @기획 · @레벨 · @음향 · @작곡 · @효과음 · @디자이너 · @픽셀처럼 직무를 지목하거나 @회의로 모두의 의견을 들을 수 있어요.') : '아래에 질문이나 함께 이야기하고 싶은 주제를 입력하세요.') :
        'GPT, Claude, Qwen, Gemini 중 대화에 참여할 AI를 초대하세요.'));
    if (current?.studio) empty.append(roleTable(current.concept));
    if (current && !current.models.length) empty.append(actionButton('primary', '참가자 초대', 'invite', openInvite));
    timeline.replaceChildren(...(divider ? [divider] : []), empty);
    return;
  }
  let previousDay = '';
  const nodes = divider && !revealed.has(current.id) ? [divider] : [];
  for (const msg of messages) {
    const day = date.format(msg.createdAt);
    if (day !== previousDay) nodes.push(element('div', 'day-marker', day));
    previousDay = day;
    nodes.push(drawMessage(msg, current));
    if (divider && revealed.has(current.id) && msg.id === current.viewFrom) nodes.push(divider);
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

let activityTimer;
function drawActivity(current) {
  const progress = current?.progress;
  const activity = $('activity');
  drawLog(current);
  activity.hidden = !current?.running;
  if (!current?.running) { clearInterval(activityTimer); return; }
  const working = progress?.parallel;
  const label = stopping || current.deleting ? '응답 중지 중…' : working ?
    `${working.map(model => displayName(current, model)).join(' · ') || '마무리'} 동시 작업 중${current.approvals?.length ? ' · 승인 대기' : progress.tool ? ` · ${progress.tool}` : ''}` : progress ?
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
  const toggle = element('button', 'activity-toggle');
  // The elapsed time keeps counting so a long reply does not look frozen.
  const paintToggle = () => {
    const seconds = current.startedAt ? Math.max(0, Math.round((Date.now() - current.startedAt) / 1000)) : 0;
    toggle.textContent = `${logOpen ? '▾' : '▸'} ${label}${current.startedAt ? ` · ${seconds >= 60 ? `${Math.floor(seconds / 60)}분 ` : ''}${seconds % 60}초` : ''}`;
  };
  paintToggle();
  clearInterval(activityTimer);
  activityTimer = setInterval(() => { if (toggle.isConnected) paintToggle(); else clearInterval(activityTimer); }, 1000);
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
      if (scope === 'full' && !confirm(`${modelNames[request.speaker]}의 PC 권한을 '전체 권한'으로 올립니다.\n현재 PC 계정 권한으로 승인 없이 파일을 바꾸고 명령을 실행할 수 있게 됩니다. 계속할까요?`)) return;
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
  $('invite').disabled = !current;
  $('pc-access').disabled = !current || current.deleting;
  $('remove-room').disabled = !current || current.deleting;
  $('clear-screen').disabled = !current?.messages.length;
  $('export-room').disabled = !current?.messages.some(msg => msg.text);
  $('pc-access').classList.toggle('enabled', !!current && pcModels.some(model => (current.access?.[model] || 'chat') !== 'chat'));
  composer.disabled = !current;
  $('members').replaceChildren(...(current ? [element('span', 'member', '대표 (나)'),
    ...current.models.map(model => {
      const id = current.modelIds?.[model];
      const role = staffOf(current, model);
      const level = current.effort?.[model];
      const engine = (id ? `${modelNames[model]} · ${modelLabel(model, id)}` : modelNames[model]) + (level ? ` · ${level}` : '');
      const chip = element('span', `member ${model}`, role ? `${engine} · ${role.title}` : engine);
      if (role) chip.title = role.areas.join('\n');
      return chip;
    }), ...(current.studio && state.staff?.concepts?.[current.concept]?.seats?.agy ? [Object.assign(element('span', 'member agy', state.accounts?.agy?.ready ? '안티그라비티 · 디자이너' : state.accounts?.agy?.checked ? '안티그라비티 · 디자인 데스크' : '안티그라비티 · 연결 확인 중'), { title: state.staff.concepts[current.concept].seats.agy.roles.map(id => staffRole(id)?.title).join(', ') })] : [])] : []));
  const previous = selectedTarget.value;
  selectedTarget.replaceChildren(new Option(current?.models.length ? '참가자 전체' : '참가자 없음', ''),
    ...(current?.models || []).map(model => new Option(displayName(current, model), model)));
  selectedTarget.value = current?.models.includes(previous) ? previous : '';
  selectedTarget.disabled = !current?.models.length;
  $('flow-wrap').hidden = (current?.models.length || 0) < 2;
  $('effort-wrap').hidden = !current?.models.includes('qwen');
  $('qwen-effort').value = current?.qwenEffort || 'fast';
  composer.placeholder = current?.running ? '작업 중인 AI에게 보내면 그 응답을 멈추고, 끝난 AI에게만 보내면 따로 시작합니다' : '메시지 입력 · @로 AI 지목 · /로 명령어';
  drawReplyBar(current);
  drawActivity(current);
  drawApprovals(current);
  drawAttachments();
  drawTimeline(current);
  renderUsage();
  syncPreviewRoom();
  renderBoard();
  renderTrash();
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
  if (!current) return;
  const checks = models.filter(model => !current.studio || model === 'claude').map(model => {
    const label = element('label', 'model-choice');
    const input = element('input');
    input.type = 'checkbox';
    input.value = model;
    input.checked = current.models.includes(model);
    label.append(avatar(model), element('strong', '', modelNames[model]), input);
    const select = element('select');
    select.dataset.modelPicker = model;
    populateModelChoices(select, model, current.modelIds?.[model]);
    const level = reasoningOptions[model] ? element('select') : null;
    if (level) {
      level.dataset.effortPicker = model;
      level.replaceChildren(new Option('기본값', ''), ...reasoningOptions[model].map(item => new Option(item, item)));
      level.value = current.effort?.[model] || '';
    }
    return { model, label, input, select, level };
  });
  // Studio rooms: the designer seat (Antigravity) is always in the room; only its model and effort are chosen here.
  const agyReady = current.studio && state.accounts?.agy?.ready;
  const agyModel = element('select');
  agyModel.replaceChildren(new Option('자동 선택', ''), ...(state.accounts?.agy?.models || []).map(item => new Option(item.label, item.id)));
  if (current.agyModel && ![...agyModel.options].some(option => option.value === current.agyModel)) agyModel.append(new Option(current.agyModel, current.agyModel));
  agyModel.value = current.agyModel || '';
  const agyLevel = element('select');
  agyLevel.replaceChildren(new Option('기본값', ''), ...['none', 'low', 'medium', 'high', 'xhigh', 'max'].map(item => new Option(item, item)));
  agyLevel.value = current.agyEffort || '';
  const agySection = agyReady ? [
    Object.assign(element('div', 'model-choice'), { }),
    field('안티그라비티 모델', agyModel),
    field('안티그라비티 추론 강도 (낮을수록 빠르고 한도를 덜 씁니다)', agyLevel),
  ] : [];
  if (agyReady) agySection[0].append(avatar('agy'), element('strong', '', '안티그라비티'), element('small', '', '디자이너 · 항상 참여'));
  showDialog('참가자·모델·추론 강도', '저장', [...checks.flatMap(({ model, label, select, level }) => [
    label, field(`${modelNames[model]} 모델`, select),
    ...(level ? [field(`${modelNames[model]} 추론 강도 (낮을수록 빠르고 토큰이 적게 듭니다)`, level)] : []),
    ...(model === 'gemini' ? [element('p', 'gemini-warning', geminiWarning)] : []),
  ]), ...agySection], async () => {
    await roomPost(current.id, 'models', {
      models: checks.filter(check => check.input.checked).map(check => check.model),
      modelIds: Object.fromEntries(checks.map(check => [check.model, check.select.value])),
      efforts: Object.fromEntries(checks.filter(check => check.level).map(check => [check.model, check.level.value])),
      ...(agyReady ? { agyModel: agyModel.value, agyEffort: agyLevel.value } : {}),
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
  const hasAgy = !!(current.studio && state.staff?.concepts?.[current.concept]?.seats?.agy);
  const agySelect = element('select');
  const agyHint = element('p', 'permission-hint');
  const agyAllow = element('textarea');
  const agyBrowser = Object.assign(element('input'), { type: 'checkbox', checked: Boolean(current.agyBrowser), disabled: readonly });
  const agyBrowserField = element('label', 'check-field');
  agyBrowserField.append(agyBrowser, element('span', '', '안티그라비티가 내 Chrome 화면을 제어해도 됨 (구글 플로우 같은 웹 작업)'));
  const agyBrowserHint = element('p', 'permission-hint', '안티그라비티가 브라우저 에이전트로 페이지를 열고 클릭·입력·파일 첨부를 합니다. 먼저 Chrome에서 chrome://inspect/#remote-debugging 을 열어 원격 디버깅을 켜 두세요. 로그인과 비밀번호, 보안 문자는 직접 하셔야 하고, 생성 버튼은 대표님이 시킬 때만 누릅니다. 읽기 전용(대화만) 권한에서는 쓸 수 없습니다.');
  if (hasAgy) {
    agySelect.replaceChildren(...Object.entries(agyAccessOptions).map(([value, [label]]) => new Option(label, value)));
    agySelect.value = current.access?.agy || 'ask';
    agySelect.disabled = readonly;
    const paint = () => { agyHint.textContent = agyAccessOptions[agySelect.value][1]; agyAllow.disabled = readonly || agySelect.value !== 'ask'; };
    agySelect.onchange = paint;
    agyAllow.rows = 3;
    agyAllow.placeholder = '허용할 터미널 명령을 한 줄에 하나씩 (예: npm run build)';
    agyAllow.value = (current.agyAllow || []).join('\n');
    paint();
  }
  const directory = element('input');
  directory.value = current.workDir || '';
  directory.placeholder = '이 방 전용 폴더 또는 /Users/이름/Documents/내게임';
  directory.maxLength = 1024;
  directory.disabled = readonly;
  showDialog('이 대화방의 PC 권한', readonly ? '닫기' : '저장', [
    ...modes.filter(({ model }) => !current.studio || current.models.includes(model)).flatMap(({ model, select, hint }) => [field(`${modelNames[model]} 권한`, select), hint]),
    ...(hasAgy ? [field('안티그라비티 권한', agySelect), agyHint, field('안티그라비티가 실행해도 되는 명령', agyAllow), agyBrowserField, agyBrowserHint] : []),
    field('작업 폴더', folderField(directory)),
    ...(readonly ? [element('p', 'dialog-text', '응답을 중지하면 권한과 폴더를 변경할 수 있습니다.')] : []),
  ], async () => {
    if (readonly) return;
    await roomPost(current.id, 'access', {
      workDir: directory.value.trim(),
      access: { ...Object.fromEntries(modes.map(({ model, select }) => [model, select.value])), ...(hasAgy ? { agy: agySelect.value } : {}) },
      ...(hasAgy ? { agyAllow: agyAllow.value.split('\n').map(line => line.trim()).filter(Boolean), agyBrowser: agyBrowser.checked } : {}),
    });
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
  const input = element('input');
  input.required = true;
  input.maxLength = 50;
  input.placeholder = '예: 퍼즐 게임 개발';
  const folder = element('input');
  folder.maxLength = 1024;
  folder.placeholder = '/Users/이름/Documents/내게임';
  const access = element('select');
  access.replaceChildren(...Object.entries(accessOptions).map(([value, [label]]) => new Option(label, value)));
  access.value = 'ask';
  const accessHint = element('p', 'permission-hint', accessOptions.ask[1]);
  access.onchange = () => { accessHint.textContent = accessOptions[access.value][1]; };
  // The room's concept: who is on the team. General rooms keep the free chat of the app.
  const concept = element('select');
  concept.replaceChildren(new Option('게임 개발 스튜디오', 'game'), new Option('SI 업체', 'si'), new Option('일반 대화 (역할 없음)', 'general'));
  const table = element('div');
  const drawTable = () => table.replaceChildren(...(concept.value === 'general' ? [] : [roleTable(concept.value)]));
  concept.onchange = () => {
    drawTable();
    input.placeholder = concept.value === 'si' ? '예: OO사 쇼핑몰 구축' : '예: 퍼즐 게임 개발';
  };
  drawTable();
  showDialog('새 대화방', '만들기', [
    field('대화방 이름', input),
    field('컨셉', concept),
    field('작업 폴더 (프로젝트)', folderField(folder)),
    field('Claude의 PC 권한', access), accessHint,
    table,
  ], async () => {
    const result = await post('rooms', { name: input.value, concept: concept.value, workDir: folder.value.trim(),
      ...(folder.value.trim() ? { access: access.value } : {}) });
    selectRoom(result.id);
  });
};

function openStudio() {
  const name = element('input');
  name.maxLength = 60;
  name.value = state.studio?.name || '';
  name.placeholder = '예: 별빛 퍼즐 (iOS 먼저, Android 포팅 예정)';
  const brief = element('textarea');
  brief.maxLength = 6000;
  brief.rows = 8;
  brief.value = state.studio?.brief || '';
  brief.placeholder = '게임이면 장르·핵심 재미·타깃·엔진, SI면 고객사·범위·일정·기술 스택, 그리고 현재 진행 단계와 정해진 결정 사항을 적어 두면 항상 참고합니다.';
  showDialog('프로젝트 정보와 역할', '저장', [
    element('p', 'dialog-text', '여기 적은 내용은 스튜디오·SI 방의 Claude가 답할 때와 디자이너 요청서에 함께 들어갑니다.'),
    field('프로젝트 이름', name), field('프로젝트 소개 (공유 컨텍스트)', brief),
    field('역할 분담', roleTable(room()?.concept || 'game')),
  ], async () => {
    await post('studio', { name: name.value, brief: brief.value });
  });
}
$('studio').onclick = openStudio;
$('invite').onclick = openInvite;
$('pc-access').onclick = openPCSettings;
$('remove-room').onclick = () => openDelete(room());
$('qwen-effort').onchange = async () => {
  const current = room();
  if (!current) return;
  try { await roomPost(current.id, 'effort', { qwenEffort: $('qwen-effort').value }); }
  catch (error) { alertUser(error.message); render(); }
};
$('search').oninput = drawRooms;
$('back').onclick = () => workspace.classList.add('show-rooms');
// Dark is the default; the choice is kept in this browser.
function paintTheme() {
  const dark = document.documentElement.dataset.theme !== 'light';
  const button = $('toggle-theme');
  const label = dark ? '라이트 모드로 전환' : '다크 모드로 전환';
  button.innerHTML = `${iconMarkup(dark ? 'sun' : 'moon')}<span>${label}</span>`;
  button.setAttribute('aria-label', label);
  button.title = label;
}
$('toggle-theme').onclick = () => {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('aichat-theme', next); } catch { /* The choice just is not kept. */ }
  paintTheme();
};
paintTheme();
$('toggle-usage').onclick = () => { usageOpen = !usageOpen; renderUsage(); };
$('close-usage').onclick = () => { usageOpen = false; renderUsage(); };
$('preview-close').onclick = closePreview;
$('preview-reload').onclick = () => { if (previewFile) { previewFile.nonce = Date.now(); renderPreview(); } };
$('preview-phone').onclick = () => { if (previewFile) { previewFile.phone = !previewFile.phone; renderPreview(); } };
$('preview-open').onclick = () => previewFile && openFile(previewFile.roomId, previewFile.rel, false);
$('preview-folder').onclick = () => previewFile && openFile(previewFile.roomId, previewFile.rel, true);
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
$('clear-screen').onclick = async () => {
  if (!room()) return;
  try { await roomPost(room().id, 'send', { text: '/cls' }); } catch (error) { alertUser(error.message); }
};
$('export-room').onclick = () => { if (room()) exportMarkdown(room()); };
// Menu above the input: slash commands, and @ tags of the participants (Teams style).
const menu = $('command-menu');
let menuItems = [];
let menuIndex = 0;
function commandEntries() {
  const current = room();
  const invited = current?.models.filter(model => models.includes(model)) || [];
  return (state.commands || []).flatMap(command => {
    const base = { kind: 'command', text: `/${command.name}`, desc: command.desc, args: command.args };
    if (!command.target || !(invited.length || current?.studio)) return [base];
    const seats = [...invited.map(model => ({ id: model, name: modelNames[model] })),
      ...(current?.studio && state.accounts?.agy?.ready ? [{ id: 'agy', name: '안티그라비티' }] : [])];
    return [base, ...seats.map(seat => ({ kind: 'command', text: `/${command.name} ${seat.id}`, desc: `${seat.name}만: ${command.desc}`, args: command.args }))];
  });
}
const mentionAlias = { claude: ['클로드', '클로두'], gpt: ['codex', '코덱스', '지피티'] };
function mentionEntries() {
  const current = room();
  if (current?.studio) {
    const items = [{ kind: 'mention', text: '@회의', desc: '전체 회의: 모든 직무가 의견을 냅니다 (디자이너 직무도 바로 대화로 참여합니다)',
      keys: ['회의', '모든사용자', '모두', '전체', 'all', 'everyone', '팀'] }];
    for (const [seat, info] of Object.entries(state.staff?.concepts?.[current.concept]?.seats || {})) {
      for (const id of info.roles) {
        const role = staffRole(id);
        if (!role) continue;
        items.push({ kind: 'mention', text: `@${role.title.replace(/\s+/g, '')}`,
          desc: `${info.label} · ${role.areas[0]}`, keys: [role.short, role.title.replace(/\s+/g, ''), ...role.aliases, seat === 'agy' ? '안티그라비티' : 'claude'].map(key => key.toLowerCase()) });
      }
    }
    return items;
  }
  const invited = current?.models.filter(model => models.includes(model)) || [];
  const items = invited.length > 1 ? [{ kind: 'mention', text: '@모든 사용자', desc: '방의 모든 AI에게 묻습니다',
    keys: ['모든사용자', '모두', '전체', 'all', 'everyone'] }] : [];
  for (const model of invited) {
    const role = staffOf(current, model);
    items.push({ kind: 'mention', text: `@${modelNames[model]}`, model,
      desc: `${role ? role.title + ' · ' : ''}이 AI에게 묻습니다 (다른 AI도 대화를 봅니다)`,
      keys: [model, ...(mentionAlias[model] || []), ...(role ? [role.short, role.title.replace(/\s+/g, ''), ...role.aliases] : [])].map(key => key.toLowerCase()) });
  }
  return items;
}
function slashItems(value) {
  const typed = value.trimStart().toLowerCase();
  const aliases = Object.fromEntries((state.commands || []).flatMap(command => command.aliases.map(alias => [`/${alias}`, `/${command.name}`])));
  const alias = Object.keys(aliases).find(key => typed === key || typed.startsWith(key + ' '));
  const query = (alias ? aliases[alias] + typed.slice(alias.length) : typed).trimEnd();
  return commandEntries().filter(item => item.text.startsWith(query));
}
function mentionItems() {
  const caret = composer.selectionStart ?? composer.value.length;
  const match = composer.value.slice(0, caret).match(/(^|\s)@([^\s@]*)$/);
  if (!match) return [];
  const query = match[2].toLowerCase();
  return mentionEntries().filter(item => !query || item.keys.some(key => key.includes(query)))
    .map(item => ({ ...item, start: caret - match[2].length - 1, end: caret }));
}
function closeMenu() { menu.hidden = true; menuItems = []; }
function drawMenu() {
  if (!room()) return closeMenu();
  const value = composer.value;
  menuItems = value.startsWith('/') && !value.includes('\n') ? slashItems(value) : [];
  if (!menuItems.length) menuItems = mentionItems();
  if (!menuItems.length) return closeMenu();
  menuIndex = Math.min(menuIndex, menuItems.length - 1);
  menu.replaceChildren(...menuItems.map((item, index) => {
    const row = element('button', `command-item${index === menuIndex ? ' active' : ''}`);
    row.type = 'button';
    row.setAttribute('role', 'option');
    row.append(element('code', '', item.text + (item.args ? ' ' + item.args : '')), element('span', '', item.desc));
    row.onmousedown = event => { event.preventDefault(); pickItem(item); };
    return row;
  }));
  menu.hidden = false;
}
function pickItem(item) {
  if (item.kind === 'mention') {
    const value = composer.value;
    composer.value = value.slice(0, item.start) + item.text + ' ' + value.slice(item.end);
    const caret = item.start + item.text.length + 1;
    composer.setSelectionRange(caret, caret);
  } else {
    composer.value = item.text + (item.args ? ' ' : '');
  }
  composer.focus();
  menuIndex = 0;
  resizeComposer();
  drawMenu();
}
composer.addEventListener('input', () => { menuIndex = 0; drawMenu(); });
composer.addEventListener('click', () => drawMenu());
composer.onkeydown = event => {
  if (!menu.hidden && menuItems.length) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      menuIndex = (menuIndex + (event.key === 'ArrowDown' ? 1 : -1) + menuItems.length) % menuItems.length;
      return drawMenu();
    }
    if (event.key === 'Escape') { event.preventDefault(); return closeMenu(); }
    // Tab always completes. Enter completes a tag, and a command unless it is already typed out.
    const chosen = menuItems[menuIndex];
    const plainEnter = event.key === 'Enter' && !event.shiftKey && !event.isComposing && event.keyCode !== 229;
    if (event.key === 'Tab' || (plainEnter && (chosen.kind === 'mention' || (composer.value.trim() !== chosen.text && !chosen.args)))) {
      event.preventDefault();
      return pickItem(chosen);
    }
  }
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
  // Tags such as @Claude / @GPT / @모든 사용자 inside the text are parsed by the server.
  const target = selectedTarget.value;
  busy = true;
  resizeComposer();
  try {
    await roomPost(current.id, 'send', { text: withReplyQuotes(current.id, text), target, flow: $('flow').value, ...(images.length ? { images } : {}) });
    replies.delete(current.id);
    drawReplyBar(current);
    attached.delete(current.id);
    drawAttachments();
    if (current.id === activeId && composer.value.trim() === text) { composer.value = ''; closeMenu(); }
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
  notifyChanges(next);
  state = next;
  if (!room()) selectRoom(state.rooms[0]?.id);
  else render();
  autoPreview(next);
}

function applyAccounts(accounts) {
  state.accounts = accounts;
  warnQuota();
  renderUsage();
  syncPreviewRoom();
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

// ---- Board: tasks, decisions, gallery, usage, room tools ----
const agoFormat = new Intl.RelativeTimeFormat('ko-KR', { numeric: 'auto' });
function ago(ms) {
  const minutes = Math.round((ms - Date.now()) / 60000);
  if (Math.abs(minutes) < 1) return '방금';
  if (Math.abs(minutes) < 60) return agoFormat.format(minutes, 'minute');
  if (Math.abs(minutes) < 1440) return agoFormat.format(Math.round(minutes / 60), 'hour');
  return agoFormat.format(Math.round(minutes / 1440), 'day');
}
const miniButton = (label, action) => Object.assign(element('button', 'secondary mini', label), { type: 'button', onclick: action });
async function attempt(action) { try { await action(); } catch (error) { alertUser(error.message); } }

function ownerChoices(current) {
  if (current.studio) {
    return Object.values(state.staff?.concepts?.[current.concept]?.seats || {}).flatMap(seat => seat.roles.map(id => staffRole(id)?.title)).filter(Boolean);
  }
  return current.models.map(model => displayName(current, model));
}

// ---- Task board: kanban columns, per-person view, filters, drag and drop ----
let taskView = 'kanban';      // 'kanban' | 'people'
let taskFilter = 'all';       // 'all' | '' (unassigned) | owner name
let boardWide = false;
const taskColumns = [['todo', '할 일'], ['doing', '진행 중'], ['done', '완료']];
const priorityText = { high: '높음', low: '낮음' };
const ownerColor = name => `hsl(${[...name].reduce((sum, ch) => (sum * 31 + ch.charCodeAt(0)) % 360, 7)} 55% 48%)`;
const todayText = () => new Date().toLocaleDateString('sv-SE');

function ownerBadge(name) {
  const badge = element('span', 'owner-badge', name ? [...name.replace(/\s+/g, '')][0] : '–');
  if (name) badge.style.background = ownerColor(name);
  badge.title = name || '담당 없음';
  return badge;
}

function openTask(current, task) {
  const title = Object.assign(element('input'), { value: task?.title || '', maxLength: 120, placeholder: '할 일 제목' });
  const owner = element('select');
  const names = [...new Set([...(ownerChoices(current)), ...(task?.owner ? [task.owner] : [])])];
  owner.append(new Option('담당 없음', ''), ...names.map(name => new Option(name, name)));
  owner.value = task?.owner || (taskFilter && taskFilter !== 'all' ? taskFilter : '');
  const priority = element('select');
  priority.append(new Option('보통', ''), new Option('높음', 'high'), new Option('낮음', 'low'));
  priority.value = task?.priority || '';
  const due = Object.assign(element('input'), { type: 'date', value: task?.due || '' });
  const note = Object.assign(element('textarea'), { rows: 4, value: task?.note || '', maxLength: 500, placeholder: '메모 (선택)' });
  const body = [field('제목', title), field('담당', owner), field('우선순위', priority), field('마감일', due), field('메모', note)];
  if (task) {
    const remove = Object.assign(element('button', 'secondary danger-text', '이 카드 삭제'), { type: 'button' });
    remove.onclick = () => attempt(async () => { await roomPost(current.id, 'task', { op: 'remove', id: task.id }); dialog.close(); });
    body.push(remove);
  }
  showDialog(task ? '카드 수정' : '새 카드', task ? '저장' : '추가', body, async () => {
    if (!title.value.trim()) throw new Error('제목을 입력하세요.');
    const fields = { title: title.value, owner: owner.value, priority: priority.value, due: due.value, note: note.value };
    await roomPost(current.id, 'task', task ? { op: 'edit', id: task.id, ...fields } : { op: 'add', ...fields });
  });
  title.focus();
}

function taskCard(current, task) {
  const card = element('li', `task-card ${task.status}`);
  card.draggable = true;
  card.dataset.id = task.id;
  card.ondragstart = event => { event.dataTransfer.setData('text/plain', task.id); event.dataTransfer.effectAllowed = 'move'; card.classList.add('dragging'); };
  card.ondragend = () => card.classList.remove('dragging');
  const top = element('div', 'task-top');
  if (task.priority) top.append(element('span', `priority ${task.priority}`, priorityText[task.priority]));
  top.append(element('span', 'task-title', task.title));
  card.append(top);
  if (task.note) card.append(element('p', 'task-note', task.note));
  const foot = element('div', 'task-foot');
  foot.append(ownerBadge(task.owner), element('span', 'task-owner', task.owner || '담당 없음'));
  if (task.due) {
    const late = task.status !== 'done' && task.due < todayText();
    foot.append(element('span', `task-due${late ? ' late' : ''}`, `${late ? '지연 · ' : ''}${task.due.slice(5).replace('-', '/')}`));
  }
  card.append(foot);
  // Moving without a mouse drag (touch, keyboard): a small status picker.
  const move = element('select', 'task-move');
  move.setAttribute('aria-label', '상태 바꾸기');
  for (const [value, label] of taskColumns) move.append(new Option(label, value));
  move.value = task.status;
  move.onclick = event => event.stopPropagation();
  move.onchange = () => attempt(() => roomPost(current.id, 'task', { op: 'move', id: task.id, status: move.value }));
  foot.append(move);
  card.onclick = () => openTask(current, task);
  return card;
}

function dropZone(current, list, status) {
  list.ondragover = event => { event.preventDefault(); list.classList.add('over'); };
  list.ondragleave = () => list.classList.remove('over');
  list.ondrop = event => {
    event.preventDefault();
    list.classList.remove('over');
    const id = event.dataTransfer.getData('text/plain');
    const task = (current.tasks || []).find(item => item.id === id);
    if (task && task.status !== status) attempt(() => roomPost(current.id, 'task', { op: 'move', id, status }));
  };
}

function drawTasks(current, body) {
  const tasks = current.tasks || [];
  const bar = element('div', 'task-bar');
  const add = Object.assign(element('button', 'primary mini', '+ 카드 추가'), { type: 'button', onclick: () => openTask(current, null) });
  const views = element('div', 'seg');
  for (const [view, label] of [['kanban', '보드'], ['people', '담당자별']]) {
    const button = Object.assign(element('button', taskView === view ? 'active' : '', label), { type: 'button' });
    button.onclick = () => { taskView = view; boardSig = ''; renderBoard(); };
    views.append(button);
  }
  const wide = Object.assign(element('button', 'secondary mini', boardWide ? '좁게' : '넓게'), { type: 'button', title: '보드 창 너비 바꾸기' });
  wide.onclick = () => { boardWide = !boardWide; boardSig = ''; renderBoard(); };
  bar.append(add, views, wide);
  body.append(bar);

  // Filter chips: everyone, each person with cards, and cards without an owner.
  const people = [...new Set([...ownerChoices(current), ...tasks.map(task => task.owner).filter(Boolean)])];
  const countOf = name => tasks.filter(task => name === 'all' ? true : (task.owner || '') === name).length;
  const chips = element('div', 'task-chips');
  const chip = (value, label) => {
    const button = Object.assign(element('button', `chip${taskFilter === value ? ' active' : ''}`), { type: 'button' });
    if (value && value !== 'all') button.append(ownerBadge(value));
    button.append(element('span', '', `${label} ${countOf(value)}`));
    button.onclick = () => { taskFilter = taskFilter === value && value !== 'all' ? 'all' : value; boardSig = ''; renderBoard(); };
    chips.append(button);
  };
  chip('all', '전체');
  for (const name of people) chip(name, name);
  if (tasks.some(task => !task.owner)) chip('', '담당 없음');
  body.append(chips);

  if (!tasks.length) body.append(element('p', 'board-hint', '아직 카드가 없습니다. "+ 카드 추가"로 만들거나, 직원에게 "할 일에 올려 줘"라고 하면 PD가 올립니다. 카드는 끌어서 다른 칸으로 옮길 수 있고, 열린 카드는 모든 AI가 항상 보고 있습니다.'));
  const shown = tasks.filter(task => taskFilter === 'all' || (task.owner || '') === taskFilter);

  if (taskView === 'people') {
    const groups = [...new Set([...people.filter(name => taskFilter === 'all' || name === taskFilter), ...(shown.some(task => !task.owner) ? [''] : [])])];
    for (const name of groups) {
      const mine = shown.filter(task => (task.owner || '') === name);
      if (!mine.length && taskFilter === 'all') continue;
      const done = mine.filter(task => task.status === 'done').length;
      const lane = element('section', 'people-lane');
      const head = element('div', 'people-head');
      head.append(ownerBadge(name), element('strong', '', name || '담당 없음'), element('small', '', `진행 중 ${mine.filter(t => t.status === 'doing').length} · 할 일 ${mine.filter(t => t.status === 'todo').length} · 완료 ${done}`));
      lane.append(head);
      const meter = element('div', 'people-meter');
      const fill = element('span');
      fill.style.width = `${mine.length ? Math.round(done / mine.length * 100) : 0}%`;
      meter.append(fill);
      lane.append(meter);
      const ul = element('ul', 'task-list');
      for (const task of mine.slice().sort((a, b) => taskColumns.findIndex(c => c[0] === a.status) - taskColumns.findIndex(c => c[0] === b.status))) ul.append(taskCard(current, task));
      if (!mine.length) ul.append(element('li', 'tree-note', '맡은 카드가 없습니다.'));
      lane.append(ul);
      body.append(lane);
    }
    return;
  }

  const columns = element('div', 'kanban');
  for (const [status, label] of taskColumns) {
    const list = shown.filter(task => task.status === status);
    const column = element('section', `kanban-col ${status}`);
    column.append(element('div', 'kanban-head', `${label} `));
    column.firstChild.append(element('span', 'kanban-count', String(list.length)));
    const ul = element('ul', 'task-list');
    dropZone(current, ul, status);
    for (const task of (status === 'done' ? list.slice().reverse() : list)) ul.append(taskCard(current, task));
    if (!list.length) ul.append(element('li', 'tree-note', status === 'todo' ? '여기에 카드를 끌어 놓으세요.' : '비어 있음'));
    column.append(ul);
    columns.append(column);
  }
  body.append(columns);
}

function openDecision(current, preset = '') {
  const text = Object.assign(element('textarea'), { rows: 4, value: preset.replace(/\s+/g, ' ').trim().slice(0, 300), maxLength: 500 });
  showDialog('결정으로 기록', '기록', [element('p', 'dialog-note', '확정한 내용으로 고쳐서 기록하세요. 모든 AI가 이 결정을 항상 참고하고, 작업 폴더의 docs/decisions.md에도 남습니다.'), field('결정 내용', text)],
    async () => {
      if (!text.value.trim()) throw new Error('결정 내용을 입력하세요.');
      await roomPost(current.id, 'decision', { text: text.value });
    });
  text.focus();
}

function drawDecisions(current, body) {
  const form = element('form', 'board-form');
  const text = Object.assign(element('input'), { placeholder: '확정한 결정 (예: 주인공은 고양이 나비)', maxLength: 500 });
  form.append(text, Object.assign(element('button', 'primary', '기록'), { type: 'submit' }));
  form.onsubmit = event => {
    event.preventDefault();
    if (!text.value.trim()) return;
    attempt(() => roomPost(current.id, 'decision', { text: text.value }));
  };
  body.append(form, element('p', 'board-hint', '결정은 모든 AI에게 매번 전달되어, 대화를 압축하거나 지워도 사라지지 않습니다. 작업 폴더의 docs/decisions.md에도 저장됩니다. 말풍선의 "결정으로 기록"으로도 추가할 수 있습니다.'));
  const list = current.decisions || [];
  if (!list.length) return;
  const ul = element('ul', 'board-list');
  list.forEach((item, index) => {
    const li = element('li', 'board-item');
    li.append(element('span', 'board-title', `${index + 1}. ${item.text}`), element('small', '', ago(item.at)),
      miniButton('삭제', () => attempt(() => roomPost(current.id, 'decision', { id: item.id, remove: true }))));
    ul.append(li);
  });
  body.append(ul);
}

async function loadGallery(force) {
  const id = activeId;
  if (!id || gallery.loading || (!force && gallery.roomId === id && gallery.files)) return;
  gallery = { ...gallery, roomId: id, loading: true };
  try {
    const response = await fetch(`/api/rooms/${id}/artifacts`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    gallery = { roomId: id, files: data.files, error: '', picked: new Set(), loading: false };
  } catch (error) {
    gallery = { roomId: id, files: [], error: error.message, picked: new Set(), loading: false };
  }
  boardSig = '';
  renderBoard();
}

// ---- Folder tree of the work folder, opened one folder at a time ----
let fileView = 'recent';
let tree = { roomId: null, open: new Set(['.']), cache: new Map(), loading: new Set(), error: '' };
async function loadFolder(rel, force) {
  if (tree.roomId !== activeId) tree = { roomId: activeId, open: new Set(['.']), cache: new Map(), loading: new Set(), error: '' };
  if (!force && tree.cache.has(rel) || tree.loading.has(rel)) return;
  tree.loading.add(rel);
  try {
    const response = await fetch(`/api/rooms/${activeId}/tree?path=${encodeURIComponent(rel)}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    tree.cache.set(rel, data);
    tree.error = '';
  } catch (error) { tree.error = error.message; tree.open.delete(rel); }
  tree.loading.delete(rel);
  boardSig = '';
  renderBoard();
}
const sizeText = size => size < 1024 ? `${size}B` : size < 1048576 ? `${(size / 1024).toFixed(size < 10240 ? 1 : 0)}KB` : `${(size / 1048576).toFixed(1)}MB`;
function drawTree(current, body) {
  if (tree.roomId !== current.id) tree = { roomId: current.id, open: new Set(['.']), cache: new Map(), loading: new Set(), error: '' };
  const tools = element('div', 'board-form');
  tools.append(miniButton('새로고침', () => { for (const rel of tree.open) loadFolder(rel, true); }),
    miniButton('폴더 열기', () => openFile(current.id, '.', true)));
  body.append(tools, element('p', 'board-hint', '작업 폴더의 모든 파일입니다. 폴더를 눌러 펼치고, 파일을 누르면 오른쪽에서 미리 봅니다. 미리볼 수 없는 파일은 파일 관리자에서 보여 줍니다.'));
  if (tree.error) body.append(element('p', 'board-warning', tree.error));
  const list = element('ul', 'tree-list');
  const add = (rel, depth, into) => {
    const data = tree.cache.get(rel);
    if (!data) { into.append(element('li', 'tree-note', '불러오는 중…')); loadFolder(rel); return; }
    if (!data.items.length) into.append(element('li', 'tree-note', '비어 있음'));
    for (const item of data.items) {
      const li = element('li', 'tree-row');
      li.style.paddingLeft = `${8 + depth * 16}px`;
      const open = item.dir && tree.open.has(item.rel);
      const button = Object.assign(element('button', 'tree-name'), { type: 'button', title: item.rel });
      button.append(element('span', 'tree-icon', item.dir ? (open ? '▾' : '▸') : previewKind(item.name) ? '▫' : '·'), element('span', '', item.name));
      button.onclick = () => {
        if (item.dir) { open ? tree.open.delete(item.rel) : tree.open.add(item.rel); boardSig = ''; renderBoard(); }
        else if (previewKind(item.name)) openPreview(current.id, item.rel);
        else openFile(current.id, item.rel, true);
      };
      li.append(button, element('small', '', item.dir ? '' : `${ago(item.mtime)} · ${sizeText(item.size)}`));
      into.append(li);
      if (open) add(item.rel, depth + 1, into);
    }
    if (data.truncated) into.append(element('li', 'tree-note', '항목이 많아 앞의 500개만 보여 줍니다.'));
  };
  add('.', 0, list);
  body.append(list);
}

function drawFiles(current, body) {
  const modes = element('div', 'board-form');
  for (const [mode, label] of [['recent', '최근 산출물'], ['tree', '폴더 구조']]) {
    const button = miniButton(label, () => { fileView = mode; boardSig = ''; renderBoard(); });
    button.classList.toggle('active', fileView === mode);
    modes.append(button);
  }
  body.append(modes);
  if (fileView === 'tree') return drawTree(current, body);
  const tools = element('div', 'board-form');
  tools.append(miniButton('새로고침', () => loadGallery(true)),
    miniButton('시뮬레이터 캡처', () => attempt(async () => { await roomPost(current.id, 'simshot'); alertUser('시뮬레이터 화면을 docs/screenshots에 저장했습니다.'); loadGallery(true); })));
  const picked = [...gallery.picked];
  const compare = miniButton('나란히 비교', () => openPreview(current.id, picked[0], picked.slice(0, 2)));
  compare.disabled = picked.length !== 2;
  tools.append(compare);
  body.append(tools, element('p', 'board-hint', '작업 폴더에서 만든 화면·이미지·문서를 최신순으로 보여줍니다. 이름을 누르면 미리보기, 두 개를 체크하면 나란히 비교합니다. 시안은 -v1, -v2처럼 이름을 나눠 저장하면 비교하기 좋습니다.'));
  if (gallery.loading && !gallery.files) return void body.append(element('p', 'board-hint', '불러오는 중…'));
  if (gallery.error) body.append(element('p', 'board-warning', gallery.error));
  if (!gallery.files?.length) return void body.append(element('p', 'board-hint', '아직 만든 파일이 없습니다.'));
  const ul = element('ul', 'board-list');
  for (const file of gallery.files) {
    const li = element('li', 'board-item');
    const box = Object.assign(element('input'), { type: 'checkbox', checked: gallery.picked.has(file.rel), ariaLabel: `${file.rel} 선택` });
    box.onchange = () => {
      if (box.checked) { gallery.picked.add(file.rel); if (gallery.picked.size > 2) gallery.picked.delete([...gallery.picked][0]); }
      else gallery.picked.delete(file.rel);
      boardSig = '';
      renderBoard();
    };
    li.append(box, Object.assign(element('button', 'board-file', file.rel), { type: 'button', title: file.rel, onclick: () => openPreview(current.id, file.rel) }),
      element('small', '', `${ago(file.mtime)} · ${file.size < 1024 ? file.size + 'B' : (file.size / 1024).toFixed(file.size < 10240 ? 1 : 0) + 'KB'}`));
    ul.append(li);
  }
  body.append(ul);
}

// Tokens used per AI in this room, last 7 days.
function drawTokens(current, body) {
  const day = 86400000;
  const start = new Date().setHours(0, 0, 0, 0) - 6 * day;
  const who = [...new Set(current.messages.filter(msg => msg.usage).map(msg => msg.role))];
  if (!who.length) body.append(element('p', 'board-hint', '아직 집계된 토큰이 없습니다. AI가 답하면 여기에 하루 단위로 쌓입니다.'));
  for (const role of who) {
    const perDay = Array(7).fill(0);
    let total = 0;
    for (const msg of current.messages) {
      if (msg.role !== role || !msg.usage) continue;
      const used = (msg.usage.input || 0) + (msg.usage.output || 0);
      total += used;
      const slot = Math.floor((msg.createdAt - start) / day);
      if (slot >= 0 && slot < 7) perDay[slot] += used;
    }
    const top = Math.max(...perDay, 1);
    const row = element('div', 'token-row');
    const bars = element('div', 'token-bars');
    perDay.forEach((value, index) => {
      const bar = element('i', value ? '' : 'zero');
      bar.style.height = `${Math.max(4, Math.round(value / top * 100))}%`;
      bar.title = `${new Date(start + index * day).toLocaleDateString('ko-KR', { month: 'numeric', day: 'numeric' })} · ${number.format(value)} 토큰`;
      bars.append(bar);
    });
    row.append(element('strong', '', modelNames[role] || role), bars,
      element('span', 'token-total', `오늘 ${number.format(perDay[6])} · 7일 ${number.format(perDay.reduce((a, b) => a + b, 0))} · 이 방 전체 ${number.format(total)} 토큰`));
    body.append(row);
  }
  const allRooms = state.rooms.reduce((sum, item) => sum + item.messages.reduce((inner, msg) => inner + (msg.usage ? (msg.usage.input || 0) + (msg.usage.output || 0) : 0), 0), 0);
  body.append(element('p', 'board-hint', `모든 방 합계 ${number.format(allRooms)} 토큰 (입력+출력). 막대는 최근 7일, 오른쪽이 오늘입니다.`));
  for (const [model, account] of Object.entries(state.accounts || {})) {
    if (!quotaWatched(model, current)) continue;
    for (const [key, label] of [['fiveHour', '5시간'], ['week', '주간']]) {
      const quota = account?.limits?.[key];
      if (Number.isFinite(quota?.remaining) && quota.remaining < 25 && !(quota.resetsAt && quota.resetsAt <= Date.now())) {
        body.append(element('p', 'board-warning', `${modelNames[model] || model} ${label} 한도가 ${Math.round(quota.remaining)}%만 남았습니다.`));
      }
    }
  }
}

function drawRoomTools(current, body) {
  const row = element('div', 'board-form');
  row.append(miniButton(current.pinned ? '고정 해제' : '위로 고정', () => attempt(() => roomPost(current.id, 'pin', { pinned: !current.pinned }))),
    miniButton('이 방 복제', () => attempt(async () => { const { id } = await roomPost(current.id, 'duplicate'); selectRoom(id); alertUser('설정과 결정 기록을 복사한 새 방을 만들었습니다.'); })));
  body.append(row, element('p', 'board-hint', '복제는 PC 권한·역할·모델 설정과 결정 기록만 가져가고 대화는 비어 있는 새 방을 만듭니다. 삭제한 방은 사이드바 아래 "휴지통"에서 30일 동안 되살릴 수 있고, 대화 기록은 매일 data/backups에 14일치가 복사됩니다.'));
}

function renderBoard() {
  const current = room();
  const open = boardOpen && !!current && !previewFile;
  $('board-panel').hidden = !open;
  workspace.classList.toggle('board-open', open);
  workspace.classList.toggle('board-wide', open && boardWide && boardTab === 'tasks');
  $('toggle-board').setAttribute('aria-pressed', open);
  if (!open) { boardSig = ''; return; }
  for (const tab of $('board-tabs').children) tab.classList.toggle('active', tab.dataset.tab === boardTab);
  const used = current.messages.reduce((sum, msg) => sum + (msg.usage ? 1 : 0), 0);
  const sig = JSON.stringify([current.id, boardTab, current.pinned,
    boardTab === 'tasks' ? [current.tasks, ownerChoices(current), taskView, taskFilter, boardWide] : boardTab === 'decisions' ? current.decisions :
      boardTab === 'files' ? [fileView, gallery.roomId, gallery.files?.length, gallery.loading, gallery.error, [...gallery.picked],
        fileView === 'tree' ? [[...tree.open], [...tree.cache].map(([key, value]) => [key, value.items.length]), tree.loading.size, tree.error] : 0] :
        boardTab === 'usage' ? [used, state.rooms.length, Math.round(Date.now() / 600000)] : 0]);
  if (sig === boardSig) return;
  boardSig = sig;
  const body = $('board-body');
  const content = element('div');
  if (boardTab === 'tasks') drawTasks(current, content);
  else if (boardTab === 'decisions') drawDecisions(current, content);
  else if (boardTab === 'files') { drawFiles(current, content); if (fileView === 'recent') loadGallery(false); }
  else if (boardTab === 'usage') drawTokens(current, content);
  else drawRoomTools(current, content);
  // Keep what the CEO is typing when the board redraws.
  const typed = [...body.querySelectorAll('input[type=text], input:not([type])')].map(input => input.value);
  body.replaceChildren(content);
  if (document.activeElement === document.body) content.querySelectorAll('input:not([type=checkbox])').forEach((input, index) => { if (typed[index]) input.value = typed[index]; });
}

$('toggle-board').onclick = () => { boardOpen = !boardOpen; if (boardOpen) previewFile = null; boardSig = ''; renderPreview(); };
$('board-close').onclick = () => { boardOpen = false; renderBoard(); };
$('board-tabs').onclick = event => {
  const tab = event.target.closest('[data-tab]');
  if (!tab) return;
  boardTab = tab.dataset.tab;
  boardSig = '';
  renderBoard();
};
$('preview-back').onclick = () => closePreview();

// ---- Feedback pins on mockups ----
$('preview-pin').onclick = () => { pinMode = !pinMode; $('preview-pin').setAttribute('aria-pressed', pinMode); sendPinMode(); if (pinMode) alertUser('시안에서 고치고 싶은 곳을 눌러 보세요.'); };
window.addEventListener('message', event => {
  if (!previewFile || !previewFrames().some(frame => frame.contentWindow === event.source)) return;
  const pin = event.data;
  if (pin?.type !== 'aichat-pin') return;
  const where = previewFrames().length > 1 ? previewFrames().find(frame => frame.contentWindow === event.source)?.title : previewFile.rel;
  const current = room();
  const text = Object.assign(element('textarea'), { rows: 4, placeholder: '예: 이 버튼을 더 크게, 색은 보라색으로' });
  showDialog('시안 피드백', '입력창에 넣기', [element('p', 'dialog-note', `${where} · ${String(pin.selector).slice(0, 60)}${pin.text ? ` "${String(pin.text).slice(0, 40)}"` : ''} · 화면 ${pin.x}%, ${pin.y}% 위치`), field('고칠 내용', text)],
    async () => {
      if (!text.value.trim()) throw new Error('고칠 내용을 적어 주세요.');
      const note = `[시안 피드백 · ${where} · ${String(pin.selector).slice(0, 60)}${pin.text ? ` "${String(pin.text).slice(0, 40)}"` : ''} · 화면 ${pin.x}%,${pin.y}% 위치] ${text.value.trim()}`;
      const head = composer.value.trim() ? composer.value.trimEnd() + '\n' : current?.studio ? '@디자이너 ' : '';
      composer.value = head + note;
      resizeComposer();
      composer.focus();
      alertUser('입력창에 넣었습니다. 더 핀을 찍거나, 보내려면 Enter를 누르세요.');
    });
  text.focus();
});

// ---- Trash ----
function renderTrash() {
  const count = state.trash?.length || 0;
  $('trash-button').hidden = !count;
  $('trash-button').textContent = `휴지통 ${count}`;
}
$('trash-button').onclick = () => {
  const ul = element('ul', 'board-list');
  for (const item of state.trash || []) {
    const li = element('li', 'board-item');
    li.append(element('span', 'board-title', `${item.name} · 메시지 ${item.count}개 · ${ago(item.deletedAt)} 삭제`),
      miniButton('되살리기', () => attempt(async () => { await post('trash/restore', { id: item.id }); dialog.close(); selectRoom(item.id); })),
      miniButton('완전 삭제', () => { if (confirm(`"${item.name}"을(를) 완전히 삭제합니다. 되돌릴 수 없습니다.`)) attempt(async () => { await post('trash/purge', { id: item.id }); dialog.close(); }); }));
    ul.append(li);
  }
  showDialog('휴지통', '닫기', [element('p', 'dialog-note', '삭제한 방은 30일 동안 여기에 보관됩니다.'), ul], async () => {});
};

// ---- Notifications ----
const wasRunning = new Map();
const knownApprovals = new Set();
const quotaWarned = new Set();
function notifyChanges(next) {
  for (const item of next.rooms) {
    const before = wasRunning.get(item.id);
    if (before && !item.running) {
      const last = item.messages.findLast(msg => msg.role !== 'user' && msg.role !== 'system' && msg.text);
      pingUser(`${item.name}: 작업이 끝났습니다`, (last?.text || '').replace(/\s+/g, ' ').slice(0, 100));
    }
    wasRunning.set(item.id, item.running);
    for (const request of item.approvals || []) {
      if (knownApprovals.has(request.id)) continue;
      knownApprovals.add(request.id);
      if (before !== undefined) pingUser(`${item.name}: 승인이 필요합니다`, `${request.tool || ''} ${request.detail || ''}`.trim().slice(0, 100));
    }
  }
}
function pingUser(title, body) {
  if (!document.hidden) return;
  document.title = `● ${title.split(':')[0]} · AI 톡`;
  if (!notifyOn || !('Notification' in window) || Notification.permission !== 'granted') return;
  try { new Notification(title, { body, tag: 'ai-chat' }); } catch {}
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) document.title = 'AI 톡'; });
function paintNotify() {
  const on = notifyOn && 'Notification' in window && Notification.permission === 'granted';
  $('toggle-notify').setAttribute('aria-pressed', on);
  $('toggle-notify').lastElementChild.textContent = on ? '알림 끄기' : '알림 켜기';
}
$('toggle-notify').onclick = async () => {
  if (!('Notification' in window)) return alertUser('이 브라우저는 알림을 지원하지 않습니다.');
  if (notifyOn) { notifyOn = false; localStorage.setItem('ai-chat-notify', '0'); paintNotify(); return alertUser('알림을 껐습니다.'); }
  const permission = Notification.permission === 'granted' ? 'granted' : await Notification.requestPermission();
  if (permission !== 'granted') return alertUser('브라우저에서 알림이 허용되지 않았습니다. 주소창의 사이트 설정에서 허용해 주세요.');
  notifyOn = true;
  localStorage.setItem('ai-chat-notify', '1');
  paintNotify();
  alertUser('다른 탭이나 창을 보고 있을 때 작업이 끝나거나 승인이 필요하면 알려 드립니다.');
};
paintNotify();

// A quota running low is mentioned once per hour.
// Only AIs this PC can use and some room actually has (GPT is skipped when nobody invited it).
function quotaWatched(model, current) {
  const account = state.accounts?.[model];
  if (!account || account.unavailable) return false;
  if (model === 'agy') return state.rooms.some(item => item.studio) && account.ready !== false;
  return (current ? [current] : state.rooms).some(item => item.models?.includes(model));
}
function warnQuota() {
  for (const [model, account] of Object.entries(state.accounts || {})) {
    if (!quotaWatched(model)) continue;
    for (const [key, label] of [['fiveHour', '5시간'], ['week', '주간']]) {
      const quota = account?.limits?.[key];
      if (!Number.isFinite(quota?.remaining) || quota.remaining >= 15 || (quota.resetsAt && quota.resetsAt <= Date.now())) continue;
      const mark = `${model}-${key}-${Math.floor(Date.now() / 3600000)}`;
      if (quotaWarned.has(mark)) continue;
      quotaWarned.add(mark);
      alertUser(`${modelNames[model] || model} ${label} 한도가 ${Math.round(quota.remaining)}%만 남았습니다.`);
      return;
    }
  }
}

// ---- Header menu, room rename, shortcuts ----
const moreMenu = $('more-menu');
function setMenu(open) {
  moreMenu.hidden = !open;
  $('more-button').setAttribute('aria-expanded', open);
  if (open) moreMenu.querySelector('.menu-item:not(:disabled)')?.focus();
}
$('more-button').onclick = event => { event.stopPropagation(); setMenu(moreMenu.hidden); };
moreMenu.addEventListener('click', () => setMenu(false));
document.addEventListener('click', event => { if (!moreMenu.hidden && !moreMenu.contains(event.target)) setMenu(false); });
moreMenu.addEventListener('keydown', event => {
  const items = [...moreMenu.querySelectorAll('.menu-item:not(:disabled)')];
  const at = items.indexOf(document.activeElement);
  if (event.key === 'ArrowDown') { event.preventDefault(); items[(at + 1) % items.length]?.focus(); }
  if (event.key === 'ArrowUp') { event.preventDefault(); items[(at - 1 + items.length) % items.length]?.focus(); }
});

$('room-name').ondblclick = () => {
  const current = room();
  if (!current) return;
  const input = Object.assign(element('input'), { value: current.name, maxLength: 50 });
  showDialog('대화방 이름 바꾸기', '저장', [field('이름', input)], async () => {
    if (!input.value.trim()) throw new Error('이름을 입력하세요.');
    await roomPost(current.id, 'rename', { name: input.value });
  });
  input.select();
};

document.addEventListener('keydown', event => {
  const mod = event.metaKey || event.ctrlKey;
  if (mod && event.key.toLowerCase() === 'k') { event.preventDefault(); workspace.classList.remove('preview-open', 'board-open'); $('search').focus(); $('search').select(); }
  else if (mod && event.key.toLowerCase() === 'b') { event.preventDefault(); $('toggle-board').click(); }
  else if (mod && event.shiftKey && event.key.toLowerCase() === 'o') { event.preventDefault(); $('new-room').click(); }
  else if (event.key === 'Escape' && !dialog.open) {
    if (!moreMenu.hidden) setMenu(false);
    else if (previewFile) closePreview();
    else if (boardOpen) { boardOpen = false; renderBoard(); }
  }
});
$('search').addEventListener('keydown', event => { if (event.key === 'Escape') { event.target.value = ''; drawRooms(); composer.focus(); } });

// ---- Files an AI just made: chips under its reply, and the best one opens in the right-hand preview ----
function drawMadeFiles(current, msg) {
  const row = element('div', 'made-files');
  row.append(element('span', 'made-label', '만든 파일'));
  for (const rel of msg.files) {
    const button = Object.assign(element('button', 'made-file', rel.split('/').pop()), { type: 'button', title: rel });
    button.onclick = () => openPreview(current.id, rel);
    row.append(button);
  }
  return row;
}
const shownFiles = new Set();
let filesReady = false;
function autoPreview(next) {
  let latest = null;
  for (const item of next.rooms) {
    for (const msg of item.messages) {
      if (!msg.files?.length || msg.status === 'streaming' || shownFiles.has(msg.id)) continue;
      shownFiles.add(msg.id);
      // Messages that were already there when the page opened are not opened again.
      if (filesReady && item.id === activeId) latest = { roomId: item.id, files: msg.files };
    }
  }
  filesReady = true;
  if (!latest) return;
  gallery = { ...gallery, files: null };
  boardSig = '';
  const best = latest.files.find(rel => previewKind(rel) === 'frame' && /\.html?$/i.test(rel)) || latest.files.find(rel => previewKind(rel) === 'frame') || latest.files.find(rel => previewKind(rel));
  if (best) openPreview(latest.roomId, best);
}

// ---- Reply: pick the answers to respond to; their speakers are tagged and quoted in the message ----
const replies = new Map();   // roomId -> [{ id, tag, who, excerpt }]
const quoteMark = '> ↩ ';

// A meeting reply holds one **[job]** block per speaker; those jobs are the ones to answer.
function meetingRoles(current, msg) {
  if (!msg.meeting) return [];
  const found = [];
  for (const [, title] of msg.text.matchAll(/\[([^\]\n]{1,20})\]/g)) {
    const role = Object.values(state.staff?.roles || {}).find(item => item.title === title.trim());
    if (role && !found.includes(role)) found.push(role);
  }
  return found;
}
function tagOf(current, msg) {
  const role = staffRole(msg.staff) || (msg.role === 'user' ? null : staffOf(current, msg.role));
  if (current.studio) return msg.role === 'agy' && !role ? '@안티그라비티' : role ? `@${role.title.replace(/\s+/g, '')}` : `@${modelNames[msg.role]}`;
  return `@${modelNames[msg.role]}`;
}
function whoOf(current, msg) {
  const role = staffRole(msg.staff) || staffOf(current, msg.role);
  return role ? role.title : modelNames[msg.role] || msg.role;
}
// The answers that came after the same question (the AI messages between two of the CEO's messages).
function answerGroup(current, msg) {
  const list = current.messages;
  let start = list.indexOf(msg);
  while (start > 0 && list[start - 1].role !== 'user') start--;
  let end = list.indexOf(msg);
  while (end < list.length - 1 && list[end + 1].role !== 'user') end++;
  return list.slice(start, end + 1).filter(item => item.role !== 'system' && item.kind !== 'desk' && item.kind !== 'compact' && item.text && item.status !== 'streaming');
}
function addReply(current, messages) {
  const list = replies.get(current.id) || [];
  for (const msg of messages) {
    if (list.some(item => item.id === msg.id)) continue;
    const excerpt = msg.text.replace(/[@＠]/g, '').replace(/[`*_#>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 90);
    const roles = meetingRoles(current, msg);
    list.push({ id: msg.id, tag: roles.length ? roles.map(role => `@${role.title.replace(/\s+/g, '')}`).join(' ') : tagOf(current, msg),
      who: roles.length ? roles.map(role => role.title).join('·') : whoOf(current, msg), excerpt });
  }
  replies.set(current.id, list);
  // Put the speakers' tags at the start of the message, once each.
  const missing = [...new Set(list.flatMap(item => item.tag.split(' ')))].filter(tag => !composer.value.includes(tag + ' ') && !composer.value.endsWith(tag));
  if (missing.length) composer.value = `${missing.join(' ')} ${composer.value}`;
  resizeComposer();
  drawReplyBar(current);
  composer.focus();
  composer.setSelectionRange(composer.value.length, composer.value.length);
}
function drawReplyBar(current) {
  const bar = $('reply-bar');
  const list = current ? replies.get(current.id) || [] : [];
  bar.hidden = !list.length;
  if (!list.length) return bar.replaceChildren();
  bar.replaceChildren(...list.map(item => {
    const chip = element('div', 'reply-chip');
    const remove = Object.assign(element('button', 'reply-remove', '×'), { type: 'button', title: '답장 취소' });
    remove.onclick = () => {
      const rest = list.filter(other => other !== item);
      replies.set(current.id, rest);
      for (const tag of item.tag.split(' ')) if (!rest.some(other => other.tag.split(' ').includes(tag))) composer.value = composer.value.replace(tag + ' ', '').replace(tag, '');
      resizeComposer();
      drawReplyBar(current);
    };
    chip.append(element('span', 'reply-arrow', '↩'), element('strong', '', item.who), element('span', 'reply-excerpt', item.excerpt), remove);
    return chip;
  }));
}
function withReplyQuotes(roomId, text) {
  const list = replies.get(roomId) || [];
  // A command (/compact ...) must stay at the start of the message.
  if (!list.length || text.startsWith('/')) return text;
  return `${list.map(item => `${quoteMark}${item.who}: ${item.excerpt}`).join('\n')}\n\n${text}`;
}
function splitReply(text = '') {
  const lines = text.split('\n');
  const quotes = [];
  while (lines.length && lines[0].startsWith(quoteMark)) quotes.push(lines.shift().slice(quoteMark.length));
  while (quotes.length && lines.length && !lines[0].trim()) lines.shift();
  return { quotes, body: quotes.length ? lines.join('\n') : text };
}
