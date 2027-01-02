(()=>{'use strict';
const KEY='maqamEntrySeen_v1';
try{if(sessionStorage.getItem(KEY)==='1')return}catch(_){}
if(document.getElementById('maqamEntry'))return;
const overlay=document.createElement('section');
overlay.id='maqamEntry';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-labelledby','maEntryTitle');
overlay.innerHTML='<div class="ma-entry-panel"><button type="button" class="ma-entry-close" id="maEntryClose" aria-label="إغلاق شاشة الترحيب" title="إغلاق">×</button><img class="ma-entry-logo" src="./icon.svg?v=20270101-5" alt="شعار أكاديمية مقام"><span class="ma-entry-kicker">نفحات رمضان • علمٌ وتلاوةٌ وتدبّر</span><h1 id="maEntryTitle">أكاديمية مقام</h1><p>مساحة متكاملة لتعلّم القرآن الكريم، وإتقان التلاوة والتجويد، وفهم المقامات، والحفظ والذكر.</p><button type="button" class="ma-entry-cta" id="maEntryEnter">دخول الأكاديمية</button><small class="ma-entry-sub">رمضان مبارك • صحبة القرآن نورٌ وهداية</small></div>';
document.body.appendChild(overlay);
// Respect reduced-motion environments and keep the first interaction stable on low-end phones.
if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
 const motionGuard=document.createElement('style');
 motionGuard.textContent='#maqamEntry,#maqamEntry *{animation:none!important;transition:none!important;scroll-behavior:auto!important}';
 document.head.appendChild(motionGuard);
}
let closed=false;
const close=()=>{
 if(closed)return;closed=true;
 try{sessionStorage.setItem(KEY,'1')}catch(_){}
 overlay.classList.add('is-leaving');
 const target=document.querySelector('.main>.view.active')||document.querySelector('.main');
 const focusable=target?.querySelector('button,a,input,select,textarea,[tabindex]:not([tabindex="-1"])');
 // Remove the blocking layer synchronously: automated browsers and low-end phones
 // must never remain trapped behind a visually hidden welcome overlay.
 overlay.remove();
 (focusable||document.querySelector('.brand'))?.focus?.({preventScroll:true});
};
overlay.querySelector('#maEntryEnter').addEventListener('click',close);
overlay.querySelector('#maEntryClose').addEventListener('click',close);
overlay.addEventListener('keydown',event=>{
 if(event.key==='Escape'){event.preventDefault();close();return}
 if(event.key!=='Tab')return;
 const controls=[...overlay.querySelectorAll('button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])')].filter(el=>!el.disabled&&el.offsetParent!==null);
 if(!controls.length)return;
 const first=controls[0],last=controls[controls.length-1];
 if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}
 else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}
});
requestAnimationFrame(()=>overlay.querySelector('#maEntryEnter')?.focus({preventScroll:true}));
overlay.addEventListener('click',event=>{if(event.target===overlay)close()});
})();