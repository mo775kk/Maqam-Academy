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
const mobileDestinations=[
 ['home','⌂','الرئيسية'],
 ['recitation','۞','المصحف'],
 ['learn','✦','التعلّم'],
 ['azkar','◉','الأذكار'],
 ['more','☰','المزيد']
];
let previousViews=[],suppressHistory=false;
function pruneBottomNavigation(){
 const bottom=document.querySelector('.bottomnav');if(!bottom)return;
 const allowed=new Set(mobileDestinations.map(item=>item[0]));
 bottom.querySelectorAll('button[data-view]').forEach(button=>{if(!allowed.has(button.dataset.view))button.remove()});
 const ordered=[];
 mobileDestinations.forEach(([id,icon,label])=>{
  let button=[...bottom.querySelectorAll('button[data-view]')].find(item=>item.dataset.view===id);
  if(!button){
   button=document.createElement('button');button.type='button';button.dataset.view=id;
   button.innerHTML='<span aria-hidden="true"></span><small></small>';bottom.appendChild(button);
  }
  const iconNode=button.querySelector('span'),labelNode=button.querySelector('small');
  if(iconNode){if(iconNode.textContent!==icon)iconNode.textContent=icon}else if(button.textContent!==icon+' '+label)button.textContent=icon+' '+label;
  if(labelNode&&labelNode.textContent!==label)labelNode.textContent=label;
  button.type='button';ordered.push(button);
 });
 const current=[...bottom.children];
 if(current.length!==ordered.length||ordered.some((button,index)=>current[index]!==button))bottom.append(...ordered);
}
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
function activePage(){return document.querySelector('.main>.view.active')?.id||'home'}
function setCurrentPage(){
 pruneBottomNavigation();
 const active=document.querySelector('.main>.view.active');
 if(!active)return;
 const back=$('academyPageBack');
 if(back){
  back.hidden=active.id==='home';
  back.setAttribute('aria-hidden',String(active.id==='home'));
 }
 document.body.classList.toggle('academy-page-mode',active.id!=='home');
 document.querySelectorAll('.navbtn[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===active.id));
 document.querySelectorAll('.bottomnav [data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===active.id));
 active.setAttribute('aria-current','page');
 document.querySelectorAll('.main>.view:not(.active)').forEach(v=>v.removeAttribute('aria-current'));
}
function goBack(){
 const current=activePage();
 if(current==='home')return;
 let destination='';
 while(previousViews.length&&!destination){
  const candidate=previousViews.pop();
  if(candidate&&candidate!==current&&resolvePage(candidate))destination=candidate;
 }
 destination=destination||'home';
 suppressHistory=true;
 try{if(typeof window.go==='function')window.go(destination)}
 finally{suppressHistory=false}
 history.replaceState(null,'','#'+destination);
 setCurrentPage();
 window.scrollTo({top:0,behavior:'smooth'});
}
function onNavigation(event){
 const control=event.target?.closest?.('[data-view],[data-go]');
 if(!control)return;
 const requested=control.dataset.view||control.dataset.go;
 let page=resolvePage(requested);
 if(!page){
  const lazyRoute=aliases[requested]||requested;
  if(!window.MaqamLazy?.has?.(lazyRoute))return;
  event.preventDefault();event.stopImmediatePropagation();
  window.MaqamLazy.load(lazyRoute).then(()=>{
   placeModules();page=resolvePage(requested)||$(aliases[requested]||requested);
   if(!page?.classList.contains('view')||typeof window.go!=='function')return;
   window.go(page.id);history.replaceState(null,'','#'+page.id);setCurrentPage();
   window.scrollTo({top:0,behavior:'smooth'});
  }).catch(error=>console.error('[Maqam route loading]',error));
  return;
 }
 if(typeof window.go==='function'){
  event.preventDefault();event.stopImmediatePropagation();
  window.go(page.id);
  history.replaceState(null,'','#'+page.id);
  setCurrentPage();
  window.scrollTo({top:0,behavior:'smooth'});
 }
}
function ensureBackButton(){
 const actions=document.querySelector('.top-actions');
 if(!actions||$('academyPageBack'))return;
 const back=document.createElement('button');
 back.type='button';back.id='academyPageBack';back.className='iconbtn';
 back.textContent='×';back.title='رجوع إلى الصفحة السابقة';
 back.setAttribute('aria-label','إغلاق الصفحة الحالية والعودة إلى الصفحة السابقة');
 back.hidden=activePage()==='home';
 back.addEventListener('click',goBack);
 actions.prepend(back);
}
function init(){
 ensureBackButton();
 pruneBottomNavigation();
 placeModules();
 if(typeof window.go==='function'&&!window.go.__maqamFocused){
  const originalGo=window.go;
  const wrappedGo=function(id,opts){
   const before=activePage(),page=resolvePage(id);
   if(!suppressHistory&&page&&before!==page.id){
    previousViews.push(before);
    if(previousViews.length>24)previousViews.shift();
   }
   originalGo.call(this,id,opts);
   const target=$(id);
   if(target?.classList.contains('view')){
    history.replaceState(null,'','#'+id);
    setCurrentPage();
    window.scrollTo({top:0,behavior:'smooth'});
   }else if(page){
    history.replaceState(null,'','#'+page.id);
    setCurrentPage();
    window.scrollTo({top:0,behavior:'smooth'});
   }
  };
  wrappedGo.__maqamFocused=true;
  window.go=wrappedGo;
 }
 setCurrentPage();
 document.addEventListener('click',onNavigation,true);
 window.addEventListener('hashchange',()=>{
  placeModules();
  const id=location.hash.slice(1),page=resolvePage(id);
  if(page&&typeof window.go==='function'&&page.id!==activePage())window.go(page.id);
  setCurrentPage();
 });
 document.addEventListener('keydown',event=>{
  if(event.key!=='Escape'||activePage()==='home')return;
  if(document.querySelector('[role="dialog"]:not(#maqamEntry),.modal.open,.drawer.open'))return;
  event.preventDefault();goBack();
 });
 // Observe only direct page additions. Watching every nested lesson/timer/audio update
 // caused repeated full navigation scans and avoidable work on mobile devices.
 let navigationFrame=0;
 const observer=new MutationObserver(()=>{
  if(navigationFrame)return;
  navigationFrame=requestAnimationFrame(()=>{
   navigationFrame=0;
   placeModules();
   setCurrentPage();
  });
 });
 observer.observe(document.querySelector('.main')||document.body,{childList:true,subtree:false});
 const bottom=document.querySelector('.bottomnav');
 if(bottom){const navObserver=new MutationObserver(pruneBottomNavigation);navObserver.observe(bottom,{childList:true,subtree:false})}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();