(()=>{'use strict';
if(document.getElementById('maqamWorshipCompanion'))return;
const main=document.querySelector('.main'),home=document.getElementById('home');
if(!main||!home)return;
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ar=n=>Number(n||0).toLocaleString('ar-EG');
const localDay=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const datePath=(d=new Date())=>[String(d.getDate()).padStart(2,'0'),String(d.getMonth()+1).padStart(2,'0'),d.getFullYear()].join('-');
const prayerKeys=[['Fajr','الفجر'],['Sunrise','الشروق'],['Dhuhr','الظهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']];
const fard=[['Fajr','الفجر'],['Dhuhr','الظهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']];
const methods=[['5','الهيئة المصرية العامة للمساحة'],['3','رابطة العالم الإسلامي'],['4','أم القرى'],['2','الجمعية الإسلامية لأمريكا الشمالية'],['1','جامعة العلوم الإسلامية بكراتشي']];
let prefs={city:'الإسكندرية',country:'Egypt',method:'5',school:'0'};
try{prefs={...prefs,...JSON.parse(localStorage.getItem('maqamPrayerPrefs_v1')||'{}')}}catch(_){}
let coords=null,locationAccuracy=null,timingData=null,lastDay=localDay(),clockTimer=null,clockZone='';
const dashboard=document.createElement('section');
dashboard.id='maqamWorshipCompanion';dashboard.className='mwc-dashboard';
dashboard.innerHTML='<header class="mwc-sky"><div class="mwc-sky-top"><span>رفيق يومك في مقام</span><span id="mwcHijri">جارٍ تحميل التاريخ الهجري…</span><span id="mwcLiveClock" class="mwc-live-clock" aria-live="off">--:--:--</span></div><div class="mwc-sky-main"><div><small>الصلاة القادمة</small><h2 id="mwcNextName">—</h2><strong id="mwcNextTime">--:--</strong><p id="mwcNextHint">حدّث المواقيت لمعرفة الصلاة التالية.</p></div><div class="mwc-countdown"><small>متبقي على الأذان</small><b id="mwcCountdown">--:--:--</b></div></div><div class="mwc-location"><span id="mwcLocation">الإسكندرية · مصر</span><button id="mwcLocate" type="button">تحديد موقعي</button><button id="mwcRefresh" type="button">تحديث</button></div></header><div class="mwc-prayers" id="mwcPrayerGrid"><p>جارٍ تحميل مواقيت اليوم…</p></div><div class="mwc-actions"><button type="button" data-go="adhan"><span>🧭</span><b>القبلة</b></button><button type="button" data-go="worship-tracker"><span>✅</span><b>متابعة الصلاة</b></button><button type="button" data-go="azkar"><span>📿</span><b>الأذكار والسبحة</b></button><button type="button" data-go="khatmah"><span>📖</span><b>الختمة</b></button><button type="button" id="mwcMosque"><span>🕌</span><b>مسجد قريب</b></button></div><details class="mwc-settings"><summary>إعدادات المدينة والحساب والتنبيهات</summary><form id="mwcSettingsForm"><div class="mwc-settings-grid"><label>المدينة<input id="mwcCity" maxlength="80" required></label><label>الدولة<input id="mwcCountry" maxlength="80" required></label><label>طريقة الحساب<select id="mwcMethod">'+methods.map(x=>'<option value="'+x[0]+'">'+x[1]+'</option>').join('')+'</select></label><label>حساب العصر<select id="mwcSchool"><option value="0">العصر: الجمهور</option><option value="1">العصر: الحنفي</option></select></label></div><button class="btn gold" type="submit">حفظ الإعدادات وتحديث المواقيت</button></form></details><section class="mwc-system-note" id="mwcSystemNote"><div><b id="mwcSystemTitle">تنبيهات الأذان والبطارية</b><p id="mwcSystemText">تختلف موثوقية التنبيهات حسب المتصفح وإعدادات الهاتف.</p></div><div class="mwc-system-actions"><button type="button" id="mwcEnableAlerts">تفعيل تنبيهات الصلاة</button><button type="button" id="mwcExactAction" hidden>السماح بالتنبيه الدقيق</button><button type="button" id="mwcBatteryAction">إعدادات البطارية</button></div></section><p class="mwc-foot">المواقيت تقديرية بحسب المدينة وطريقة الحساب، وقد تختلف دقائق عن توقيت المسجد المحلي. اضبطها مع الجهة الرسمية في منطقتك.</p>';
const dashAnchor=$('mpsResumeReading')||$('maqamDailyAyah')||$('maqamDashboard');
if(dashAnchor)dashAnchor.insertAdjacentElement('beforebegin',dashboard);else home.prepend(dashboard);
$('mwcCity').value=prefs.city||'الإسكندرية';$('mwcCountry').value=prefs.country||'Egypt';$('mwcMethod').value=String(prefs.method||'5');$('mwcSchool').value=String(prefs.school||'0');
function labelLocation(){return (prefs.city||'الموقع الحالي')+' · '+(prefs.country==='Egypt'?'مصر':prefs.country||'') }
function parseClock(v){const m=String(v||'').match(/(\d{1,2}):(\d{2})/);if(!m)return null;const h=Number(m[1]),min=Number(m[2]);return h<24&&min<60?h*60+min:null}
function partsInZone(date,zone){const parts=new Intl.DateTimeFormat('en-GB',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(date);return Object.fromEntries(parts.filter(p=>p.type!=='literal').map(p=>[p.type,Number(p.value)]))}
function zoneDateToUtc(y,m,d,h,min,sec,zone){let guess=Date.UTC(y,m-1,d,h,min,sec);for(let i=0;i<3;i++){const p=partsInZone(new Date(guess),zone),asUtc=Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second),wanted=Date.UTC(y,m-1,d,h,min,sec);guess+=wanted-asUtc}return guess}
function activeZone(){return clockZone||Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC'}
function zoneDay(date=new Date()){const p=partsInZone(date,activeZone());return p.year+'-'+String(p.month).padStart(2,'0')+'-'+String(p.day).padStart(2,'0')}
function renderLiveClock(){const zone=activeZone();try{$('mwcLiveClock').textContent=new Intl.DateTimeFormat('ar-EG',{timeZone:zone,hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).format(new Date())+' · '+zone}catch(_){$('mwcLiveClock').textContent=new Date().toLocaleTimeString('ar-EG')}}
function getTarget(){
 if(!timingData?.timings)return null;
 const zone=activeZone(),now=new Date();let p;try{p=partsInZone(now,zone)}catch(_){p={year:now.getFullYear(),month:now.getMonth()+1,day:now.getDate(),hour:now.getHours(),minute:now.getMinutes(),second:now.getSeconds()}}
 const minutes=p.hour*60+p.minute+p.second/60;
 const prayer=fard.map(([key,name])=>({key,name,minute:parseClock(timingData.timings[key])})).filter(x=>x.minute!==null);
 const next=prayer.find(x=>x.minute>minutes);let chosen=next||prayer[0];if(!chosen)return null;
 let y=p.year,m=p.month,d=p.day;if(!next){const tomorrow=new Date(Date.UTC(y,m-1,d+1));y=tomorrow.getUTCFullYear();m=tomorrow.getUTCMonth()+1;d=tomorrow.getUTCDate()}
 const targetMs=zoneDateToUtc(y,m,d,Math.floor(chosen.minute/60),chosen.minute%60,0,zone);
 return {chosen,target:new Date(targetMs),minutes,day:zoneDay(now)};
}
function getTarget(){
 if(!timingData?.timings)return null;
 const now=new Date(),minutes=now.getHours()*60+now.getMinutes()+now.getSeconds()/60;
 const prayer=fard.map(([key,name])=>({key,name,minute:parseClock(timingData.timings[key])})).filter(x=>x.minute!==null);
 const next=prayer.find(x=>x.minute>minutes);
 let chosen=next||prayer[0];if(!chosen)return null;
 const target=new Date(now);target.setHours(Math.floor(chosen.minute/60),chosen.minute%60,0,0);
 if(!next)target.setDate(target.getDate()+1);
 return {chosen,target,minutes};
}
function renderClock(){
 renderLiveClock();const n=getTarget();if(!n){$('mwcCountdown').textContent='--:--:--';return}
 const diff=Math.max(0,Math.floor((n.target.getTime()-Date.now())/1000));
 const h=Math.floor(diff/3600),m=Math.floor(diff%3600/60),s=diff%60;
 $('mwcNextName').textContent=n.chosen.name+(n.day!==zoneDay()?' · غدًا':'');
 $('mwcNextTime').textContent=String(Math.floor(n.chosen.minute/60)).padStart(2,'0')+':'+String(n.chosen.minute%60).padStart(2,'0');
 $('mwcCountdown').textContent=[h,m,s].map(x=>String(x).padStart(2,'0')).join(':');
 $('mwcNextHint').textContent='العدّ التنازلي يتحدث ما دامت الأكاديمية مفتوحة.';
 const current=fard.filter(x=>parseClock(timingData.timings[x[0]])!==null&&parseClock(timingData.timings[x[0]])<=n.minutes).slice(-1)[0]?.[0];
 document.querySelectorAll('#mwcPrayerGrid [data-prayer]').forEach(el=>el.classList.toggle('is-current',el.dataset.prayer===current));
}
async function scheduleNativePrayerAlerts(todayData){
 if(!window.MaqamNative||typeof window.MaqamNative.schedulePrayerAlarms!=='function')return;
 try{
  const entries=[],now=Date.now();
  const addDay=(data,date)=>{for(const [key,name] of fard){const raw=String(data?.timings?.[key]||'').match(/(\\d{1,2}):(\\d{2})/);if(!raw)continue;const at=new Date(date.getFullYear(),date.getMonth(),date.getDate(),Number(raw[1]),Number(raw[2]),0,0).getTime();if(at>now+15000)entries.push({key:datePath(date)+'-'+key,name,time:at})}};
  const today=new Date();addDay(todayData,today);
  const tomorrow=new Date(today.getFullYear(),today.getMonth(),today.getDate()+1);
  const base='https://api.aladhan.com/v1/'+(coords?'timings/':'timingsByCity/')+datePath(tomorrow);
  const query=coords?'?latitude='+encodeURIComponent(coords.lat)+'&longitude='+encodeURIComponent(coords.lon):'?city='+encodeURIComponent(prefs.city)+'&country='+encodeURIComponent(prefs.country);
  try{const response=await fetch(base+query+'&method='+encodeURIComponent(prefs.method||'5')+'&school='+encodeURIComponent(prefs.school||'0'),{headers:{Accept:'application/json'}});if(response.ok){const json=await response.json();if(json.code===200&&json.data?.timings)addDay(json.data,tomorrow)}}catch(_){}
  const ok=window.MaqamNative.schedulePrayerAlarms(JSON.stringify(entries));
  const allowed=typeof window.MaqamNative.hasNotificationPermission==='function'&&window.MaqamNative.hasNotificationPermission();
  const exact=typeof window.MaqamNative.hasExactAlarmPermission==='function'&&window.MaqamNative.hasExactAlarmPermission();
  $('mwcSystemTitle').textContent='تنبيهات الصلاة في تطبيق Android';
  $('mwcSystemText').textContent=!allowed?'تم تجهيز المواعيد، لكن يلزم السماح بإشعارات التطبيق لتظهر التنبيهات.':!exact?'التنبيهات مفعلة بتوقيت قد يتأخر قليلًا؛ اسمح بالتنبيهات الدقيقة من إعدادات Android لتحسين الالتزام بالموعد.':ok?'تمت جدولة '+ar(entries.length)+' تنبيهًا للصلاة لليوم والغد.':'تعذرت جدولة التنبيهات على هذا الجهاز.';
  $('mwcEnableAlerts').textContent=allowed?'تحديث مواعيد التنبيهات':'السماح بالإشعارات';
  $('mwcExactAction').hidden=exact;
 }catch(error){$('mwcSystemText').textContent='تعذر إعداد تنبيهات الصلاة: '+String(error?.message||error)}
}
function renderTimes(data){
 timingData=data;clockZone=String(data.meta?.timezone||'');
 const t=data.timings||{};
 $('mwcPrayerGrid').innerHTML=prayerKeys.map(([key,name])=>'<div class="mwc-prayer-tile" data-prayer="'+key+'"><span>'+name+'</span><b>'+esc(String(t[key]||'—').split(' ')[0].slice(0,5))+'</b>'+(key==='Sunrise'?'<small>الشروق</small>':'')+'</div>').join('');
 const hijri=data.date?.hijri,weekday=hijri?.weekday?.ar||'',month=hijri?.month?.ar||'',day=hijri?.day||'',year=hijri?.year||'';
 $('mwcHijri').textContent=hijri&&day&&month&&year?weekday+' · '+day+' '+month+' '+year+' هـ':'تعذر جلب التاريخ الهجري من المصدر';
 $('mwcLocation').textContent=coords?'موقع GPS · دقة ±'+(locationAccuracy===null?'غير معروفة':Math.round(locationAccuracy)+' متر')+' · '+(data.meta?.timezone||''):labelLocation();
 try{localStorage.setItem('maqamWorshipTimesCache_v1',JSON.stringify({day:localDay(),timings:t,hijri:hijri||null,location:$('mwcLocation').textContent}))}catch(_){}
 renderClock();
 scheduleNativePrayerAlerts(data);
}
async function loadTimes(){
 $('mwcRefresh').disabled=true;$('mwcRefresh').textContent='جارٍ التحديث…';
 try{
  const base='https://api.aladhan.com/v1/'+(coords?'timings/':'timingsByCity/')+datePath();
  const query=coords?'?latitude='+encodeURIComponent(coords.lat)+'&longitude='+encodeURIComponent(coords.lon):'?city='+encodeURIComponent(prefs.city)+'&country='+encodeURIComponent(prefs.country);
  const url=base+query+'&method='+encodeURIComponent(prefs.method||'5')+'&school='+encodeURIComponent(prefs.school||'0');
  const response=await fetch(url,{headers:{Accept:'application/json'}});
  if(!response.ok)throw new Error('HTTP '+response.status);
  const json=await response.json();
  if(json.code!==200||!json.data?.timings)throw new Error('بيانات المواقيت غير مكتملة');
  renderTimes(json.data);
  $('mwcNextHint').textContent='طريقة الحساب: '+(methods.find(x=>x[0]===String(prefs.method))?.[1]||'مخصصة')+'.';
 }catch(error){
  try{const cached=JSON.parse(localStorage.getItem('maqamWorshipTimesCache_v1')||'null');if(cached?.day===localDay()&&cached.timings){renderTimes({timings:cached.timings,date:{hijri:cached.hijri},meta:{}});$('mwcNextHint').textContent='تعذر الاتصال؛ نعرض آخر مواقيت محفوظة لليوم نفسه.'}else throw error}catch(_){$('mwcPrayerGrid').innerHTML='<p class="mwc-error">تعذر تحميل مواقيت اليوم. تحقق من المدينة أو الاتصال ثم اضغط تحديث.</p>';$('mwcHijri').textContent='التاريخ الهجري غير متاح الآن.'}
 }finally{$('mwcRefresh').disabled=false;$('mwcRefresh').textContent='تحديث'}
}
$('mwcRefresh').addEventListener('click',loadTimes);
$('mwcLocate').addEventListener('click',()=>{
 if(!navigator.geolocation){$('mwcNextHint').textContent='تحديد الموقع غير مدعوم في هذا المتصفح.';return}
 $('mwcNextHint').textContent='بانتظار إذن الموقع…';
 navigator.geolocation.getCurrentPosition(p=>{coords={lat:p.coords.latitude,lon:p.coords.longitude};locationAccuracy=Number.isFinite(p.coords.accuracy)?p.coords.accuracy:null;loadTimes()},()=>{$('mwcNextHint').textContent='لم تسمح بالوصول للموقع؛ ستظل المواقيت حسب المدينة المحفوظة.'},{enableHighAccuracy:true,timeout:12000,maximumAge:600000});
});
$('mwcSettingsForm').addEventListener('submit',e=>{
 e.preventDefault();prefs={city:$('mwcCity').value.trim(),country:$('mwcCountry').value.trim(),method:$('mwcMethod').value,school:$('mwcSchool').value};coords=null;
 try{localStorage.setItem('maqamPrayerPrefs_v1',JSON.stringify(prefs))}catch(_){}
 loadTimes();
});
$('mwcMosque').addEventListener('click',()=>{
 const open=position=>{const lat=position?.coords?.latitude??position?.lat,lon=position?.coords?.longitude??position?.lon;const q=Number.isFinite(lat)&&Number.isFinite(lon)?'mosques near '+lat+','+lon:'mosques near '+(prefs.city||'me');location.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q)};
 if(coords)open(coords);else if(navigator.geolocation)navigator.geolocation.getCurrentPosition(open,()=>open(null),{enableHighAccuracy:true,timeout:10000});else open(null);
});
$('mwcEnableAlerts').addEventListener('click',()=>{
 if(window.MaqamNative&&typeof window.MaqamNative.requestNotificationPermission==='function'){
  window.MaqamNative.requestNotificationPermission();
  $('mwcSystemText').textContent='إذا ظهر طلب إذن الإشعارات فاختر السماح، ثم اضغط تحديث لمواعيد التنبيهات.';
  setTimeout(()=>{if(timingData)scheduleNativePrayerAlerts(timingData)},1200);
 }else $('mwcSystemText').textContent='تنبيهات وقت الصلاة أثناء إغلاق الموقع تتطلب تثبيت نسخة Android من أكاديمية مقام. نسخة الويب لا تستطيع ضمان التنبيه في الخلفية.';
});
$('mwcExactAction').addEventListener('click',()=>{
 if(window.MaqamNative&&typeof window.MaqamNative.openExactAlarmSettings==='function')window.MaqamNative.openExactAlarmSettings();
});
$('mwcBatteryAction').addEventListener('click',()=>{
 if(window.MaqamNative&&typeof window.MaqamNative.openBatterySettings==='function'){window.MaqamNative.openBatterySettings();return}
 $('mwcSystemText').textContent='هذه نسخة ويب: افتح إعدادات الهاتف > التطبيقات > المتصفح الذي تثبّت منه مقام > البطارية، ثم راجع السماح بالنشاط في الخلفية. لا تستطيع صفحة الويب تغيير هذا الخيار نيابةً عنك.';
});
function refreshSystemNote(){
 const native=window.MaqamNative&&typeof window.MaqamNative.isBatteryOptimizationIgnored==='function';
 if(native){
  let allowed=false;try{allowed=!!window.MaqamNative.isBatteryOptimizationIgnored()}catch(_){}
  $('mwcSystemTitle').textContent=allowed?'إعداد البطارية مناسب':'راجع إعداد تحسين البطارية';
  $('mwcSystemText').textContent=allowed?'النظام لا يضع التطبيق حاليًا ضمن التطبيقات المقيّدة بتحسين البطارية.':'قد يقيّد Android عمل بعض التنبيهات في الخلفية. افتح إعدادات التحسين واختر السماح بما يناسبك.';
  $('mwcBatteryAction').hidden=allowed;
  $('mwcEnableAlerts').hidden=false;
  $('mwcEnableAlerts').textContent=window.MaqamNative.hasNotificationPermission?.()?'تحديث مواعيد التنبيهات':'السماح بالإشعارات';
  $('mwcExactAction').hidden=window.MaqamNative.hasExactAlarmPermission?.()??true;
 }else{
  $('mwcSystemTitle').textContent='تنبيهات نسخة الويب';
  $('mwcSystemText').textContent='لا تستطيع نسخة المتصفح تغيير إعدادات البطارية، كما أن التنبيه أثناء إغلاق التطبيق يحتاج خدمة إشعارات خلفية أو نسخة Android.';
  $('mwcBatteryAction').textContent='طريقة ضبط البطارية';
  $('mwcEnableAlerts').textContent='تنبيهات التطبيق';$('mwcExactAction').hidden=true;
 }
}
loadTimes();refreshSystemNote();function scheduleClockTick(){renderClock();const delay=1000-(Date.now()%1000)+8;clockTimer=setTimeout(()=>{if(zoneDay()!==lastDay){lastDay=zoneDay();loadTimes()}scheduleClockTick()},delay)}lastDay=zoneDay();scheduleClockTick();
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshSystemNote()});

/* A dedicated daily tracker: prayer and fasting logs stay on this device. */
const tracker=document.createElement('section');tracker.id='worship-tracker';tracker.className='view mwc-tracker-view';
tracker.innerHTML='<div class="sectionhead"><div><h2>متابعة الصلاة والصيام</h2><p class="muted">سجل إنجازك اليومي بهدوء. هذه أداة تنظيم ذاتي وليست حكمًا على قبول العبادة.</p></div></div><section class="mwt-card"><div class="mwt-date"><div><small>سجل يوم</small><b id="mwtDate"></b></div><span id="mwtPercent">٠٪</span></div><div class="mwt-progress"><i id="mwtProgress"></i></div><div id="mwtPrayerList" class="mwt-prayer-list"></div><div class="mwt-fasting"><label><input id="mwtFasted" type="checkbox"><span><b>سجلت الصيام اليوم</b><small>اختياري — اختر نوع الصيام إذا رغبت.</small></span></label><select id="mwtFastType"><option value="تطوع">تطوع</option><option value="قضاء">قضاء</option><option value="نذر">نذر</option><option value="رمضان">رمضان</option></select></div><p id="mwtStatus" class="mwt-status" aria-live="polite"></p></section><section class="mwt-card"><h3>آخر سبعة أيام</h3><div id="mwtHistory" class="mwt-history"></div><p class="mwt-muted">تُحفظ السجلات محليًا في هذا الجهاز. لا تُرسل إلى خادم أو حساب خارجي.</p></section>';
main.append(tracker);
const side=document.querySelector('.side'),more=document.querySelector('#more .grid');
if(side&&!side.querySelector('[data-view="worship-tracker"]')){const b=document.createElement('button');b.type='button';b.className='navbtn';b.dataset.view='worship-tracker';b.innerHTML='<span>✅</span>متابعة الصلاة';side.append(b)}
if(more&&!more.querySelector('[data-go="worship-tracker"]')){const b=document.createElement('button');b.type='button';b.className='card more-tool';b.dataset.go='worship-tracker';b.innerHTML='<h3>✅ متابعة الصلاة والصيام</h3><p>سجل يومي محلي للصلوات والصيام ومراجعة تقدم الأسبوع.</p>';more.append(b)}
const TRACK='maqamWorshipTracker_v1';
function readTracker(){try{return JSON.parse(localStorage.getItem(TRACK)||'{}')}catch(_){return {}}}
function getDay(){const all=readTracker();return all[localDay()]||{prayers:{},fasted:false,fastType:'تطوع'}}
function saveDay(d){const all=readTracker();all[localDay()]=d;try{localStorage.setItem(TRACK,JSON.stringify(all))}catch(_){}}
function renderTracker(){
 const day=getDay(),done=fard.filter(([k])=>day.prayers?.[k]).length,percent=Math.round(done/5*100);
 $('mwtDate').textContent=new Intl.DateTimeFormat('ar-EG',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date());
 $('mwtPercent').textContent=ar(percent)+'٪';$('mwtProgress').style.width=percent+'%';
 $('mwtPrayerList').innerHTML=fard.map(([k,n])=>'<label class="mwt-prayer"><input type="checkbox" data-prayer-check="'+k+'" '+(day.prayers?.[k]?'checked':'')+'><span>'+n+'</span><small>'+(day.prayers?.[k]?'تم التسجيل':'لم تسجل بعد')+'</small></label>').join('');
 $('mwtPrayerList').querySelectorAll('[data-prayer-check]').forEach(box=>box.addEventListener('change',()=>{const d=getDay();d.prayers=d.prayers||{};d.prayers[box.dataset.prayerCheck]=box.checked;saveDay(d);renderTracker()}));
 $('mwtFasted').checked=!!day.fasted;$('mwtFastType').value=day.fastType||'تطوع';
 $('mwtStatus').textContent='سجلت '+ar(done)+' من ٥ صلوات اليوم'+(day.fasted?'، وسجلت الصيام ('+day.fastType+')':'')+'.';
 $('mwtHistory').innerHTML=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-(6-i));const key=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),record=readTracker()[key]||{prayers:{}};const count=fard.filter(([k])=>record.prayers?.[k]).length;return '<div class="mwt-history-day"><b>'+new Intl.DateTimeFormat('ar-EG',{weekday:'short'}).format(d)+'</b><strong>'+ar(count)+'/٥</strong><small>'+(record.fasted?'صيام ✓':'—')+'</small></div>'}).join('');
}
$('mwtFasted').addEventListener('change',()=>{const d=getDay();d.fasted=$('mwtFasted').checked;d.fastType=$('mwtFastType').value;saveDay(d);renderTracker()});
$('mwtFastType').addEventListener('change',()=>{const d=getDay();d.fastType=$('mwtFastType').value;saveDay(d);renderTracker()});
renderTracker();

/* Verified post-prayer adhkar and guided counting, cited to their hadith sources. */
const azkar=document.getElementById('azkar');
if(azkar&&!document.getElementById('maqamVerifiedAdhkar')){
 const lib=document.createElement('section');lib.id='maqamVerifiedAdhkar';lib.className='mwa-library';
 lib.innerHTML='<div class="mwa-head"><div><span>أذكار ثابتة ومراجعها</span><h3>أذكار بعد الصلاة</h3><p>نصوص مختارة مع إحالة مباشرة إلى مصدر الحديث، مع عدّاد تدريجي.</p></div></div><article class="mwa-source-card"><b>الاستغفار ثم دعاء السلام</b><p>بعد السلام: «أستغفر الله» ثلاث مرات، ثم «اللهم أنت السلام ومنك السلام، تباركت ذا الجلال والإكرام».</p><a href="https://sunnah.com/muslim:591" target="_blank" rel="noopener noreferrer">صحيح مسلم · ٥٩١</a></article><article class="mwa-source-card"><b>التسبيح والتحميد والتكبير</b><p>سبحان الله ٣٣ مرة، والحمد لله ٣٣ مرة، والله أكبر ٣٣ مرة، وتتم المائة بقول: «لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير».</p><a href="https://hadeethenc.com/ar/browse/hadith/10948" target="_blank" rel="noopener noreferrer">صحيح مسلم · ٥٩٧</a></article><section class="mwa-counter"><div class="mwa-counter-top"><div><small>العدّاد الموجّه</small><b id="mwaStepName">أستغفر الله</b></div><strong id="mwaCount">٠ / ٣</strong></div><p id="mwaPhrase">أستغفر الله</p><div class="mwa-bar"><i id="mwaBar"></i></div><button id="mwaTap" type="button">تسبيح +١</button><button id="mwaReset" class="mwa-reset" type="button">إعادة التسلسل</button><p id="mwaCounterStatus" aria-live="polite">الخطوة الأولى من ذكر ما بعد السلام.</p></section><article class="mwa-source-card"><b>ذكر النوم</b><p>التسبيح ٣٣، والتحميد ٣٣، والتكبير ٣٤ قبل النوم.</p><a href="https://dorar.net/hadith/sharh/11950" target="_blank" rel="noopener noreferrer">صحيح البخاري · ٥٣٦٢</a></article><p class="mwa-note">المكتبة الحالية تركز على هذه الأذكار الموثقة. ستُضاف أذكار الصباح والمساء لاحقًا مع تخريج كل نص قبل نشره.</p>';
 const existing=azkar.querySelector('.mps-card');if(existing)existing.after(lib);else azkar.append(lib);
}
const dhikrSteps=[['أستغفر الله',3],['اللهم أنت السلام ومنك السلام تباركت ذا الجلال والإكرام',1],['سبحان الله',33],['الحمد لله',33],['الله أكبر',33],['لا إله إلا الله وحده لا شريك له له الملك وله الحمد وهو على كل شيء قدير',1]];
const DK='maqamAfterPrayerDhikr_v1';
function getDhikr(){try{const d=JSON.parse(localStorage.getItem(DK)||'{}');return d.day===localDay()?d:{day:localDay(),step:0,count:0,done:false}}catch(_){return{day:localDay(),step:0,count:0,done:false}}}
function saveDhikr(d){try{localStorage.setItem(DK,JSON.stringify(d))}catch(_){}}
function renderDhikr(){
 if(!$('mwaCount'))return;const d=getDhikr(),step=dhikrSteps[Math.min(d.step,dhikrSteps.length-1)];
 $('mwaStepName').textContent=d.done?'اكتمل الذكر':('الذكر '+ar(d.step+1)+' من '+ar(dhikrSteps.length));
 $('mwaPhrase').textContent=d.done?'أتممت التسلسل المختار. تقبّل الله منك.':step[0];
 $('mwaCount').textContent=d.done?'✓':ar(d.count)+' / '+ar(step[1]);
 $('mwaBar').style.width=d.done?'100%':Math.round(d.count/step[1]*100)+'%';
 $('mwaTap').disabled=d.done;
 $('mwaCounterStatus').textContent=d.done?'انتهى التسلسل. يمكنك البدء من جديد عند الحاجة.':'الخطوة '+ar(d.step+1)+' · الهدف '+ar(step[1])+' مرة.';
}
if($('mwaTap')){
 $('mwaTap').addEventListener('click',()=>{const d=getDhikr(),step=dhikrSteps[d.step];if(d.done||!step)return;d.count++;if(d.count>=step[1]){d.step++;d.count=0;if(d.step>=dhikrSteps.length)d.done=true}saveDhikr(d);renderDhikr()});
 $('mwaReset').addEventListener('click',()=>{saveDhikr({day:localDay(),step:0,count:0,done:false});renderDhikr()});renderDhikr();
}

/* Original greeting and Islamic-background cards: downloadable SVG artwork, no copied app assets. */
const art=document.createElement('section');art.id='islamic-cards';art.className='view mwc-art-view';
art.innerHTML='<div class="sectionhead"><div><h2>بطاقات وخلفيات إسلامية</h2><p class="muted">صمّم بطاقة أصلية بعبارة تختارها، ثم احفظها بصيغة SVG أو شارك نصها.</p></div></div><section class="mwa-art-card"><label>العبارة على البطاقة<input id="mwaArtText" maxlength="70" value="جمعة مباركة" placeholder="اكتب عبارة مناسبة"></label><div class="mwa-themes"><button type="button" data-theme="emerald" class="is-active">زمردي وذهبي</button><button type="button" data-theme="dawn">فجر هادئ</button><button type="button" data-theme="night">ليلة قرآنية</button></div><div id="mwaArtPreview" class="mwa-art-preview theme-emerald"><span>أكاديمية مقام القرآنية</span><b id="mwaArtPreviewText">جمعة مباركة</b><small>زاد القلب ذكر الله</small></div><div class="mwa-art-actions"><button type="button" id="mwaArtDownload">حفظ الخلفية SVG</button><button type="button" id="mwaArtShare" class="mwa-art-secondary">مشاركة العبارة</button></div><p class="mwa-note">الزخرفة والخلفيات مولّدة داخل الأكاديمية، وليست صورًا من التطبيق المرجعي.</p></section>';
main.append(art);
if(more&&!more.querySelector('[data-go="islamic-cards"]')){const b=document.createElement('button');b.type='button';b.className='card more-tool';b.dataset.go='islamic-cards';b.innerHTML='<h3>🎨 بطاقات وخلفيات إسلامية</h3><p>صمّم بطاقة دعوية بسيطة بعبارتك واحفظها.</p>';more.append(b)}
$('mwaArtText').addEventListener('input',()=>$('mwaArtPreviewText').textContent=$('mwaArtText').value.trim()||'اذكر الله');
document.querySelectorAll('#islamic-cards [data-theme]').forEach(btn=>btn.addEventListener('click',()=>{$('mwaArtPreview').className='mwa-art-preview theme-'+btn.dataset.theme;document.querySelectorAll('#islamic-cards [data-theme]').forEach(x=>x.classList.toggle('is-active',x===btn))}));
$('mwaArtDownload').addEventListener('click',()=>{
 const text=$('mwaArtText').value.trim()||'اذكر الله',theme=document.querySelector('#islamic-cards [data-theme].is-active')?.dataset.theme||'emerald';
 const palettes={emerald:['#0d4338','#174e43','#d8ba78'],dawn:['#443d6e','#b66f88','#fae1a1'],night:['#101f3c','#283e65','#d8c98d']},p=palettes[theme],safe=esc(text);
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+p[0]+'"/><stop offset="1" stop-color="'+p[1]+'"/></linearGradient><pattern id="p" width="90" height="90" patternUnits="userSpaceOnUse"><path d="M45 4L86 45 45 86 4 45Z" fill="none" stroke="'+p[2]+'" stroke-opacity=".18" stroke-width="2"/></pattern></defs><rect width="1080" height="1350" fill="url(#g)"/><rect x="34" y="34" width="1012" height="1282" rx="38" fill="url(#p)" stroke="'+p[2]+'" stroke-width="4"/><circle cx="540" cy="430" r="150" fill="none" stroke="'+p[2]+'" stroke-opacity=".35" stroke-width="3"/><path d="M540 260L570 400 710 430 570 460 540 600 510 460 370 430 510 400Z" fill="'+p[2]+'" fill-opacity=".22"/><text x="540" y="760" text-anchor="middle" direction="rtl" unicode-bidi="plaintext" fill="#fff" font-size="76" font-family="Amiri,serif">'+safe+'</text><text x="540" y="900" text-anchor="middle" fill="'+p[2]+'" font-size="34" font-family="sans-serif">أكاديمية مقام القرآنية</text><text x="540" y="980" text-anchor="middle" fill="#fff" fill-opacity=".85" font-size="28" font-family="sans-serif">زاد القلب ذكر الله</text></svg>';
 const blob=new Blob([svg],{type:'image/svg+xml;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='maqam-islamic-card.svg';a.click();setTimeout(()=>URL.revokeObjectURL(url),1200);
});
$('mwaArtShare').addEventListener('click',async()=>{const value=$('mwaArtText').value.trim()||'اذكر الله';if(navigator.share){try{await navigator.share({title:'بطاقة من أكاديمية مقام',text:value+' — أكاديمية مقام القرآنية'})}catch(_){}}else if(navigator.clipboard){try{await navigator.clipboard.writeText(value);$('mwaArtShare').textContent='تم نسخ العبارة'}catch(_){$('mwaArtShare').textContent='تعذر النسخ في هذا المتصفح'}}});
})();