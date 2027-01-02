(()=>{'use strict';
const S={
home:[
'./academy-professional-dashboard.js?v=20270102-1',
'./academy-global-search.js',
'./academy-runtime-repair.js',
'./academy-focused-navigation.js',
'./academy-touch-navigation.js',
'./academy-platform-services.js',
'./academy-daily-ayah.js',
'./academy-worship-companion.js?v=20270102-accuracy1',
'./academy-motivation.js',
],
learn:['./academy-maqam-atlas.js','./maqam-reference-library.js','./academy-audio-lesson-library.js?v=20270101-1','./academy-structured-lessons.js?v=20270101-2','./academy-understanding-guide.js?v=20270101-1','./curriculum.js','./academy-audio-teacher.js'],
tajweed:['./academy-articulation.js','./academy-skills-lab.js','./academy-foundation-course.js','./academy-structured-lessons.js?v=20270101-2','./academy-understanding-guide.js?v=20270101-1','./academy-assessment.js','./academy-plus.js'],
voice:['./academy-voice-tutor.js','./academy-vocal-warmup.js?v=20270102-1'],
audiolab:['./academy-live-audio-lab.js','./academy-live-audio-tests.js','./maqam-visual-studio.js','./academy-audio-scenarios.js'],
recitation:['./recitation-studio.js?v=20270101-10','./academy-ayah-tafsir.js?v=20270101-5','./academy-reciter-practice.js','./academy-audio-teacher.js','./academy-inclusive-learning.js','./academy-phrase-contour-coach.js','./academy-segment-practice.js','./academy-global-reciter-audio.js?v=20270101-4'],
progress:['./academy-review-management.js','./academy-study-hub.js'],
curriculum:['./curriculum.js','./academy-complete-learning-path.js','./academy-structured-lessons.js?v=20270101-2','./academy-inclusive-learning.js'],
studycenter:['./academy-learning-center.js','./academy-study-hub.js'],
references:['./maqam-reference-library.js','./academy-audio-lesson-library.js?v=20270101-1'],
reviewcenter:['./academy-review-management.js','./academy-study-hub.js'],
adhan:['./academy-adhan-qibla.js?v=20270102-kaaba1'],
azkar:['./academy-azkar-data.js?v=20270101-1','./academy-azkar.js?v=20270101-2','./academy-worship-companion.js?v=20270102-accuracy1'],
more:['./academy-global-search.js','./academy-platform-services.js','./academy-plus.js','./academy-assessment.js','./academy-agent-orchestra.js','./academy-worship-companion.js?v=20270102-accuracy1','./academy-motivation.js','./academy-daily-ayah.js'],
practice:['./academy-practice-path.js','./academy-practical-maqam-drills.js?v=20270102-1'],
identify:['./academy-live-audio-lab.js','./academy-live-audio-tests.js'],
imitate:['./academy-global-reciter-audio.js?v=20270101-4'],
hifz:['./recitation-studio.js?v=20270101-10'],
maqamAssessment:['./academy-assessment.js'],
assessment:['./academy-assessment.js'],
reciters:['./academy-reciter-practice.js','./academy-global-reciter-audio.js?v=20270101-4','./academy-audio-teacher.js','./academy-phrase-contour-coach.js','./academy-segment-practice.js'],
'agent-team':['./academy-agent-orchestra.js'],
'prayer-times':['./academy-platform-services.js'],
khatmah:['./academy-platform-services.js'],
radio:['./academy-platform-services.js'],
'worship-tracker':['./academy-worship-companion.js?v=20270102-accuracy1'],
'islamic-cards':['./academy-worship-companion.js?v=20270102-accuracy1']
};
const C={
home:['./academy-home-redesign.css?v=20270101-9','./academy-daily-ayah.css','./academy-platform-services.css?v=5','./academy-worship-companion.css?v=20270102-accuracy1'],
learn:['./academy-maqam-atlas.css','./academy-structured-lessons.css?v=20270101-3','./academy-understanding-guide.css?v=20270101-2','./academy-audio-lesson-library.css?v=20270101-2'],
tajweed:['./academy-accessibility-mushaf.css','./academy-structured-lessons.css?v=20270101-3','./academy-understanding-guide.css?v=20270101-2'],
voice:['./academy-accessibility-mushaf.css','./academy-vocal-warmup.css?v=20270102-1'],
audiolab:['./academy-accessibility-mushaf.css'],
recitation:['./academy-accessibility-mushaf.css','./academy-mushaf-first.css','./academy-reading-focus.css','./academy-ayah-tafsir.css?v=20270101-2'],
practice:['./academy-practice-path.css','./academy-learning-flow.css','./academy-practical-maqam-drills.css'],
adhan:['./academy-adhan-qibla.css?v=20270102-kaaba1'],
azkar:['./academy-azkar.css','./academy-worship-companion.css?v=20270102-accuracy1'],
more:['./academy-platform-services.css?v=5','./academy-worship-companion.css?v=20270102-accuracy1'],
studycenter:['./academy-learning-flow.css'],
references:['./academy-audio-lesson-library.css?v=20270101-2'],
progress:['./academy-learning-flow.css'],
curriculum:['./academy-learning-flow.css','./academy-structured-lessons.css?v=20270101-3']
};
const scripts=new Map(),styles=new Map(),tasks=new Map();
const LOAD_TIMEOUT=10000;
function bounded(promise,label){return new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('timeout '+label)),LOAD_TIMEOUT);promise.then(value=>{clearTimeout(timer);resolve(value)},error=>{clearTimeout(timer);reject(error)})})}
function addScript(src){
 const key=new URL(src,document.baseURI).pathname;
 if(scripts.has(key))return scripts.get(key);
 // Reuse an existing shell script, but wait for it if the browser is still loading it.
 const existing=[...document.scripts].find(node=>{
  try{return new URL(node.src,document.baseURI).pathname===key}catch(_){return false}
 });
 let task;
 if(existing){
  task=bounded(new Promise((resolve,reject)=>{
   if(existing.dataset.maqamLoaded==='1'||existing.readyState==='complete'){resolve();return}
   const done=()=>{existing.dataset.maqamLoaded='1';resolve()};
   const fail=()=>reject(Error('script '+src));
   existing.addEventListener('load',done,{once:true});
   existing.addEventListener('error',fail,{once:true});
   // A script that was parsed before this listener was attached is already complete.
   if(existing.dataset.maqamLoaded==='1'||existing.readyState==='complete')done();
  }),src);
 }else{
  task=bounded(new Promise((resolve,reject)=>{
   const e=document.createElement('script');e.src=src;e.async=false;
   e.onload=()=>{e.dataset.maqamLoaded='1';resolve()};
   e.onerror=()=>reject(Error('script '+src));document.body.append(e)
  }),src);
 }
 scripts.set(key,task);
 task.catch(()=>{if(scripts.get(key)===task)scripts.delete(key)});
 return task
}
function addStyle(src){if(styles.has(src))return styles.get(src);const p=bounded(new Promise((ok,no)=>{const e=document.createElement('link');e.rel='stylesheet';e.href=src;e.onload=ok;e.onerror=()=>no(Error('css '+src));document.head.append(e)}),src).catch(error=>{console.warn('[Maqam optional style]',error);return null});styles.set(src,p);return p}
async function load(view){if(tasks.has(view))return tasks.get(view);const p=(async()=>{await Promise.allSettled((C[view]||[]).map(addStyle));const sources=S[view]||[];if(view==='home'||view==='voice'){for(const src of sources){try{await addScript(src)}catch(error){console.error('[Maqam optional module]',src,error)}}}else{const results=await Promise.allSettled(sources.map(addScript));results.forEach((result,index)=>{if(result.status==='rejected')console.error('[Maqam optional module]',sources[index],result.reason)})}if(view==='home'){const home=document.getElementById('home');if(home){const dashboard=home.querySelector('#maqamDashboard'),daily=home.querySelector('#maqamDailyAyah'),services=home.querySelector('#maqamPlatformServices'),search=home.querySelector('#academyGlobalSearch');if(dashboard&&daily&&services&&search){home.insertBefore(daily,dashboard.nextSibling);home.insertBefore(services,daily.nextSibling);home.insertBefore(search,services.nextSibling)}}}})();tasks.set(view,p);p.catch(()=>{if(tasks.get(view)===p)tasks.delete(view)});return p}
window.MaqamLazy={load,has:view=>Object.prototype.hasOwnProperty.call(S,view)};
const initialAliases={assessment:'maqamAssessment',expertCouncil:'agent-team',experts:'agent-team',council:'agent-team'};
const first=(location.hash||'#home').slice(1),routeKey=initialAliases[first]||first,initialView=routeKey;const startInitialRoute=()=>load(S[routeKey]?routeKey:'home').then(()=>{const target=document.getElementById(initialView);if(target?.classList.contains('view')&&typeof window.go==='function'){window.go(initialView,{fromHash:true});history.replaceState(null,'','#'+initialView)}}).catch(error=>console.error('[Maqam initial route]',error));if(!document.getElementById('maqamEntry'))startInitialRoute();
document.addEventListener('click',e=>{if(e.target.closest('#maEntryEnter,#maEntryClose')){setTimeout(startInitialRoute,80);return}const b=e.target.closest('[data-view],[data-go]');if(b){const id=b.dataset.view||b.dataset.go;if(id)load(id)}},{passive:true});
})();