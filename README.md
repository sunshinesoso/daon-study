# 다온이 개념+매일 학습 (웹앱 · PWA)

다온(예비 초2)이 폰·태블릿·PC 브라우저에서 **앱처럼 설치해** 쓰는 개념+매일 학습 웹앱입니다.
주소: <https://sunshinesoso.github.io/daon-study/>

- **콘텐츠**: 초2-1 수학 6단원 + 초3 영어 준비 4유형, **10단원 204문항** (`question-bank.js`)
  - `concepts.js` — 단원별 ‘한 입 개념’ 카드 + 인라인 SVG
  - `skill-cards.js` · `skill-diagrams.js` — 약점 보강 카드 33개(3줄 + 그림)
  - 80% 통과 게이트(하루 수학 5문항 중 4개 = 80%, 영어 4유형 순환), 오답노트, 내 기록, 부모 화면(PIN)
- **외부 글꼴 요청 0**: 글꼴(Jua·Pretendard `.woff2` 4종, SIL OFL 1.1)을 `fonts/`에 함께 담았습니다. 라이선스 원문은 `fonts/OFL-*.txt`와 `style.css` 하단에 있습니다.
- **저장**: 이 브라우저의 `localStorage`에 저장됩니다(`daily_study_*` 키). **가족 코드를 연동한 기기만** Supabase(`eaw_progress`의 `<가족코드>:DAON` 행)로 학습 기록·부모 설정 2키를 동기화합니다(코드 없으면 외부 요청 0). PIN 해시·설치 배너·가족 코드는 기기 로컬 전용입니다. Pickle 미니앱 브리지(`window.pickle`)가 있으면 그쪽 저장소를 대신 씁니다.
- **하늘냥 음성 강의 (v9)**: 수학 1~6단원 + 영어 7~10단원 음성·판서 강의를 `voice/u1`~`voice/u10/`에 통합했습니다(안 A 서브페이지 · 홈 카드 + 개념 화면 버튼). 완청 기록은 새 키 `daily_study_voice_log` 하나에만 남기고(기기 로컬), 기존 `daily_study_*` 기록·80% 게이트는 바꾸지 않았습니다.
- **시작하기 직행 (v9)**: 오늘의 학습에서 수학·영어 **시작하기**를 누르면 개념 화면을 건너뛰고 오늘 단원의 하늘냥 음성·판서 강의(`voice/uN/`)가 바로 열립니다. 가능하면 자동으로 재생하고, 기기가 자동 재생을 막으면 강의 화면 가운데 **큰 `▶ 재생` 버튼**을 띄웁니다. 강의가 끝나면 완청 패널의 **문제 풀기**(또는 하단 `다 들었어요! 문제 풀기`)로 바로 문제를 시작하고(`startProblems()`), 강의 중간의 작은 `문제로 가기` 버튼으로도 바로 갈 수 있습니다. 글로 된 개념은 강의의 `개념 다시 보기` 또는 문제 화면의 `개념 다시 보기`로 봅니다. `먼저 들어 볼까요?` 안내 모달은 없앴고, **금요일 오답 재도전·토요일 미니테스트**는 강의·개념 없이 문제로 바로 갑니다.
- **복귀표**: 강의를 열 때 `sessionStorage.daily_study_return_task`에 `{ taskKey, dateKey, from: "start"|"concept"|"card" }`를 적고, 강의에서 돌아올 때 `action: "quiz"|"concept"`을 붙여 `history.back()`합니다. 앱은 새로고침(`init`)과 BFCache 복귀(`pageshow persisted`) 모두에서 이 표를 한 번만 소비하고, 표가 없으면(뒤로 가기 ←) 홈을 그대로 보여 줍니다.

## 앱으로 설치 (PWA)

| 기기 | 방법 |
|---|---|
| Android Chrome·Edge | 주소를 열면 나오는 **“앱으로 설치하기”** 배너 버튼(또는 메뉴 → 앱 설치) |
| iPhone·iPad Safari | 공유 버튼 → **홈 화면에 추가** |
| PC Chrome·Edge | 주소창 오른쪽 설치 아이콘 또는 메뉴 → 앱으로 설치 |

설치 후에는 `display: standalone`으로 열리고, 서비스 워커(`sw.js`, `daon-cache-v9`)가 핵심 파일·글꼴·하늘냥 그림(`assets/cat/*.webp`)을 캐시해 **오프라인에서도** 열립니다.

## 파일

| 파일 | 역할 |
|---|---|
| `index.html` | 앱 껍데기 · manifest/아이콘/테마 메타 · 서비스 워커 등록 |
| `app.js` | 앱 로직 · 저장소 어댑터(Pickle 브리지 → localStorage → 메모리) · 설치 배너 |
| `style.css` | 스타일 · `@font-face`(woff2) · 설치 배너 |
| `question-bank.js` · `concepts.js` · `skill-cards.js` · `skill-diagrams.js` | 문항·개념·보강 카드 데이터 |
| `manifest.json` · `icon-192.png` · `icon-512.png` · `icon-maskable-512.png` | PWA 매니페스트·아이콘(하늘냥) |
| `assets/cat/*.webp` | 하늘냥 6종 표정(기본·공부·기쁨·응원 + 말하는 입 2종 talk_mid·talk_open) |
| `voice/manifest.js` · `voice/voice-bridge.js` | 음성 강의 10단원 매니페스트(1~10 전부 `available:true`) · 완청 기록·복귀 브리지(`daily_study_voice_log` · `daily_study_return_task`) |
| `voice/u1/` ~ `voice/u10/` | 하늘냥 음성 강의 서브페이지(`index.html` + `timeline.js` + `s*.mp3`, 단원당 6~7장면 · 63개 MP3 — 수학 1~6 39개 + 영어 7~10 24개). 글꼴·고양이 그림은 `../../fonts/` · `../../assets/cat/` 공용 |
| `sw.js` | 서비스 워커(네트워크 우선 + 오프라인 캐시 · 전용 오디오 캐시 `daon-audio-v1` + Range 206 조각 응답) |
| `fonts/*.woff2` | Jua-Regular · Pretendard Regular/Bold/ExtraBold |
| `.nojekyll` | GitHub Pages에서 그대로 정적 파일로 올리기 |

## 업데이트할 때

1. 앱 파일을 고친 뒤 `sw.js`의 `CACHE_NAME`을 올립니다 (`daon-cache-v3` → `v4` …).
2. **음원 파일(MP3)을 교체했다면** `sw.js`의 `AUDIO_CACHE` 이름도 올립니다 (`daon-audio-v1` → `daon-audio-v2`). `daon-audio-v1`은 앱 버전과 따로 살아남아 앱을 고쳐도 받아 둔 음원은 유지됩니다.
3. `main`에 커밋·push하면 GitHub Pages가 그대로 게시합니다(빌드 없음).

## 하늘냥 음성 강의 폴더 규약 (`voice/uN/`)

1. 파일: `index.html` + `timeline.js` + `sN.mp3` (`fonts/`·`assets/` 폴더는 들고 오지 않음)
2. `@font-face`는 `../../fonts/*.woff2` 4종, 고양이 그림은 `../../assets/cat/*.webp` 6종(`talk_closed` 자리는 `cat_study.webp`)
3. `<script src="../voice-bridge.js"></script>` 포함, `ended` 핸들러에서 `DaonVoice.sceneEnded("<id>", idx, T.length)` 호출
4. 상단 `←` 뒤로 버튼(`daonVoiceBack()`, 복귀 동작 없이 나감) + 하단 `다 들었어요! 문제 풀기` 버튼(`daonVoicePrimary()`), `prompt:` 링크 0
5. `start` 복귀표가 있으면 자동 재생을 시도하고 막히면 `#bigPlay`(큰 재생 버튼)를 띄움 · 강의 중간 `#quickLinks`(`개념 다시 보기`·`문제로 가기`) · 마지막 장면이 끝나면 `#donePanel`(문제 풀기)
6. `manifest.js`의 `key`는 `concepts.js`의 해당 단원/유형 키와 정확히 같은 문자열

영어 9·10단원 합류: `voice/u9`~`voice/u10` 폴더 복사 + 통합 변환(u7·u8과 동일) → `manifest.js`의 해당 항목 `scenes`·`seconds`·`mp3` 실측값과 `available:true`만 채우면 끝난다.
