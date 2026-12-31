(()=>{'use strict';
const destinations={
 academyGlobalSearch:'home',
 maqamDashboard:'home',
 academyMaqamAtlas:'learn',
 maqamGuidedPractice:'practice',
 recitationStudio:'recitation',
 maqamReviewManager:'reviewcenter',
 maqamStudyHub:'reviewcenter',
 liveAudioCoach:'audiolab',
 maqamVisualStudio:'audiolab',
 maqamAudioTeacher:'learn',
 maqamVoiceTutor:'studycenter',
 maqamFoundationCourse:'tajweed',
 articulationLab:'tajweed',
 maqamSkillsLab:'tajweed',
 maqamInclusivePath:'curriculum',
 maqamReciterPractice:'reciters',
 maqamSegmentTrainer:'reciters',
 academyPlus:'tajweed'
};
const $=id=>document.getElementById(id);
const aliases={assessment:'maqamAssessment',expertCouncil:'agent-team',experts:'agent-team',council:'agent-team'};
function resolvePage(id){
 const wanted=aliases[id]||id;
 const direct=$(wanted);
 if(direct?.classList.contains('view'))return direct;
 const owner=destinations[wanted]||destinations[id];
 const page=owner&&$(owner);
 return page?.classList.contains('view')?page:null;
}
function placeModules(){
 for(const [id,target] of Object.entries(destinations)){
  const node=$(id),host=$(target);
  if(node&&host&&!host.contains(node))host.appendChild(node);
 }
}
function setCurrentPage(){
 const active=document.querySelector('.main>.view.active');
 if(!active)return;
 const back=$('academyPageBack');
 if(back)back.hidden=active.id==='home';
 document.body.classList.toggle('academy-page-mode',active.id!=='home');
 document.querySelectorAll('.navbtn[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===active.id));
 document.querySelectorAll('.bottomnav [data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===active.id));
 active.setAttribute('aria-current','page');
 document.querySelectorAll('.main>.view:not(.active)').forEach(v=>v.removeAttribute('aria-current'));
}
function onNavigation(event){
 const control=event.target?.closest?.('[data-view],[data-go]');
 if(!control)return;
 const requested=control.dataset.view||control.dataset.go, page=resolvePage(requested);
 if(!page)return;
 const id=page.id;
 if(typeof window.go==='function'){
  event.preventDefault();event.stopImmediatePropagation();
  window.go(id);
  history.replaceState(null,'','#'+id);
  setCurrentPage();
  window.scrollTo(0,0);
 }
}
function ensureBackButton(){
 const actions=document.querySelector('.top-actions');
 if(!actions||$('academyPageBack'))return;
 const back=document.createElement('button');
 back.type='button';back.id='academyPageBack';back.className='iconbtn';
 back.textContent='← الرئيسية';back.setAttribute('aria-label','العودة إلى الصفحة الرئيسية');
 back.addEventListener('click',()=>{if(typeof window.go==='function')window.go('home')});
 actions.prepend(back);
}
function init(){
 ensureBackButton();
 placeModules();
 if(typeof window.go==='function'&&!window.go.__maqamFocused){
  const originalGo=window.go;
  const wrappedGo=function(id,opts){
   originalGo.call(this,id,opts);
   const target=$(id);
   if(target?.classList.contains('view')){
    history.replaceState(null,'','#'+id);
    setCurrentPage();
    window.scrollTo(0,0);
   }
  };
  wrappedGo.__maqamFocused=true;
  window.go=wrappedGo;
 }
 setCurrentPage();
 document.addEventListener('click',onNavigation,true);
 window.addEventListener('hashchange',()=>{placeModules();const id=location.hash.slice(1);const page=resolvePage(id);if(page&&typeof window.go==='function')window.go(page.id);setCurrentPage()});
 const observer=new MutationObserver(()=>{placeModules();setCurrentPage()});
 observer.observe(document.querySelector('.main')||document.body,{childList:true,subtree:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();