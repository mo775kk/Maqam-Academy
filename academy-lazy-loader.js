(()=>{'use strict';
const S={
home:['./academy-entry.js?v=20270101-3','./academy-runtime-repair.js','./academy-focused-navigation.js','./academy-global-search.js','./academy-professional-dashboard.js?v=20270101-8','./academy-complete-learning-path.js','./academy-daily-ayah.js','./academy-motivation.js','./academy-global-reciter-audio.js?v=20270101-4','./academy-platform-services.js','./academy-worship-companion.js?v=20270101-3'],
learn:['./academy-maqam-atlas.js','./maqam-reference-library.js','./academy-audio-lesson-library.js?v=20270101-1','./academy-structured-lessons.js?v=20270101-2','./academy-understanding-guide.js?v=20270101-1','./curriculum.js','./academy-complete-learning-path.js'],
tajweed:['./academy-articulation.js','./academy-skills-lab.js','./academy-foundation-course.js','./academy-structured-lessons.js?v=20270101-2'],
voice:['./academy-voice-tutor.js'],
audiolab:['./academy-live-audio-lab.js','./academy-live-audio-tests.js','./maqam-visual-studio.js','./academy-audio-scenarios.js','./academy-segment-practice.js','./academy-phrase-contour-coach.js'],
recitation:['./recitation-studio.js?v=20270101-10','./academy-ayah-tafsir.js?v=20270101-5','./academy-global-reciter-audio.js?v=20270101-4','./academy-reciter-practice.js','./academy-audio-teacher.js','./academy-inclusive-learning.js','./academy-segment-practice.js','./academy-phrase-contour-coach.js'],
progress:['./academy-review-management.js','./academy-study-hub.js','./academy-motivation.js'],
curriculum:['./curriculum.js','./academy-complete-learning-path.js','./academy-structured-lessons.js?v=20270101-2'],
studycenter:['./academy-learning-center.js','./academy-study-hub.js','./academy-motivation.js'],
references:['./maqam-reference-library.js','./academy-audio-lesson-library.js?v=20270101-1','./academy-global-reciter-audio.js?v=20270101-4'],
reviewcenter:['./academy-review-management.js','./academy-study-hub.js'],
adhan:['./academy-adhan-qibla.js'],
azkar:['./academy-azkar-data.js?v=20270101-1','./academy-azkar.js?v=20270101-3','./academy-worship-companion.js?v=20270101-3'],
more:['./academy-platform-services.js','./academy-plus.js','./academy-assessment.js','./academy-agent-orchestra.js'],
practice:['./academy-practice-path.js'],
identify:['./academy-live-audio-lab.js','./academy-live-audio-tests.js'],
imitate:['./academy-global-reciter-audio.js?v=20270101-4'],
hifz:['./recitation-studio.js?v=20270101-10'],
maqamAssessment:['./academy-assessment.js'],
reciters:['./academy-reciter-practice.js','./academy-global-reciter-audio.js?v=20270101-4','./academy-audio-teacher.js']
};
const C={
home:['./academy-home-redesign.css?v=20270101-9','./academy-daily-ayah.css','./academy-platform-services.css?v=5','./academy-worship-companion.css?v=20270101-3'],
learn:['./academy-maqam-atlas.css','./academy-structured-lessons.css?v=20270101-3','./academy-understanding-guide.css?v=20270101-2','./academy-audio-lesson-library.css?v=20270101-2'],
tajweed:['./academy-accessibility-mushaf.css','./academy-structured-lessons.css?v=20270101-3'],
voice:['./academy-accessibility-mushaf.css'],
audiolab:['./academy-accessibility-mushaf.css'],
recitation:['./academy-accessibility-mushaf.css','./academy-mushaf-first.css','./academy-reading-focus.css','./academy-ayah-tafsir.css?v=20270101-2'],
practice:['./academy-practice-path.css','./academy-learning-flow.css'],
adhan:['./academy-adhan-qibla.css'],
azkar:['./academy-azkar.css','./academy-worship-companion.css?v=20270101-3'],
more:['./academy-platform-services.css?v=5'],
studycenter:['./academy-learning-flow.css'],
references:['./academy-audio-lesson-library.css?v=20270101-2'],
progress:['./academy-learning-flow.css']
};
const scripts=new Map(),styles=new Map(),tasks=new Map();
function addScript(src){if(scripts.has(src))return scripts.get(src);const p=new Promise((ok,no)=>{const e=document.createElement('script');e.src=src;e.async=false;e.onload=ok;e.onerror=()=>no(Error('script '+src));document.body.append(e)});scripts.set(src,p);return p}
function addStyle(src){if(styles.has(src))return styles.get(src);const p=new Promise((ok,no)=>{const e=document.createElement('link');e.rel='stylesheet';e.href=src;e.onload=ok;e.onerror=()=>no(Error('css '+src));document.head.append(e)});styles.set(src,p);return p}
async function load(view){if(tasks.has(view))return tasks.get(view);const p=(async()=>{const entry=view==='home'?'./academy-entry.js?v=20270101-3':null;if(entry){try{await addScript(entry)}catch(e){console.error('[Maqam entry]',e)}}await Promise.all((C[view]||[]).map(addStyle));for(const src of S[view]||[]){if(src===entry)continue;try{await addScript(src)}catch(e){console.error('[Maqam]',e)}}})();tasks.set(view,p);return p}
window.MaqamLazy={load};
const first=(location.hash||'#home').slice(1);load(S[first]?first:'home');
document.addEventListener('click',e=>{const b=e.target.closest('[data-view],[data-go]');if(b){const id=b.dataset.view||b.dataset.go;if(id)load(id)}},{passive:true});
})();