import fs from "node:fs";
import assert from "node:assert/strict";

const sw = fs.readFileSync(new URL("../sw.js", import.meta.url), "utf8");
const manifest = JSON.parse(fs.readFileSync(new URL("../manifest.webmanifest", import.meta.url), "utf8"));
const androidManifest = fs.readFileSync(new URL("../app/src/main/AndroidManifest.xml", import.meta.url), "utf8");
const androidIcon = fs.readFileSync(new URL("../app/src/main/res/drawable/ic_launcher.xml", import.meta.url), "utf8");
const androidSplash = fs.readFileSync(new URL("../app/src/main/res/drawable/launch_background.xml", import.meta.url), "utf8");
const androidStyles = fs.readFileSync(new URL("../app/src/main/res/values/styles.xml", import.meta.url), "utf8");
const androidActivity = fs.readFileSync(new URL("../app/src/main/java/com/maqam/academy/MainActivity.java", import.meta.url), "utf8");

const coreMatch = sw.match(/const CORE = \[([\s\S]*?)\];/);
assert(coreMatch, "Service worker CORE list is missing");
const corePaths = [...coreMatch[1].matchAll(/"([^"]+)"/g)].map(match => match[1]);
assert(corePaths.length >= 7, "Offline shell must contain the minimum lightweight app resources");
assert(corePaths.includes("./academy-lazy-loader.js"), "Section loader must be available offline");
for (const path of corePaths) {
  assert(!/^https?:\/\//i.test(path), `Third-party URL must not be precached: ${path}`);
  const localPath = path === "./" ? "index.html" : path.replace(/^\.\//, "");
  assert(fs.existsSync(new URL("../" + localPath, import.meta.url)), `Missing offline shell asset: ${path}`);
}

assert.match(sw, /const CACHE = "maqam-academy-v\d+"/, "Cache must use a versioned namespace");
assert.match(sw, /url\.origin !== self\.location\.origin/, "Third-party requests must bypass the service worker");
assert.match(sw, /request\.mode === "navigate"/, "Navigation must have an offline fallback");
assert.match(sw, /cache\.match\(request,\s*\{\s*ignoreSearch:\s*true\s*\}\)/, "Offline fallback must serve the precached copy of cache-busted local assets");
assert.match(sw, /await fetch\(request\)/, "Navigation should prefer the network while online");
assert.match(sw, /await cache\.addAll\(CORE\)/, "Core shell installation must be atomic");
assert.match(sw, /key\.startsWith\("maqam-academy-"\)/, "Only academy-owned old caches should be cleaned up");

assert.equal(manifest.display, "standalone", "PWA must remain installable as a standalone app");
assert.ok(manifest.start_url, "PWA start_url is required");
assert.match(manifest.theme_color, /^#0c1714$/i, "Installed PWA must use the new emerald identity color");
assert.match(manifest.icons?.[0]?.src||"", /icon\.svg\?v=20270101-5/, "PWA launcher must use the redesigned academy logo");
assert.match(androidManifest, /android:allowBackup="false"/, "Android backup must stay disabled for local learner data");
assert.match(androidManifest, /android:icon="@drawable\/ic_launcher"/, "Android launcher must use the redesigned icon");
assert.match(androidManifest, /android:roundIcon="@drawable\/ic_launcher"/, "Android round launcher must use the redesigned icon");
assert.match(androidIcon, /#0C1714/, "Android app icon must use the new emerald background");
assert.match(androidIcon, /#D5B66A/, "Android app icon must use the muted gold accent");
assert.match(androidSplash, /@drawable\/ic_launcher/, "Android opening screen must display the new launcher logo");
assert.match(androidStyles, /@drawable\/launch_background/, "Android theme must use the branded opening screen");
assert.match(androidActivity, /Color\.rgb\(12, 23, 20\)/, "Android WebView shell and system bars must use the unified background color");



assert.match(androidActivity, /"https"\.equalsIgnoreCase\(origin\.getScheme\(\)\)/, "Android microphone permission must require HTTPS");
assert.match(androidActivity, /"mo775kk\.github\.io"\.equalsIgnoreCase\(origin\.getHost\(\)\)/, "Android microphone permission must be restricted to the academy origin");
assert.match(androidActivity, /request\.getResources\(\)\.length != 1/, "Android microphone permission must reject unexpected permission bundles");

const recitationStudio = fs.readFileSync(new URL("../recitation-studio.js", import.meta.url), "utf8");
for (const control of ["mixerGain", "mixerPresence", "mixerCompression", "mixerThreshold", "mixerReset"]) {
  assert.match(recitationStudio, new RegExp('id="' + control + '"'), `Missing live audio mixer control: ${control}`);
}
assert.match(recitationStudio, /createDynamicsCompressor\(\)/, "Recording chain must use dynamic compression");
assert.match(recitationStudio, /limiter\.threshold\.value=-3/, "Recording chain must include a peak limiter");
assert.match(recitationStudio, /limiter\.connect\(recordOut\)/, "Processed mixer output must feed the saved recording");
assert.match(recitationStudio, /makeup\.gain\.setTargetAtTime/, "Mixer gain changes must update the live recording chain");
assert.match(recitationStudio, /mixerLow/, "Studio must expose low-frequency EQ");
assert.match(recitationStudio, /mixerAir/, "Studio must expose high-frequency EQ");
assert.match(recitationStudio, /exportMasterWav/, "Studio must expose post-recording WAV mastering");
assert.match(recitationStudio, /OfflineAudioContext/, "WAV mastering must render an offline processed copy");
assert.match(recitationStudio, /wavBlob\(rendered\)/, "Mastering must export a PCM WAV file");
assert.match(recitationStudio, /downloadOriginalRecitation/, "The unmodified original recording must remain downloadable");

console.log(`PWA policy checks passed: ${corePaths.length} local shell assets, same-origin caching, offline navigation fallback, and Android backup privacy.`);

assert.match(recitationStudio, /readerNextAyah/, "Reading cursor must provide manual next-ayah navigation");
assert.match(recitationStudio, /readerPrevAyah/, "Reading cursor must provide previous-ayah navigation");
assert.match(recitationStudio, /reader-current/, "Current ayah must be visually highlighted");
assert.match(recitationStudio, /mixerWindCut/, "Mixer must expose adjustable low-cut wind/rumble reduction");
assert.ok(recitationStudio.includes("noiseSuppression:$('#mixerNoise').value==='browser'"), "Noise suppression preference must be passed to microphone capture");
assert.match(recitationStudio, /originalBlob=blob/, "Original recording must be preserved separately from the processed master");

const learningCenter = fs.readFileSync(new URL("../academy-learning-center.js", import.meta.url), "utf8");
const completePath = fs.readFileSync(new URL("../academy-complete-learning-path.js", import.meta.url), "utf8");
const liveAudioLab = fs.readFileSync(new URL("../academy-live-audio-lab.js", import.meta.url), "utf8");
const liveAudioTests = fs.readFileSync(new URL("../academy-live-audio-tests.js", import.meta.url), "utf8");
const indexHtml = fs.readFileSync(new URL("../index.html", import.meta.url), "utf8");
const lazyLoader = fs.readFileSync(new URL("../academy-lazy-loader.js", import.meta.url), "utf8");
assert.match(indexHtml, /data-lazy-script="\.\/academy-learning-center\.js"/, "Integrated learning center must be registered for on-demand loading");
assert.match(lazyLoader, /\.\/academy-learning-center\.js/, "Learning center must be loaded on demand and cached after use");
assert.match(completePath, /const stages=\[/, "Complete curriculum must define the ordered educational roadmap");
assert.match(completePath, /نفذت التدريب بنفسي/, "Each lesson must require practical completion");
assert.match(completePath, /مراجعة مستحقة/, "The curriculum must surface spaced reviews");
assert.doesNotMatch(learningCenter, /const stages=\[/, "Weekly planner must not duplicate the curriculum stages");
assert.doesNotMatch(learningCenter, /const tools=\[/, "Weekly planner must not duplicate the tools directory");
assert.match(indexHtml, /id="curriculum"/, "Complete curriculum needs its own independent view");
assert.match(indexHtml, /id="studycenter"/, "Study center needs its own independent view");
assert.match(indexHtml, /id="recitation"/, "Recitation studio needs its own independent view");
assert.match(indexHtml, /id="audiolab"/, "Live audio lab needs its own independent view");
assert.match(indexHtml, /id="references"/, "Maqam audio references need their own independent view");
assert.match(indexHtml, /id="reviewcenter"/, "Memorization review center needs its own independent view");
assert.match(indexHtml, /id="more"/, "Compact tools directory needs its own independent view");
assert.match(indexHtml, /more-tool/, "Compact tools directory must provide independent destinations");
assert.match(completePath, /getElementById\(\x27curriculum\x27\)/, "Complete curriculum must mount only in its dedicated page");
assert.match(learningCenter, /getElementById\(\x27studycenter\x27\)/, "Study center must mount only in its dedicated page");
assert.match(liveAudioLab, /querySelector\(\x27#audiolab\x27\)/, "Live audio lab must mount only in its dedicated page");
assert.match(indexHtml, /data-lazy-script="\.\/academy-live-audio-tests\.js"/, "Practical live audio tests must be registered for on-demand loading");
assert.match(lazyLoader, /\.\/academy-live-audio-tests\.js/, "Practical live audio tests must be loaded on demand and cached after use");
for (const testId of ["lacTestSteady", "lacTestGlide", "lacTestSignal"]) assert.match(liveAudioTests, new RegExp(testId), `Missing practical audio test: ${testId}`);
assert.match(liveAudioTests, /createElement\(\x27style\x27\)/, "Practical test interface must provide its own responsive layout");
assert.match(recitationStudio, /querySelector\(\x27#recitation\x27\)/, "Recitation studio must mount only in its dedicated page");
const maqamReferences = fs.readFileSync(new URL("../maqam-reference-library.js", import.meta.url), "utf8");
const studyHub = fs.readFileSync(new URL("../academy-study-hub.js", import.meta.url), "utf8");
const maqamAtlas = fs.readFileSync(new URL("../academy-maqam-atlas.js", import.meta.url), "utf8");
assert.match(maqamReferences, /querySelector\(\x27#references\x27\)/, "Maqam reference library must mount only in its dedicated page");
assert.match(studyHub, /getElementById\(\x27reviewcenter\x27\)/, "Review center must mount only in its dedicated page");
assert.match(maqamAtlas, /getElementById\(\x27learn\x27\)/, "Maqam atlas must remain in the dedicated maqam learning page");
assert.match(maqamAtlas, /host\.prepend\(section\)/, "Maqam atlas must not mount inside the separate audio references page");
assert.equal((completePath.match(/\{id:'(?:start|letters|vowels|articulation|tajweed|mushaf|memorize|voice|maqamat|mastery)'/g)||[]).length,10,"Complete curriculum must retain all ten ordered stages");
assert.match(learningCenter, /maqamLearningCenter_v1/, "Weekly learning plan must persist locally");

const designCss = fs.readFileSync(new URL("../academy-design-system.css", import.meta.url), "utf8");
const homeCss = fs.readFileSync(new URL("../academy-home-redesign.css", import.meta.url), "utf8");
assert.ok(indexHtml.includes("academy-design-system.css"), "Unified academy stylesheet must be linked");
assert.ok(!indexHtml.includes("academy-cinematic-pages.css"), "Retired cinematic theme layer must not be loaded");
assert.ok(!indexHtml.includes("academy-premium-interface.css"), "Retired premium theme layer must not be loaded");
assert.ok(!indexHtml.includes("academy-clean-academy.css"), "Retired global shell stylesheet must not be loaded");
assert.ok(indexHtml.includes("academy-entry.js"), "New academy entry screen must be integrated");
assert.ok(indexHtml.includes("academy-design-system.css"), "Unified design system must be integrated");
assert.ok(lazyLoader.includes("./academy-entry.js"), "Entry screen must be loaded on demand and cached after use");
assert.ok(sw.includes("./academy-design-system.css"), "Design system must be cached for offline use");
assert.match(designCss, /grid-template-columns:repeat\(5,minmax\(0,1fr\)\)/, "Mobile bottom navigation must use five balanced destinations");
assert.match(designCss, /#academyPageBack/, "Focused screens must have a visible close/back control");
const focusedNavigation = fs.readFileSync(new URL("../academy-focused-navigation.js", import.meta.url), "utf8");
assert.match(focusedNavigation, /function pruneBottomNavigation/, "Dynamic tools must not expand the canonical mobile navigation");
assert.match(focusedNavigation, /mobileDestinations=\[/, "Mobile navigation must have one canonical five-destination list");
assert.match(focusedNavigation, /new MutationObserver\(pruneBottomNavigation\)/, "Dynamic modules must be prevented from reintroducing extra bottom-bar buttons");
assert.ok(indexHtml.includes("academy-page-mode"), "Section navigation must switch to a focused page mode");
assert.ok(fs.readFileSync(new URL("../academy-focused-navigation.js", import.meta.url), "utf8").includes("history.replaceState"), "Section navigation must support browser history");
assert.ok(designCss.includes("body.academy-page-mode .side"), "Side navigation must be hidden inside a focused section");
assert.ok(homeCss.includes("#maqamDashboard .ma-tool-grid"), "Unified Quran dashboard must style the Mushaf navigation cards");
assert.ok(sw.includes("./academy-design-system.css"), "Unified academy stylesheet must be cached for offline use");
const accessibilityCss = fs.readFileSync(new URL("../academy-accessibility-mushaf.css", import.meta.url), "utf8");
assert.ok(indexHtml.includes("academy-accessibility-mushaf.css"), "Accessible typography and Mushaf styles must be linked");
assert.ok(lazyLoader.includes("./academy-accessibility-mushaf.css"), "Accessible typography and Mushaf styles must be cached");
for (const control of ["fontDown", "fontUp", "fontReset"]) assert.ok(indexHtml.includes('id="' + control + '"'), "Missing accessible font-size control: " + control);
assert.match(indexHtml, /maqam_accessible_font_scale_v1/, "Accessible font size must persist locally");
assert.match(accessibilityCss, /--maqam-font-scale/, "Accessible typography must use a shared scale");
assert.match(accessibilityCss, /mushaf-page-nav/, "Mushaf page number footer must be styled");



const platformServices = fs.readFileSync(new URL("../academy-platform-services.js", import.meta.url), "utf8");
assert.ok(indexHtml.includes("academy-platform-services.js"), "Daily platform services must be integrated");
assert.ok(indexHtml.includes("academy-platform-services.css"), "Daily platform services styles must be integrated");
assert.ok(lazyLoader.includes("./academy-platform-services.js"), "Daily platform services must be cached offline");
assert.ok(lazyLoader.includes("./academy-platform-services.css"), "Daily platform service styles must be cached offline");
for (const control of ["mpsPrayerForm", "mpsPrayerTimes", "mpsKCreate", "mpsKPlan", "mpsZTap", "mpsZReset"]) {
  assert.ok(platformServices.includes('id="' + control + '"'), "Missing daily platform service control: " + control);
}
assert.match(platformServices, /api\.aladhan\.com\/v1\/timingsByCity/, "Prayer times must use a live provider rather than fixed sample times");
assert.match(platformServices, /maqamKhatmah_v1/, "Khatmah plan must persist locally");
assert.match(platformServices, /maqamTasbih_v1/, "Tasbih count must persist locally");
assert.match(platformServices, /misrquran\.gov\.eg/, "Radio must link to the official broadcaster rather than an unverified stream");
const homeDashboard = fs.readFileSync(new URL("../academy-professional-dashboard.js", import.meta.url), "utf8");
assert.match(homeDashboard, /maResumeButton/, "The gold home card must expose a working resume-reading action");
assert.match(homeDashboard, /maqamQuranPosition/, "Home resume card must read the saved Quran position");
assert.match(homeDashboard, /maqamMushafPosition/, "Home resume card must read the saved Mushaf page");
assert.match(homeDashboard, /استأنف/, "Home must explain when the student has a saved reading position");
assert.doesNotMatch(platformServices, /mpsResumeReading/, "Daily services must not add a duplicate legacy resume card");
const reciterPractice = fs.readFileSync(new URL("../academy-reciter-practice.js", import.meta.url), "utf8");
assert.ok(indexHtml.includes("academy-reciter-practice.js"), "Reciter practice studio must be integrated");
assert.ok(lazyLoader.includes("./academy-reciter-practice.js"), "Reciter practice studio must be included in the offline shell");
for (const control of ["mrpReciter", "mrpStyle", "mrpSurah", "mrpLoad", "mrpReference", "mrpPrev", "mrpNext", "mrpVerses", "mrpRepeatStart", "mrpRepeatStop", "mrpRecord", "mrpStopRecord", "mrpStudent"]) {
  assert.match(reciterPractice, new RegExp('id="' + control + '"'), `Missing reciter practice control: ${control}`);
}
assert.match(reciterPractice, /getUserMedia/, "Practical recitation recording must request microphone access only on user action");
assert.match(reciterPractice, /beforeunload/, "Practice recording tracks and temporary object URLs must be cleaned up");
assert.ok(reciterPractice.includes("api.mp3quran.net/v4"), "Reciter audio catalog API must be integrated");

assert.match(recitationStudio, /originalBlob=null/, "Original recording blob must be initialized before capture");
assert.match(recitationStudio, /mushafPageNumber/, "Mushaf must expose a page number control below the page");
assert.match(recitationStudio, /mushafFlipPrev/, "Mushaf must support previous-page flipping");
assert.match(recitationStudio, /mushafFlipNext/, "Mushaf must support next-page flipping");
assert.match(recitationStudio, /touchend/, "Mushaf must support touch swipe page turning");



const inclusiveLearning = fs.readFileSync(new URL("../academy-inclusive-learning.js", import.meta.url), "utf8");
assert.ok(indexHtml.includes("academy-inclusive-learning.js"), "Inclusive learner paths and live reciter catalogue must be integrated");
assert.ok(lazyLoader.includes("./academy-inclusive-learning.js"), "Inclusive learner paths and live reciter catalogue must be cached offline");
assert.match(inclusiveLearning, /reciters\?all=true&limit=200/, "Reciter directory must request the full paginated catalogue");
assert.match(inclusiveLearning, /mrpReciterSearch/, "Reciter directory must provide accessible search");
assert.match(inclusiveLearning, /عرض '\+filtered\.length\+' من '\+catalogue\.length/, "Reciter directory must show filtered and total counts");
assert.match(inclusiveLearning, /data-audience="child"/, "Learning paths must include children");
assert.match(inclusiveLearning, /data-audience="senior"/, "Learning paths must include older learners");
assert.match(inclusiveLearning, /maqam_audience_mode_v1/, "Learner display preference must persist locally");

const phraseContourCoach = fs.readFileSync(new URL("../academy-phrase-contour-coach.js", import.meta.url), "utf8");
assert.ok(indexHtml.includes("academy-phrase-contour-coach.js"), "Guided phrase contour coach must be integrated");
assert.ok(lazyLoader.includes("./academy-phrase-contour-coach.js"), "Guided phrase contour coach must be cached offline");
for (const control of ["mpcAnalyzeRef", "mpcAnalyzeStudent", "mpcCompare", "mpcChart", "mpcGuide"]) {
  assert.ok(phraseContourCoach.includes('id="' + control + '"'), "Missing guided contour control: " + control);
}
assert.match(phraseContourCoach, /decodeAudioData/, "Phrase coach must decode audio locally for pitch analysis");
assert.match(phraseContourCoach, /Math\.log2/, "Phrase coach must calculate relative pitch movement");
assert.match(phraseContourCoach, /CORS/, "Phrase coach must explain cross-origin audio analysis fallback");


const segmentTrainer = fs.readFileSync(new URL("../academy-segment-practice.js", import.meta.url), "utf8");
assert.ok(indexHtml.includes("academy-segment-practice.js"), "Manual segment practice must be integrated");
assert.ok(lazyLoader.includes("./academy-segment-practice.js"), "Manual segment practice must be available offline");
for (const control of ["mstStart", "mstEnd", "mstMarkStart", "mstMarkEnd", "mstCount", "mstSpeed", "mstPlay", "mstStop"]) assert.ok(segmentTrainer.includes(control), "Missing segment practice control: " + control);
assert.match(segmentTrainer, /timeupdate/, "Segment trainer must monitor playback boundaries");
assert.match(segmentTrainer, /preservesPitch/, "Segment trainer must request pitch preservation when supported");
assert.match(segmentTrainer, /يدويًا/, "Segment boundaries must be clearly described as manual, not automatic verse alignment");


assert.ok(indexHtml.includes("academy-design-system.css"), "Unified clean academy stylesheet must be integrated");
assert.ok(indexHtml.includes("academy-agent-orchestra.js"), "Expert council must be integrated");
assert.ok(indexHtml.includes("academy-global-search.js"), "Global academy search must be integrated");
assert.ok(sw.includes("./academy-design-system.css"), "Unified clean academy stylesheet must be cached offline");
assert.ok(lazyLoader.includes("./academy-agent-orchestra.js"), "Expert council must be cached offline");
assert.ok(indexHtml.includes("academy-azkar-data.js"), "Morning and evening adhkar text must be integrated");
assert.ok(indexHtml.includes("academy-azkar.js"), "Interactive adhkar counters and session controls must be integrated");
assert.ok(indexHtml.includes("academy-azkar.css"), "Adhkar reading interface stylesheet must be integrated");
assert.ok(lazyLoader.includes("./academy-azkar-data.js"), "Adhkar text data must be cached offline");
assert.ok(lazyLoader.includes("./academy-azkar.js"), "Adhkar reader must be cached offline");
assert.ok(lazyLoader.includes("./academy-azkar.css"), "Adhkar styles must be cached offline");
assert.ok(!sw.includes("./academy-cinematic-pages.css"), "Retired theme CSS must not be precached");


const guidedPractice = fs.readFileSync(new URL("../academy-practice-path.js", import.meta.url), "utf8");
const guidedPracticeCss = fs.readFileSync(new URL("../academy-practice-path.css", import.meta.url), "utf8");
assert.ok(indexHtml.includes("academy-practice-path.js"), "Guided practice module must be linked");
assert.ok(indexHtml.includes("academy-practice-path.css"), "Guided practice stylesheet must be linked");
assert.ok(lazyLoader.includes("./academy-practice-path.js"), "Guided practice module must be cached offline");
assert.ok(lazyLoader.includes("./academy-practice-path.css"), "Guided practice stylesheet must be cached offline");
for (const control of ["mgpTrack","mgpDuration","mgpGoal","mgpStart","mgpPause","mgpResetTimer","mgpOpenTool","mgpNext","mgpReflection","mgpSave","mgpClear","mgpHistory"]) {
  assert.ok(guidedPractice.includes('id="' + control + '"'), "Missing guided practice control: " + control);
}
assert.match(guidedPractice, /maqamGuidedPractice_v1/, "Guided practice progress must use a dedicated local key");
assert.match(guidedPractice, /setInterval/, "Guided practice must provide a working timer");
assert.match(guidedPractice, /clearInterval/, "Guided practice must release its timer");
assert.match(guidedPractice, /tracks\[current\.track\]/, "Guided practice must load the selected learning path");
assert.match(guidedPracticeCss, /prefers-reduced-motion/, "Guided practice must respect reduced-motion preferences");
