(()=>{'use strict';
const home=document.getElementById('home');
if(!home||document.getElementById('academyHomeExperience'))return;
const section=document.createElement('section');
section.id='academyHomeExperience';
section.className='academy-home-experience';
section.innerHTML=`
<section class="ahe-resume" aria-labelledby="aheResumeTitle">
 <div class="ahe-resume-copy">
  <span class="ahe-kicker">مساحة تعلمك الشخصية</span>
  <h2 id="aheResumeTitle">أكمل رحلتك مع القرآن</h2>
  <p id="aheResumeText">ابدأ بقراءة المصحف أو اختر درسًا من مسارات الأكاديمية.</p>
  <div class="ahe-actions">
   <button type="button" class="ahe-primary" data-go="recitation">فتح المصحف الشريف</button>
   <button type="button" class="ahe-secondary" data-go="curriculum">استعراض المنهج</button>
  </div>
 </div>
 <div class="ahe-seal" aria-hidden="true"><span>م</span><small>مَقَام</small></div>
</section>
<div class="ahe-section-head"><div><span class="ahe-kicker">متابعة من حيث توقفت</span><h2>موضع القراءة الأخير</h2></div><span class="ahe-local-label">محفوظ على هذا الجهاز</span></div>
<article class="ahe-last-read" aria-live="polite">
 <div class="ahe-book-icon" aria-hidden="true">۞</div>
 <div class="ahe-last-read-copy"><strong id="aheLastTitle">لم تحفظ موضع قراءة بعد</strong><p id="aheLastMeta">عند حفظ موضعك من داخل المصحف سيظهر هنا لتعود إليه بسهولة.</p></div>
 <button type="button" class="ahe-open-read" data-go="recitation">اذهب للمصحف</button>
</article>
<div class="ahe-section-head"><div><span class="ahe-kicker">مسارات الأكاديمية</span><h2>اختر ما تريد تعلمه الآن</h2></div></div>
<div class="ahe-path-grid">
 <button type="button" class="ahe-path" data-go="tajweed"><span>01</span><strong>التجويد والتأسيس</strong><small>المخارج والصفات وأحكام التلاوة</small></button>
 <button type="button" class="ahe-path" data-go="learn"><span>02</span><strong>مدرسة المقامات</strong><small>تعرف سمعي وتدرّج في التطبيق</small></button>
 <button type="button" class="ahe-path" data-go="voice"><span>03</span><strong>تدريب الصوت</strong><small>التنفس والنبرة والراحة الصوتية</small></button>
 <button type="button" class="ahe-path" data-go="identify"><span>04</span><strong>مختبر الصوت</strong><small>مؤشرات صوتية وصفية دون أحكام تجويدية</small></button>
 <button type="button" class="ahe-path" data-go="hifz"><span>05</span><strong>الحفظ والمراجعة</strong><small>استمع، ردد، استرجع، ثم راجع</small></button>
 <button type="button" class="ahe-path" data-go="progress"><span>06</span><strong>سجل الإنجاز</strong><small>راجع تقدمك المحفوظ محليًا</small></button>
</div>
<div class="ahe-progress-card">
 <div><span class="ahe-kicker">تقدمك المسجل</span><h2>خطواتك التعليمية</h2><p id="aheProgressCaption">لا توجد بيانات تقدم مسجلة بعد.</p></div>
 <div class="ahe-progress-numbers"><div><strong id="aheDoneCount">0</strong><span>دروس مكتملة</span></div><div><strong id="aheMinutesCount">0</strong><span>دقائق تدريب</span></div></div>
 <button type="button" class="ahe-secondary" data-go="progress">عرض إنجازاتي</button>
</div>`;
home.appendChild(section);
function read(key){try{const value=JSON.parse(localStorage.getItem(key)||'null');return value&&typeof value==='object'?value:null}catch(_){return null}}
function refresh(){
 const mushaf=read('maqamMushafPosition'),surah=read('maqamQuranPosition');
 const title=document.getElementById('aheLastTitle'),meta=document.getElementById('aheLastMeta'),resume=document.getElementById('aheResumeText');
 let name='',ayah=0,page=0;
 if(mushaf){name=typeof mushaf.surahName==='string'?mushaf.surahName:'';ayah=Number(mushaf.ayah)||0;page=Number(mushaf.page)||0}
 if(!name&&surah){ayah=ayah||Number(surah.ayah)||0;const n=Number(surah.surah)||0;if(n)name='السورة رقم '+n}
 if(name||page||ayah){
  title.textContent=name||'موضع محفوظ في المصحف';
  meta.textContent=[ayah?'الآية '+ayah:'',page?'الصفحة '+page:''].filter(Boolean).join(' • ')||'يمكنك متابعة القراءة من موضعك المحفوظ.';
  resume.textContent='يمكنك استئناف القراءة من آخر موضع حفظته على هذا الجهاز.';
 }else{
  title.textContent='لم تحفظ موضع قراءة بعد';
  meta.textContent='عند حفظ موضعك من داخل المصحف سيظهر هنا لتعود إليه بسهولة.';
  resume.textContent='ابدأ بقراءة المصحف أو اختر درسًا من مسارات الأكاديمية.';
 }
 const state=read('maqamAcademy_v2')||{};
 const done=Array.isArray(state.done)?state.done.length:0;
 const minutes=Math.max(0,Number(state.minutes)||0);
 document.getElementById('aheDoneCount').textContent=String(done);
 document.getElementById('aheMinutesCount').textContent=String(minutes);
 document.getElementById('aheProgressCaption').textContent=done||minutes?'تم تسجيل '+done+' درسًا و'+minutes+' دقيقة تدريب على هذا الجهاز.':'ابدأ أول درس أو جلسة تدريب ليظهر تقدمك هنا.';
}
section.addEventListener('click',event=>{const button=event.target.closest('[data-go]');if(!button)return;const id=button.dataset.go;if(typeof window.go==='function')window.go(id)});
refresh();
window.addEventListener('storage',refresh);
document.addEventListener('click',event=>{if(event.target.closest('#saveMushafPosition,#saveQuranPosition,#completeLesson,#saveHifz,#resetData'))setTimeout(refresh,80)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
})();