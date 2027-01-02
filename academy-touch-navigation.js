(()=>{'use strict';
/*
 * Touch-first navigation for Maqam Academy.
 * Native vertical scrolling is preserved; only deliberate horizontal swipes
 * are interpreted as navigation gestures.
 */
const INTERACTIVE='button,a,input,select,textarea,summary,audio,video,[contenteditable="true"],[role="slider"],[data-no-swipe]';
const CARD_SELECTORS='.ma-tool-card,.more-tool,.mcp-stage,.mvs-route-node,.ma-learning-card,.academy-card';
let start=null,consumed=false;
const isEditable=node=>!!node?.closest?.(INTERACTIVE);
function routeControl(card){
 if(!card)return null;
 const controls=[...card.querySelectorAll('[data-view],[data-go]')].filter(node=>!node.disabled&&node.getAttribute('aria-disabled')!=='true');
 return controls.length===1?controls[0]:null;
}
document.addEventListener('click',event=>{
 const target=event.target?.closest?.('*');
 if(!target||isEditable(target)||target.closest('[data-no-card-open]'))return;
 if(target.closest('[data-view],[data-go]'))return;
 const card=target.closest(CARD_SELECTORS);
 const control=routeControl(card);
 if(control){event.preventDefault();control.click()}
},false);
document.addEventListener('pointerdown',event=>{
 if(event.pointerType!=='touch'||isEditable(event.target))return;
 start={x:event.clientX,y:event.clientY,id:event.pointerId,time:Date.now()};
 consumed=false;
},{passive:true});
document.addEventListener('pointerup',event=>{
 if(!start||event.pointerId!==start.id)return;
 const dx=event.clientX-start.x,dy=event.clientY-start.y,elapsed=Date.now()-start.time;
 const deliberate=Math.abs(dx)>=88&&Math.abs(dx)>Math.abs(dy)*1.45&&elapsed<850;
 start=null;
 if(!deliberate||consumed)return;
 // A rightward swipe returns to the previous academy section. Vertical
 // gestures remain entirely native and are never intercepted.
 if(dx>0){
  const back=document.getElementById('academyPageBack');
  const active=document.querySelector('.main>.view.active');
  if(back&&!back.hidden)back.click();
  else if(active?.id!=='home')document.querySelector('.bottomnav [data-view="home"],.side [data-view="home"]')?.click();
 }
},{passive:true});
document.addEventListener('pointercancel',()=>{start=null;consumed=false},{passive:true});
const style=document.createElement('style');
style.id='maqam-touch-navigation-style';
style.textContent=`
html{scroll-behavior:smooth;scroll-padding-top:calc(64px + env(safe-area-inset-top))}
body{touch-action:pan-y}
button,a,[role="button"],[data-view],[data-go]{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
@media(hover:none){button:active,[role="button"]:active,[data-view]:active,[data-go]:active{filter:brightness(1.08)}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
`;
if(!document.getElementById(style.id))document.head.append(style);
})();
