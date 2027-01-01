(()=>{'use strict';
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
const styles=new Map(),tasks=new Map();
function addStyle(src){if(styles.has(src))return styles.get(src);const p=new Promise((ok,no)=>{const e=document.createElement('link');e.rel='stylesheet';e.href=src;e.onload=ok;e.onerror=()=>no(Error('css '+src));document.head.append(e)});styles.set(src,p);return p}
async function load(view){if(tasks.has(view))return tasks.get(view);const p=Promise.all((C[view]||[]).map(addStyle)).catch(e=>console.error('[Maqam styles]',e));tasks.set(view,p);return p}
window.MaqamLazy={load};
const first=(location.hash||'#home').slice(1);load(first);
document.addEventListener('click',e=>{const b=e.target.closest('[data-view],[data-go]');if(b){const id=b.dataset.view||b.dataset.go;if(id)load(id)}},{passive:true});
})();