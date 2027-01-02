(()=>{'use strict';
const home=document.getElementById('home');
if(!home||document.getElementById('maqamDashboard'))return;
const dash=document.createElement('section');
dash.id='maqamDashboard';dash.className='maqam-dashboard';
dash.innerHTML=[
'<header class="ma-head">',
' <div class="ma-head-copy"><span class="ma-eyebrow">أكاديمية مقام القرآنية</span><h1>القرآن الكريم</h1><p>اقرأ، استمع، افهم، واحفظ موضعك في رحلة واضحة.</p></div>',
' <div class="ma-date-card"><span class="ma-date-label">تاريخ اليوم</span><strong id="maHijriDate">—</strong><small id="maGregDate">—</small></div>',
'</header>',
'<section class="ma-prayer-card" aria-label="مواقيت الصلاة"><div class="ma-prayer-copy"><span class="ma-prayer-icon" aria-hidden="true">◷</span><div><strong>مواقيت الصلاة والقبلة</strong><small>اختر مدينتك ليتم حساب المواقيت بدقة وفق إعداداتك.</small></div></div><button type="button" data-go="prayer-times">ضبط المدينة والمواقيت <span aria-hidden="true">←</span></button></section>',
'<section class="ma-resume-card" aria-labelledby="maResumeTitle"><div class="ma-resume-copy"><span class="ma-card-kicker">تابع من حيث وصلت</span><h2 id="maResumeTitle">ابدأ رحلتك مع المصحف</h2><p id="maResumeMeta">افتح المصحف واختر السورة أو الصفحة التي تريد قراءتها.</p><button type="button" id="maResumeButton" class="ma-resume-button">ابدأ القراءة <span aria-hidden="true">←</span></button></div><div class="ma-resume-mark" aria-hidden="true"><span>۞</span><b>الْقُرْآنُ</b><small>الْكَرِيمُ</small></div></section>',
'<section class="ma-tools-section" aria-labelledby="maToolsTitle"><div class="ma-section-heading"><div><span class="ma-section-kicker">فهرس المصحف</span><h2 id="maToolsTitle">اختر طريقة الوصول</h2></div><span class="ma-section-note">كل أداة في مكانها</span></div>',
'<div class="ma-tool-grid">',
' <button type="button" class="ma-tool-card" data-action="surahs"><span class="ma-tool-icon">۩</span><strong>فهرس السور</strong><small>114 سورة مع البحث والوصول المباشر</small><b>فتح الفهرس ←</b></button>',
' <button type="button" class="ma-tool-card" data-action="juz"><span class="ma-tool-icon">۞</span><strong>فهرس الأجزاء</strong><small>انتقل إلى بداية أي جزء من الأجزاء الثلاثين</small><b>اختر الجزء ←</b></button>',
' <button type="button" class="ma-tool-card" data-action="bookmarks"><span class="ma-tool-icon">▮</span><strong>علاماتي المرجعية</strong><small>احفظ مواضع القراءة وارجع إليها متى شئت</small><b>عرض العلامات ←</b></button>',
' <button type="button" class="ma-tool-card" data-action="page"><span class="ma-tool-icon">▤</span><strong>انتقل إلى صفحة</strong><small>اختر صفحة من صفحات المصحف الـ604</small><b>اذهب إلى الصفحة ←</b></button>',
'</div></section>',
'<section class="ma-quiet-strip"><div class="ma-quiet-icon" aria-hidden="true">✧</div><div class="ma-quiet-copy"><strong>قراءة هادئة بلا تشتيت</strong><small id="maDailyProgress">اجعل لك وردًا يوميًا يسيرًا، واحتفظ بتقدمك على جهازك.</small></div><button type="button" data-go="progress">متابعة تقدمي</button></section>',
'<section class="ma-learning-links"><button type="button" data-go="tajweed"><span>التجويد</span><small>تعلم الأحكام والمخارج</small></button><button type="button" data-go="learn"><span>المقامات</span><small>تدريب سمعي متدرج</small></button><button type="button" data-go="practice"><span>التدريب الموجّه</span><small>جلسة عملية منظمة حسب هدفك</small></button><button type="button" data-go="recitation" data-focus="tafsir"><span>شرح الآيات</span><small>تفسير آية بآية مع التلاوة</small></button></section>'
].join('');
const search=document.getElementById('academyGlobalSearch');
if(search)search.insertAdjacentElement('beforebegin',dash);else home.appendChild(dash);
document.getElementById('maqamHomeFallback')?.remove();
const readJSON=key=>{try{const value=JSON.parse(localStorage.getItem(key)||'null');return value&&typeof value==='object'&&!Array.isArray(value)?value:null}catch(_){return null}};
const mushafPosition=readJSON('maqamMushafPosition')||{};
const quranPosition=readJSON('maqamQuranPosition')||{};
const page=Number(mushafPosition.page)||0;
const surah=Number(mushafPosition.surah)||Number(quranPosition.surah)||0;
const ayah=Number(mushafPosition.ayah)||Number(quranPosition.ayah)||0;
const hasPosition=Boolean(page||surah||ayah);
const resumeTitle=document.getElementById('maResumeTitle');
const resumeMeta=document.getElementById('maResumeMeta');
const resumeButton=document.getElementById('maResumeButton');
if(hasPosition){
 resumeTitle.textContent='استأنف: '+(mushafPosition.surahName|| (surah?'السورة رقم '+surah.toLocaleString('ar-EG'):'آخر صفحة محفوظة'));
 const parts=[];
 if(surah)parts.push('السورة رقم '+surah.toLocaleString('ar-EG'));
 if(ayah)parts.push('الآية '+ayah.toLocaleString('ar-EG'));
 if(page)parts.push('الصفحة '+page.toLocaleString('ar-EG')+' من 604');
 resumeMeta.textContent=parts.join(' • ')||'آخر موضع محفوظ على هذا الجهاز.';
 resumeButton.innerHTML='استئناف القراءة <span aria-hidden="true">←</span>';
}else{
 resumeTitle.textContent='لم تبدأ القراءة بعد';
 resumeMeta.textContent='افتح المصحف واختر السورة أو الصفحة التي تريد البدء منها.';
 resumeButton.innerHTML='افتح المصحف الشريف <span aria-hidden="true">←</span>';
}
const now=new Date();
try{document.getElementById('maHijriDate').textContent=new Intl.DateTimeFormat('ar-EG-u-ca-islamic',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(now)}catch(_){document.getElementById('maHijriDate').textContent=new Intl.DateTimeFormat('ar-EG',{weekday:'long',day:'numeric',month:'long'}).format(now)}
try{document.getElementById('maGregDate').textContent=new Intl.DateTimeFormat('ar-EG',{dateStyle:'medium'}).format(now)}catch(_){}
const dayKey=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0');
const daily=readJSON('maqamDailyProgress_v1')||{};
const today=daily.days&&daily.days[dayKey]?daily.days[dayKey]:{};
const minutes=Math.max(0,Number(today.minutes)||0);
const goal=Math.max(1,Number(daily.goal)||20);
document.getElementById('maDailyProgress').textContent=minutes?'أنجزت '+minutes+' دقيقة من هدف '+goal+' دقيقة اليوم. واصل على قدر استطاعتك.':'حدد وردك اليومي وسجّل دقائق القراءة والمراجعة من داخل المصحف.';
const STORE='maqamCompletePath_v1',TOTAL_LESSONS=31;
function refreshProgress(){
 let completed=0;
 try{const state=readJSON(STORE)||{};completed=state.completed&&typeof state.completed==='object'?Object.keys(state.completed).filter(key=>state.completed[key]===true).length:0}catch(_){}
 const percent=Math.min(100,Math.round(completed/TOTAL_LESSONS*100));
 const value=document.getElementById('maProgressValue'),bar=document.getElementById('maProgressBar');
 if(value)value.textContent=percent+'%';
 if(bar)bar.style.width=percent+'%';
}
function openReader(action){
 if(typeof window.go==='function')window.go('recitation');
 const targetMap={surahs:'#surahIndexGrid',juz:'#mushafJuz',bookmarks:'#maqamMushafBookmarks',page:'#mushafPageNumber',tafsir:'#maqamAyahTafsir'};
 const selector=targetMap[action]||'#mushafPageView';
 let attempts=0;
 const seek=()=>{
  const target=document.querySelector(selector);
  if(!target&&attempts++<15){setTimeout(seek,90);return}
  if(!target)return;
  if(target.tagName==='DETAILS')target.open=true;
  if(target.id==='mushafJuz'){
   const fold=target.closest('details');if(fold)fold.open=true;
  }
  target.scrollIntoView({behavior:'smooth',block:'center'});
  if(action==='surahs'){const input=document.getElementById('surahIndexSearch');if(input)setTimeout(()=>input.focus({preventScroll:true}),180)}
  if(action==='page')setTimeout(()=>target.focus({preventScroll:true}),180);
 };
 setTimeout(seek,100);
}
dash.addEventListener('click',event=>{
 const goButton=event.target.closest('[data-go]');
 if(goButton){if(typeof window.go==='function')window.go(goButton.dataset.go);if(goButton.dataset.focus==='tafsir')openReader('tafsir');return}
 const actionButton=event.target.closest('[data-action]');
 if(actionButton){openReader(actionButton.dataset.action);return}
 if(event.target.closest('#maResumeButton')){openReader('resume');return}
});
document.addEventListener('click',event=>{if(event.target.closest('#mcpComplete,#mcpContinue,#resetData'))setTimeout(refreshProgress,100)});
window.addEventListener('storage',refreshProgress);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshProgress()});
refreshProgress();
})();