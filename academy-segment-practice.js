(()=>{'use strict';
const root=document.getElementById('maqamReciterPractice');
if(!root||document.getElementById('maqamSegmentTrainer'))return;
const audio=document.getElementById('mrpReference');
if(!audio)return;
const panel=document.createElement('section');
panel.id='maqamSegmentTrainer';
panel.className='mst-card';
panel.dir='rtl';
panel.innerHTML=`
 <div class="mst-head"><div><span>تدريب عملي قابل للضبط</span><h3>مختبر تكرار المقطع</h3><p>حدد بداية المقطع ونهايته يدويًا من التلاوة، ثم استمع إليه وكرره. هذه أوقات تشغيل وليست حدود آيات تلقائية.</p></div><b id="mstStatus" aria-live="polite">جاهز للتحديد</b></div>
 <div class="mst-fields">
  <label>بداية المقطع (ثانية)<input id="mstStart" type="number" min="0" step="0.1" value="0"></label>
  <label>نهاية المقطع (ثانية)<input id="mstEnd" type="number" min="0" step="0.1" value="5"></label>
  <label>عدد التكرارات<select id="mstCount"><option value="3">٣ مرات</option><option value="5" selected>٥ مرات</option><option value="10">١٠ مرات</option><option value="0">تكرار مستمر</option></select></label>
  <label>سرعة الاستماع<select id="mstSpeed"><option value="1">عادية 1×</option><option value="0.85">أبطأ 0.85×</option><option value="0.7">بطيئة 0.7×</option><option value="1.15">أسرع 1.15×</option></select></label>
 </div>
 <div class="mst-actions"><button type="button" id="mstMarkStart">اجعل الموضع الحالي بداية</button><button type="button" id="mstMarkEnd">اجعل الموضع الحالي نهاية</button><button type="button" id="mstPlay">ابدأ التكرار</button><button type="button" id="mstStop" class="secondary">إيقاف</button></div>
 <div class="mst-progress"><i id="mstBar"></i></div><p id="mstCountText">لم يبدأ التمرين بعد.</p>
 <p class="mst-note">التباطؤ يغيّر مدة التشغيل وقد يختلف الحفاظ على طبقة الصوت بين المتصفحات. استخدمه للفهم السمعي فقط، ولا تضغط على صوتك لمجاراة المرجع. لا يتوفر تقسيم كلمة/آية آلي هنا؛ اختر الحدود التي تريدها بنفسك.</p>`;
const style=document.createElement('style');
style.textContent=`
#maqamSegmentTrainer{margin:14px 0;padding:17px;border:1px solid #d8cba9;border-radius:18px;background:linear-gradient(145deg,#fffdf7,#f5f0e3);box-shadow:0 12px 30px #173b2d0c;color:#19372f}
#maqamSegmentTrainer .mst-head{display:flex;justify-content:space-between;gap:12px;align-items:start}
#maqamSegmentTrainer .mst-head span{color:#9b7535;font-size:.76rem;font-weight:800}
#maqamSegmentTrainer h3{margin:3px 0;color:#164b39}
#maqamSegmentTrainer .mst-head p,#maqamSegmentTrainer .mst-note{margin:3px 0;color:#66766d;font-size:.83rem}
#maqamSegmentTrainer .mst-head>b{white-space:nowrap;padding:6px 10px;border-radius:30px;background:#eaf1e9;color:#164d3e;font-size:.75rem}
#maqamSegmentTrainer .mst-fields{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;margin:14px 0}
#maqamSegmentTrainer label{font-size:.82rem;font-weight:700}
#maqamSegmentTrainer input,#maqamSegmentTrainer select{display:block;width:100%;min-width:0;margin-top:5px;padding:9px;border:1px solid #d8cfba;border-radius:10px;background:white;color:#19372f}
#maqamSegmentTrainer .mst-actions{display:flex;flex-wrap:wrap;gap:8px}
#maqamSegmentTrainer button{border:0;border-radius:10px;padding:10px 13px;background:#164d3e;color:white;font:inherit;font-size:.83rem;cursor:pointer}
#maqamSegmentTrainer button.secondary{background:#eef2eb;color:#164d3e;border:1px solid #d8e2d5}
#maqamSegmentTrainer button:disabled{opacity:.45;cursor:not-allowed}
#maqamSegmentTrainer .mst-progress{height:8px;margin-top:14px;border-radius:20px;background:#e8e2d4;overflow:hidden}
#maqamSegmentTrainer .mst-progress i{display:block;width:0;height:100%;background:#b38a3d;transition:width .12s}
#maqamSegmentTrainer #mstCountText{font-size:.86rem;color:#164d3e}
@media(max-width:650px){#maqamSegmentTrainer .mst-fields{grid-template-columns:repeat(2,minmax(0,1fr))}#maqamSegmentTrainer .mst-head{display:block}#maqamSegmentTrainer .mst-head>b{display:inline-block;margin:7px 0}}
`;
document.head.append(style);
const grid=root.querySelector('.mrp-grid');
if(grid)grid.insertAdjacentElement('afterend',panel);else root.append(panel);
const $=id=>document.getElementById(id);
let remaining=0,active=false,loopStart=0,loopEnd=0;
const startInput=$('mstStart'),endInput=$('mstEnd'),status=$('mstStatus'),countText=$('mstCountText'),bar=$('mstBar');
function stop(message='تم إيقاف التمرين.'){
 active=false;remaining=0;audio.pause();status.textContent=message;bar.style.width='0%';
}
function readRange(){
 const start=Number(startInput.value),end=Number(endInput.value);
 if(!Number.isFinite(start)||!Number.isFinite(end)||start<0||end<=start)throw Error('حدد بداية ونهاية صحيحتين للمقطع.');
 if(Number.isFinite(audio.duration)&&end>audio.duration)throw Error('نهاية المقطع تتجاوز مدة التلاوة.');
 if(end-start<0.35)throw Error('اجعل المقطع أطول من ثلث ثانية ليسهل الاستماع إليه.');
 return {start,end};
}
$('mstMarkStart').addEventListener('click',()=>{if(!Number.isFinite(audio.currentTime))return;startInput.value=audio.currentTime.toFixed(1);status.textContent='تم تحديد البداية من موضع التشغيل.'});
$('mstMarkEnd').addEventListener('click',()=>{if(!Number.isFinite(audio.currentTime))return;endInput.value=audio.currentTime.toFixed(1);status.textContent='تم تحديد النهاية من موضع التشغيل.'});
$('mstPlay').addEventListener('click',async()=>{
 try{
  if(!audio.src)throw Error('حمّل تلاوة القارئ أولًا.');
  const range=readRange();loopStart=range.start;loopEnd=range.end;
  remaining=Number($('mstCount').value);active=true;
  audio.playbackRate=Number($('mstSpeed').value);
  if('preservesPitch'in audio)audio.preservesPitch=true;
  if('mozPreservesPitch'in audio)audio.mozPreservesPitch=true;
  if('webkitPreservesPitch'in audio)audio.webkitPreservesPitch=true;
  audio.currentTime=loopStart;
  await audio.play();
  status.textContent='التدريب يعمل — استمع بتركيز وراحة.';
  countText.textContent=remaining===0?'تكرار مستمر': 'التكرارات المتبقية: '+remaining;
 }catch(e){stop(e.message||'تعذر تشغيل المقطع.')}
});
$('mstStop').addEventListener('click',()=>stop());
audio.addEventListener('timeupdate',()=>{
 if(!active)return;
 const elapsed=Math.max(0,audio.currentTime-loopStart),duration=loopEnd-loopStart;
 bar.style.width=Math.min(100,elapsed/duration*100)+'%';
 if(audio.currentTime>=loopEnd){
  if(remaining===0){audio.currentTime=loopStart;audio.play().catch(()=>stop('تعذر استكمال التكرار.'));return}
  remaining--;
  if(remaining<=0){stop('اكتمل التمرين. أحسنت.');countText.textContent='اكتملت كل التكرارات.';bar.style.width='100%';return}
  countText.textContent='التكرارات المتبقية: '+remaining;
  audio.currentTime=loopStart;
  audio.play().catch(()=>stop('تعذر استكمال التكرار.'));
 }
});
audio.addEventListener('seeking',()=>{if(active&&audio.currentTime<loopStart||active&&audio.currentTime>loopEnd)stop('أوقفنا التمرين لأن موضع التشغيل تغير خارج المقطع.')});
audio.addEventListener('ended',()=>{if(active)stop('انتهت التلاوة قبل اكتمال التمرين.')});
window.addEventListener('pagehide',()=>{if(active)stop('تم إيقاف التمرين عند مغادرة الصفحة.')});
})();