(()=>{'use strict';
const home=document.getElementById('home');if(!home||document.getElementById('maqamDashboard'))return;
const search=document.getElementById('academyGlobalSearch');
const dash=document.createElement('section');dash.id='maqamDashboard';dash.className='maqam-dashboard';
dash.innerHTML=`<section class="ma-welcome" aria-labelledby="maWelcomeTitle">
 <div class="ma-welcome-copy"><span class="ma-kicker">مسار تعلّم واضح • خطوة بخطوة</span><h2 id="maWelcomeTitle">ابدأ رحلتك من الأساس الصحيح</h2><p>التجويد أولًا، ثم الحفظ والتلاوة، وبعدها تنمية الأداء الصوتي والتعرّف إلى المقامات.</p></div>
 <div class="ma-progress-card"><div class="ma-progress-ring" id="maProgressRing"><strong id="maProgressValue">0%</strong></div><div><b>تقدم دروس المقامات</b><small id="maProgressCaption">لم تسجل إكمال أي درس بعد</small></div></div>
 </section>
 <div class="ma-path-head"><div><span class="ma-kicker">ابدأ من هنا</span><h2>بوابات التعلّم الرئيسية</h2></div><span>كل قسم يفتح في مساحة مستقلة</span></div>
 <div class="ma-path-grid">
 <button class="ma-path-card" type="button" data-go="tajweed"><span class="ma-path-icon">۞</span><span class="ma-path-step">01 · الأساس</span><strong>التجويد والتأسيس</strong><small>المخارج والصفات وأحكام القراءة</small><span class="ma-path-arrow">ابدأ المسار ←</span></button>
 <button class="ma-path-card" type="button" data-go="hifz"><span class="ma-path-icon">۩</span><span class="ma-path-step">02 · المصحف</span><strong>المصحف والحفظ</strong><small>تثبيت المحفوظ وتنظيم المراجعة</small><span class="ma-path-arrow">افتح المصحف ←</span></button>
 <button class="ma-path-card" type="button" data-go="voice"><span class="ma-path-icon">♫</span><span class="ma-path-step">03 · الأداء</span><strong>التدريب الصوتي</strong><small>التنفس والنبرة والراحة الصوتية</small><span class="ma-path-arrow">ابدأ التدريب ←</span></button>
 <button class="ma-path-card" type="button" data-go="learn"><span class="ma-path-icon">◉</span><span class="ma-path-step">04 · المقامات</span><strong>مدرسة المقامات</strong><small>التعرّف السمعي والتطبيق المتدرج</small><span class="ma-path-arrow">اكتشف المقامات ←</span></button>
 <button class="ma-path-card" type="button" data-go="practice"><span class="ma-path-icon">◷</span><span class="ma-path-step">05 · التطبيق</span><strong>استوديو التدريب الموجّه</strong><small>جلسة عملية بخمس خطوات ومؤقت وسجل متابعة</small><span class="ma-path-arrow">ابدأ جلسة اليوم ←</span></button>
 </div>`;
if(search)search.insertAdjacentElement('afterend',dash);else home.insertBefore(dash,home.querySelector('.sectionhead'));
const side=document.querySelector('.side');
if(side&&!side.querySelector('.ma-side-foot')){const foot=document.createElement('div');foot.className='ma-side-foot';foot.innerHTML='<span class="ma-side-seal">م</span><div><b>أكاديمية مقام</b><small>تعلم مجاني • تقدم محفوظ محليًا</small></div>';side.append(foot)}
const STORE='maqamAcademy_v2';function refresh(){let done=0;try{const s=JSON.parse(localStorage.getItem(STORE)||'{}');done=Array.isArray(s.done)?s.done.filter(Number.isInteger).filter(n=>n>=0&&n<8).length:0}catch(_){}const pct=Math.round(done/8*100);const ring=document.getElementById('maProgressRing'),value=document.getElementById('maProgressValue'),caption=document.getElementById('maProgressCaption');if(ring)ring.style.setProperty('--ma-progress',pct+'%');if(value)value.textContent=pct+'%';if(caption)caption.textContent=done?done+' من 8 دروس مكتملة':'ابدأ بأول درس وسيتحدث تقدمك تلقائيًا'}
dash.addEventListener('click',e=>{const button=e.target.closest('[data-go]');if(button&&typeof window.go==='function')window.go(button.dataset.go)});
refresh();window.addEventListener('storage',refresh);document.addEventListener('click',e=>{if(e.target.closest('#completeLesson'))setTimeout(refresh,50);if(e.target.closest('#resetData'))setTimeout(refresh,50)});
})();