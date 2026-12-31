(()=> {
'use strict';
const panel=document.getElementById('liveAudioCoach');
if(!panel||document.getElementById('lacObjectiveTests'))return;
const section=document.createElement('section');
section.id='lacObjectiveTests';
section.className='lac-sub lac-objective-tests';
section.innerHTML=[
'<div class="lac-objective-head"><div><span class="tag">اختبارات عملية مباشرة</span><h4>اختبر صوتك — وليس التسجيل فقط</h4></div><span class="badge">تحليل محلي</span></div>',
'<p class="muted">هذه الاختبارات تقرأ قياسات الميكروفون الحية التي يعرضها المختبر، ولا تحتاج إلى حفظ تسجيل جديد. شغّل التحليل أولًا، ثم اختر اختبارًا. النتائج تصف الإشارة والطبقة فقط؛ ولا تصحح التجويد أو تحكم على جودة التلاوة.</p>',
'<div class="lac-objective-grid">',
'<button type="button" class="btn light lac-objective-button" id="lacTestSteady"><b>١ — اختبار الثبات</b><small>٦ ثوانٍ من صوت مريح مستمر</small></button>',
'<button type="button" class="btn light lac-objective-button" id="lacTestGlide"><b>٢ — اختبار الانتقال</b><small>قرار مريح ← وسط ← جواب مريح ← عودة</small></button>',
'<button type="button" class="btn light lac-objective-button" id="lacTestSignal"><b>٣ — اختبار الإشارة</b><small>٤ ثوانٍ لقياس وضوح التقاط الصوت</small></button>',
'</div>',
'<div class="lac-objective-stage" id="lacTestStage" aria-live="polite">جاهز. اسمح بالميكروفون من زر «ابدأ التسجيل والتحليل»، ثم ابدأ أحد الاختبارات.</div>',
'<div class="lac-objective-progress"><span id="lacTestClock">00:00</span><div class="lac-practice-progress"><i id="lacTestProgress"></i></div></div>',
'<div class="lac-objective-live"><strong id="lacTestLive">— Hz</strong><span id="lacTestMeta">لا توجد عينة اختبار بعد</span></div>',
'<div class="lac-objective-result" id="lacTestResult" aria-live="polite"><strong>نتيجتك ستظهر هنا</strong><p>ستحصل على عدد العينات الصالحة، ونطاق التردد، ومؤشر الثبات أو تدرج الانتقال حسب الاختبار.</p></div>',
'<div class="lac-buttons"><button type="button" class="btn light" id="lacTestCancel" disabled>إيقاف الاختبار</button><button type="button" class="btn light" id="lacTestClear">مسح النتيجة</button></div>',
'<p class="muted lac-objective-foot">تنبيه: اختبارات الثبات والانتقال تستخدم صوتًا تدريبيًا مريحًا مثل «آ» خارج التلاوة. لا تطبق حركة صعود أو هبوط مصطنعة على آيات القرآن، ولا ترفع طبقتك أو تضغط حنجرتك للوصول إلى نتيجة.</p>'
].join('');
const anchor=panel.querySelector('#lacPracticalTraining');
if(anchor)anchor.before(section);else panel.appendChild(section);
const $=id=>section.querySelector('#'+id);
const buttons=['lacTestSteady','lacTestGlide','lacTestSignal'].map($id=>$( $id ));
const definitions={
 steady:{label:'اختبار ثبات الطبقة',duration:6000,instruction:'أصدر صوت «آ» مريحًا ومستمرًا، دون رفع الطبقة أو شد الحنجرة.'},
 glide:{label:'اختبار الانتقال بين المناطق',duration:8000,instruction:'اتبع التوجيه: ثانيتان قرار مريح، ثانيتان وسط، ثانيتان جواب مريح، ثم ثانيتان عودة. لا تستخدم آية لهذا التمرين.'},
 signal:{label:'اختبار جودة التقاط الإشارة',duration:4000,instruction:'تحدث بصوتك الطبيعي أو اقرأ مقطعًا قصيرًا براحة. راقب قرب الميكروفون والضوضاء المحيطة.'}
};
let active=null,timer=0,lastCapture=0;
const numberFrom=(id)=>{const m=($(id)?.textContent||'').replace(',','.').match(/-?\d+(?:\.\d+)?/);return m?Number(m[0]):0};
const median=values=>{if(!values.length)return 0;const a=[...values].sort((x,y)=>x-y);return a[Math.floor(a.length/2)]};
const average=values=>values.length?values.reduce((a,b)=>a+b,0)/values.length:0;
function resetControls(){buttons.forEach(b=>b.disabled=false);$('lacTestCancel').disabled=true}
function showResult(title,body,metrics){
 const cells=metrics.map(m=>'<div><small>'+m[0]+'</small><b>'+m[1]+'</b></div>').join('');
 $('lacTestResult').innerHTML='<strong>'+title+'</strong><p>'+body+'</p><div class="lac-objective-metrics">'+cells+'</div>';
}
function startTest(type){
 if(active)return;
 const state=(panel.querySelector('#lacState')?.textContent||'').trim();
 if(state!=='الميكروفون يعمل'){
  $('lacTestStage').textContent='لم يبدأ التحليل بعد. اضغط «ابدأ التسجيل والتحليل» واسمح بالميكروفون، ثم أعد الاختبار.';
  return;
 }
 const def=definitions[type];
 active={type,started:performance.now(),samples:[],last:0};
 lastCapture=0;
 buttons.forEach(b=>b.disabled=true);
 $('lacTestCancel').disabled=false;
 $('lacTestProgress').style.width='0%';
 $('lacTestClock').textContent='00:00';
 $('lacTestStage').textContent=def.instruction;
 $('lacTestLive').textContent='جارٍ أخذ القياسات…';
 $('lacTestMeta').textContent='الاختبار يعمل من بيانات الميكروفون الحية';
 $('lacTestResult').innerHTML='<strong>جارٍ تنفيذ '+def.label+'</strong><p>حافظ على الراحة. لا تحتاج إلى تسجيل المقطع أو رفعه.</p>';
 timer=window.setInterval(tick,100);
}
function tick(){
 if(!active)return;
 if((panel.querySelector('#lacState')?.textContent||'').trim()!=='الميكروفون يعمل'){
  cancelTest('توقف الميكروفون قبل اكتمال الاختبار. أعد تشغيل التحليل ثم حاول مرة أخرى.');
  return;
 }
 const now=performance.now(),elapsed=now-active.started,def=definitions[active.type];
 if(now-lastCapture>=115){
  lastCapture=now;
  const hz=numberFrom('lacHz');
  const confidence=numberFrom('lacConfidence');
  const level=numberFrom('lacLevel');
  const hasPitch=/\d/.test(panel.querySelector('#lacHz')?.textContent||'')&&hz>=60&&hz<=700;
  const sample={t:elapsed,hz:hasPitch?hz:0,confidence,level};
  active.samples.push(sample);
  $('lacTestLive').textContent=hasPitch?hz.toFixed(1)+' Hz':'لا توجد طبقة واضحة';
  $('lacTestMeta').textContent='تتبع '+(hasPitch?'واضح في هذه العينة':'بانتظار نغمة واضحة')+' · مستوى الإشارة '+level.toFixed(1)+'%';
 }
 const pct=Math.min(100,elapsed/def.duration*100);
 $('lacTestProgress').style.width=pct+'%';
 $('lacTestClock').textContent='00:'+String(Math.min(def.duration/1000,Math.floor(elapsed/1000))).padStart(2,'0')+' / 00:'+String(def.duration/1000).padStart(2,'0');
 if(active.type==='glide'){
  const sec=elapsed/1000;
  $('lacTestStage').textContent=sec<2?'المرحلة ١/٤: صوت منخفض مريح — دون همس أو ضغط.':sec<4?'المرحلة ٢/٤: انتقل إلى وسط مداك المريح.':sec<6?'المرحلة ٣/٤: اصعد قليلًا إلى جواب مريح فقط.':'المرحلة ٤/٤: ارجع بهدوء إلى نقطة البداية.';
 }
 if(elapsed>=def.duration)finishTest();
}
function finishTest(){
 if(!active)return;
 clearInterval(timer);timer=0;
 const finished=active;active=null;resetControls();
 const samples=finished.samples,valid=samples.filter(s=>s.hz>0),coverage=samples.length?valid.length/samples.length*100:0;
 const freqs=valid.map(s=>s.hz),levels=samples.map(s=>s.level),clarities=samples.map(s=>s.confidence);
 const mean=average(freqs),min=freqs.length?Math.min(...freqs):0,max=freqs.length?Math.max(...freqs):0;
 const cv=mean?Math.sqrt(average(freqs.map(v=>(v-mean)**2)))/mean*100:0;
 const confidence=average(clarities);
 $('lacTestProgress').style.width='100%';
 $('lacTestClock').textContent='اكتمل';
 $('lacTestStage').textContent='اكتمل '+definitions[finished.type].label+'. راجع الأرقام والوصف أدناه.';
 if(finished.type==='steady'){
  const label=valid.length<8||coverage<30?'العينة غير كافية':cv<5?'ثبات نسبي جيد في هذه العينة':cv<11?'تذبذب محدود': 'تذبذب ملحوظ في الطبقة';
  const body=valid.length<8?'لم نلتقط عينات طبقة كافية. جرّب في مكان أهدأ، واجعل الصوت واضحًا ومريحًا.':'هذا وصف إحصائي لتغير التردد أثناء التمرين فقط. حروف التلاوة والتنفس تغيّر الطبقة طبيعيًا، ولا تعني النتيجة صحة أو خطأ في القراءة.';
  showResult(label,body,[['العينات الصالحة',valid.length+' / '+samples.length],['متوسط الطبقة',mean?mean.toFixed(1)+' Hz':'غير متاح'],['النطاق المرصود',min?min.toFixed(1)+'–'+max.toFixed(1)+' Hz':'غير متاح'],['التذبذب النسبي',mean?cv.toFixed(1)+'%':'غير متاح'],['وضوح التتبع',confidence.toFixed(0)+'%']]);
 }else if(finished.type==='glide'){
  const phases=[0,1,2,3].map(i=>median(valid.filter(s=>s.t>=i*2000&&s.t<(i+1)*2000).map(s=>s.hz)));
  const enough=phases.every(v=>v>0);
  const up=enough&&phases[0]<phases[1]&&phases[1]<phases[2];
  const returned=enough&&Math.abs(12*Math.log2(phases[3]/phases[0]))<=4;
  const title=!enough?'لم تكتمل كل مراحل الاختبار':up&&returned?'ظهر انتقال صاعد وعودة في العينة':'لم يظهر تسلسل المراحل بوضوح';
  const body='هذه مقارنة زمنية لمتوسطات التردد في المراحل الأربع. أعد التمرين بهدوء وفروق صغيرة بين المناطق، ولا تطبق هذا التمرين على آيات القرآن.';
  showResult(title,body,[['القرار',phases[0]?phases[0].toFixed(1)+' Hz':'غير مرصود'],['الوسط',phases[1]?phases[1].toFixed(1)+' Hz':'غير مرصود'],['الجواب',phases[2]?phases[2].toFixed(1)+' Hz':'غير مرصود'],['العودة',phases[3]?phases[3].toFixed(1)+' Hz':'غير مرصود'],['العينات الصالحة',valid.length+' / '+samples.length]]);
 }else{
  const avgLevel=average(levels);
  const label=coverage>=65&&confidence>=65?'التقاط الطبقة واضح في معظم العينة':coverage>=30?'التقاط متقطع — راجع المسافة والضوضاء':'إشارة الطبقة ضعيفة أو غير منتظمة';
  const body='مؤشر الإشارة يصف ما التقطه الميكروفون والمتتبع، وليس وضوح مخارج الحروف أو صحة النطق. قرّب الهاتف باعتدال، وأبعده عن مصدر الضوضاء، ثم أعد الاختبار.';
  showResult(label,body,[['العينات',samples.length],['عينات الطبقة الصالحة',Math.round(coverage)+'%'],['متوسط مستوى الإشارة',avgLevel.toFixed(1)+'%'],['متوسط وضوح التتبع',confidence.toFixed(0)+'%']]);
 }
}
function cancelTest(message){
 if(timer)clearInterval(timer);timer=0;active=null;resetControls();
 $('lacTestStage').textContent=message;
 $('lacTestProgress').style.width='0%';$('lacTestClock').textContent='متوقف';
}
$('lacTestSteady').addEventListener('click',()=>startTest('steady'));
$('lacTestGlide').addEventListener('click',()=>startTest('glide'));
$('lacTestSignal').addEventListener('click',()=>startTest('signal'));
$('lacTestCancel').addEventListener('click',()=>cancelTest('تم إيقاف الاختبار. يمكنك تشغيل اختبار آخر.'));
$('lacTestClear').addEventListener('click',()=>{if(active)cancelTest('تم مسح الاختبار الجاري.');$('lacTestResult').innerHTML='<strong>تم مسح النتيجة</strong><p>ابدأ اختبارًا جديدًا عند الاستعداد.</p>';$('lacTestStage').textContent='جاهز للاختبار.';$('lacTestProgress').style.width='0%';$('lacTestClock').textContent='00:00'});
const css=document.createElement('style');
css.textContent=[
'#lacObjectiveTests{margin:18px 0;padding:16px;border:1px solid var(--line,#dfe7df);border-radius:15px;background:var(--paper,#fff)}',
'#lacObjectiveTests .lac-objective-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}',
'#lacObjectiveTests .lac-objective-head h4{margin:5px 0;color:var(--green,#174b3b);font-size:1.12rem}',
'#lacObjectiveTests .lac-objective-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin:13px 0}',
'#lacObjectiveTests .lac-objective-button{display:flex;min-height:84px;flex-direction:column;align-items:flex-start;justify-content:center;gap:4px;text-align:right;white-space:normal}',
'#lacObjectiveTests .lac-objective-button b{font-size:.9rem}',
'#lacObjectiveTests .lac-objective-button small{color:var(--muted,#66766d);font-size:.75rem;font-weight:400}',
'#lacObjectiveTests .lac-objective-button:disabled{opacity:.45}',
'#lacObjectiveTests .lac-objective-stage{min-height:48px;margin:12px 0;padding:11px 13px;border-radius:10px;background:#edf3ed;color:#214b3c}',
'#lacObjectiveTests .lac-objective-progress{display:flex;align-items:center;gap:12px}',
'#lacObjectiveTests #lacTestClock{min-width:94px;font-size:.8rem;font-weight:700;color:var(--green,#174b3b)}',
'#lacObjectiveTests .lac-objective-progress .lac-practice-progress{flex:1;height:9px;overflow:hidden;border-radius:20px;background:#e4e9e2}',
'#lacObjectiveTests #lacTestProgress{display:block;width:0;height:100%;background:#b99652;transition:width .1s linear}',
'#lacObjectiveTests .lac-objective-live{display:flex;align-items:center;gap:12px;margin:12px 0;padding:12px;border:1px solid var(--line,#dfe7df);border-radius:10px}',
'#lacObjectiveTests .lac-objective-live strong{font-size:1.25rem;color:var(--green,#174b3b)}',
'#lacObjectiveTests .lac-objective-live span{font-size:.82rem;color:var(--muted,#66766d)}',
'#lacObjectiveTests .lac-objective-result{padding:13px;border:1px solid #dfe7df;border-radius:12px;background:#f8faf7}',
'#lacObjectiveTests .lac-objective-result>strong{display:block;color:var(--green,#174b3b);font-size:1rem}',
'#lacObjectiveTests .lac-objective-result p{margin:5px 0 10px;color:var(--muted,#66766d);font-size:.85rem}',
'#lacObjectiveTests .lac-objective-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}',
'#lacObjectiveTests .lac-objective-metrics>div{padding:9px;border-radius:9px;background:#fff;border:1px solid var(--line,#dfe7df)}',
'#lacObjectiveTests .lac-objective-metrics small,#lacObjectiveTests .lac-objective-metrics b{display:block}',
'#lacObjectiveTests .lac-objective-metrics small{font-size:.7rem;color:var(--muted,#66766d)}',
'#lacObjectiveTests .lac-objective-metrics b{font-size:.9rem;color:var(--green,#174b3b);overflow-wrap:anywhere}',
'#lacObjectiveTests .lac-objective-foot{margin-top:12px;font-size:.78rem}',
'@media(max-width:680px){#lacObjectiveTests{padding:12px}#lacObjectiveTests .lac-objective-grid{grid-template-columns:1fr}#lacObjectiveTests .lac-objective-button{min-height:62px}#lacObjectiveTests .lac-objective-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}}'
].join('');
document.head.appendChild(css);
window.addEventListener('beforeunload',()=>{if(timer)clearInterval(timer)});
})();