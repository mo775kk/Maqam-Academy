(()=>{'use strict';
if(document.getElementById('maqamPlatformServices'))return;
const main=document.querySelector('.main');if(!main)return;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const services=[
 ['prayer-times','🕌','مواقيت الصلاة','مواعيد يومية حسب المدينة وطريقة الحساب'],
 ['khatmah','📗','خطة الختمة','خطة قراءة قابلة للتعديل مع متابعة الإنجاز'],
 ['azkar','📿','الأذكار والمسبحة','مسبحة رقمية وهدف شخصي محفوظ'],
 ['radio','📻','إذاعة القرآن الكريم','وصول مباشر إلى البث الرسمي دون إعادة استضافة الصوت']
];
function view(id,title,desc,content){
 let el=document.getElementById(id);if(el)return el;
 el=document.createElement('section');el.className='view maqam-service-view';el.id=id;
 el.innerHTML='<div class="sectionhead"><div><h2>'+title+'</h2><p class="muted">'+desc+'</p></div></div>'+content;
 main.append(el);return el;
}
const prayer=view('prayer-times','مواقيت الصلاة','اختر المدينة وطريقة الحساب، ثم حدّث المواقيت اليومية من خدمة الحساب.','<section class="mps-card"><form id="mpsPrayerForm" class="mps-form"><label>المدينة<input id="mpsCity" value="الإسكندرية" required maxlength="80"></label><label>الدولة<input id="mpsCountry" value="Egypt" required maxlength="80"></label><label>طريقة الحساب<select id="mpsMethod"><option value="5" selected>الهيئة المصرية العامة للمساحة</option><option value="3">رابطة العالم الإسلامي</option><option value="4">أم القرى</option><option value="2">الجمعية الإسلامية لأمريكا الشمالية</option></select></label><button class="btn gold" id="mpsPrayerLoad" type="submit">تحديث مواقيت اليوم</button></form><p id="mpsPrayerDate" class="mps-muted" aria-live="polite">لم يتم تحميل المواقيت بعد.</p><div id="mpsPrayerTimes" class="mps-prayer-grid"><p class="mps-muted">اضغط تحديث لعرض المواقيت.</p></div><p id="mpsPrayerStatus" class="mps-status" aria-live="polite"></p><p class="notice">المواقيت حسابية وقد تختلف عن إعلان المسجد أو الجهة الرسمية في مدينتك. راجع مسجدك المحلي عند الحاجة، ويمكنك تغيير طريقة الحساب.</p><p class="mps-source">مصدر الحساب: <a href="https://aladhan.com/prayer-times-api" target="_blank" rel="noopener noreferrer">AlAdhan Prayer Times API</a>.</p></section>');
const khatma=view('khatmah','خطة الختمة والورد اليومي','قسّم صفحات المصحف على أيامك، وسجّل ما أنجزته. الخطة محلية على جهازك.','<section class="mps-card"><div class="mps-form"><label>مدة الختمة<select id="mpsKDays"><option value="7">٧ أيام</option><option value="15">١٥ يومًا</option><option value="30" selected>٣٠ يومًا</option><option value="45">٤٥ يومًا</option><option value="60">٦٠ يومًا</option><option value="90">٩٠ يومًا</option></select></label><label>صفحة البداية<input id="mpsKStart" type="number" min="1" max="604" value="1"></label><button class="btn gold" id="mpsKCreate" type="button">إنشاء خطة الختمة</button></div><div id="mpsKSummary" class="mps-k-summary">لم تُنشأ خطة بعد.</div><div id="mpsKPlan" class="mps-k-plan"></div><div class="mps-actions"><button class="btn light" id="mpsKExport" type="button">تصدير الخطة</button><button class="btn light" id="mpsKReset" type="button">إعادة ضبط الخطة</button></div><p class="mps-muted">التقسيم مبني على ٦٠٤ صفحات لمصحف المدينة. إذا كنت تستخدم طبعة أخرى، راجع ترقيم صفحاتها قبل الاعتماد على حدود الصفحات.</p></section>');
const azkar=view('azkar','الأذكار والمسبحة','مساحة ذكر ومسبحة رقمية بسيطة. يمكنك اختيار الذكر والهدف بنفسك.','<section class="mps-card"><label>نص الذكر<input id="mpsZText" maxlength="120" value="سبحان الله" placeholder="اكتب الذكر الذي تريد ترديده"></label><div class="mps-form"><label>هدفك الشخصي<input id="mpsZGoal" type="number" min="1" max="10000" value="33"></label><label>العدد الحالي<input id="mpsZCount" type="number" min="0" max="10000" value="0"></label></div><div class="mps-counter"><strong id="mpsZDisplay">٠</strong><span id="mpsZPhrase">سبحان الله</span><div class="mps-progress"><i id="mpsZProgress"></i></div><small id="mpsZStatus">ابدأ العدّ بالضغط على المسبحة.</small></div><div class="mps-actions"><button class="btn gold" id="mpsZTap" type="button">تسبيح +١</button><button class="btn light" id="mpsZReset" type="button">تصفير العداد</button><button class="btn light" id="mpsZSave" type="button">حفظ الذكر والعدد</button></div><p class="mps-muted">هذه مسبحة رقمية عامة؛ لا تنسب الأكاديمية عددًا معينًا إلى سنة أو حديث. اختر العدد وفق ما تعلمته من مصدر موثوق.</p></section>');
const radio=view('radio','إذاعة القرآن الكريم','استمع من المصدر الرسمي مباشرة دون نسخ البث أو إعادة استضافته داخل الأكاديمية.','<section class="mps-card mps-radio"><div class="mps-radio-mark">📻</div><h3>إذاعة القرآن الكريم من القاهرة</h3><p>البث الرسمي والأرشيف الصوتي متاحان عبر المنصة الحكومية للإذاعة. نفتح المصدر الأصلي حفاظًا على حقوق البث واستمراريته.</p><a class="btn gold" href="https://misrquran.gov.eg/home" target="_blank" rel="noopener noreferrer">فتح البث الرسمي</a><p class="mps-muted">المصدر الرسمي: <a href="https://misrquran.gov.eg" target="_blank" rel="noopener noreferrer">misrquran.gov.eg</a>.</p></section>');
const side=document.querySelector('.side'),more=document.querySelector('#more .grid');
services.forEach(([id,icon,title,desc])=>{
 if(side&&!side.querySelector('[data-view="'+id+'"]')){const b=document.createElement('button');b.type='button';b.className='navbtn';b.dataset.view=id;b.innerHTML='<span>'+icon+'</span>'+title;side.append(b)}
 if(more&&!more.querySelector('[data-go="'+id+'"]')){const b=document.createElement('button');b.type='button';b.className='card more-tool mps-more';b.dataset.go=id;b.innerHTML='<h3>'+icon+' '+title+'</h3><p>'+desc+'</p>';more.append(b)}
});
const home=document.getElementById('home');
if(home&&!home.querySelector('#maqamPlatformServices')){
 const panel=document.createElement('section');panel.id='maqamPlatformServices';panel.className='mps-home';
 panel.innerHTML='<div class="mps-home-head"><div><strong>خدماتك اليومية</strong><p>اقرأ، استمع، نظّم وردك، وتابع مواقيت الصلاة.</p></div><button type="button" class="btn light" data-go="more">كل الخدمات</button></div><div class="mps-home-grid">'+services.map(([id,icon,title,desc])=>'<button type="button" data-go="'+id+'"><span>'+icon+'</span><b>'+title+'</b><small>'+desc+'</small></button>').join('')+'</div>';
 const dashboard=home.querySelector('#maqamDashboard');
 const resume=document.createElement('section');resume.id='mpsResumeReading';resume.className='mps-resume';
 resume.innerHTML='<div><span class="mps-resume-kicker">متابعة القراءة</span><strong id="mpsResumeTitle">ابدأ رحلتك من المصحف</strong><p id="mpsResumeDetail">احفظ موضعك من داخل المصحف وسيظهر هنا للعودة إليه بسهولة.</p></div><button type="button" class="btn gold" data-go="recitation">فتح المصحف</button>';
 if(dashboard)dashboard.after(resume,panel);else home.append(resume,panel);
 function renderResume(){
  const read=(key)=>{try{return JSON.parse(localStorage.getItem(key)||'null')}catch(_){return null}};
  const q=read('maqamQuranPosition'),m=read('maqamMushafPosition');
  const parts=[];if(q&&Number(q.surah)>0)parts.push('السورة رقم '+Number(q.surah).toLocaleString('ar-EG')+' · الآية '+Number(q.ayah||1).toLocaleString('ar-EG'));if(m&&Number(m.page)>0)parts.push('صفحة '+Number(m.page).toLocaleString('ar-EG'));
  document.getElementById('mpsResumeTitle').textContent=parts.length?'استأنف من آخر موضع محفوظ':'ابدأ رحلتك من المصحف';
  document.getElementById('mpsResumeDetail').textContent=parts.length?parts.join(' — ')+' · محفوظ على هذا الجهاز':'احفظ موضعك من داخل المصحف وسيظهر هنا للعودة إليه بسهولة.';
 }
 document.addEventListener('click',e=>{if(e.target.closest('#saveMushafPosition,#saveQuranPosition'))setTimeout(renderResume,0)});
 renderResume();
}
const $=id=>document.getElementById(id);
const ar=n=>Number(n||0).toLocaleString('ar-EG');
const datePath=()=>{const d=new Date();return [String(d.getDate()).padStart(2,'0'),String(d.getMonth()+1).padStart(2,'0'),d.getFullYear()].join('-')};
const prayerNames=[['Fajr','الفجر'],['Sunrise','الشروق'],['Dhuhr','الظهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']];
$('mpsPrayerForm').addEventListener('submit',async e=>{
 e.preventDefault();const city=$('mpsCity').value.trim(),country=$('mpsCountry').value.trim(),method=$('mpsMethod').value;
 if(!city||!country){$('mpsPrayerStatus').textContent='أدخل المدينة والدولة أولًا.';return}
 $('mpsPrayerLoad').disabled=true;$('mpsPrayerStatus').textContent='جارٍ جلب مواقيت اليوم…';$('mpsPrayerTimes').replaceChildren();
 try{
  const url='https://api.aladhan.com/v1/timingsByCity/'+datePath()+'?city='+encodeURIComponent(city)+'&country='+encodeURIComponent(country)+'&method='+encodeURIComponent(method);
  const response=await fetch(url,{headers:{Accept:'application/json'}});if(!response.ok)throw new Error('تعذر الاتصال بخدمة المواقيت ('+response.status+').');
  const json=await response.json();if(json.code!==200||!json.data?.timings)throw new Error('لم تصل بيانات مواقيت صالحة لهذه المدينة.');
  const t=json.data.timings,meta=json.data.meta||{};
  $('mpsPrayerTimes').innerHTML=prayerNames.map(([key,label])=>'<div class="mps-prayer-time"><span>'+label+'</span><b>'+esc(String(t[key]||'غير متاح').split(' ')[0])+'</b></div>').join('');
  $('mpsPrayerDate').textContent=(json.data.date?.readable||datePath())+' · '+(meta.timezone||'التوقيت المحلي')+' · '+city+', '+country;
  $('mpsPrayerStatus').textContent='تم تحديث المواقيت من خدمة الحساب.';
  try{localStorage.setItem('maqamPrayerPrefs_v1',JSON.stringify({city,country,method}))}catch(_){}
 }catch(err){$('mpsPrayerStatus').textContent=err.message+' تحقق من الاتصال أو غيّر اسم المدينة.'}
 finally{$('mpsPrayerLoad').disabled=false}
});
try{const p=JSON.parse(localStorage.getItem('maqamPrayerPrefs_v1')||'{}');if(p.city)$('mpsCity').value=p.city;if(p.country)$('mpsCountry').value=p.country;if(p.method)$('mpsMethod').value=p.method}catch(_){}
const KKEY='maqamKhatmah_v1';
function loadK(){try{return JSON.parse(localStorage.getItem(KKEY)||'null')}catch(_){return null}}
function saveK(v){try{localStorage.setItem(KKEY,JSON.stringify(v))}catch(_){}}
function renderK(){
 const p=loadK(),host=$('mpsKPlan');if(!p){$('mpsKSummary').textContent='لم تُنشأ خطة بعد.';host.replaceChildren();return}
 const total=p.days,done=(p.completed||[]).length,donePages=p.schedule.filter(d=>p.completed.includes(d.day)).reduce((n,d)=>n+d.count,0),remaining=604-donePages;
 $('mpsKSummary').innerHTML='<strong>'+ar(done)+' / '+ar(total)+' يومًا مكتملًا</strong><div class="mps-progress"><i style="width:'+Math.round(done/total*100)+'%"></i></div><small>الختمة: '+p.days+' يومًا · صفحة البداية: '+p.startPage+' · أُنجز: '+ar(donePages)+' صفحة · المتبقي: '+ar(remaining)+' صفحة</small>';
 host.innerHTML=p.schedule.map(d=>'<label class="mps-k-day"><input type="checkbox" data-kday="'+d.day+'" '+(p.completed.includes(d.day)?'checked':'')+'><span><b>اليوم '+ar(d.day)+'</b><small>صفحات '+d.ranges.map(r=>r[0]===r[1]?ar(r[0]):ar(r[0])+'–'+ar(r[1])).join(' ثم ')+' · '+ar(d.count)+' صفحة</small></span></label>').join('');
 host.querySelectorAll('[data-kday]').forEach(box=>box.addEventListener('change',()=>{const next=loadK();const day=Number(box.dataset.kday);next.completed=next.completed.filter(x=>x!==day);if(box.checked)next.completed.push(day);saveK(next);renderK()}));
}
$('mpsKCreate').addEventListener('click',()=>{
 const days=Math.max(1,Math.min(365,Number($('mpsKDays').value)||30)),start=Math.max(1,Math.min(604,Number($('mpsKStart').value)||1));
 const order=Array.from({length:604},(_,i)=>((start-1+i)%604)+1),base=Math.floor(604/days),extra=604%days;let cursor=0;
 const schedule=Array.from({length:days},(_,i)=>{const count=base+(i<extra?1:0),pages=order.slice(cursor,cursor+count);cursor+=count;const ranges=[];pages.forEach(page=>{const last=ranges[ranges.length-1];if(last&&page===last[1]+1)last[1]=page;else ranges.push([page,page])});return{day:i+1,ranges,count}});
 saveK({days,startPage:start,schedule,completed:[],createdAt:new Date().toISOString()});renderK();
});
$('mpsKReset').addEventListener('click',()=>{if(confirm('هل تريد مسح خطة الختمة الحالية؟')){localStorage.removeItem(KKEY);renderK()}});
$('mpsKExport').addEventListener('click',()=>{const p=loadK();if(!p){$('mpsKSummary').textContent='أنشئ خطة أولًا.';return}const blob=new Blob([JSON.stringify(p,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='maqam-khatmah-plan.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
renderK();
const ZKEY='maqamTasbih_v1';let z={phrase:'سبحان الله',goal:33,count:0};
try{z={...z,...JSON.parse(localStorage.getItem(ZKEY)||'{}')}}catch(_){}
function renderZ(){
 try{localStorage.setItem(ZKEY,JSON.stringify(z))}catch(_){}
 $('mpsZText').value=z.phrase;$('mpsZGoal').value=z.goal;$('mpsZCount').value=z.count;$('mpsZDisplay').textContent=ar(z.count);$('mpsZPhrase').textContent=z.phrase;
 $('mpsZProgress').style.width=Math.min(100,z.count/Math.max(1,z.goal)*100)+'%';
 $('mpsZStatus').textContent=z.count>=z.goal?'اكتمل هدفك الشخصي. يمكنك الاستمرار أو إعادة العداد.':'باقي '+ar(Math.max(0,z.goal-z.count))+' للوصول إلى هدفك الشخصي.';
}
$('mpsZTap').addEventListener('click',()=>{z.phrase=$('mpsZText').value.trim()||'سبحان الله';z.goal=Math.max(1,Number($('mpsZGoal').value)||33);z.count=Math.min(10000,z.count+1);renderZ()});
$('mpsZReset').addEventListener('click',()=>{z.count=0;renderZ()});
$('mpsZSave').addEventListener('click',()=>{z.phrase=$('mpsZText').value.trim()||'سبحان الله';z.goal=Math.max(1,Number($('mpsZGoal').value)||33);z.count=Math.max(0,Number($('mpsZCount').value)||0);try{localStorage.setItem(ZKEY,JSON.stringify(z));$('mpsZStatus').textContent='تم حفظ الذكر والعدد على هذا الجهاز.'}catch(_){$('mpsZStatus').textContent='تعذر الحفظ في هذا المتصفح.'}renderZ()});
$('mpsZCount').addEventListener('change',()=>{z.count=Math.max(0,Math.min(10000,Number($('mpsZCount').value)||0));renderZ()});
$('mpsZText').addEventListener('change',()=>{z.phrase=$('mpsZText').value.trim()||'سبحان الله';renderZ()});
$('mpsZGoal').addEventListener('change',()=>{z.goal=Math.max(1,Number($('mpsZGoal').value)||33);renderZ()});
renderZ();
})();
