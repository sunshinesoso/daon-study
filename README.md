# 다온이 개념+매일 학습 (웹앱 · PWA)

다온(예비 초2)이 폰·태블릿·PC 브라우저에서 **앱처럼 설치해** 쓰는 개념+매일 학습 웹앱입니다.
주소: <https://sunshinesoso.github.io/daon-study/>

- **콘텐츠**: 초2-1 수학 6단원 + 초3 영어 준비 4유형, **10단원 204문항** (`question-bank.js`)
  - `concepts.js` — 단원별 ‘한 입 개념’ 카드 + 인라인 SVG
  - `skill-cards.js` · `skill-diagrams.js` — 약점 보강 카드 33개(3줄 + 그림)
  - 80% 통과 게이트(하루 수학 5문항 중 4개 = 80%, 영어 4유형 순환), 오답노트, 내 기록, 부모 화면(PIN)
- **외부 글꼴 요청 0**: 글꼴(Jua·Pretendard `.woff2` 4종, SIL OFL 1.1)을 `fonts/`에 함께 담았습니다. 라이선스 원문은 `fonts/OFL-*.txt`와 `style.css` 하단에 있습니다.
- **저장**: 이 브라우저의 `localStorage`에 저장됩니다(`daily_study_*` 키). **가족 코드를 연동한 기기만** Supabase(`eaw_progress`의 `<가족코드>:DAON` 행)로 학습 기록·부모 설정 2키를 동기화합니다(코드 없으면 외부 요청 0). PIN 해시·설치 배너·가족 코드는 기기 로컬 전용입니다. Pickle 미니앱 브리지(`window.pickle`)가 있으면 그쪽 저장소를 대신 씁니다.

## 앱으로 설치 (PWA)

| 기기 | 방법 |
|---|---|
| Android Chrome·Edge | 주소를 열면 나오는 **“앱으로 설치하기”** 배너 버튼(또는 메뉴 → 앱 설치) |
| iPhone·iPad Safari | 공유 버튼 → **홈 화면에 추가** |
| PC Chrome·Edge | 주소창 오른쪽 설치 아이콘 또는 메뉴 → 앱으로 설치 |

설치 후에는 `display: standalone`으로 열리고, 서비스 워커(`sw.js`, `daon-cache-v8`)가 핵심 파일·글꼴·하늘냥 그림(`assets/cat/*.webp`)을 캐시해 **오프라인에서도** 열립니다.

## 파일

| 파일 | 역할 |
|---|---|
| `index.html` | 앱 껍데기 · manifest/아이콘/테마 메타 · 서비스 워커 등록 |
| `app.js` | 앱 로직 · 저장소 어댑터(Pickle 브리지 → localStorage → 메모리) · 설치 배너 |
| `style.css` | 스타일 · `@font-face`(woff2) · 설치 배너 |
| `question-bank.js` · `concepts.js` · `skill-cards.js` · `skill-diagrams.js` | 문항·개념·보강 카드 데이터 |
| `manifest.json` · `icon-192.png` · `icon-512.png` · `icon-maskable-512.png` | PWA 매니페스트·아이콘(하늘냥) |
| `assets/cat/*.webp` | 하늘냥 4종 표정(기본·공부·기쁨·응원, 320×320) |
| `sw.js` | 서비스 워커(네트워크 우선 + 오프라인 캐시) |
| `fonts/*.woff2` | Jua-Regular · Pretendard Regular/Bold/ExtraBold |
| `.nojekyll` | GitHub Pages에서 그대로 정적 파일로 올리기 |

## 업데이트할 때

1. 앱 파일을 고친 뒤 `sw.js`의 `CACHE_NAME`을 올립니다 (`daon-cache-v3` → `v4` …).
2. `main`에 커밋·push하면 GitHub Pages가 그대로 게시합니다(빌드 없음).
