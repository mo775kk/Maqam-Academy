(()=>{'use strict';
const root=document.getElementById('maqamAdhanCenter');if(!root)return;
const $=s=>root.querySelector(s);const fmt=n=>String(n).padStart(2,'0');
const names=[['Fajr','الفجر'],['Sunrise','الشروق'],['Dhuhr','الظهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']];
const lessons=[
['التمهيد والاستعداد','استقبل القبلة إن تيسر، وقف باعتدال، وخذ نفسًا مريحًا. الأذان عبادة وشعيرة، والأصل أداء ألفاظه صحيحة واضحة دون تكلف.'],
['الله أكبر','ردد أربع تكبيرات في بداية الأذان، مع وضوح الهمزة واللام، وثبات مخارج الحروف.'],
['أشهد أن لا إله إلا الله','انطق الشهادتين بوضوح وطمأنينة، وتعلم الوقف والوصل من مؤذن متقن.'],
['أشهد أن محمدًا رسول الله','حافظ على وضوح الحروف وعدم مد الكلمات أو تغييرها لأجل اللحن.'],
['حي على الصلاة وحي على الفلاح','انتبه إلى وضوح الحاء والعين، وأدِّ الجمل دون استعجال أو إجهاد.'],
['الصلاة خير من النوم','تقال في أذان الفجر بعد حي على الفلاح مرتين، وفق الصيغة المعروفة.'],
['الله أكبر، لا إله إلا الله','اختم الأذان كما ورد، وراجع ترتيب الألفاظ وعدد التكرارات مع معلّم.']];
const maqams=[['البياتي','يُدرّس كاختيار لحني شائع في بعض مدارس الأداء، وليس شرطًا لصحة الأذان. ابدأ بجملة قصيرة وبمدى صوتي مريح.'],['الرست','تدرّب على وضوح الاستقرار والعودة للنغمة الأساسية، دون تغيير ألفاظ الأذان أو المبالغة في الزخرفة.'],['الصبا','يحتاج ضبطًا وتدرجًا؛ لا تفرض طبقة حزينة أو ضغطًا على الحنجرة.'],['الحجاز','لاحظ مسار الجملة والانتقال بين المقاطع، مع حفظ النص والوقفات.'],['النهاوند','تدرّب على الجمل القصيرة أولًا، واستمع إلى مرجع موثوق بإذن استخدامه.'],['الكرد','تعلّم الفروق السمعية مع معلم مؤذن، ولا تخلط بين المقام وأحكام التجويد.']];
root.innerHTML=`
<div class="ad-grid">
<section class="ad-card"><h3>مواقيت الصلاة</h3><p class="ad-muted" id="adLocation">الإعداد الافتراضي: الإسكندرية — مصر</p><div class="ad-actions"><button class="btn" id="adLocate" type="button">تحديد موقعي</button><button class="btn light" id="adRefresh" type="button">تحديث المواقيت</button></div><div class="ad-prayers" id="adTimes" style="margin-top:12px"><p class="ad-muted">اضغط تحديث المواقيت لجلب مواقيت اليوم.</p></div><p class="ad-muted" id="adStatus" aria-live="polite">طريقة الحساب: الهيئة المصرية العامة للمساحة.</p><div class="ad-alert-settings"><label><input type="checkbox" id="adAutoEnable"> تفعيل الأذان التلقائي عند دخول وقت الصلاة</label><label><input type="checkbox" id="adRepeat"> تكرار الأذان كاملًا مرة ثانية</label><div class="ad-actions"><button class="btn light" id="adTest" type="button">▶ تجربة صوت الأذان</button></div><p class="ad-muted" id="adAutoStatus" aria-live="polite">التشغيل الصوتي التلقائي يعمل أثناء بقاء الأكاديمية مفتوحة وفي الواجهة.</p><p class="ad-muted">عند عمل تطبيق أندرويد في الخلفية، يمكن جدولة تنبيه نظام للصلاة؛ تشغيل الأذان كاملًا في الخلفية يحتاج تسجيلًا صوتيًا مرخّصًا ودعمًا صوتيًا أصليًا داخل التطبيق.</p></div></section>
<section class="ad-card"><h3>بوصلة القبلة</h3><div class="ad-compass"><div class="ad-needle" id="adNeedle">▲</div></div><div class="ad-bearing" id="adBearing">اتجاه القبلة يُحسب من موقعك</div><p class="ad-muted">اسمح بالموقع للحصول على اتجاه أدق. قد تتطلب البوصلة الحية مستشعر اتجاه مدعومًا في هاتفك.</p><button class="btn light" id="adCompass" type="button">تفعيل اتجاه الهاتف</button><p class="ad-muted" id="adCompassStatus"></p></section>
</div>
<section class="ad-card"><h3>تعلم الأذان خطوة بخطوة</h3><p class="ad-muted">منهج تدريبي في ألفاظ الأذان وترتيبه ومخارج الحروف والوقفات. استمع إلى مؤذن متقن وراجع الأداء معه.</p><div id="adLessons"></div><div class="ad-actions"><button class="btn" id="adRecord" type="button">● تسجيل أدائي</button><span class="ad-muted" id="adRecordStatus">التسجيل محلي على جهازك.</span></div><audio class="ad-audio" id="adPlayback" controls hidden></audio></section>
<section class="ad-card"><h3>الأذان بالمقامات</h3><p class="ad-muted">المقام أسلوب أداء اختياري في بعض مدارس الأذان، وليس شرطًا شرعيًا ولا بديلًا عن ضبط ألفاظه. لا تُستخدم أمثلة نغمية مولّدة باعتبارها تسجيلًا لمؤذن.</p><div id="adMaqams"></div></section>
<section class="ad-card"><h3>معلومات وضوابط مهمة</h3><ul><li>الأذان إعلام بدخول وقت الصلاة، وتُراعى ألفاظه وصيغته المعروفة.</li><li>أذان الفجر يتميز بزيادة «الصلاة خير من النوم» مرتين.</li><li>لا يُشترط مقام موسيقي لصحة الأذان؛ حسن الصوت لا يبرر تغيير الحروف أو المدود.</li><li>راجع الأداء العملي مع مؤذن متقن، خصوصًا مخارج الحروف والوقف والابتداء.</li><li>المواقيت تقريبية بحسب طريقة الحساب والموقع، ويُرجع في الاعتماد النهائي للجهة المحلية المختصة.</li></ul></section>`;
function qibla(lat,lon){const r=Math.PI/180,la1=lat*r,la2=21.4225*r,dl=(39.8262-lon)*r;const y=Math.sin(dl),x=Math.cos(la1)*Math.tan(la2)-Math.sin(la1)*Math.cos(dl);return (Math.atan2(y,x)/r+360)%360}
let coords={lat:31.2001,lon:29.9187};let bearing=qibla(coords.lat,coords.lon);
function renderBearing(){ $('#adBearing').textContent='اتجاه القبلة: '+Math.round(bearing)+'° من الشمال';$('#adNeedle').style.transform='rotate('+bearing+'deg)'}
async function times(){ $('#adStatus').textContent='جارٍ جلب مواقيت اليوم…';try{const u='https://api.aladhan.com/v1/timings?latitude='+coords.lat+'&longitude='+coords.lon+'&method=5';const r=await fetch(u);if(!r.ok)throw Error('تعذر الاتصال بمصدر المواقيت');const j=await r.json();if(j.code!==200||!j.data?.timings)throw Error('لم تصل بيانات مواقيت صحيحة');$('#adTimes').innerHTML=names.map(([k,n])=>'<div class="ad-prayer"><b>'+n+'</b><strong>'+String(j.data.timings[k]||'—').slice(0,5)+'</strong></div>').join('');$('#adLocation').textContent=(j.data.date?.readable||'مواقيت اليوم')+' · '+(j.data.meta?.timezone||'حسب الموقع');$('#adStatus').textContent='تم تحديث المواقيت · طريقة الحساب المصرية (5). تحقق من الجهة المحلية عند اختلاف التوقيت.';scheduleNativePrayerAlerts(j.data.timings)}catch(e){$('#adStatus').textContent='تعذر جلب المواقيت الآن. تحقق من الاتصال ثم أعد المحاولة.'}}
function setLocation(){if(!navigator.geolocation){$('#adStatus').textContent='الموقع غير مدعوم في هذا المتصفح.';return}$('#adStatus').textContent='بانتظار إذن الموقع…';navigator.geolocation.getCurrentPosition(p=>{coords={lat:p.coords.latitude,lon:p.coords.longitude};bearing=qibla(coords.lat,coords.lon);renderBearing();times()},()=>{$('#adStatus').textContent='لم يُسمح بالموقع؛ تستمر البوصلة والمواقيت على إحداثيات الإسكندرية الافتراضية.'},{enableHighAccuracy:true,timeout:12000,maximumAge:600000})}
$('#adLocate').onclick=setLocation;$('#adRefresh').onclick=times;renderBearing();times();
$('#adLessons').innerHTML=lessons.map((l,i)=>'<div class="ad-lesson"><b>'+(i+1)+'. '+l[0]+'</b><p>'+l[1]+'</p></div>').join('');
$('#adMaqams').innerHTML=maqams.map(m=>'<div class="ad-lesson"><b>'+m[0]+'</b><p>'+m[1]+'</p></div>').join('');
let stream=null,rec=null,chunks=[];$('#adRecord').onclick=async()=>{try{if(!rec||rec.state==='inactive'){stream=await navigator.mediaDevices.getUserMedia({audio:true});chunks=[];rec=new MediaRecorder(stream);rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};rec.onstop=()=>{const blob=new Blob(chunks,{type:rec.mimeType||'audio/webm'});$('#adPlayback').src=URL.createObjectURL(blob);$('#adPlayback').hidden=false;stream?.getTracks().forEach(t=>t.stop());$('#adRecordStatus').textContent='انتهى التسجيل؛ استمع وراجع أداءك.'};rec.start();$('#adRecord').textContent='■ إيقاف التسجيل';$('#adRecordStatus').textContent='جارٍ التسجيل…'}else{rec.stop();$('#adRecord').textContent='● تسجيل أدائي'}}catch(e){$('#adRecordStatus').textContent='تعذر استخدام الميكروفون. اسمح بالوصول وتأكد من HTTPS.'}};
$('#adCompass').onclick=async()=>{try{if(typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function'){const p=await DeviceOrientationEvent.requestPermission();if(p!=='granted')throw Error()}window.addEventListener('deviceorientation',e=>{if(e.alpha==null)return;const heading=(360-e.alpha)%360;$('#adNeedle').style.transform='rotate('+(bearing-heading)+'deg)';$('#adCompassStatus').textContent='اتجاه الهاتف نشط'} ,{passive:true});$('#adCompassStatus').textContent='إذا لم تتحرك الإبرة، فالمتصفح أو الجهاز لا يتيح مستشعر الاتجاه.'}catch(e){$('#adCompassStatus').textContent='تعذر تفعيل مستشعر الاتجاه؛ استخدم اتجاه القبلة المحسوب بالدرجات.'}};

const ADHAN_ENABLED_KEY='maqamAdhanAutoEnabled_v1';
const ADHAN_REPEAT_KEY='maqamAdhanRepeat_v1';
const adhanNames=names.filter(([key])=>key!=='Sunrise');
const adhanLines=[
'الله أكبر، الله أكبر، الله أكبر، الله أكبر.',
'أشهد أن لا إله إلا الله، أشهد أن لا إله إلا الله.',
'أشهد أن محمدًا رسول الله، أشهد أن محمدًا رسول الله.',
'حي على الصلاة، حي على الصلاة.',
'حي على الفلاح، حي على الفلاح.',
'الصلاة خير من النوم، الصلاة خير من النوم.',
'الله أكبر، الله أكبر.',
'لا إله إلا الله.'
];
let adhanTimings=null, adhanTimer=null, adhanSpeaking=false;
const enabledBox=$('#adAutoEnable'), repeatBox=$('#adRepeat'), autoStatus=$('#adAutoStatus');
try{enabledBox.checked=localStorage.getItem(ADHAN_ENABLED_KEY)==='1';repeatBox.checked=localStorage.getItem(ADHAN_REPEAT_KEY)==='1'}catch(_){}
function makeAdhanText(prayer){const lines=adhanLines.slice();if(prayer!=='Fajr')lines.splice(5,1);return lines.join(' … ')}
function speakAdhan(prayer='Dhuhr',test=false){
 if(!('speechSynthesis'in window)||typeof SpeechSynthesisUtterance==='undefined'){autoStatus.textContent='النطق الصوتي غير متاح في هذا المتصفح؛ استخدم تطبيق أندرويد أو متصفحًا يدعم النطق العربي.';return false}
 try{window.speechSynthesis.cancel();const count=repeatBox.checked?2:1;const utterance=new SpeechSynthesisUtterance(Array.from({length:count},()=>makeAdhanText(prayer)).join(' … '));utterance.lang='ar-EG';utterance.rate=.82;utterance.pitch=1;utterance.volume=1;const voices=window.speechSynthesis.getVoices();const voice=voices.find(v=>/^ar[-_]EG/i.test(v.lang))||voices.find(v=>/^ar/i.test(v.lang));if(voice)utterance.voice=voice;utterance.onstart=()=>{adhanSpeaking=true;autoStatus.textContent=test?'يُشغّل الآن اختبار نطق الأذان.':'حان وقت الصلاة؛ يُرفع الأذان الآن.'};utterance.onend=()=>{adhanSpeaking=false;autoStatus.textContent='انتهى الأذان الصوتي.'};utterance.onerror=()=>{adhanSpeaking=false;autoStatus.textContent='تعذر تشغيل النطق الصوتي على هذا الجهاز.'};window.speechSynthesis.speak(utterance);return true}catch(error){autoStatus.textContent='تعذر تشغيل الأذان الصوتي.';return false}
}
function scheduleNativePrayerAlerts(timings){
 adhanTimings=timings||adhanTimings;if(!adhanTimings||!enabledBox.checked)return;
 const now=new Date(),items=[];
 for(const [key,name] of adhanNames){const raw=String(adhanTimings[key]||'').slice(0,5),match=raw.match(/^(\d{1,2}):(\d{2})$/);if(!match)continue;const when=new Date(now.getFullYear(),now.getMonth(),now.getDate(),Number(match[1]),Number(match[2]),0,0);if(when.getTime()>Date.now())items.push({key,name,time:when.getTime(),repeat:repeatBox.checked})}
 try{if(window.MaqamNative&&window.MaqamNative.isNativeApp?.()){const ok=window.MaqamNative.schedulePrayerAlarms(JSON.stringify(items));autoStatus.textContent=ok?'تمت جدولة تنبيهات الصلاة على أندرويد؛ الأذان الصوتي الكامل يعمل أثناء فتح الأكاديمية.':'تعذر جدولة تنبيهات أندرويد.'}}catch(error){autoStatus.textContent='تعذر الاتصال بخدمة تنبيهات أندرويد.'}
}
function checkPrayerClock(){
 if(!enabledBox.checked||!adhanTimings||document.visibilityState!=='visible'||adhanSpeaking)return;
 const now=new Date(),day=[now.getFullYear(),fmt(now.getMonth()+1),fmt(now.getDate())].join('-');
 for(const [key,name] of adhanNames){const raw=String(adhanTimings[key]||'').slice(0,5),match=raw.match(/^(\d{1,2}):(\d{2})$/);if(!match)continue;const target=new Date(now.getFullYear(),now.getMonth(),now.getDate(),Number(match[1]),Number(match[2]),0,0);const stamp='maqamAdhanFired_'+day+'_'+key;if(Math.abs(now.getTime()-target.getTime())<=12000){let fired=false;try{fired=localStorage.getItem(stamp)==='1'}catch(_){}if(!fired){try{localStorage.setItem(stamp,'1')}catch(_){}speakAdhan(key);break}}}
}
function startPrayerClock(){if(adhanTimer!==null)clearInterval(adhanTimer);adhanTimer=setInterval(checkPrayerClock,5000);checkPrayerClock()}
enabledBox.addEventListener('change',async()=>{try{localStorage.setItem(ADHAN_ENABLED_KEY,enabledBox.checked?'1':'0')}catch(_){}if(enabledBox.checked){if(window.MaqamNative&&window.MaqamNative.isNativeApp?.()){if(!window.MaqamNative.hasNotificationPermission?.())window.MaqamNative.requestNotificationPermission?.();if(!window.MaqamNative.hasExactAlarmPermission?.())autoStatus.textContent='قد تحتاج إلى السماح بالتنبيهات أو المنبهات الدقيقة من إعدادات أندرويد.'}else if('Notification'in window&&Notification.permission==='default'){try{await Notification.requestPermission()}catch(_){}}scheduleNativePrayerAlerts(adhanTimings);startPrayerClock();autoStatus.textContent='تم التفعيل. سيُنطق الأذان تلقائيًا عند دخول الوقت ما دامت الأكاديمية مفتوحة وفي الواجهة.'}else{if(adhanTimer!==null)clearInterval(adhanTimer);adhanTimer=null;if('speechSynthesis'in window)window.speechSynthesis.cancel();autoStatus.textContent='تم إيقاف الأذان التلقائي.'}});
repeatBox.addEventListener('change',()=>{try{localStorage.setItem(ADHAN_REPEAT_KEY,repeatBox.checked?'1':'0')}catch(_){}});
$('#adTest').addEventListener('click',()=>{if(!speakAdhan('Dhuhr',true))return});
if(enabledBox.checked)startPrayerClock();
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&enabledBox.checked)checkPrayerClock()});
})();