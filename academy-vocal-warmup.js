(()=>{'use strict';
const route=document.getElementById('voice');
if(!route||document.getElementById('maqamVocalWarmup'))return;
const drills=[
 {name:'تهيئة الجسم والفك',time:30,kind:'تهيئة',guide:'اجلس أو قف باستقامة مريحة. أرخِ الكتفين والفك واللسان، واترك التنفس طبيعيًا دون حبس أو دفع.',action:'حرّك الكتفين برفق، وافتح الفك وأغلقه دون شد.'},
 {name:'همهمة هادئة «ممم»',time:45,kind:'صوت لطيف',guide:'أخرج همهمة خفيفة على طبقة مريحة جدًا، كأنك تقول «ممم». لا ترفع الصوت ولا تبحث عن أعلى نغمة.',action:'همهمة قصيرة، ثم راحة طبيعية، وكرر بهدوء.'},
 {name:'اهتزاز الشفتين أو الهمهمة',time:45,kind:'مرونة',guide:'إن كان اهتزاز الشفتين سهلًا فجرّبه بلطف. إن لم يكن مريحًا، استمر في الهمهمة. لا تضغط الهواء ولا تشد الحنجرة.',action:'ثلاث ثوانٍ من الصوت اللطيف، ثم توقف قصير.'},
 {name:'انزلاق صوتي محدود',time:45,kind:'مدى مريح',guide:'ابدأ من طبقتك المريحة وتحرك قليلًا إلى أعلى ثم إلى أسفل على «مم». اجعل الحركة صغيرة وسلسة، ولا تحاول بلوغ أقصى مدى.',action:'صعود بسيط ثم عودة هادئة إلى نقطة البداية.'},
 {name:'فتح الصوت على «آ» برفق',time:30,kind:'وضوح',guide:'بعد الهمهمة، افتح الفم إلى «آ» بصوت منخفض ومريح. حافظ على طبيعة الصوت ولا تحوّل التمرين إلى صراخ أو مد قسري.',action:'مرتان أو ثلاث مرات قصيرات مع راحة بينهما.'}
];
const panel=document.createElement('section');
panel.id='maqamVocalWarmup';panel.className='mvw-shell';panel.dir='rtl';
panel.innerHTML='<header class="mvw-hero"><div><span class="mvw-kicker">تدريب صوتي تمهيدي</span><h3>تهيئة الصوت ومرونة الأداء</h3><p>روتين قصير ومتدرّج قبل التدريب على المقامات. الهدف هو الراحة والتحكم، لا رفع الصوت بالقوة.</p></div><div class="mvw-mark" aria-hidden="true">♫</div></header>'+
'<div class="mvw-grid"><section class="mvw-card mvw-main"><div class="mvw-topline"><span class="mvw-tag" id="mvwKind">تهيئة</span><span id="mvwStep">الخطوة ١ من ٥</span></div><h4 id="mvwName">تهيئة الجسم والفك</h4><p id="mvwGuide"></p><div class="mvw-action"><b>نفّذ الآن</b><span id="mvwAction"></span></div><div class="mvw-voice-controls"><button type="button" id="mvwSpeak" class="mvw-primary">🔊 اسمع شرح المدرب</button><button type="button" id="mvwStopSpeak">إيقاف الصوت</button><small id="mvwVoiceStatus" aria-live="polite">شرح صوتي اصطناعي من محرك النطق المتاح على جهازك.</small></div><div class="mvw-timer" id="mvwTimer" role="timer" aria-live="off">00:30</div><div class="mvw-progress"><i id="mvwBar"></i></div><div class="mvw-controls"><button type="button" class="mvw-primary" id="mvwStart">ابدأ التمرين</button><button type="button" id="mvwPause" disabled>إيقاف مؤقت</button><button type="button" id="mvwNext">التالي</button><button type="button" id="mvwReset">إعادة</button></div><p class="mvw-status" id="mvwStatus" aria-live="polite">اضغط «ابدأ التمرين» عندما تكون مستعدًا.</p></section>'+
'<aside class="mvw-card mvw-side"><h4>خريطة الجلسة</h4><ol id="mvwList"></ol><div class="mvw-summary"><div><b id="mvwSessions">0</b><small>جلسات مكتملة</small></div><div><b id="mvwMinutes">0</b><small>دقائق تدريب</small></div></div><button type="button" class="mvw-link" id="mvwOpenLab">افتح مختبر الصوت الحي ←</button></aside></div>'+
'<div class="mvw-note"><b>سلامة الصوت أولًا</b><p>هذا الروتين إحماء لطيف وليس علاجًا أو ضمانًا لتقوية الصوت. لا تتمرن عند وجود ألم أو بحة أو التهاب، وتوقف فورًا إذا ظهر إجهاد أو دوار. لا تحبس النفس ولا تدفعه ولا تحاول الوصول إلى طبقة مرتفعة بالقوة. تمارين التلاوة والمقامات لا تغيّر مخارج الحروف أو أحكام التجويد.</p></div>'+
'<div class="mvw-note mvw-source"><b>كيف تستفيد من الفيديو المرسل؟</b><p>الفيديو يقدّم تمرينًا لفتح الصوت ويسأل عن السلم المقامي، لكن لا يمكن إثبات اسم المقام من الكتابة الظاهرة وحدها. استخدم المختبر لتحليل طبقة الصوت ومسارها، ثم اعرض التسجيل على معلّم مقامات لتحديد المقام بالسماع والسياق.</p></div>';
route.append(panel);
const $=id=>panel.querySelector('#'+id);
let index=0,remaining=drills[0].time,interval=null,running=false,completed=false,elapsed=0;
let stats={sessions:0,seconds:0};
try{const saved=JSON.parse(localStorage.getItem('maqamVocalWarmup_v1')||'{}');if(saved&&typeof saved==='object'){stats.sessions=Number.isFinite(saved.sessions)?Math.max(0,saved.sessions):0;stats.seconds=Number.isFinite(saved.seconds)?Math.max(0,saved.seconds):0}}catch(_){}
const fmt=n=>'00:'+String(Math.max(0,n)).padStart(2,'0');
function render(){
 const d=drills[index];$('mvwKind').textContent=d.kind;$('mvwStep').textContent='الخطوة '+(index+1)+' من '+drills.length;
 $('mvwName').textContent=d.name;$('mvwGuide').textContent=d.guide;$('mvwAction').textContent=d.action;
 $('mvwTimer').textContent=fmt(remaining);$('mvwBar').style.width=((d.time-remaining)/d.time*100)+'%';
 $('mvwList').innerHTML=drills.map((item,i)=>'<li class="'+(i===index?'active ':'')+(i<index?'done':'')+'"><span>'+(i<index?'✓':String(i+1))+'</span><div><b>'+item.name+'</b><small>'+item.time+' ثانية</small></div></li>').join('');
 $('mvwSessions').textContent=stats.sessions;$('mvwMinutes').textContent=Math.floor(stats.seconds/60);
 $('mvwStart').disabled=running||remaining===0;$('mvwPause').disabled=!running;
}
function stop(){if(interval!==null)clearInterval(interval);interval=null;running=false;render()}\nfunction stopSpeech(){if('speechSynthesis'in window)window.speechSynthesis.cancel();$('mvwVoiceStatus').textContent='تم إيقاف الشرح الصوتي.'}\nfunction speakCoach(){if(!('speechSynthesis'in window)||typeof SpeechSynthesisUtterance==='undefined'){$('mvwVoiceStatus').textContent='ميزة النطق الصوتي غير متاحة في هذا المتصفح. يمكنك قراءة التعليمات المكتوبة.';return}stopSpeech();const d=drills[index];const u=new SpeechSynthesisUtterance('أهلًا بك. '+d.name+'. '+d.guide+' المطلوب الآن: '+d.action+' خذ وقتك، وخلي الصوت مريحًا من غير ضغط.');u.lang='ar-EG';u.rate=.9;u.pitch=1;u.volume=1;const voices=window.speechSynthesis.getVoices();const v=voices.find(x=>/^ar[-_]EG/i.test(x.lang))||voices.find(x=>/^ar/i.test(x.lang));if(v)u.voice=v;u.onstart=()=>{$('mvwVoiceStatus').textContent='المدرب الصوتي يشرح الآن.'};u.onend=()=>{$('mvwVoiceStatus').textContent='انتهى الشرح. يمكنك إعادة الاستماع أو بدء التمرين.'};u.onerror=()=>{$('mvwVoiceStatus').textContent='تعذر تشغيل الصوت على هذا الجهاز؛ التعليمات المكتوبة ما زالت متاحة.'};window.speechSynthesis.speak(u)}
function finish(){stop();remaining=0;render();if(!completed){completed=true;stats.sessions++;stats.seconds+=elapsed;try{localStorage.setItem('maqamVocalWarmup_v1',JSON.stringify(stats))}catch(_){}$('mvwStatus').textContent='أحسنت. اكتملت الجلسة. استرح قليلًا قبل الانتقال إلى تدريب المقامات.';window.dispatchEvent(new CustomEvent('maqam:vocal-warmup-completed',{detail:{seconds:drills.reduce((n,d)=>n+d.time,0)}}))}}
function tick(){if(remaining>0){remaining--;elapsed++;render()}if(remaining<=0){stop();if(index<drills.length-1){$('mvwStatus').textContent='انتهى هذا الجزء. خذ نفسًا طبيعيًا ثم انتقل للخطوة التالية.'}else finish()}}
$('mvwSpeak').addEventListener('click',speakCoach);$('mvwStopSpeak').addEventListener('click',stopSpeech);\n$('mvwStart').addEventListener('click',()=>{if(running||remaining<=0)return;running=true;$('mvwStatus').textContent='التمرين جارٍ. حافظ على الراحة ولا ترفع الصوت بالقوة.';render();interval=setInterval(tick,1000)});
$('mvwPause').addEventListener('click',()=>{stop();$('mvwStatus').textContent='توقف مؤقتًا. يمكنك استكمال الوقت المتبقي.'});
$('mvwNext').addEventListener('click',()=>{stop();stopSpeech();if(index<drills.length-1){index++;remaining=drills[index].time;$('mvwStatus').textContent='انتقلت إلى الخطوة التالية.'}else{$('mvwStatus').textContent='وصلت إلى نهاية الروتين. اضغط إعادة لبدء جلسة جديدة.'}completed=false;render()});
$('mvwReset').addEventListener('click',()=>{stop();stopSpeech();index=0;remaining=drills[0].time;completed=false;elapsed=0;$('mvwStatus').textContent='أُعيد الروتين إلى البداية.';render()});
$('mvwOpenLab').addEventListener('click',async()=>{try{await window.MaqamLazy?.load('audiolab');if(typeof window.go==='function')window.go('audiolab')}catch(_){$('mvwStatus').textContent='تعذر فتح المختبر. استخدم قائمة الأكاديمية.'}});
const routeObserver=new MutationObserver(()=>{if(!route.classList.contains('active')&&running){stop();$('mvwStatus').textContent='أوقفنا المؤقت عند مغادرة قسم الصوت. يمكنك الاستكمال عند العودة.'}});
routeObserver.observe(route,{attributes:true,attributeFilter:['class']});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running){stop();$('mvwStatus').textContent='أوقفنا المؤقت عند إخفاء الصفحة. يمكنك الاستكمال عند العودة.'}});
render();
})();