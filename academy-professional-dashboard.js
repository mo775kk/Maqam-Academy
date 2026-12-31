(()=>{'use strict';
const home=document.getElementById('home');if(!home||document.getElementById('maqamDashboard'))return;
const search=document.getElementById('academyGlobalSearch');
const dash=document.createElement('section');dash.id='maqamDashboard';dash.className='maqam-dashboard';
dash.innerHTML=`<section class="ma-welcome" aria-labelledby="maWelcomeTitle">
 <div class="ma-welcome-copy">
  <span class="ma-kicker">أكاديمية مقام القرآنية · رحلة علم وتلاوة</span>
  <h2 id="maWelcomeTitle">اجعل للقرآن وِردًا، وللتعلّم طريقًا</h2>
  <p>ابدأ من المصحف، تعلّم أحكام التلاوة على مهل، ثم انتقل إلى التدريب الصوتي والمقامات بخطوات متدرجة.</p>
  <div class="ma-welcome-actions"><button type="button" class="ma-cta-primary" data-go="recitation">افتح المصحف الشريف <span aria-hidden="true">←</span></button><button type="button" class="ma-cta-secondary" data-go="tajweed">ابدأ التعلّم</button></div>
 </div>
 <div class="ma-welcome-art" aria-hidden="true"><div class="ma-art-orbit ma-art-orbit-one"></div><div class="ma-art-orbit ma-art-orbit-two"></div><div class="ma-art-book"><span>۞</span><b>القرآن الكريم</b><small>تلاوة · تدبّر · حفظ</small></div></div>
 <div class="ma-progress-card"><div class="ma-progress-ring" id="maProgressRing"><strong id="maProgressValue">0%</strong></div><div><b>تقدمك في مسار المقامات</b><small id="maProgressCaption">ابدأ بأول درس وسيتحدث تقدمك تلقائيًا</small></div></div>
 </section>
 <section class="ma-continue" aria-label="متابعة التعلم"><div class="ma-continue-symbol" aria-hidden="true">۩</div><div><span class="ma-kicker">ابدأ من المكان الصحيح</span><h3>المصحف والحفظ والمراجعة</h3><p>اقرأ، استمع، احفظ موضعك، وعد إليه في أي وقت.</p></div><button type="button" data-go="recitation">متابعة القراءة <span aria-hidden="true">←</span></button></section>
 <div class="ma-path-head"><div><span class="ma-kicker">مسارات واضحة بلا تشتيت</span><h2>ماذا تريد أن تتعلّم اليوم؟</h2></div><span>اختر مسارًا واحدًا للبدء</span></div>
 <div class="ma-path-grid">
 <button class="ma-path-card ma-path-tajweed" type="button" data-go="tajweed"><span class="ma-path-icon">۞</span><span class="ma-path-step">01 · التأسيس</span><strong>التجويد ومخارج الحروف</strong><small>ابدأ بالحروف والصفات وأحكام التلاوة.</small><span class="ma-path-arrow">افتح المسار ←</span></button>
 <button class="ma-path-card ma-path-mushaf" type="button" data-go="recitation"><span class="ma-path-icon">۩</span><span class="ma-path-step">02 · القراءة</span><strong>المصحف الشريف</strong><small>قراءة الصفحات والاستماع وحفظ موضعك.</small><span class="ma-path-arrow">افتح المصحف ←</span></button>
 <button class="ma-path-card ma-path-voice" type="button" data-go="voice"><span class="ma-path-icon">♫</span><span class="ma-path-step">03 · الأداء</span><strong>التدريب الصوتي</strong><small>التنفس والنبرة والراحة الصوتية.</small><span class="ma-path-arrow">ابدأ التدريب ←</span></button>
 <button class="ma-path-card ma-path-maqam" type="button" data-go="learn"><span class="ma-path-icon">◉</span><span class="ma-path-step">04 · الاستماع</span><strong>مدرسة المقامات</strong><small>تعرّف سمعي وتطبيق متدرج بإرشاد.</small><span class="ma-path-arrow">اكتشف المقامات ←</span></button>
 <button class="ma-path-card ma-path-studio" type="button" data-go="practice"><span class="ma-path-icon">◷</span><span class="ma-path-step">05 · التطبيق</span><strong>استوديو التدريب</strong><small>جلسة عملية بخطوات ومؤقت وسجل متابعة.</small><span class="ma-path-arrow">ابدأ جلسة ←</span></button>
 <button class="ma-path-card ma-path-progress" type="button" data-go="progress"><span class="ma-path-icon">✧</span><span class="ma-path-step">06 · الإنجاز</span><strong>إنجازاتي ومراجعتي</strong><small>تابع ما أنجزته وخطوتك التعليمية التالية.</small><span class="ma-path-arrow">عرض التقدم ←</span></button>
 </div>`;
if(search)search.insertAdjacentElement('afterend',dash);else home.insertBefore(dash,home.querySelector('.sectionhead'));
const side=document.querySelector('.side');
if(side&&!side.querySelector('.ma-side-foot')){const foot=document.createElement('div');foot.className='ma-side-foot';foot.innerHTML='<span class="ma-side-seal">م</span><div><b>أكاديمية مقام</b><small>تعلم مجاني • تقدم محفوظ محليًا</small></div>';side.append(foot)}
const STORE='maqamCompletePath_v1',TOTAL_LESSONS=30;function refresh(){let done=0,passed=0;try{const s=JSON.parse(localStorage.getItem(STORE)||'{}');done=s.completed&&typeof s.completed==='object'?Object.keys(s.completed).filter(k=>s.completed[k]===true).length:0;passed=s.passed&&typeof s.passed==='object'?Object.keys(s.passed).length:0}catch(_){}const pct=Math.min(100,Math.round(done/TOTAL_LESSONS*100));const ring=document.getElementById('maProgressRing'),value=document.getElementById('maProgressValue'),caption=document.getElementById('maProgressCaption');if(ring)ring.style.setProperty('--ma-progress',pct+'%');if(value)value.textContent=pct+'%';if(caption)caption.textContent=done?done+' من '+TOTAL_LESSONS+' درسًا مكتملًا · '+passed+' مراحل مجتازة':'ابدأ بأول درس وسيتحدث تقدمك تلقائيًا'}
dash.addEventListener('click',e=>{const button=e.target.closest('[data-go]');if(button&&typeof window.go==='function')window.go(button.dataset.go)});
refresh();window.addEventListener('storage',refresh);document.addEventListener('click',e=>{if(e.target.closest('#completeLesson,#resetData,#mcpComplete,#mcpSubmit'))setTimeout(refresh,80)});document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
})();