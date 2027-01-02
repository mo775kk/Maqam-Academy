"use strict";

const CACHE = "maqam-academy-v152";
const CORE = [
  "./",
  "./index.html",
  "./academy-design-system.css",
  "./academy-ramadan-polish.css",
  "./academy-lazy-loader.js",
  "./academy-entry.js",
  "./manifest.webmanifest",
  "./icon.svg"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // addAll is atomic: an incomplete shell must not be marked as installed.
    await cache.addAll(CORE);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter(key => key.startsWith("maqam-academy-") && key !== CACHE)
        .map(key => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  // Never intercept or persist third-party requests (Quran API, media, fonts, etc.).
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    // Prefer the latest page when online; fall back to the installed shell offline.
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          await cache.put("./index.html", response.clone());
        }
        return response;
      } catch (error) {
        return (await cache.match(request, { ignoreSearch: true })) ||
          (await cache.match("./index.html")) ||
          new Response("الأكاديمية غير متاحة دون اتصال بعد. افتحها مرة أثناء الاتصال بالإنترنت.", {
            status: 503,
            statusText: "Offline shell unavailable",
            headers: { "Content-Type": "text/plain; charset=utf-8" }
          });
      }
    })());
    return;
  }

  // Network-first for app code and styles so published fixes are not hidden by an old PWA cache.
  // Keep the last successful copy as an offline fallback.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const isAppAsset = /\.(?:js|css|html)(?:$|\?)/i.test(url.pathname + url.search);
    if (isAppAsset) {
      try {
        const response = await fetch(request, { cache: "no-store" });
        if (response && response.ok && response.type !== "opaque") {
          await cache.put(request, response.clone());
        }
        return response;
      } catch (error) {
        const cached = await cache.match(request, { ignoreSearch: true });
        if (cached) return cached;
        throw error;
      }
    }

    const cached = await cache.match(request);
    if (cached) return cached;
    const response = await fetch(request);
    if (response && response.ok && response.type !== "opaque") {
      await cache.put(request, response.clone());
    }
    return response;
  })());
});
