const CACHE = "maqam-academy-v44";
const CORE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon.svg",
  "./curriculum.js",
  "./academy-complete-learning-path.js",
  "./academy-audio-teacher.js",
  "./academy-audio-scenarios.js",
  "./academy-agent-orchestra.js",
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
  "./maqam-academy-ui.css"
];
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(async cache => {
        await cache.addAll(CORE);
        try {
          const background = await fetch("https://upload.wikimedia.org/wikipedia/commons/1/10/Al-Kaaba_in_Mecca.jpg", {mode:"no-cors"});
          if (background && (background.ok || background.type === "opaque")) await cache.put("kaaba-background-image", background);
        } catch (error) { /* Background remains network-loaded when available. */ }
      })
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
  const requestUrl = new URL(event.request.url);
  if (requestUrl.href === "https://upload.wikimedia.org/wikipedia/commons/1/10/Al-Kaaba_in_Mecca.jpg") {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match("kaaba-background-image");
      if (cached) return cached;
      try { const response = await fetch(event.request); if (response && (response.ok || response.type === "opaque")) await cache.put("kaaba-background-image", response.clone()); return response; }
      catch (error) { return new Response("", {status: 504, statusText: "Background unavailable offline"}); }
    })());
    return;
  }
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
