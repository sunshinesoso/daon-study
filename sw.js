/* 다온이 개념+매일 학습 — 서비스 워커 (오프라인 캐시)
 *
 * 전략: 네트워크 우선.
 *  - 같은 출처(GitHub Pages)의 GET 요청만 다룬다. 외부 요청은 건드리지 않는다.
 *  - 네트워크에서 받아오면 성공한 200 응답을 캐시에 복사해 둔다(다음 오프라인 때 사용).
 *  - 오프라인이면 캐시에서 응답하고, 페이지 이동이면 index.html을 대신 돌려준다.
 *  - 앱 파일을 바꿔 배포하면 아래 CACHE_NAME의 버전을 올린다(daon-cache-v3 → v4 …).
 *    activate에서 예전 캐시는 지운다.
 *  - 하늘냥 음성 강의 MP3(voice/uN/*.mp3)는 전용 캐시 daon-audio-v1 에 따로 담는다.
 *    <audio> 는 Range 요청(206 Partial Content)을 보내는데 Cache API 는 206 을 저장하지 못하므로
 *    "캐시에 200 전체를 저장해 두고, Range 요청에는 206 조각으로 잘라 답한다".
 *    daon-audio-v1 은 앱 버전(CACHE_NAME)과 따로 살아남는다 — activate 에서 지우지 않는다.
 *    ※ 음원 파일을 교체하면 AUDIO_CACHE 이름을 daon-audio-v2 로 올린다(README 규칙).
 */
const CACHE_NAME = 'daon-cache-v8';
const AUDIO_CACHE = 'daon-audio-v1';

// 첫 설치 때 미리 받아 둘 핵심 파일(오프라인에서도 첫 화면이 열리도록)
//  ※ 음성 MP3·음성 HTML 은 여기 넣지 않는다(첫 설치 3.54MiB 유지, 첫 열람·첫 재생 때 런타임 캐시).
const CORE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './question-bank.js',
  './concepts.js',
  './skill-cards.js',
  './skill-diagrams.js',
  './voice/manifest.js',
  './fonts/Jua-Regular.woff2',
  './fonts/Pretendard-Regular.woff2',
  './fonts/Pretendard-Bold.woff2',
  './fonts/Pretendard-ExtraBold.woff2',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './assets/cat/cat_default.webp',
  './assets/cat/cat_study.webp',
  './assets/cat/cat_happy.webp',
  './assets/cat/cat_cheer.webp',
  './assets/cat/cat_talk_mid.webp',
  './assets/cat/cat_talk_open.webp'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      try {
        const cache = await caches.open(CACHE_NAME);
        await Promise.all(
          CORE_ASSETS.map(async (path) => {
            try {
              const response = await fetch(new Request(path, { cache: 'reload' }));
              if (response && response.ok) await cache.put(path, response);
            } catch (error) {
              /* 한 파일을 못 받아도 설치는 계속한다 */
            }
          })
        );
      } catch (error) {
        /* 캐시를 못 열어도 설치는 계속한다 */
      }
      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      // 앱 캐시 예전 버전만 지운다 — 받아 둔 음원(AUDIO_CACHE)은 유지.
      await Promise.all(keys.filter((key) => key !== CACHE_NAME && key !== AUDIO_CACHE).map((key) => caches.delete(key)));
      await self.clients.claim();
    })()
  );
});

// ① 캐시된 전체(200) 응답을 Range 요청에 206 조각으로 잘라 답한다 (MP3 파일 <400KB, arrayBuffer 한 번이면 됨)
async function rangeFromCached(req, res) {
  const range = req.headers.get('range');
  if (!range) return res;
  const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
  if (!m) return res;
  const buf = await res.arrayBuffer();
  const total = buf.byteLength;
  let start, end;
  if (m[1] === '') {
    const n = parseInt(m[2] || '0', 10);
    start = Math.max(0, total - n);
    end = total - 1;
  } else {
    start = parseInt(m[1], 10);
    end = m[2] === '' ? total - 1 : Math.min(parseInt(m[2], 10), total - 1);
  }
  if (start >= total) {
    return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + total } });
  }
  const slice = buf.slice(start, end + 1);
  return new Response(slice, {
    status: 206,
    headers: {
      'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Length': String(slice.byteLength),
      'Content-Range': 'bytes ' + start + '-' + end + '/' + total,
      'Accept-Ranges': 'bytes'
    }
  });
}

// ② MP3 전용 핸들러: 캐시 우선, 없으면 Range 없는 전체 요청으로 받아 200을 저장
async function audioHandler(event) {
  const req = event.request;
  const cache = await caches.open(AUDIO_CACHE);
  const hit = await cache.match(req.url, { ignoreSearch: true });
  if (hit) return rangeFromCached(req, hit);
  try {
    const res = await fetch(req.url, { cache: 'no-store' }); // Range 헤더 없는 새 요청 → 200
    if (res && res.status === 200) {
      try {
        await cache.put(req.url, res.clone()); // 200 전체를 저장 (206은 저장 불가라 Range 없는 요청으로 받음)
      } catch (error) {
        /* 저장 실패해도 재생은 계속 */
      }
      return rangeFromCached(req, res);
    }
    return res;
  } catch (error) {
    return Response.error();
  }
}

self.addEventListener('fetch', (event) => {
  const request = event.request;

  // GET 이외(폼 전송 등)는 건드리지 않는다.
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // 다른 출처(외부 CDN 등)는 그대로 네트워크로 보낸다.
  if (url.origin !== self.location.origin) return;

  // 서비스 워커 범위를 벗어난 경로도 그대로 둔다.
  const scopePath = self.registration.scope.replace(self.location.origin, '');
  if (!url.pathname.startsWith(scopePath)) return;

  // 하늘냥 음성 강의 MP3 — 전용 오디오 캐시(daon-audio-v1) + Range 206 조각 응답
  if (url.pathname.startsWith(scopePath + 'voice/') && url.pathname.endsWith('.mp3')) {
    event.respondWith(audioHandler(event));
    return;
  }

  event.respondWith(
    (async () => {
      try {
        const response = await fetch(request);
        if (response && response.status === 200 && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
        }
        return response;
      } catch (error) {
        const cached = await caches.match(request, { ignoreSearch: true });
        if (cached) return cached;

        // 페이지 이동이면 미리 받아 둔 첫 화면이라도 보여 준다.
        if (request.mode === 'navigate') {
          const shell =
            (await caches.match('./index.html', { ignoreSearch: true })) ||
            (await caches.match(scopePath, { ignoreSearch: true })) ||
            (await caches.match('./', { ignoreSearch: true }));
          if (shell) return shell;
        }

        return Response.error();
      }
    })()
  );
});
