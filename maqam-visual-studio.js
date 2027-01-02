(()=>{'use strict';
if(document.getElementById('maqamVisualStudio'))return;
const host=document.getElementById('liveAudioCoach');
if(!host)return;
const profiles={
 bayati:{name:'البياتي',route:[0,2,3,5,3,2,0,-1,0],steps:['ابدأ من طبقة قرار مريحة','اصعد تدريجيًا دون قفز أو ضغط','استقر لحظة في المنطقة الوسطى','ارجع بهدوء إلى القرار']},
 hijaz:{name:'الحجاز',route:[0,1,4,5,4,2,1,0,-1],steps:['ثبّت القرار المريح','اصعد بخطوات متدرجة','لاحظ المسافة اللحنية في المثال الموثق','اختم بالعودة إلى القرار']},
 rast:{name:'الراست',route:[0,2,4,5,4,2,1,0,0],steps:['ابدأ بالقرار','اصعد إلى الوسط','حافظ على اتزان الجملة','ارجع إلى نقطة الاستقرار']},
 saba:{name:'الصبا',route:[0,2,1,4,3,1,-1,-2,0],steps:['ابدأ بصوت هادئ','تحرك تدريجيًا إلى الوسط','لا تبالغ في التعبير أو الشد','عد إلى القرار براحة']},
 nahawand:{name:'النهاوند',route:[0,2,3,5,7,5,3,2,0],steps:['حدد نقطة البداية','اصعد في جملة قصيرة','حافظ على وضوح النطق','أكمل العودة بسلاسة']},
 sikah:{name:'السيكاه',route:[0,1,3,4,3,2,0,-1,0],steps:['استمع إلى المثال الموثق','لا تعتمد على أسماء النغمات وحدها','لاحظ حركة الجملة مع المعلم','راجع الدرجات الدقيقة سمعيًا']},
 ajam:{name:'العجم',route:[0,2,4,5,7,5,4,2,0],steps:['ابدأ من قرارك الطبيعي','اصعد تدريجيًا','راقب اتساع الجملة','ارجع دون دفع الصوت']},
 kurd:{name:'الكرد',route:[0,2,3,5,3,2,1,0,0],steps:['استمع إلى نموذج صحيح','حدد بداية الجملة','لاحظ الصعود والهبوط','كرر بمقدار صوتك المريح']}
};
const section=document.createElement('section');section.id='maqamVisualStudio';section.className='mvs-shell';
section.innerHTML=`
 <div class="mvs-heading"><div><span class="mvs-kicker">استوديو المقام التفاعلي</span><h3>شاهد مسار طبقتك أثناء القراءة</h3><p>خط ذهبي متحرك لصوتك، ومسار تعليمي إرشادي للمقام المختار. الرسم يوضح اتجاه الطبقة ولا يثبت صحة المقام أو التجويد.</p></div><span class="mvs-live" id="mvsLive">بانتظار التسجيل</span></div>
 <div class="mvs-toolbar"><label>المقام التدريبي<select id="mvsMaqam"><option value="bayati">البياتي</option><option value="hijaz">الحجاز</option><option value="rast">الراست</option><option value="saba">الصبا</option><option value="nahawand">النهاوند</option><option value="sikah">السيكاه</option><option value="ajam">العجم</option><option value="kurd">الكرد</option></select></label><button type="button" id="mvsClear">مسح الخط</button></div>
 <div class="mvs-chart-wrap"><div class="mvs-chart-title"><strong id="mvsChartName">مسار البياتي</strong><span>اتجاه الطبقة النسبي — لا يمثل نغمات معيارية</span></div>
 <svg id="mvsChart" viewBox="0 0 760 300" role="img" aria-label="رسم مسار طبقة الصوت الفعلي مقارنة بمسار تدريبي إرشادي">
 <defs><linearGradient id="mvsGold" x1="0" x2="1"><stop offset="0" stop-color="#c69a48"/><stop offset="1" stop-color="#f4d58b"/></linearGradient></defs>
 <g class="mvs-gridlines"><path d="M48 45H735 M48 97H735 M48 149H735 M48 201H735 M48 253H735"/></g>
 <g class="mvs-axis"><text x="38" y="49">+12</text><text x="38" y="101">+6</text><text x="38" y="153">0</text><text x="38" y="205">−6</text><text x="38" y="257">−12</text></g>
 <path id="mvsTargetPath" class="mvs-target" d=""/><path id="mvsUserPath" class="mvs-user" d=""/>
 <g id="mvsUserDots"></g><g class="mvs-labels"><text x="55" y="282">بداية الجملة</text><text x="660" y="282">نهاية الجملة</text></g></svg>
 <div class="mvs-legend"><span><i class="mvs-key-user"></i>مسار صوتك المباشر</span><span><i class="mvs-key-target"></i>مسار تدريبي إرشادي</span></div>
 <div class="mvs-foot" id="mvsFeedback">ابدأ التسجيل من زر الميكروفون بالأعلى. سيظهر خط صوتك هنا تلقائيًا.</div></div>
 <div class="mvs-stages"><div><b>١</b><strong>القرار</strong><small>بداية مريحة</small></div><div><b>٢</b><strong>الصعود</strong><small>حركة تدريجية</small></div><div><b>٣</b><strong>الجواب</strong><small>دون إجهاد</small></div><div><b>٤</b><strong>العودة</strong><small>استقرار الجملة</small></div></div>
 <div class="mvs-live-map" aria-label="خريطة توجيه الأداء الحي">
  <div class="mvs-live-map-head"><div><span class="mvs-kicker">خريطة الأداء الحي</span><h4>اتجاه الصوت أثناء الجملة</h4></div><span id="mvsLiveDirection" class="mvs-live-direction">بانتظار الصوت</span></div>
  <div class="mvs-route" id="mvsRoute" aria-label="مراحل الأداء: بداية، صعود، ثبات، هبوط، وقف">
   <div class="mvs-route-node" data-phase="start"><b>١</b><strong>ابدأ</strong><small>قرار مريح</small></div>
   <div class="mvs-route-arrow">↗</div>
   <div class="mvs-route-node" data-phase="rise"><b>٢</b><strong>اصعد</strong><small>بالتدريج</small></div>
   <div class="mvs-route-arrow">→</div>
   <div class="mvs-route-node" data-phase="hold"><b>٣</b><strong>اثبت</strong><small>دون ضغط</small></div>
   <div class="mvs-route-arrow">↘</div>
   <div class="mvs-route-node" data-phase="fall"><b>٤</b><strong>انزل</strong><small>بهدوء</small></div>
   <div class="mvs-route-arrow">Ⅱ</div>
   <div class="mvs-route-node" data-phase="pause"><b>٥</b><strong>قف</strong><small>وقفة مريحة</small></div>
  </div>
  <div class="mvs-live-readouts"><div><small>حركة الطبقة</small><strong id="mvsTrend">—</strong></div><div><small>حالة الإشارة</small><strong id="mvsSignalState">لم يبدأ الميكروفون</strong></div><div><small>التوجيه</small><strong id="mvsLiveAdvice">ابدأ التسجيل من شاشة التحليل الصوتي.</strong></div></div>
  <p class="mvs-disclaimer">الخريطة تشرح اتجاه الصوت وتعرض وجود الإشارة أو الصمت فقط. لا تحكم وحدها على صحة المقام أو موضع الوقف الشرعي أو جمال الأداء؛ اتبع نموذج المؤذن والمعلم.</p>
 </div>
 <div class="mvs-coach"><h4 id="mvsStepTitle">خطوات تطبيق المقام</h4><p id="mvsStepText">ابدأ من طبقة قرار مريحة، واستمع إلى نموذج صحيح قبل التطبيق.</p><div class="mvs-actions"><button type="button" id="mvsPrev">الخطوة السابقة</button><button type="button" id="mvsNext">الخطوة التالية</button><span id="mvsStepCount">١ / ٤</span></div></div>
 <p class="mvs-disclaimer">تنبيه علمي: المسارات المرسومة قوالب بصرية تقريبية لتوضيح فكرة الصعود والهبوط فقط، وليست تدوينًا موسيقيًا أو مرجعًا لضبط درجات المقام. السيكاه والدرجات الدقيقة خصوصًا تحتاج تدريبًا سمعيًا مع معلم متخصص. لا تغيّر أداء الآيات لاتباع الخط.</p>
`;
const maqamPanel=document.getElementById('lacMaqamPanel');
if(maqamPanel)maqamPanel.insertAdjacentElement('afterend',section);else host.appendChild(section);
const hifz=document.getElementById('hifz');
if(hifz&&!document.getElementById('mvsHifzPath')){
 const path=document.createElement('section');path.id='mvsHifzPath';path.className='mvs-hifz card';
 path.innerHTML='<div class="mvs-heading"><div><span class="mvs-kicker">خريطة تثبيت الحفظ</span><h3>امشِ على خطوات الحفظ بالترتيب</h3><p>مسار مرئي من الاستماع حتى المراجعة المتباعدة.</p></div><span class="mvs-live" id="mvsHifzProgress">٠ من ٥</span></div><div class="mvs-hifz-steps" id="mvsHifzSteps"><button data-step="0"><b>١</b><strong>استمع</strong><small>استماع مركز لمقطع قصير</small></button><button data-step="1"><b>٢</b><strong>اقرأ</strong><small>قراءة مع المصحف المضبوط</small></button><button data-step="2"><b>٣</b><strong>ردّد</strong><small>تكرار مع تصحيح المعلم</small></button><button data-step="3"><b>٤</b><strong>سمّع</strong><small>استرجاع دون النظر</small></button><button data-step="4"><b>٥</b><strong>راجع</strong><small>مراجعة لاحقة وتثبيت</small></button></div><div class="mvs-hifz-current"><strong id="mvsHifzTitle">الخطوة الأولى: استمع</strong><p id="mvsHifzText">اختر مقدارًا صغيرًا واستمع إلى قارئ موثوق مع متابعة المصحف.</p><button type="button" id="mvsHifzDone">أنهيت هذه الخطوة</button><button type="button" id="mvsHifzReset">إعادة المسار</button></div><p class="mvs-disclaimer">لا تعتبر إكمال الخطوة دليلًا على إتقان الحفظ؛ راجع النص بالرسم والضبط المعتمد، واعرض التسميع على معلّم.</p>';
 hifz.appendChild(path);
}
const style=document.createElement('style');style.textContent=`
.mvs-shell{margin:16px 0;padding:18px;border:1px solid #d9d0bc;border-radius:20px;background:linear-gradient(145deg,#fffefa,#f5f1e6);color:#19372f;box-shadow:0 12px 32px #18392a12}
.mvs-heading{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}.mvs-kicker{font-size:.72rem;font-weight:800;letter-spacing:.04em;color:#98712d}.mvs-heading h3{font-size:1.22rem;margin:3px 0;color:#164d3e}.mvs-heading p{margin:0;color:#68776d;font-size:.86rem;max-width:650px}.mvs-live{white-space:nowrap;border-radius:99px;background:#eaf1e9;color:#164d3e;padding:6px 11px;font-size:.76rem;font-weight:800}
.mvs-toolbar{display:flex;align-items:end;gap:10px;flex-wrap:wrap;margin:14px 0}.mvs-toolbar label{display:grid;gap:4px;flex:1;min-width:180px;font-size:.82rem;font-weight:700}.mvs-toolbar select{border:1px solid #ded5c2;border-radius:10px;background:#fff;padding:10px;color:#19372f}.mvs-toolbar button,.mvs-actions button,.mvs-hifz-current button{border:1px solid #d9cfb8;background:#fff;border-radius:10px;padding:9px 13px;color:#164d3e;font-weight:700}
.mvs-chart-wrap{border-radius:16px;background:#103d32;padding:12px}.mvs-chart-title{display:flex;justify-content:space-between;gap:8px;color:#fff;flex-wrap:wrap}.mvs-chart-title span{font-size:.7rem;color:#d5e1d9}.mvs-chart-wrap svg{width:100%;height:auto;display:block;overflow:visible}.mvs-gridlines path{stroke:#ffffff20;stroke-width:1;stroke-dasharray:3 5}.mvs-axis text,.mvs-labels text{fill:#d8e2d9;font-size:11px}.mvs-target{fill:none;stroke:#77b5d2;stroke-width:4;stroke-dasharray:8 7;stroke-linecap:round;stroke-linejoin:round;opacity:.95}.mvs-user{fill:none;stroke:url(#mvsGold);stroke-width:4.5;stroke-linecap:round;stroke-linejoin:round}.mvs-dot{fill:#f4d58b;stroke:#fff;stroke-width:2}.mvs-legend{display:flex;gap:18px;flex-wrap:wrap;color:#e4ece5;font-size:.75rem;margin:5px 2px}.mvs-legend span{display:flex;align-items:center;gap:6px}.mvs-legend i{width:19px;height:4px;display:inline-block;border-radius:9px}.mvs-key-user{background:#e7bd67}.mvs-key-target{background:#77b5d2}.mvs-foot{border-radius:10px;background:#ffffff12;padding:9px 11px;color:#f2dfb6;font-size:.8rem}
.mvs-stages{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:12px 0}.mvs-stages div{display:grid;grid-template-columns:28px 1fr;gap:1px 7px;align-items:center;padding:9px;border:1px solid #e3dbc9;border-radius:12px;background:#fff}.mvs-stages b{grid-row:span 2;width:26px;height:26px;display:grid;place-items:center;border-radius:50%;background:#eaf1e9;color:#164d3e}.mvs-stages strong{font-size:.82rem}.mvs-stages small{font-size:.7rem;color:#6a776e}
.mvs-coach{padding:12px;border-radius:13px;background:#edf3eb}.mvs-coach h4{margin:0;color:#164d3e}.mvs-coach p{margin:5px 0 9px;color:#455d50;font-size:.88rem}.mvs-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.mvs-actions span{margin-inline-start:auto;color:#637267;font-size:.8rem}.mvs-disclaimer{font-size:.75rem;color:#68766b;margin:10px 0 0;line-height:1.7}
.mvs-live-map{margin:12px 0;padding:14px;border:1px solid #d9cfb8;border-radius:15px;background:#f8f6ef}.mvs-live-map-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}.mvs-live-map-head h4{margin:3px 0;color:#164d3e}.mvs-live-direction{padding:6px 10px;border-radius:20px;background:#e7eee7;color:#164d3e;font-size:.78rem;font-weight:800}.mvs-route{display:flex;align-items:stretch;justify-content:space-between;gap:5px;margin:14px 0;overflow-x:auto;padding:3px 1px 8px}.mvs-route-node{min-width:82px;flex:1;display:grid;justify-items:center;gap:4px;padding:9px 5px;border:1px solid #ddd6c6;border-radius:12px;background:#fff;text-align:center;transition:background .15s,border-color .15s}.mvs-route-node b{width:25px;height:25px;display:grid;place-items:center;border-radius:50%;background:#eaf1e9;color:#164d3e}.mvs-route-node strong{font-size:.8rem;color:#19372f}.mvs-route-node small{font-size:.68rem;color:#68776d}.mvs-route-node.active{border-color:#b58b3e;background:#fff4d8;box-shadow:inset 0 0 0 1px #b58b3e}.mvs-route-arrow{align-self:center;color:#98712d;font-size:1.1rem;font-weight:800}.mvs-live-readouts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.mvs-live-readouts>div{padding:9px;border-radius:10px;background:#fff;border:1px solid #e1dacb;min-width:0}.mvs-live-readouts small,.mvs-live-readouts strong{display:block}.mvs-live-readouts small{color:#68776d;font-size:.7rem}.mvs-live-readouts strong{color:#164d3e;font-size:.82rem;overflow-wrap:anywhere;margin-top:3px}.mvs-live-map .mvs-disclaimer{margin-top:10px}@media(max-width:600px){.mvs-live-map{padding:10px}.mvs-route{justify-content:flex-start}.mvs-route-node{min-width:72px}.mvs-live-readouts{grid-template-columns:1fr 1fr}.mvs-live-readouts>div:last-child{grid-column:1/-1}}
.mvs-hifz{margin-top:16px}.mvs-hifz-steps{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin:14px 0}.mvs-hifz-steps button{display:grid;gap:4px;text-align:center;justify-items:center;border:1px solid #ded6c4;border-radius:13px;background:#fff;padding:11px 5px;color:#19372f}.mvs-hifz-steps button b{width:28px;height:28px;display:grid;place-items:center;border-radius:50%;background:#eaf1e9;color:#164d3e}.mvs-hifz-steps button strong{font-size:.82rem}.mvs-hifz-steps button small{font-size:.68rem;color:#657469}.mvs-hifz-steps button.active{border-color:#b38a3d;background:#fbf5e7}.mvs-hifz-steps button.done b{background:#164d3e;color:#fff}.mvs-hifz-current{padding:12px;border-radius:13px;background:#f4f1e8}.mvs-hifz-current p{margin:4px 0 10px;color:#66766d;font-size:.86rem}.mvs-hifz-current button:first-of-type{background:#164d3e;color:white;border-color:#164d3e}.mvs-hifz-current button+button{margin-inline-start:6px}
@media(max-width:650px){.mvs-shell{padding:12px}.mvs-heading{display:block}.mvs-live{display:inline-block;margin-top:8px}.mvs-chart-wrap{padding:7px}.mvs-stages{grid-template-columns:repeat(2,1fr)}.mvs-hifz-steps{grid-template-columns:repeat(2,1fr)}.mvs-hifz-steps button:last-child{grid-column:span 2}.mvs-chart-title{display:block}.mvs-chart-title span{display:block}}
`;document.head.appendChild(style);
const $=id=>document.getElementById(id),digits=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[+d]);
let values=[],step=0,profile='bayati',hifzStep=0;
const stored=()=>{try{return Math.max(0,Math.min(4,Number(localStorage.getItem('maqamHifzVisualStep_v1')||0)))}catch(e){return 0}};
hifzStep=stored();
function points(arr){return arr.map((v,i)=>[55+i*84.5,149-v*8.65])}
function pathOf(arr){return points(arr).map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ')}
function drawTarget(){const p=profiles[profile];$('mvsChartName').textContent='مسار '+p.name;$('mvsTargetPath').setAttribute('d',pathOf(p.route));$('mvsStepTitle').textContent='الخطوة '+(step+1)+': '+p.steps[step].split(' ').slice(0,3).join(' ');$('mvsStepText').textContent=p.steps[step]+'. نفذ الحركة بصوتك الطبيعي، ولا تحاول مطابقة تردد ثابت.';$('mvsStepCount').textContent=digits(step+1)+' / ٤'}
function drawUser(){const usable=values.slice(-90);if(usable.length<2){$('mvsUserPath').setAttribute('d','');$('mvsUserDots').innerHTML='';return}const sorted=[...usable].sort((a,b)=>a-b),base=sorted[Math.floor(sorted.length/2)];const rel=usable.map(hz=>Math.max(-12,Math.min(12,12*Math.log2(hz/base))));const coords=rel.map((v,i)=>[55+i*(675/Math.max(1,rel.length-1)),149-v*8.65]);$('mvsUserPath').setAttribute('d',coords.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' '));const last=coords[coords.length-1];$('mvsUserDots').innerHTML='<circle class="mvs-dot" cx="'+last[0]+'" cy="'+last[1]+'" r="5"/>';$('mvsFeedback').textContent='آخر قياس '+usable[usable.length-1].toFixed(1)+' Hz • خطك يعرض تغير الطبقة بالنسبة إلى وسيط آخر العينة، وليس جودة الأداء.'}
function addPitch(){const el=$('lacLivePitch');if(!el)return;const m=el.textContent.match(/([\d.]+)\s*Hz/i);if(m){const hz=Number(m[1]);if(hz>0&&hz<1500){values.push(hz);if(values.length>180)values.shift();drawUser();$('mvsLive').textContent='يتم تتبع صوتك'}}else if(!$('lacState')?.textContent.includes('يعمل'))$('mvsLive').textContent='بانتظار التسجيل'}
const observer=new MutationObserver(addPitch);if($('lacLivePitch'))observer.observe($('lacLivePitch'),{childList:true,subtree:true,characterData:true});
if($('lacTarget')&&!Array.from($('lacTarget').options).some(o=>o.value==='kurd')){const option=document.createElement('option');option.value='kurd';option.textContent='الكرد';$('lacTarget').appendChild(option)}
$('mvsMaqam').value=$('lacTarget')?.value||'bayati';profile=$('mvsMaqam').value;
$('mvsMaqam').addEventListener('change',e=>{profile=e.target.value;step=0;if($('lacTarget'))$('lacTarget').value=profile;$('lacTarget')?.dispatchEvent(new Event('change',{bubbles:true}));drawTarget()});
$('lacTarget')?.addEventListener('change',e=>{if(profiles[e.target.value]){$('mvsMaqam').value=e.target.value;profile=e.target.value;step=0;drawTarget()}});
$('mvsClear').onclick=()=>{values=[];drawUser();$('mvsLive').textContent='تم مسح الخط محليًا';$('mvsFeedback').textContent='تم مسح بيانات الرسم من الذاكرة المؤقتة للصفحة.'};
$('mvsNext').onclick=()=>{step=(step+1)%4;drawTarget()};$('mvsPrev').onclick=()=>{step=(step+3)%4;drawTarget()};
function renderHifz(){const labels=['استمع','اقرأ','ردّد','سمّع','راجع'],desc=['اختر مقدارًا صغيرًا واستمع إلى قارئ موثوق مع متابعة المصحف.','اقرأ الآيات من مصحف مضبوط، وانتبه إلى الحركات والوقف.','كرر المقطع بهدوء مع تصحيح المعلم لمخارج الحروف والتجويد.','أخف النص وحاول التسميع من الذاكرة ثم اكشف النص للمراجعة.','راجع المقطع في وقت لاحق، ثم أعده في اليوم التالي.'];const buttons=[...$('mvsHifzSteps').querySelectorAll('button')];buttons.forEach((b,i)=>{b.classList.toggle('active',i===hifzStep);b.classList.toggle('done',i<hifzStep)});$('mvsHifzProgress').textContent=digits(hifzStep)+' من ٥';$('mvsHifzTitle').textContent='الخطوة '+digits(hifzStep+1)+': '+labels[hifzStep];$('mvsHifzText').textContent=desc[hifzStep]}
$('mvsHifzSteps')?.addEventListener('click',e=>{const b=e.target.closest('[data-step]');if(!b)return;hifzStep=Number(b.dataset.step);renderHifz()});
$('mvsHifzDone')?.addEventListener('click',()=>{hifzStep=Math.min(4,hifzStep+1);try{localStorage.setItem('maqamHifzVisualStep_v1',String(hifzStep))}catch(e){}renderHifz()});
$('mvsHifzReset')?.addEventListener('click',()=>{hifzStep=0;try{localStorage.removeItem('maqamHifzVisualStep_v1')}catch(e){}renderHifz()});
function updateLiveGuide(){
 const hz=Number(($('lacHz')?.textContent||'').match(/[\\d.]+/)?.[0]||0);
 const level=Number(($('lacLevel')?.textContent||'').match(/[\\d.]+/)?.[0]||0);
 const active=($('lacState')?.textContent||'').trim()==='الميكروفون يعمل';
 const voiced=active&&level>=2&&hz>=60&&hz<=900;
 const recent=values.slice(-7);
 let trend='لا توجد عينة كافية',phase='start',advice='ابدأ التسجيل من شاشة التحليل الصوتي.';
 if(!active){$('mvsSignalState').textContent='الميكروفون متوقف';$('mvsLiveDirection').textContent='بانتظار الصوت'}
 else if(!voiced){trend='صمت أو طبقة غير واضحة';phase='pause';advice='توقف طبيعي أو اقترب من الميكروفون باعتدال إذا كنت تتكلم.';$('mvsSignalState').textContent=level<2?'صمت / إشارة منخفضة':'صوت دون طبقة واضحة';$('mvsLiveDirection').textContent='وقفة أو إعادة التقاط'}
 else{
  $('mvsSignalState').textContent='إشارة صوتية موجودة';
  if(recent.length>=5){const delta=recent[recent.length-1]-recent[recent.length-5],ratio=delta/Math.max(1,recent[recent.length-5]);if(ratio>.035){trend='صعود';phase='rise';advice='الطبقة ترتفع؛ حافظ على انتقال تدريجي دون ضغط.'}else if(ratio<-.035){trend='هبوط';phase='fall';advice='الطبقة تهبط؛ ارجع بهدوء ولا تهبط إلى طبقة مجهدة.'}else{trend='ثبات نسبي';phase='hold';advice='الطبقة مستقرة نسبيًا؛ حافظ على راحة الصوت ووضوح اللفظ.'}}
  else{trend='صوت ملتقط';phase='start';advice='ابدأ من قرار مريح، ثم اتبع مسار التدريب المختار.'}
  $('mvsLiveDirection').textContent=trend;
 }
 $('mvsTrend').textContent=trend;$('mvsLiveAdvice').textContent=advice;
 document.querySelectorAll('#mvsRoute .mvs-route-node').forEach(n=>n.classList.toggle('active',n.dataset.phase===phase));
}
const guideObserver=new MutationObserver(updateLiveGuide);
['lacHz','lacLevel','lacState'].forEach(id=>{const el=$(id);if(el)guideObserver.observe(el,{childList:true,subtree:true,characterData:true})});
drawTarget();renderHifz();addPitch();updateLiveGuide();
const stateObserver=new MutationObserver(()=>{const running=$('lacState')?.textContent||'';$('mvsLive').textContent=/يعمل/.test(running)?'الميكروفون نشط':'بانتظار التسجيل'});if($('lacState'))stateObserver.observe($('lacState'),{childList:true,subtree:true,characterData:true});
window.addEventListener('beforeunload',()=>{observer.disconnect();stateObserver.disconnect();guideObserver.disconnect()});
})();