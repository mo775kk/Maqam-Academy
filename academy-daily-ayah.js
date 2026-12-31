(()=>{'use strict';
const home=document.getElementById('home');if(!home||document.getElementById('maqamDailyAyah'))return;
const card=document.createElement('section');card.id='maqamDailyAyah';card.className='mda-card';card.setAttribute('aria-labelledby','mdaTitle');
card.innerHTML='<div class="mda-head"><div><span class="mda-kicker">زاد اليوم</span><h2 id="mdaTitle">آية اليوم</h2><p>آية قرآنية تُختار بالتتابع حسب تاريخ اليوم، دون تفسير أو نسبة معنى غير موثق.</p></div><span class="mda-mark" aria-hidden="true">۞</span></div><div class="mda-body"><p class="mda-ayah" data-ayah-text aria-live="polite">جارٍ تحميل نص الآية من المصدر…</p><p class="mda-meta" data-ayah-meta>ننتظر بيانات السورة ورقم الآية.</p><div class="mda-actions"><a class="btn gold" data-quran-link href="https://quran.com" target="_blank" rel="noopener noreferrer">قراءة الآية في المصحف</a><a class="mda-source" href="https://alquran.cloud/api" target="_blank" rel="noopener noreferrer">مصدر النص وواجهة البيانات</a></div><p class="mda-note">النص القرآني معروض كما يورده مصدر البيانات. لا تعرض الأكاديمية هنا تفسيرًا أو حكمًا شرعيًا؛ راجع كتب التفسير المعتمدة عند طلب المعنى.</p></div>';
const resume=document.getElementById('mpsResumeReading'),dashboard=home.querySelector('#maqamDashboard');
if(resume)resume.insertAdjacentElement('afterend',card);else if(dashboard)dashboard.insertAdjacentElement('afterend',card);else home.prepend(card);
const $=s=>card.querySelector(s);
const dayKey=()=>{const d=new Date();return d.getUTCFullYear()+'-'+String(d.getUTCMonth()+1).padStart(2,'0')+'-'+String(d.getUTCDate()).padStart(2,'0')};
const dailyNumber=()=>{const d=new Date(),utc=Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()),days=Math.floor(utc/86400000);return(days%6236)+1};
function render(data){
 const text=String(data?.text||'').trim(),surah=data?.surah||{},surahNo=Number(surah.number),ayahNo=Number(data?.numberInSurah),globalNo=Number(data?.number);
 if(!text||!surahNo||!ayahNo||!globalNo)throw new Error('بيانات الآية غير مكتملة.');
 $('[data-ayah-text]').textContent=text;
 $('[data-ayah-meta]').textContent=(surah.name||'السورة '+surahNo)+' · الآية '+ayahNo.toLocaleString('ar-EG')+' · رقمها في المصحف '+globalNo.toLocaleString('ar-EG')+(data.page?' · صفحة '+Number(data.page).toLocaleString('ar-EG'):'');
 $('[data-quran-link]').href='https://quran.com/'+surahNo+'/'+ayahNo;
}
async function init(){
 const today=dayKey(),n=dailyNumber();
 try{const cached=JSON.parse(localStorage.getItem('maqamDailyAyah_v1')||'null');if(cached?.day===today&&cached?.data){render(cached.data);return}}catch(_){}
 try{
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
  let response;try{response=await fetch('https://api.alquran.cloud/v1/ayah/'+n+'/quran-uthmani',{signal:controller.signal,headers:{Accept:'application/json'}})}finally{clearTimeout(timer)}
  if(!response.ok)throw new Error('HTTP '+response.status);
  const json=await response.json();if(json.code!==200||!json.data)throw new Error('مصدر الآية لم يرجع بيانات صالحة.');
  render(json.data);try{localStorage.setItem('maqamDailyAyah_v1',JSON.stringify({day:today,data:json.data}))}catch(_){}
 }catch(error){$('[data-ayah-text]').textContent='تعذر تحميل آية اليوم الآن. يمكنك إعادة فتح الصفحة عند توفر الاتصال.';$('[data-ayah-meta]').textContent='لم يتم عرض نص بديل أو تخمين آية.'}
}
init();
})();