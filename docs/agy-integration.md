# Antigravity CLI (`agy`) 연동 가이드 (Claude Code 참고용)

현재 AI 톡(`aichat`)은 안티그라비티에 외부 호출 방법이 없다고 전제하고 `docs/design/inbox/` · `outbox/` 파일 기반 디자인 데스크(`desk.mjs`)만 사용하고 있습니다.
하지만 공식 **Antigravity CLI (`agy`)** 가 헤드리스(비대화형) 모드를 지원하며, 기존 Antigravity 앱과 **동일한 Google 계정·구독·사용 한도(쿼터)** 를 공유합니다.

이 문서는 Claude Code가 `aichat`에 `agy` 직접 호출 연동을 구현할 때 바로 참고할 수 있도록 정리한 설계 메모입니다.

---

## 1. 현재 코드베이스 구조

- `providers.mjs`: `claude` CLI (`-p --output-format stream-json --input-format stream-json`)와 `codex` CLI (`app-server --listen stdio://`)를 `spawn`으로 직접 호출
- `gemini.mjs`: `gemini` CLI를 별도 모듈로 분리하여 `inspectGemini()` / `askGemini()` 제공 (좋은 참고 패턴)
- `desk.mjs`: 안티그라비티(디자이너 자리) 요청서를 `docs/design/inbox/<id>-<role>.md`에 쓰고, `docs/design/outbox/<id>-<role>.md` 답변을 읽음
- `server.mjs`:
  - `labels.agy = '안티그라비티'` (L27)
  - `agyNames = ['안티그라비티', 'antigravity', 'agy', '안티']` (L589)
  - `createDeskRequest(room, { role, roleIds, ask, from })` (L612): 요청 파일 생성 + `kind: 'desk'` 카드 추가
  - `deskReply(room, request, text, how)` (L625): `room.messages.push(Object.assign(message('agy', text, 'done'), { staff: request.role, replyTo: request.id }))`
  - `setInterval(..., 2500)` (L634): pending 요청의 outbox 파일을 폴링
- `staff.mjs`: 스튜디오 방(게임 개발 스튜디오 / SI 업체)의 `agy` 직무 정의

---

## 2. `agy` CLI 기본 정보

### 설치 및 실행 경로
- macOS / Linux 공식 설치 스크립트:
  ```bash
  curl -fsSL https://antigravity.google/cli/install.sh | bash
  ```
- 기본 설치 위치: `~/.local/bin/agy` (환경 변수 `aiChatAgy`로 경로 override 가능하도록 설계 권장)
- 첫 실행 및 로그인: 터미널에서 `agy` 실행 후 **Continue with Google** (앱과 같은 계정·쿼터 공유)
- 설정 파일: `~/.gemini/antigravity-cli/settings.json`

### 계정 / 과금
- `agy` CLI는 Google 계정으로 로그인하면 Antigravity 앱과 **같은 구독 한도(쿼터)** 를 사용합니다.
  - 개인 계정(Free / AI Plus / Pro / Ultra): 앱과 동일한 기본 한도(주간 / 5시간·주간 리셋)
  - Google Workspace / Team / PAYG: 소속 조직 시트 한도 또는 Workspace AI 크레딧
- 참고: Python SDK(`google-antigravity`)는 `GEMINI_API_KEY` 기반 별도 API 과금이므로 `aichat`에는 `agy` CLI 연동이 적합합니다.

### 헤드리스(비대화형) 모드 주요 옵션 (`agy 1.6.3` 실측 기준)
Claude Code(`claude -p --output-format stream-json --input-format stream-json`)와 거의 동일한 인터페이스를 지원합니다.

```bash
agy -p "<prompt>" --output-format json
agy -p "<prompt>" --output-format stream-json
agy --print --input-format stream-json --output-format stream-json
```

실제 확인된 주요 플래그 (`agy --help`):
- `-p`, `--print`, `--prompt`: 비대화형 단일 실행 후 종료
- `--output-format`: `text` (기본) | `json` | `stream-json`
- `--input-format`: `text` (기본) | `stream-json` (stdin에서 NDJSON 메시지를 줄 단위로 읽어 턴 실행; `--output-format stream-json` 필수)
- `--json-schema`: JSON 스키마 기반 출력 강제
- `--model <model>`: 사용할 모델 지정
- `--effort`: 추론 강도 (`none|low|medium|high|xhigh|max`) — `providers.mjs`의 `reasoningLevels`와 바로 매핑 가능
- `--mode`: 실행 모드 (`accept-edits`, `auto`, `plan`) — 방의 PC 권한 모드와 매핑 가능
- `--sandbox`: 터미널 제한 샌드박스 활성화
- `--settings <json|path>`: 이 세션에만 적용되는 임시 설정 오버라이드 (저장되지 않음)
- `--conversation <id>`, `-r`, `--resume`: 이전 대화 컨텍스트 이어받기
- `--add-dir <dir>`: 워크스페이스에 디렉터리 추가 (반복 지정 가능)
- `--no-server`: 공유 서버에 붙지 않고 임베디드 서버로 독립 실행
- `--print-timeout <duration>`: 타임아웃 (예: `2m`, `5m`, 기본 `0s`=무제한)
- `--disable-slash-commands`: 프린트 모드에서 슬래시 명령어/스킬 확장 비활성화
- `--dangerously-skip-permissions`: 모든 도구 권한 요청 자동 승인 (**PC 권한 `full` 모드 외 사용 금지**)

유용한 서브커맨드:
- `agy login` / `agy logout`: 계정 로그인/로그아웃
- `agy models`: 사용 가능한 모델 목록 조회 (`inspectAgy()`에서 활용 가능)
- `agy usage`: 계정 사용 한도(쿼터) 조회 (우측 계정 사용 한도 패널 연동 후보)
- `agy acp`: Agent Client Protocol(ACP) stdio 서버 실행 (Codex의 `app-server`와 유사한 대안)

> 주의: `stdout`은 응답 데이터, `stderr`는 진단·인증 안내·진행 로그가 출력됩니다.

---

## 3. 권장 연동 방안

### 방안 A (권장, 1단계): `desk.mjs` 요청을 `agy -p`로 자동 실행 + 파일 데스크 Fallback 유지

기존 스튜디오 방 UX(`createDeskRequest` → 카드 생성 → `deskReply`)를 거의 건드리지 않고, `agy`가 설치·로그인된 환경에서는 **복사/붙여넣기 없이 자동 처리**되게 만드는 방식입니다.

흐름:
1. `createDeskRequest()`가 기존처럼 `docs/design/inbox/<id>-<role>.md` 요청서를 생성
2. `agy` CLI가 사용 가능하면 백그라운드에서 `spawn(agyBin, ['-p', made.prompt, '--output-format', 'stream-json', ...], { cwd: workspaceFor(room) })` 실행
3. `agy`가 요청서를 읽고 작업한 뒤 `docs/design/outbox/<id>-<role>.md`에 저장하거나, 반환된 응답 텍스트(`result`/`response`)를 받아 `deskReply(room, request, text, 'agy-cli')` 호출
4. `agy`가 미설치/미로그인/실행 실패하면 기존 파일 데스크(`status: 'pending'` + `outbox` 폴링 + 수동 붙여넣기)로 자연스럽게 fallback

장점:
- 변경 범위가 작음 (`agy.mjs` 신규 추가 + `server.mjs`의 `createDeskRequest` 훅 + 필요 시 UI 상태 배지)
- `outbox` 파일 기록이 남아 추후 디버깅·산출물 추적이 쉬움
- 기존 `deskReply()`의 `how` 필드로 `'file' | 'paste' | 'agy-cli'` 구분 가능

### 방안 B (2단계, 선택): 일반 대화방 Provider로 추가

`gemini.mjs`와 동일한 패턴으로 `agy.mjs`에서 `inspectAgy()`, `askAgy()`를 구현하고 `providers.mjs` / `server.mjs`의 참가자 목록에 `agy`를 추가해 일반 대화방에서도 Claude·GPT처럼 `@안티그라비티`로 실시간 스트리밍 대화가 가능하도록 확장합니다.

---

## 4. 구현 체크리스트 (방안 A 기준)

1. **`agy.mjs` 신규 모듈 작성** (참고: `gemini.mjs`, `providers.mjs`)
   - 실행 파일 탐색: `process.env.aiChatAgy` → `~/.local/bin/agy` (Windows면 `%USERPROFILE%\.local\bin\agy.exe` 등) → PATH의 `'agy'`
   - `inspectAgy()`: 설치 여부 확인 (`agy --version`), 미설치 시 에러 메시지 반환
   - `askAgy(prompt, { cwd, signal, onUpdate, onActivity, mode, timeout })`:
     - `spawn` 시 `env`에 `NO_COLOR: '1'` 설정, `CLAUDECODE` / `CLAUDE_CODE_ENTRYPOINT` / `CODEX_THREAD_ID` 제거 (`providers.mjs`와 동일)
     - `--output-format stream-json` 파싱 (실제 `agy` 출력 스키마는 설치된 버전에서 `agy -p "hi" --output-format stream-json`으로 샘플 1회 확인 후 파서 작성)
     - `signal` abort 시 자식 프로세스 종료 처리
     - PC 권한이 꺼진 상태(`chat`)에서는 `--dangerously-skip-permissions`를 절대 붙이지 않기
2. **`server.mjs` 연동**
   - `createDeskRequest()` 직후 `agy` 자동 실행 시도
   - 이미 `outbox` 파일이 생성되어 `deskReply`가 처리됐으면 중복 호출 방지 (`request.status === 'pending'` 체크)
   - 실행 실패 시 에러를 `request.error` 등에 기록해 카드에서 수동 복붙 fallback 가능하게 유지
   - 방 삭제·중지 시 실행 중인 `agy` 프로세스 `AbortController`로 정리
3. **실제 샘플 출력 검증**
   - `agy 1.6.3` 설치는 완료되었으므로 (`/Users/rascal/.local/bin/agy`), 로그인(`agy login`) 후 구현 전에 아래 명령으로 정확한 JSON/NDJSON 이벤트 스키마를 1회 확인하세요:
     - `agy models`
     - `agy usage`
     - `agy -p "ping" --output-format json`
     - `agy -p "ping" --output-format stream-json`

---

## 5. 주의사항

- **보안/권한**: `--dangerously-skip-permissions`는 AI 톡 방의 PC 권한이 **전체 권한(`full`)** 일 때만 허용하거나, 작업 폴더(`cwd`)와 역할 지시를 엄격히 제한한 상태에서 사용하세요.
- **환경변수 정리**: Claude Code 내부에서 테스트할 때 `CLAUDECODE` 등이 상속되지 않도록 `providers.mjs`의 `startCLI()`처럼 관련 env 변수를 제거하고 `spawn`하세요.
- **인증 만료 처리**: `stderr`나 JSON 에러에 로그인 필요 메시지가 오면 사용자에게 *"터미널에서 `agy`를 실행해 로그인하세요"* 라고 안내하고 파일 데스크로 fallback하세요.
