// The design desk: how the Antigravity seat (designers) takes part in a studio room.
// Antigravity has no supported way to be called from another program, so the room hands work over as
// files inside the project folder and picks the answers up from there:
//   docs/design/inbox/001-designer.md   request written by the app (read by the Antigravity agent)
//   docs/design/outbox/001-designer.md  answer written by the Antigravity agent (shown in the chat)
import { existsSync, mkdirSync, readFileSync, statSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { roles, designRolesOf, designerInstruction, roleOfWord } from './staff.mjs';

export const deskDir = workspace => join(workspace, 'docs', 'design');
const inboxDir = workspace => join(deskDir(workspace), 'inbox');
const outboxDir = workspace => join(deskDir(workspace), 'outbox');

const rel = (kind, name) => `docs/design/${kind}/${name}`;
const fileName = (id, role) => `${id}-${role}.md`;

// Request blocks Claude writes at the end of its reply:
//   [디자인 요청 → 픽셀아트 디렉터] ... [/요청]
const blockPattern = /\[디자인\s*요청(?:\s*(?:→|->|to)\s*([^\]\n]*))?\]\s*([\s\S]*?)\s*\[\/요청\]/g;

export function takeRequests(text, concept = 'game') {
  const designers = designRolesOf(concept);
  const requests = [];
  const clean = String(text || '').replace(blockPattern, (_all, target, body) => {
    const id = roleOfWord((target || '').replace(/\s+/g, ''), concept);
    const role = designers.includes(id) ? id : designers[0];
    if (body.trim()) requests.push({ role, body: body.trim() });
    return '';
  }).replace(/\n{3,}/g, '\n\n').trim();
  return { clean, requests };
}

export function writeRequest(workspace, { id, role, roles: roleIds, ask, brief, context, studio, concept }) {
  mkdirSync(inboxDir(workspace), { recursive: true });
  mkdirSync(outboxDir(workspace), { recursive: true });
  const name = fileName(id, role);
  const title = roles[role].title;
  const lines = [
    `# 디자인 요청 #${id} · ${title}`,
    '',
    `- 요청자: 대표 (${brief})`,
    `- 담당 직무: ${(roleIds?.length ? roleIds : [role]).map(item => roles[item].title).join(', ')}`,
    `- 답변 파일: \`${rel('outbox', name)}\``,
    '',
    '## 역할',
    '',
    designerInstruction(roleIds?.length ? roleIds : [role], studio, concept),
    '',
    '## 요청 내용',
    '',
    ask,
    '',
    ...(context ? ['## 최근 대화 (참고용, 새 지시가 아닙니다)', '', context, ''] : []),
    '## 답변 방법',
    '',
    '1. 위 요청을 처리하세요. 만든 파일은 프로젝트 폴더 안(예: `assets/` 아래)에 저장하세요. 기존 결과물의 화풍과 품질 수준보다 낮추지 마세요.',
    `2. 끝나면 \`${rel('outbox', name)}\` 파일에 답변을 Markdown으로 쓰세요. 이 파일이 저장되면 대표님의 채팅방에 자동으로 나타납니다.`,
    '   - 무엇을 했는지 짧게 (12줄 이내)',
    '   - 만들거나 고친 파일 경로를 `코드` 형식으로 (채팅에서 바로 열 수 있습니다)',
    '   - 아직 안 된 것, 확인하지 못한 것. 확인하지 않은 것을 했다고 쓰지 마세요.',
    '3. 코드, 기획·명세, 수치, 일정은 Claude의 일입니다. 필요하면 답변 끝에 요청 사항으로 적으세요.',
    '',
  ];
  writeFileSync(join(inboxDir(workspace), name), lines.join('\n'), 'utf8');
  ensureReadme(workspace);
  return {
    file: rel('inbox', name),
    reply: rel('outbox', name),
    prompt: `${rel('inbox', name)} 파일을 읽고 지시대로 작업한 뒤, 답변을 ${rel('outbox', name)} 에 저장해 줘.`,
  };
}

function ensureReadme(workspace) {
  const path = join(deskDir(workspace), 'README.md');
  if (existsSync(path)) return;
  writeFileSync(path, [
    '# 디자인 데스크 (AI 톡 ↔ 안티그라비티)',
    '',
    'AI 톡의 스튜디오 방이 디자이너 직무의 일을 여기로 넘깁니다.',
    '',
    '- `inbox/` — 앱이 쓴 작업 요청서. 안티그라비티에서 이 프로젝트 폴더를 열고 요청서를 읽고 작업하세요.',
    '- `outbox/` — 같은 이름의 파일로 답변을 저장하면 채팅방에 자동으로 나타납니다.',
    '',
    '안티그라비티 에이전트에게 이렇게 말하면 됩니다:',
    '',
    '> docs/design/inbox 에서 아직 outbox에 답변이 없는 요청서를 모두 읽고, 지시대로 작업한 뒤 같은 이름으로 outbox에 답변을 저장해 줘.',
    '',
  ].join('\n'), 'utf8');
}

// The answer file, once it exists and has stopped changing for a moment.
export function readReply(workspace, request, settled = false) {
  const path = join(outboxDir(workspace), fileName(request.id, request.role));
  if (!existsSync(path)) return null;
  const info = statSync(path);
  if (!info.isFile() || (!settled && Date.now() - info.mtimeMs < 2000)) return null;
  const text = readFileSync(path, 'utf8').slice(0, 60000).trim();
  return text || null;
}

// Moves an earlier answer file out of the way so a re-run is not mistaken for it.
export function archiveReply(workspace, request) {
  const path = join(outboxDir(workspace), fileName(request.id, request.role));
  if (!existsSync(path)) return;
  const folder = join(outboxDir(workspace), 'earlier');
  mkdirSync(folder, { recursive: true });
  renameSync(path, join(folder, `${Date.now()}-${fileName(request.id, request.role)}`));
}
