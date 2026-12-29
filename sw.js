const CACHE = "maqam-academy-v26";
const CORE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon.svg",
  "./curriculum.js",
  "./recitation-studio.js",
  "./academy-live-audio-lab.js",
  "./academy-plus.js",
  "./academy-assessment.js",
  "./academy-articulation.js",
  "./academy-skills-lab.js",
  "./academy-voice-tutor.js",
  "./academy-study-hub.js",
  "./academy-motivation.js",
  "./academy-foundation-course.js",
  "./academy-runtime-repair.js"
];
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(CORE))
      .then(() => self.skipWaiting())
  );
});
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req);
    if (cached) {
      fetch(req).then(response => {
        if (response && response.ok) cache.put(req, response.clone());
      }).catch(() => {});
      return cached;
    }
    try {
      const response = await fetch(req);
      if (response && response.ok) cache.put(req, response.clone());
      return response;
    } catch (error) {
      if (req.mode === "navigate") {
        const shell = await cache.match("./index.html");
        if (shell) return shell;
      }
      throw error;
    }
  })());
});
