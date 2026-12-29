(()=>{'use strict';
if(document.getElementById('maqamVoiceTutor'))return;
const style=document.createElement('style');style.textContent=`
#maqamTutorFab{position:fixed;z-index:90;left:16px;bottom:22px;border:0;border-radius:999px;background:#164d3e;color:#fff;padding:13px 18px;box-shadow:0 8px 28px #102e2450;font-weight:800}
#maqamTutorPanel{position:fixed;z-index:91;left:12px;bottom:82px;width:min(390px,calc(100vw - 24px));max-height:min(78vh,720px);overflow:auto;background:#fffdf7;color:#19372f;border:1px solid #d9cda9;border-radius:22px;box-shadow:0 18px 55px #102e2440;padding:16px;display:none}
#maqamTutorPanel.open{display:block}.mt-head{display:flex;justify-content:space-between;align-items:center;gap:8px}.mt-head h3{margin:0;color:#164d3e}.mt-lead{background:#edf4eb;border-radius:14px;padding:12px;margin:12px 0}.mt-actions{display:flex;flex-wrap:wrap;gap:8px}.mt-actions button,#mtClose{border:0;border-radius:11px;padding:9px 12px;background:#164d3e;color:white;font-weight:700}.mt-actions button.alt{background:#eee8d9;color:#19372f}.mt-steps{padding-right:20px}.mt-status{font-size:.86rem;color:#66766d;min-height:24px}.mt-record{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.mt-record button{border:1px solid #d9cda9;background:white;color:#164d3e;border-radius:10px;padding:8px 10px}.mt-small{font-size:.78rem;color:#66766d}
@media(max-width:600px){#maqamTutorFab{bottom:78px;left:10px;padding:11px 14px}#maqamTutorPanel{bottom:136px}}
`;document.head.appendChild(style);
const fab=document.createElement('button');fab.id='maqamTutorFab';fab.type='button';fab.textContent='🎙 المدرّس الصوتي';fab.setAttribute('aria-label','افتح المدرس الصوتي');
const panel=document.createElement('aside');panel.id='maqamTutorPanel';panel.setAttribute('aria-label','المرشد الصوتي');panel.innerHTML=`
<div class="mt-head"><h3>🎙 معلّم الأكاديمية</h3><button id="mtClose" type="button">إغلاق</button></div>
<div class="mt-lead"><b id="mtTitle">أنا معك خطوة بخطوة</b><div id="mtExplain">سأشرح لك ببساطة، وأنطق الإرشادات، وأكررها وقتما تحتاج. اختر «اشرح الصفحة» لنبدأ.</div></div>
<div class="mt-actions"><button id="mtExplainBtn">اشرح الصفحة</button><button id="mtSpeakBtn" class="alt">🔊 اسمع الشرح</button><button id="mtRepeatBtn" class="alt">↻ كرر ببطء</button><button id="mtStopBtn" class="alt">إيقاف الصوت</button></div>
<div class="mt-actions" style="margin-top:8px"><button id="mtNextBtn">الخطوة التالية</button><button id="mtHelpBtn" class="alt">لم أفهم، بسّطها</button><button id="mtRecordBtn" class="alt">🎧 سجّل تدريبك</button></div>
<div id="mtSteps"></div><div class="mt-record"><button id="mtPlayRecord" disabled>استمع لتسجيلك</button><button id="mtDeleteRecord" disabled>حذف التسجيل</button></div>
<div class="mt-status" id="mtStatus" aria-live="polite">الصوت يعمل حسب الأصوات العربية المتاحة في جهازك.</div>
<p class="mt-small">المدرّس ينطق الشرح والإرشادات، ولا يصطنع تلاوة قرآنية. التسجيل يبقى داخل جهازك ولا يُرسل إلى خادم.</p>`;
document.body.append(fab,panel);
const $=id=>panel.querySelector('#'+id);
let utterance=null,steps=[],step=0,lastText='',media=null,recorder=null,chunks=[],recordUrl=null;
const pages={
home:{title:'أهلاً بك في الأكاديمية',steps:['ابدأ بالتجويد ومخارج الحروف قبل الزخرفة الصوتية.','اختر مسارًا واحدًا، واستمع للشرح ثم جرّب بصوتك.','كرر التدريب بهدوء، وسجّل ملاحظاتك، واطلب من معلمك مراجعة الأداء.']},
learn:{title:'مدرسة المقامات',steps:['اختر مقامًا واحدًا فقط في كل مرة.','استمع إلى نموذج موثوق يختاره معلمك، ولا تقلد الطبقة العالية بالقوة.','ردد جملة تدريبية غير قرآنية أو طبّق مع معلمك على التلاوة.','قارن إحساسك ومسار الصوت، ثم اطلب تقييم المعلم.']},
identify:{title:'مختبر الصوت',steps:['اسمح بالميكروفون عند بدء التسجيل فقط.','اقرأ المقطع الذي اختاره معلمك بصوتك الطبيعي ومن دون ضغط.','استمع إلى تسجيلك وحدد موضعًا واحدًا تريد تحسينه.','مؤشر الطبقة يصف التردد فقط ولا يحكم على التجويد أو المقام.']},
imitate:{title:'مقارنة التلاوة',steps:['اختر مرجعًا موثوقًا ومصرحًا باستخدامه.','استمع مرة كاملة دون تقليد.','استمع مرة ثانية وركز على موضع واحد.','سجل أداءك ثم اعرض الفرق على معلمك.']},
hifz:{title:'الحفظ والمراجعة',steps:['استمع إلى الآية من مصحف أو قارئ موثوق.','ردد وأنت تنظر إلى المصحف.','أخف النص وحاول الاسترجاع.','أظهر النص وصحح مع معلمك ثم راجع غدًا.']},
voice:{title:'تدريب الصوت',steps:['قف أو اجلس براحة وخذ نفسًا طبيعيًا دون مبالغة.','ابدأ بصوت مريح منخفض الشدة.','لا ترفع الطبقة ولا تطل النفس بالقوة.','توقف فور الألم أو البحة أو الدوخة.']},
tajweed:{title:'درس التجويد',steps:['اقرأ اسم القاعدة ثم اسمع شرحها.','شاهد موضعها في المصحف المعتمد.','استمع إلى معلم متقن يوضح المثال.','ردد المثال معه، ثم اطلب تصحيحًا مباشرًا.']},
progress:{title:'متابعة تقدمك',steps:['راجع الدروس التي أكملتها.','اختر مهارة واحدة تحتاج تدريبًا.','اكتب ملاحظة محددة بدل قول «قراءتي ضعيفة».','اعرض تقدمك على معلمك بانتظام.']},
assessment:{title:'التقييم والإتقان',steps:['أجب عن الاختبار النظري بعد فهم الدرس.','لا تعتبر النتيجة النظرية حكمًا على جودة تلاوتك.','اطلب تقييمًا عمليًا من معلم مؤهل.','كرر المهارة التي لم تتقنها ثم أعد التقييم.']}
};
function activePage(){const active=document.querySelector('.view.active');if(!active)return'home';if(active.id==='maqamAssessment')return'assessment';return active.id||'home'}
function context(){const id=activePage(),p=pages[id]||pages.home;let extra='';if(id==='learn'){const n=document.querySelector('#lessonName')?.textContent;if(n)extra=' الدرس المفتوح: '+n+'. '+(document.querySelector('#lessonDesc')?.textContent||'')}if(id==='tajweed'){const n=document.querySelector('#plusLessonTitle')?.textContent;if(n)extra=' '+n}return{...p,extra}}
function render(){const p=context();steps=p.steps;step=0;$('#mtTitle').textContent=p.title;showStep()}
function showStep(){const p=context();const s=steps[step]||steps[0];lastText=p.title+'. '+s;$('#mtExplain').textContent=s;$('#mtSteps').innerHTML='<ol class="mt-steps">'+steps.map((x,i)=>'<li style="font-weight:'+(i===step?'800':'400')+';margin:5px 0">'+x+'</li>').join('')+'</ol><div class="mt-small">الخطوة '+(step+1)+' من '+steps.length+'</div>'}
function speak(text,rate=0.88){if(!('speechSynthesis'in window)){ $('#mtStatus').textContent='ميزة النطق غير مدعومة في هذا المتصفح. يمكنك قراءة الشرح الظاهر.';return}speechSynthesis.cancel();utterance=new SpeechSynthesisUtterance(text);utterance.lang='ar-EG';utterance.rate=rate;utterance.pitch=1;const voices=speechSynthesis.getVoices();const v=voices.find(x=>/^ar(-|$)/i.test(x.lang)&&/EG/i.test(x.lang))||voices.find(x=>/^ar/i.test(x.lang));if(v)utterance.voice=v;utterance.onstart=()=>$('#mtStatus').textContent='المدرّس يتحدث الآن…';utterance.onend=()=>$('#mtStatus').textContent='انتهى الشرح. يمكنك إعادته أو الانتقال للخطوة التالية.';utterance.onerror=()=>$('#mtStatus').textContent='تعذر تشغيل الصوت. تأكد من إعدادات الصوت في جهازك.';speechSynthesis.speak(utterance)}
fab.onclick=()=>{panel.classList.toggle('open');if(panel.classList.contains('open'))render()};
$('#mtClose').onclick=()=>panel.classList.remove('open');
$('#mtExplainBtn').onclick=()=>{render();speak(lastText)};
$('#mtSpeakBtn').onclick=()=>speak(lastText);
$('#mtRepeatBtn').onclick=()=>speak(lastText,0.68);
$('#mtStopBtn').onclick=()=>{if('speechSynthesis'in window)speechSynthesis.cancel();$('#mtStatus').textContent='تم إيقاف الصوت.'};
$('#mtNextBtn').onclick=()=>{step=(step+1)%steps.length;showStep();speak(lastText)};
$('#mtHelpBtn').onclick=()=>{const p=context();const simple='خلينا نبسطها. '+steps[step]+ ' المطلوب منك الآن شيء واحد فقط: اسمع الشرح، ثم جرب بهدوء، وبعدها كرر نفس الخطوة. لا تنتقل قبل أن تشعر أنك فهمتها. إذا لم تضبط معك، أعدها واطلب من معلمك أن يسمعك.';$('#mtTitle').textContent='شرح أبسط';$('#mtExplain').textContent=simple;speak(simple,0.76)};
$('#mtRecordBtn').onclick=async()=>{try{if(recorder&&recorder.state==='recording'){recorder.stop();return}if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){$('#mtStatus').textContent='التسجيل غير مدعوم هنا. افتح الأكاديمية عبر HTTPS ومتصفح حديث.';return}media=await navigator.mediaDevices.getUserMedia({audio:true});chunks=[];recorder=new MediaRecorder(media);recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};recorder.onstop=()=>{const blob=new Blob(chunks,{type:recorder.mimeType||'audio/webm'});if(recordUrl)URL.revokeObjectURL(recordUrl);recordUrl=URL.createObjectURL(blob);$('#mtPlayRecord').disabled=false;$('#mtDeleteRecord').disabled=false;media?.getTracks().forEach(t=>t.stop());media=null;$('#mtRecordBtn').textContent='🎧 سجّل تدريبك';$('#mtStatus').textContent='تم حفظ التسجيل مؤقتًا في هذه الجلسة على جهازك.'};recorder.start();$('#mtRecordBtn').textContent='⏹ إيقاف التسجيل';$('#mtStatus').textContent='سجّل الآن. اقرأ بصوت طبيعي ولا تضغط على حنجرتك.'}catch(e){$('#mtStatus').textContent='لم نتمكن من تشغيل الميكروفون: '+(e.message||'تحقق من الإذن')}}};
$('#mtPlayRecord').onclick=()=>{if(recordUrl){const a=new Audio(recordUrl);a.play().catch(()=>$('#mtStatus').textContent='تعذر تشغيل التسجيل.')}};
$('#mtDeleteRecord').onclick=()=>{if(recordUrl)URL.revokeObjectURL(recordUrl);recordUrl=null;chunks=[];$('#mtPlayRecord').disabled=true;$('#mtDeleteRecord').disabled=true;$('#mtStatus').textContent='تم حذف التسجيل المؤقت.'};
document.addEventListener('click',e=>{const b=e.target.closest('[data-view],[data-go]');if(b){setTimeout(()=>{if(panel.classList.contains('open'))render()},0)}});
window.addEventListener('beforeunload',()=>{if('speechSynthesis'in window)speechSynthesis.cancel();if(media)media.getTracks().forEach(t=>t.stop());if(recordUrl)URL.revokeObjectURL(recordUrl)});
})();
