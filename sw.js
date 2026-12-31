"use strict";

const CACHE = "maqam-academy-v100";
const CORE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon.svg",
  "./curriculum.js",
  "./academy-complete-learning-path.js",
  "./academy-learning-center.js",
  "./academy-audio-teacher.js",
  "./academy-reciter-practice.js",
  "./academy-audio-scenarios.js",
  "./academy-agent-orchestra.js",
  "./academy-inclusive-learning.js",
  "./academy-phrase-contour-coach.js",
  "./academy-segment-practice.js",
  "./recitation-studio.js",
  "./academy-live-audio-lab.js",
  "./academy-pitch-worklet.js",
  "./academy-plus.js",
  "./academy-assessment.js",
  "./academy-articulation.js",
  "./academy-skills-lab.js",
  "./academy-voice-tutor.js",
  "./academy-study-hub.js",
  "./academy-motivation.js",
  "./academy-foundation-course.js",
  "./academy-runtime-repair.js",
  "./maqam-reference-library.js",
  "./maqam-visual-studio.js",
  "./maqam-academy-ui.css",
  "./academy-cinematic-pages.css",
  "./academy-accessibility-mushaf.css",
  "./academy-premium-interface.css",
  "./academy-global-search.js",
  "./academy-review-management.js",
  "./academy-professional-design.css",
  "./academy-professional-dashboard.js",
  "./academy-home-experience.js",
  "./academy-home-experience.css",
  "./academy-maqam-atlas.js",
  "./academy-maqam-atlas.css",
  "./academy-practice-path.js",
  "./academy-practice-path.css",
  "./academy-clean-layout.css",
  "./academy-focused-shell.css",
  "./academy-calm-learning.css",
  "./academy-focused-navigation.js",
  "./academy-mushaf-first.css",
  "./academy-learning-flow.css",
  "./academy-reading-focus.css",
  "./academy-visual-refresh.css"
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
        return (await cache.match(request)) ||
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

  // Cache-first for same-origin assets. A new cache version refreshes the shell on release.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(request);
    if (cached) return cached;

    const response = await fetch(request);
    if (response && response.ok && response.type !== "opaque") {
      await cache.put(request, response.clone());
    }
    return response;
  })());
});
