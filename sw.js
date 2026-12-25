/* 다온이 개념+매일 학습 — 서비스 워커 (오프라인 캐시)
 *
 * 전략: 네트워크 우선.
 *  - 같은 출처(GitHub Pages)의 GET 요청만 다룬다. 외부 요청은 건드리지 않는다.
 *  - 네트워크에서 받아오면 성공한 200 응답을 캐시에 복사해 둔다(다음 오프라인 때 사용).
 *  - 오프라인이면 캐시에서 응답하고, 페이지 이동이면 index.html을 대신 돌려준다.
 *  - 앱 파일을 바꿔 배포하면 아래 CACHE_NAME의 버전을 올린다(daon-cache-v3 → v4 …).
 *    activate에서 예전 캐시는 지운다.
 */
const CACHE_NAME = 'daon-cache-v3';

// 첫 설치 때 미리 받아 둘 핵심 파일(오프라인에서도 첫 화면이 열리도록)
const CORE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './question-bank.js',
  './concepts.js',
  './skill-cards.js',
  './skill-diagrams.js',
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
  './assets/cat/cat_cheer.webp'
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
      await Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)));
      await self.clients.claim();
    })()
  );
});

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
