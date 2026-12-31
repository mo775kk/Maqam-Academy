(()=>{'use strict';
const home=document.getElementById('home');if(!home||document.getElementById('maqamDashboard'))return;
const search=document.getElementById('academyGlobalSearch');
const dash=document.createElement('section');dash.id='maqamDashboard';dash.className='maqam-dashboard';
dash.innerHTML=`<section class="ma-hero" aria-labelledby="maWelcomeTitle">
 <div class="ma-hero-copy">
  <span class="ma-eyebrow"><i></i> مَقام · رِحلةُ القرآن</span>
  <h1 id="maWelcomeTitle">قَرِّب قلبك من القرآن،<br><em>وارتقِ بتلاوتك.</em></h1>
  <p>مساحة هادئة تجمع المصحف والتعلّم والتدريب في طريق واضح؛ اقرأ، افهم، أتقن، ثم راجع تقدمك.</p>
  <div class="ma-hero-actions"><button type="button" class="ma-primary" data-go="recitation"><span>۞</span> افتح المصحف الشريف <b>←</b></button><button type="button" class="ma-secondary" data-go="tajweed">ابدأ من التأسيس</button></div>
  <div class="ma-hero-meta"><span>✦ تعلّم مجاني</span><span>◉ مسارات متدرجة</span><span>⌂ تقدم محفوظ على جهازك</span></div>
 </div>
 <div class="ma-hero-art" aria-hidden="true">
  <div class="ma-art-orbit ma-orbit-one"></div><div class="ma-art-orbit ma-orbit-two"></div>
  <div class="ma-art-star ma-star-one">✧</div><div class="ma-art-star ma-star-two">✦</div>
  <div class="ma-book"><div class="ma-book-cover"><span class="ma-book-frame"><b>۞</b><strong>الْقُرْآنُ الْكَرِيمُ</strong><small>مُصْحَفُ التِّلَاوَةِ وَالتَّدَبُّرِ</small></span></div><div class="ma-book-pages"></div></div>
  <span class="ma-art-caption">وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا</span>
 </div>
 </section>
 <section class="ma-today" aria-label="ابدأ رحلتك اليوم">
  <div class="ma-today-heading"><div><span class="ma-section-kicker">خطوتك القادمة</span><h2>ماذا ستنجز اليوم؟</h2></div><span class="ma-today-note">اختر خطوة واحدة وابدأ بهدوء</span></div>
  <div class="ma-today-grid">
   <button class="ma-today-card ma-card-mushaf" data-go="recitation" type="button"><span class="ma-card-no">01</span><span class="ma-card-symbol">۩</span><strong>وردك من المصحف</strong><small>اقرأ واستمع وتابع موضعك.</small><b>ابدأ القراءة <i>←</i></b></button>
   <button class="ma-today-card" data-go="tajweed" type="button"><span class="ma-card-no">02</span><span class="ma-card-symbol">۞</span><strong>أتقن أحكام التجويد</strong><small>الحروف والمخارج والأحكام خطوة بخطوة.</small><b>تعلّم التجويد <i>←</i></b></button>
   <button class="ma-today-card" data-go="learn" type="button"><span class="ma-card-no">03</span><span class="ma-card-symbol">♫</span><strong>تعرّف إلى المقامات</strong><small>تعلم سمعي وتطبيق متدرج بإرشاد.</small><b>اكتشف المقامات <i>←</i></b></button>
  </div>
 </section>
 <section class="ma-journey">
  <div><span class="ma-section-kicker">رحلة متكاملة</span><h2>من أول حرف إلى تلاوة متقنة</h2><p>كل مساحة لها هدف واضح، وتنتقل بينها عندما تكون مستعدًا.</p></div>
  <div class="ma-journey-steps"><button type="button" data-go="recitation"><span>١</span><b>اقرأ</b><small>المصحف</small></button><i>←</i><button type="button" data-go="tajweed"><span>٢</span><b>تعلّم</b><small>التجويد</small></button><i>←</i><button type="button" data-go="voice"><span>٣</span><b>تدرّب</b><small>الصوت</small></button><i>←</i><button type="button" data-go="learn"><span>٤</span><b>ارتقِ</b><small>المقامات</small></button><i>←</i><button type="button" data-go="practice"><span>٥</span><b>طبّق</b><small>تدريب موجّه</small></button></div>
 </section>
 <section class="ma-progress-strip"><div class="ma-progress-emblem">✧</div><div class="ma-progress-copy"><b>رحلتك محفوظة، وتقدمك يخصك</b><small id="maProgressCaption">ابدأ بأول درس وسيتحدث تقدمك تلقائيًا</small></div><div class="ma-progress-meter"><strong id="maProgressValue">0%</strong><div><span id="maProgressBar"></span></div></div><button type="button" data-go="progress">عرض إنجازاتي ←</button></section>`;

if(search)search.insertAdjacentElement('beforebegin',dash);else home.insertBefore(dash,home.querySelector('.sectionhead'));
const side=document.querySelector('.side');
if(side&&!side.querySelector('.ma-side-foot')){const foot=document.createElement('div');foot.className='ma-side-foot';foot.innerHTML='<span class="ma-side-seal">م</span><div><b>أكاديمية مقام</b><small>تعلم مجاني • تقدم محفوظ محليًا</small></div>';side.append(foot)}
const STORE='maqamCompletePath_v1',TOTAL_LESSONS=31;function refresh(){let done=0,passed=0;try{const s=JSON.parse(localStorage.getItem(STORE)||'{}');done=s.completed&&typeof s.completed==='object'?Object.keys(s.completed).filter(k=>s.completed[k]===true).length:0;passed=s.passed&&typeof s.passed==='object'?Object.keys(s.passed).length:0}catch(_){}const pct=Math.min(100,Math.round(done/TOTAL_LESSONS*100));const ring=document.getElementById('maProgressRing'),value=document.getElementById('maProgressValue'),caption=document.getElementById('maProgressCaption');if(ring)ring.style.setProperty('--ma-progress',pct+'%');if(value)value.textContent=pct+'%';if(caption)caption.textContent=done?done+' من '+TOTAL_LESSONS+' درسًا مكتملًا · '+passed+' مراحل مجتازة':'ابدأ بأول درس وسيتحدث تقدمك تلقائيًا'}
dash.addEventListener('click',e=>{const button=e.target.closest('[data-go]');if(button&&typeof window.go==='function')window.go(button.dataset.go)});
refresh();window.addEventListener('storage',refresh);document.addEventListener('click',e=>{if(e.target.closest('#completeLesson,#resetData,#mcpComplete,#mcpSubmit'))setTimeout(refresh,80)});document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
})();