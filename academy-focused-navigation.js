(()=>{'use strict';
const sectionFor={
 academyGlobalSearch:'home',maqamDashboard:'home',
 academyMaqamAtlas:'learn',maqamGuidedPractice:'learn',
 recitationStudio:'recitation',academyReviewManager:'progress',
 liveAudioCoach:'voice'
};
function placeModules(){
 for(const [id,viewId] of Object.entries(sectionFor)){
  const node=document.getElementById(id),view=document.getElementById(viewId);
  if(node&&view&&!view.contains(node))view.appendChild(node);
 }
}
function navigateFromControl(event){
 const control=event.target&&event.target.closest?event.target.closest('[data-view],[data-go]'):null;
 if(!control)return;
 const id=control.dataset.view||control.dataset.go;
 if(!id||!document.getElementById(id)?.classList.contains('view'))return;
 if(typeof window.go==='function'){
  event.preventDefault();
  event.stopImmediatePropagation();
  window.go(id);
 }
}
document.addEventListener('DOMContentLoaded',placeModules,{once:true});
placeModules();
const observer=new MutationObserver(()=>placeModules());
observer.observe(document.body,{childList:true,subtree:true});
document.addEventListener('click',navigateFromControl,true);
window.addEventListener('hashchange',placeModules);
})();