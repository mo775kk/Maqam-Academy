(()=>{
'use strict';
const host=document.querySelector('#audiolab');
if(!host||document.querySelector('#liveAudioCoach'))return;
const panel=document.createElement('section');
panel.id='liveAudioCoach';
panel.className='card';
panel.style.marginTop='14px';
panel.innerHTML=`
<div class="sectionhead"><div><h3>🎙️ المدرّب الصوتي الحي — تحليل أثناء القراءة</h3><div class="muted">تحسين التقاط الصوت، متابعة الطبقة والإيقاع، وتدريب سمعي بصري لحظي.</div></div><span class="badge" id="lacState">جاهز</span></div>
<div class="notice">التسجيل المعالج يبقى على جهازك. يفعّل المتصفح تقليل الضوضاء إن كان مدعومًا، مع مرشح للترددات المنخفضة وضاغط خفيف. لا يوجد Auto-Tune ولا تغيير لطبقة صوتك أو نطقك.</div>
<div class="lac-controls">
 <label>وضع التقاط الصوت<select id="lacMode" class="field"><option value="natural">طبيعي — أقل معالجة</option><option value="clear" selected>وضوح — تقليل ضجيج وتحسين مستوى الالتقاط</option></select></label>
 <label class="lac-check"><input type="checkbox" id="lacNoise" checked> تفعيل تقليل الضوضاء من المتصفح</label>
</div>
<div class="lac-buttons"><button class="btn gold" id="lacStart">● ابدأ التسجيل والتحليل</button><button class="btn" id="lacStop" disabled>إيقاف</button><button class="btn light" id="lacDownload" disabled>حفظ الصوت المحسّن</button></div>
<audio id="lacPlayback" class="audio" controls hidden></audio>
<div class="lac-grid">
 <div class="lac-stat"><small>الطبقة الآن</small><strong id="lacHz">— Hz</strong><span id="lacNote">بانتظار الصوت</span></div>
 <div class="lac-stat"><small>اتساع الصوت المسجل</small><strong id="lacRange">—</strong><span>أدنى وأعلى تردد</span></div>
 <div class="lac-stat"><small>قوة الإشارة</small><strong id="lacLevel">—</strong><span id="lacSignal">بانتظار الميكروفون</span></div>
 <div class="lac-stat"><small>وضوح تتبع الطبقة</small><strong id="lacConfidence">—</strong><span>جودة القياس وليست تقييمًا للتلاوة</span></div>
 <div class="lac-stat"><small>نشاط المقاطع التقريبي</small><strong id="lacRate">— / دقيقة</strong><span id="lacPace">لا توجد قراءة بعد</span></div>
</div>
<div class="lac-visual">
 <div class="lac-meter"><div id="lacPitchDot"></div></div>
 <div class="lac-legend"><span>طبقة أخفض</span><span>طبقة أعلى</span></div>
 <canvas id="lacPitchGraph" width="900" height="170" aria-label="رسم بياني لتغير طبقة الصوت"></canvas>
 <canvas id="lacSpectrum" width="900" height="130" aria-label="محلل طيف الترددات الصوتية المباشر"></canvas>
 <div class="lac-legend"><span>الزمن ←</span><span id="lacGraphHint">الذهبي: صوتك • الأزرق: المرجع</span></div>
 <div class="lac-reference">
  <h4>🎧 مرجع صوتي للمحاكاة السمعية والمقارنة</h4>
  <p>اختر تسجيلًا صوتيًا لقارئ أو معلّم تملك حق استخدامه. سيحلل الجهاز أول 12 ثانية محليًا دون رفع الملف أو حفظه في التخزين الدائم، ويعرض مسار الطبقة بجوار مسارك. استخدم سماعات الرأس عند تشغيل المرجع أثناء التسجيل لتقليل تسرب الصوت إلى الميكروفون.</p>
  <label>تحميل مرجع صوتي من جهازك<input id="lacReferenceFile" class="field" type="file" accept="audio/*"></label>
  <audio id="lacReferenceAudio" class="audio" controls hidden></audio>
  <div class="lac-buttons"><button class="btn" id="lacAnalyzeReference" disabled>تحليل مسار المرجع</button><button class="btn light" id="lacClearReference" disabled>إزالة المرجع</button><span id="lacReferenceStatus" class="muted" aria-live="polite">لم يتم اختيار مرجع.</span></div>
  <div class="lac-reference-legend"><span>● صوتك الحالي</span><span>● مسار المرجع</span><span>المقارنة نسبية لشكل اللحن، وليست درجة تطابق أو حكم مقام.</span></div>
 </div>
</div>
<div class="lac-grid">
 <div class="lac-stat"><small>ثبات الطبقة (تقريبي)</small><strong id="lacStability">—</strong><span id="lacStabilityHint">يحتاج عينة صوتية</span></div>
 <div class="lac-stat"><small>فترات الصمت</small><strong id="lacPauses">0</strong><span>توقفات أطول من ثانية</span></div>
</div>
<div class="lac-sub" id="lacMaqamPanel">
 <h4>🎼 رصد المقام المحتمل أثناء التسجيل</h4>
 <p class="muted">يتابع هذا المؤشر انتقالات طبقتك ويقارن مجموعة النغمات المرصودة بأنماط تقريبية للمقامات. النتيجة استكشافية وليست حكمًا علميًا؛ المقام في التلاوة يتشكل من الجمل والقرار والجواب والتحويلات والأداء، ولا يكفي التردد وحده لتحديده.</p>
 <div class="lac-grid lac-mode-grid">
  <div class="lac-stat"><small>أقرب نمط لحني مرصود</small><strong id="lacMaqamGuess">بانتظار عينة</strong><span id="lacMaqamScore">اقرأ مدة كافية لبدء المقارنة</span></div>
  <div class="lac-stat"><small>عدد انتقالات الطبقة</small><strong id="lacMaqamEvents">0</strong><span>تغيرات نغمية مرصودة</span></div>
 </div>
 <label>المقام الذي تتدرب عليه<select id="lacTarget" class="field">
 <option value="bayati">البياتي</option><option value="hijaz">الحجاز</option><option value="rast">الراست</option><option value="saba">الصبا</option><option value="nahawand">النهاوند</option><option value="sikah">السيكاه</option><option value="ajam">العجم</option>
 </select></label>
 <div id="lacTargetHint" class="notice">اختر مقامًا لعرض وصف تدريبي ومقارنة عامة. لا ترفع طبقتك بالقوة لتطابق مثالًا؛ حافظ على راحة الصوت وصحة التلاوة.</div>
 <div class="lac-mode-list">
  <span>البياتي · طابع شرقي دافئ</span><span>الحجاز · مسار مميز وفواصل لونية</span><span>الراست · اتزان واتساع</span><span>الصبا · طابع شجي</span><span>النهاوند · طابع قريب من السلم الصغير</span><span>السيكاه · يتضمن درجات دقيقة لا يلتقطها هذا المحلل بدقة</span><span>العجم · طابع قريب من السلم الكبير</span>
 </div>
 <div class="lac-examples">
  <h4>🎧 أمثلة تطبيقية بصوت متخصصين</h4>
  <p class="muted">استمع إلى شرح القارئ إبراهيم بكير، ثم لاحظ المثال الصوتي قبل أن تسجل محاولتك. هذه دروس مرئية من المصدر الرسمي، والصوت يعمل داخل المشغل عند الضغط على تشغيل.</p>
  <div class="lac-example-grid">
   <article class="lac-example"><strong>مقام البياتي</strong><span>القارئ إبراهيم بكير — سلسلة فن تلاوة القرآن، الحلقة 5</span><button class="btn light lac-load-example" type="button" data-video-id="iDT3inZGZNc">▶ تشغيل الدرس بالصوت والصورة</button><a href="https://www.youtube.com/watch?v=iDT3inZGZNc" target="_blank" rel="noopener">فتح الدرس على YouTube</a></article>
   <article class="lac-example"><strong>مقام الحجاز</strong><span>القارئ إبراهيم بكير — سلسلة فن تلاوة القرآن، الحلقة 7</span><button class="btn light lac-load-example" type="button" data-video-id="Oqy5VHdWfl8">▶ تشغيل الدرس بالصوت والصورة</button><a href="https://www.youtube.com/watch?v=Oqy5VHdWfl8" target="_blank" rel="noopener">فتح الدرس على YouTube</a></article>
  </div>
  <div class="lac-buttons"><a href="https://ramadantube.com/series/the-quran-in-maqamat-yasir-qadhi" target="_blank" rel="noopener">سلسلة القرآن بالمقامات — القارئ إبراهيم بكير والشيخ ياسر قاضي</a><a href="https://mahadalmadani.com/en/quran-audio-en/quran-maqamat-en/" target="_blank" rel="noopener">مكتبة استماع للقراء عبد الباسط والمنشاوي</a></div>
  <p class="notice">المكتبة الأخيرة لا تسمي مقام كل تسجيل على حدة؛ لذلك لا نضع لها تصنيفًا تلقائيًا. أمثلة البياتي والحجاز أعلاه موثقة بعنوان الدرس. بقية المقامات تُضاف كأمثلة منفصلة بعد التحقق من تسمية المدرّس للمقطع.</p>
 </div>
</div>
<div class="lac-sub">
 <h4>🎯 شاشة التوجيه أثناء التسجيل</h4>
 <p class="muted">بعد قياس مداك المريح، اختر المنطقة التي تتدرب عليها. المؤشر يقارن طبقتك الحالية بنطاقك الشخصي، ولا يفرض ترددًا ثابتًا ولا يحدد المقام من النغمة وحدها.</p>
 <label>منطقة التدريب<select id="lacRegisterTarget" class="field"><option value="qarar">القرار — المنطقة المنخفضة المريحة</option><option value="wasat" selected>الوسط — المنطقة المتوازنة</option><option value="jawab">الجواب — المنطقة الأعلى المريحة</option></select></label>
 <div class="lac-register" role="group" aria-label="مؤشر طبقة الصوت مقارنة بالمجال المريح">
  <div class="lac-register-head"><strong id="lacRegisterStatus">قِس مداك أولًا</strong><span id="lacRegisterHz">— Hz</span></div>
  <div class="lac-register-track"><i class="lac-zone-low"></i><i class="lac-zone-mid"></i><i class="lac-zone-high"></i><b id="lacRegisterMarker"></b></div>
  <div class="lac-legend"><span>قرار</span><span>وسط</span><span>جواب</span></div>
  <p id="lacRegisterAdvice" class="muted" aria-live="polite">اضغط «قياس مداي المريح» أثناء قراءة طبيعية مريحة لمدة خمس ثوانٍ، ثم ابدأ التدريب.</p>
 </div>
</div>
<div class="lac-sub">
 <h4>اعرف طبقة صوتك ودرّب أذنك</h4>
 <p class="muted">اعرض نغمة مرجعية قصيرة ثم جرّب الوصول إليها بصوت مريح. هذه نغمات موسيقية تعليمية مجردة وليست تلاوة أو مقامًا قرآنيًا، ولا تمثل طبقة مثالية يجب تقليدها.</p>
 <div class="lac-buttons">
  <button class="btn light" data-tone="130.81">دو 3 — منخفضة</button><button class="btn light" data-tone="196">صول 3 — متوسطة</button><button class="btn light" data-tone="261.63">دو 4 — أعلى</button><button class="btn light" data-tone="329.63">مي 4 — أعلى</button>
 </div>
 <div class="lac-buttons"><button class="btn" id="lacCalibrate">قياس مداي المريح (5 ثوانٍ)</button><span id="lacCalibResult" class="muted">لم يتم القياس بعد.</span></div>
 <div class="lac-rangebar"><div id="lacPersonalRange"></div></div>
</div>
<div class="lac-sub">
 <h4>مؤشر الإيقاع والوقفات</h4>
 <p id="lacRhythmText" class="muted" aria-live="polite">أثناء القراءة سيقدّر النظام عدد دفعات الصوت في الدقيقة وتوزيع الوقفات. هذا مؤشر نشاط صوتي تقريبي وليس ميزانًا شرعيًا أو حكمًا على أحكام الوقف.</p>
 <div class="lac-rhythm"><span>تتابع الصوت</span><div id="lacRhythmBars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div>
</div>
<div class="lac-sub">
 <h4>مساعد وضوح المخارج — تنبيه مسؤول</h4>
 <p class="muted">يمكن للتحليل العام ملاحظة وجود صوت أو صمت وتغيرات في الطاقة والتردد، لكنه لا يميز بثقة بين نطق القاف والكاف أو الحاء والهاء، ولا يحدد موضع اللسان. لذلك لن أضع علامة «خطأ مخرج» اعتمادًا على التخمين.</p>
 <div class="lac-checklist">
  <label><input type="checkbox"> أسمع الحرف واضحًا دون ابتلاع أو ضغط.</label>
  <label><input type="checkbox"> أراجع مخرج الحرف وصفته مع نموذج معلّم موثوق.</label>
  <label><input type="checkbox"> أعيد المقطع ببطء ثم أعرضه على معلّمي.</label>
 </div>
 <div class="notice" id="lacArticulationHint">عند انخفاض وضوح الصوت أو وجود ضوضاء، ستظهر ملاحظة تقنية فقط؛ أما تحديد الحرف المخطوء فيحتاج نموذجًا متخصصًا مدرّبًا على رواية محددة ومراجعة بشرية.</div>
</div>
<div class="lac-sub" id="lacPracticalTraining">
 <h4>🎯 التدريب العملي الموجّه — غرفة التمرين</h4>
 <p class="muted">تدريب فعلي بصوتك مع تعليمات متدرجة ومؤشر لحظي. ابدأ تشغيل الميكروفون أولًا، ثم اختر تمرينًا. لا تحاول الوصول إلى تردد خارج راحتك.</p>
 <label>اختر التمرين
  <select id="lacDrillType" class="field">
   <option value="steady">١. ثبات الصوت والنفس — 60 ثانية</option>
   <option value="glide">٢. انتقال هادئ بين القرار والوسط والجواب — 75 ثانية</option>
   <option value="phrase">٣. قراءة جملة قصيرة ووضوح نهايتها — 90 ثانية</option>
   <option value="listen">٤. استماع ثم ترديد ومقارنة — 120 ثانية</option>
  </select>
 </label>
 <div class="lac-practice-card">
  <div class="lac-practice-top"><span id="lacDrillPhase">جاهز للتمرين</span><strong id="lacDrillClock">00:00 / 01:00</strong></div>
  <div class="lac-practice-progress"><i id="lacDrillProgress"></i></div>
  <h5 id="lacDrillTitle">ثبات الصوت والنفس</h5>
  <p id="lacDrillInstruction">ابدأ بصوت مريح، وقل «آ» بهدوء دون رفع أو خفض متعمد. راقب وضوح الصوت واستمرار النفس الطبيعي.</p>
  <div class="lac-practice-actions"><button class="btn gold" id="lacDrillStart" type="button">ابدأ التمرين</button><button class="btn light" id="lacDrillPause" type="button" disabled>إيقاف مؤقت</button><button class="btn light" id="lacDrillReset" type="button">إعادة</button></div>
  <div class="lac-practice-live">
   <div><small>طبقتك الآن</small><strong id="lacLivePitch">—</strong><span id="lacLiveNote">بانتظار قراءة صوتية</span></div>
   <div><small>منطقة المدى الشخصي</small><strong id="lacLiveZone">غير مقاسة</strong><span id="lacLiveZoneHint">قِس مداك المريح أولًا</span></div>
   <div><small>ثبات آخر ثانيتين</small><strong id="lacLiveStability">—</strong><span id="lacLiveStabilityHint">يظهر أثناء الصوت</span></div>
  </div>
  <div class="lac-practice-advice" id="lacLiveCoach" aria-live="polite">التوجيه يظهر أثناء القراءة. لا يوجد تقييم للتجويد أو لجمال الصوت.</div>
 </div>
 <div class="lac-practice-steps">
  <strong>بطاقة الأداء العملي</strong>
  <ol id="lacDrillSteps"><li>اجلس باعتدال وأرخِ الكتفين والفك.</li><li>ابدأ بصوت طبيعي منخفض الجهد.</li><li>توقف فور ظهور ألم أو بحة أو دوار.</li></ol>
 </div>
 <div class="lac-practice-card">
  <h5>مثال تطبيقي آمن</h5>
  <p>اقرأ آية قصيرة تعرفها من المصحف: مرة بصوتك الطبيعي، ثم استمع إلى تسجيلك، ثم أعدها مع التركيز على وضوح الحروف والوقف الصحيح. لا تغيّر نغمة الآية لتطابق الرسم ولا تقلّد قارئًا على حساب التجويد.</p>
  <p class="muted">للتدريب على التحكم الصوتي فقط: استخدم صوت «آ» مريحًا في تمرين الثبات، ثم انتقل إلى التلاوة. لا تُعد هذه النغمة مثالًا قرآنيًا ولا مقامًا.</p>
 </div>
</div>
<div class="lac-privacy-panel">
 <strong>🔒 خصوصية الصوت</strong>
 <p class="muted" id="lacPrivacy">لا يبدأ الميكروفون إلا بعد ضغطك على زر البدء. تحليل الطبقة والمرجع يتم داخل المتصفح؛ لا نرفع صوتك ولا نحفظ التسجيل على الخادم. لا يتم الاحتفاظ بالتسجيل إلا إذا اخترت تنزيله بنفسك.</p>
 <div class="lac-buttons"><button class="btn light" id="lacForgetRange" type="button">مسح قياس طبقتي المحفوظ</button><span id="lacPrivacyState" class="muted">بيانات المعايرة محلية على هذا الجهاز فقط.</span></div>
 </div>
`;
host.appendChild(panel);
panel.querySelectorAll('.lac-load-example').forEach(btn=>btn.addEventListener('click',()=>{
 const frame=document.createElement('iframe');
 frame.title=btn.closest('.lac-example').querySelector('strong').textContent+' — درس صوتي';
 frame.src='https://www.youtube-nocookie.com/embed/'+btn.dataset.videoId+'?autoplay=1';
 frame.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
 frame.referrerPolicy='strict-origin-when-cross-origin';frame.allowFullscreen=true;frame.loading='lazy';
 btn.replaceWith(frame);
}));
const style=document.createElement('style');
style.textContent=`
#liveAudioCoach .lac-controls{display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:center}
#liveAudioCoach .lac-checklist{display:grid;gap:8px}
#liveAudioCoach .lac-check{display:flex;align-items:center;gap:8px}
#liveAudioCoach .lac-buttons{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0}
#liveAudioCoach .lac-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;margin:12px 0}
#liveAudioCoach .lac-stat{background:#103d32;color:white;border-radius:13px;padding:12px;min-width:0}
#liveAudioCoach .lac-stat small,#liveAudioCoach .lac-stat span{display:block;color:#d7e4db;font-size:.75rem}
#liveAudioCoach .lac-stat strong{display:block;color:#f0d69b;font-size:1.15rem;overflow-wrap:anywhere}
#liveAudioCoach .lac-visual{background:#103d32;border-radius:15px;padding:12px;margin:12px 0}
#liveAudioCoach .lac-meter{height:16px;border-radius:20px;background:linear-gradient(90deg,#527b9b,#8cae9b,#d9b45f);position:relative}
#liveAudioCoach #lacPitchDot{position:absolute;top:-5px;left:0;width:7px;height:26px;border-radius:8px;background:white;box-shadow:0 0 0 3px #ffffff55}
#liveAudioCoach .lac-legend{display:flex;justify-content:space-between;color:#e2e8df;font-size:.72rem;margin:5px 0}
#liveAudioCoach #lacPitchGraph{width:100%;height:130px;background:#ffffff0b;border-radius:10px}
#liveAudioCoach #lacSpectrum{width:100%;height:90px;background:#ffffff0b;border-radius:10px;margin-top:8px}
#liveAudioCoach .lac-sub{border-top:1px solid var(--line);padding-top:12px;margin-top:14px}
#liveAudioCoach .lac-sub h4{margin:0;color:var(--green)}
#liveAudioCoach .lac-mode-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin:10px 0}
#liveAudioCoach .lac-mode-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
#liveAudioCoach .lac-mode-list span{padding:8px;border-radius:9px;background:#f2eee2;color:#30483d;font-size:.82rem}
#liveAudioCoach #lacMaqamPanel a{display:inline-block;color:#1d6650;font-weight:700;margin:8px 0}
#liveAudioCoach .lac-examples{margin-top:14px;padding:12px;background:#f7f4eb;border:1px solid var(--line);border-radius:14px}
#liveAudioCoach .lac-example-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
#liveAudioCoach .lac-example{display:grid;gap:7px;background:#fff;border:1px solid var(--line);padding:10px;border-radius:12px}
#liveAudioCoach .lac-example strong{color:var(--green)}
#liveAudioCoach .lac-example span{font-size:.8rem;color:var(--muted)}
#liveAudioCoach .lac-example iframe{width:100%;aspect-ratio:16/9;border:0;border-radius:9px}
#liveAudioCoach .lac-load-example{width:100%;min-height:54px}
#liveAudioCoach .lac-example a,#liveAudioCoach .lac-examples a{font-size:.86rem}
#liveAudioCoach .lac-practice-card{background:#f7f4eb;border:1px solid var(--line);border-radius:15px;padding:13px;margin:10px 0}
#liveAudioCoach .lac-practice-top{display:flex;justify-content:space-between;gap:10px;align-items:center;color:var(--green)}
#liveAudioCoach .lac-practice-top strong{font-variant-numeric:tabular-nums;color:#8b6724}
#liveAudioCoach .lac-practice-progress{height:10px;background:#e3dfd2;border-radius:20px;overflow:hidden;margin:10px 0}
#liveAudioCoach .lac-practice-progress i{display:block;width:0;height:100%;background:linear-gradient(90deg,#4f9278,#c49a45);transition:width .2s}
#liveAudioCoach .lac-practice-card h5{font-size:1rem;color:var(--green);margin:8px 0}
#liveAudioCoach .lac-practice-actions{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}
#liveAudioCoach .lac-practice-live{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px}
#liveAudioCoach .lac-practice-live>div{background:#103d32;color:white;border-radius:12px;padding:10px;min-width:0}
#liveAudioCoach .lac-practice-live small,#liveAudioCoach .lac-practice-live span{display:block;color:#d7e4db;font-size:.72rem}
#liveAudioCoach .lac-practice-live strong{display:block;color:#f0d69b;font-size:1.1rem;overflow-wrap:anywhere}
#liveAudioCoach .lac-practice-advice{background:#eaf1e9;color:#244b3c;border-right:4px solid var(--gold);padding:11px;border-radius:10px;margin-top:10px;min-height:48px}
#liveAudioCoach .lac-practice-steps{padding:12px;border:1px dashed #cbbd9a;border-radius:12px;margin:10px 0}
#liveAudioCoach .lac-practice-steps ol{margin:6px 0;padding-right:22px}
@media(max-width:620px){#liveAudioCoach .lac-practice-live{grid-template-columns:1fr 1fr}#liveAudioCoach .lac-practice-live>div:first-child{grid-column:1/-1}}
#liveAudioCoach .lac-privacy-panel{margin-top:14px;padding:13px;border:1px solid #c6d8ce;border-radius:14px;background:#f0f6f1}
#liveAudioCoach .lac-privacy-panel strong{color:#174d3d}
#liveAudioCoach .lac-privacy-panel p{line-height:1.8}
#liveAudioCoach .lac-reference{margin-top:12px;padding:14px;border:1px solid #c9d8d2;border-radius:16px;background:linear-gradient(145deg,#f8f6ee,#edf4f0)}
#liveAudioCoach .lac-reference h4{margin:0 0 6px;color:#174d3d}
#liveAudioCoach .lac-reference p{font-size:.88rem;color:#53665d;line-height:1.8}
#liveAudioCoach .lac-reference-legend{display:flex;flex-wrap:wrap;gap:10px;font-size:.78rem;color:#52665d}
#liveAudioCoach .lac-reference-legend span:first-child{color:#8b6724;font-weight:700}
#liveAudioCoach .lac-reference-legend span:nth-child(2){color:#1687ad;font-weight:700}
#liveAudioCoach .lac-reference input{margin-top:6px}
#liveAudioCoach .lac-visual{box-shadow:0 10px 28px #0d39251c}
#liveAudioCoach .lac-stat{box-shadow:0 5px 16px #0d39251a}
#liveAudioCoach .lac-register{background:linear-gradient(135deg,#fbfaf5,#edf3ef);box-shadow:0 6px 18px #183d3010}
#liveAudioCoach #lacPitchGraph{height:160px}
@media(max-width:620px){#liveAudioCoach .lac-reference{padding:10px}#liveAudioCoach #lacPitchGraph{height:145px}}
#liveAudioCoach .lac-register{background:#f7f4eb;border:1px solid var(--line);border-radius:14px;padding:12px;margin:10px 0}
#liveAudioCoach .lac-register-head{display:flex;justify-content:space-between;gap:10px;margin-bottom:10px}
#liveAudioCoach .lac-register-head strong{color:var(--green)}
#liveAudioCoach .lac-register-track{height:20px;display:grid;grid-template-columns:1fr 1fr 1fr;position:relative;border-radius:20px;overflow:visible;background:#ddd}
#liveAudioCoach .lac-register-track i{height:100%}
#liveAudioCoach .lac-zone-low{background:#8fa8b9;border-radius:20px 0 0 20px}
#liveAudioCoach .lac-zone-mid{background:#7eaa8d}
#liveAudioCoach .lac-zone-high{background:#d8b66e;border-radius:0 20px 20px 0}
#liveAudioCoach .lac-register-track b{position:absolute;top:-6px;left:0;width:5px;height:32px;border:2px solid white;border-radius:5px;background:#173d32;box-shadow:0 0 0 2px #173d3266;transform:translateX(-50%)}
#liveAudioCoach .lac-register .lac-legend{color:var(--muted)}
@media(max-width:620px){#liveAudioCoach .lac-example-grid{grid-template-columns:1fr}}
@media(max-width:620px){#liveAudioCoach .lac-mode-list{grid-template-columns:1fr}}
#liveAudioCoach .lac-rangebar{height:12px;background:#e8e4d8;border-radius:20px;overflow:hidden}
#liveAudioCoach .lac-rangebar div{height:100%;width:0;background:linear-gradient(90deg,#527b9b,#b38a3d);border-radius:20px}
#liveAudioCoach .lac-rhythm{display:flex;gap:10px;align-items:center}
#liveAudioCoach #lacRhythmBars{display:flex;gap:4px;align-items:end;height:26px;flex:1}
#liveAudioCoach #lacRhythmBars i{height:8px;flex:1;background:#b38a3d;border-radius:3px;opacity:.4}
@media(max-width:620px){#liveAudioCoach .lac-controls{grid-template-columns:1fr}#liveAudioCoach .lac-grid{grid-template-columns:repeat(2,minmax(0,1fr))}#liveAudioCoach .lac-stat{padding:9px}#liveAudioCoach .lac-stat strong{font-size:1rem}}
`;
document.head.appendChild(style);
const $=id=>panel.querySelector('#'+id);
let mic=null,ctx=null,analyser=null,raf=0,recorder=null,chunks=[],url=null,dest=null,source=null,highpass=null,compressor=null,pitchNode=null;
let workletPitch={hz:0,clarity:0},referenceContour=[],referenceUrl=null,referenceFile=null;
let samples=[],minHz=Infinity,maxHz=0,levelHistory=[],lastPulse=0,pulses=[],silenceStart=0,pauseCount=0,lastAbove=false,calibrating=false,calibrationSamples=[];
let lastFrame=0,lastPitch=0,lastMidi=null,lastMidiAt=0,maqamNotes=[];
let comfortRange=null;
try{comfortRange=JSON.parse(localStorage.getItem('maqamVoiceComfortRange_v1')||'null')}catch(e){comfortRange=null}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function estimatePitch(buf,sr){
 let energy=0;for(let i=0;i<buf.length;i++)energy+=buf[i]*buf[i];
 const rms=Math.sqrt(energy/buf.length);if(rms<.012)return {rms,hz:0,clarity:0};
 const n=Math.floor(buf.length/2),x=new Float32Array(n);
 for(let i=0;i<n;i++)x[i]=(buf[i*2]+buf[i*2+1])*.5;
 const rate=sr/2,minLag=Math.max(2,Math.floor(rate/700)),maxLag=Math.min(n-3,Math.floor(rate/65));
 const diff=new Float32Array(maxLag+1),cmnd=new Float32Array(maxLag+1);
 let running=0,chosen=0;
 for(let tau=1;tau<=maxLag;tau++){
  let sum=0;for(let i=0;i<n-maxLag;i++){const d=x[i]-x[i+tau];sum+=d*d}
  diff[tau]=sum;
  running+=sum;if(tau>=minLag)cmnd[tau]=sum*tau/(running||1)
 }
 for(let tau=minLag;tau<=maxLag;tau++){
  if(cmnd[tau]<.18){while(tau<maxLag&&cmnd[tau+1]<cmnd[tau])tau++;chosen=tau;break}
 }
 if(!chosen){let best=Infinity;for(let tau=minLag;tau<=maxLag;tau++)if(cmnd[tau]<best){best=cmnd[tau];chosen=tau}if(best>.32)return {rms,hz:0,clarity:Math.max(0,1-best)}}
 let refined=chosen;
 if(chosen>minLag&&chosen<maxLag){const a=cmnd[chosen-1],b=cmnd[chosen],c=cmnd[chosen+1],den=a-2*b+c;if(Math.abs(den)>1e-8)refined+=.5*(a-c)/den}
 const hz=rate/refined,clarity=Math.max(0,Math.min(1,1-cmnd[chosen]));
 return {rms,hz:hz>=65&&hz<=700&&clarity>=.68?hz:0,clarity};
}
function note(hz){
 if(!hz)return 'غير واضح';
 const midi=Math.round(69+12*Math.log2(hz/440)),names=['دو','دو♯','ري','ري♯','مي','فا','فا♯','صول','صول♯','لا','لا♯','سي'];
 return names[(midi%12+12)%12]+' '+(Math.floor(midi/12)-1);
}
function pitchBand(hz){return hz<140?'منخفضة':hz<240?'متوسطة':'مرتفعة'}
function updateMaqam(hz,now){
 if(!hz)return;
 const midi=Math.round(69+12*Math.log2(hz/440));
 if(midi!==lastMidi&&now-lastMidiAt>180){
  maqamNotes.push(midi%12);if(maqamNotes.length>90)maqamNotes.shift();
  lastMidi=midi;lastMidiAt=now;
 }
 $('lacMaqamEvents').textContent=String(maqamNotes.length);
 if(maqamNotes.length<12||new Set(maqamNotes).size<3){
  $('lacMaqamGuess').textContent='عينة غير كافية';
  $('lacMaqamScore').textContent='واصل القراءة بصوتك الطبيعي؛ لا يوجد حكم بعد';
  return;
 }
 const modes=[
  {id:'bayati',name:'البياتي',steps:[0,2,3,5,7,9,10]},
  {id:'hijaz',name:'الحجاز',steps:[0,1,4,5,7,8,11]},
  {id:'rast',name:'الراست',steps:[0,2,4,5,7,9,10]},
  {id:'saba',name:'الصبا',steps:[0,2,3,5,6,8,10]},
  {id:'nahawand',name:'النهاوند',steps:[0,2,3,5,7,8,11]},
  {id:'ajam',name:'العجم',steps:[0,2,4,5,7,9,11]}
 ];
 const ranked=[];
 for(const mode of modes){
  let best=0;
  for(let root=0;root<12;root++){
   const allowed=new Set(mode.steps.map(x=>(x+root)%12));
   const score=maqamNotes.filter(n=>allowed.has(n)).length/maqamNotes.length;
   if(score>best)best=score;
  }
  ranked.push({...mode,score:best});
 }
 ranked.sort((a,b)=>b.score-a.score);
 const top=ranked[0],second=ranked[1];
 if(top.score<.66){
  $('lacMaqamGuess').textContent='ملامح غير حاسمة';
  $('lacMaqamScore').textContent='توزيع النغمات لا يطابق نمطًا تقريبيًا بوضوح';
 }else{
  $('lacMaqamGuess').textContent=top.name;
  $('lacMaqamScore').textContent='تطابق درجات العينة مع قالب مبسط '+Math.round(top.score*100)+'% — ليس نسبة ثقة؛ المرشح التالي: '+second.name;
 }
}
const modeHints={
 bayati:'البياتي: استمع إلى مسار القرار والصعود الهادئ، وتدرّب مع معلّم على الجمل لا على نغمة منفردة.',
 hijaz:'الحجاز: تميّزه فواصل لحنية واضحة؛ لا تضغط الحنجرة للوصول إلى درجات أعلى.',
 rast:'الراست: راقب استقرار القرار والانتقالات المتوازنة، مع المحافظة على أحكام المد.',
 saba:'الصبا: يحتاج سماعًا ومشافهة لضبط أبعاده الدقيقة؛ لا يكفي مؤشر التردد.',
 nahawand:'النهاوند: راقب المسار اللحني العام، ولا تجعل التشابه مع السلم الموسيقي هدفًا على حساب التلاوة.',
 sikah:'السيكاه: يعتمد على درجات دقيقة/ميكروتونية؛ هذا المؤشر لا يستطيع كشفه بدقة، ويلزم مرجع صوتي ومعلّم.',
 ajam:'العجم: له طابع واسع؛ لا تحوّل القراءة إلى أداء غنائي أو تغيّر مخارج الحروف.'
};
$('lacTarget').addEventListener('change',()=>{$('lacTargetHint').textContent=modeHints[$('lacTarget').value]});
function updateRegisterGuide(hz){
 const zone=$('lacRegisterTarget')?.value||'wasat';
 const names={qarar:'القرار',wasat:'الوسط',jawab:'الجواب'};
 const advice={qarar:'حافظ على صوت منخفض مريح. لا تهبط حتى يختفي وضوح الحروف أو يضيق النفس.',wasat:'هذه منطقة التدريب المتوازنة. اقرأ بطبيعتك وراقب وضوح الحروف وثبات النفس.',jawab:'اصعد تدريجيًا دون شد الحنجرة. إذا ظهر ضغط أو بحة فارجع إلى الوسط أو توقف.'};
 if(!comfortRange||!Number.isFinite(comfortRange.min)||!Number.isFinite(comfortRange.max)||comfortRange.max<=comfortRange.min){
  $('lacRegisterStatus').textContent='قِس مداك أولًا';$('lacRegisterAdvice').textContent='اضغط «قياس مداي المريح» أثناء قراءة طبيعية مريحة لمدة خمس ثوانٍ.';
  $('lacRegisterMarker').style.display='none';$('lacRegisterHz').textContent=hz?hz.toFixed(1)+' Hz':'— Hz';return;
 }
 $('lacRegisterMarker').style.display='block';
 const lo=comfortRange.min,hi=comfortRange.max,span=hi-lo,third=span/3;
 const targetLo=zone==='qarar'?lo:zone==='wasat'?lo+third:lo+third*2;
 const targetHi=zone==='qarar'?lo+third:zone==='wasat'?lo+third*2:hi;
 $('lacRegisterMarker').style.left=(hz?clamp((hz-lo)/span*100,0,100):zone==='qarar'?16.7:zone==='wasat'?50:83.3)+'%';
 $('lacRegisterHz').textContent=hz?hz.toFixed(1)+' Hz':'بانتظار القراءة';
 if(!hz){$('lacRegisterStatus').textContent='منطقة التدريب: '+names[zone];$('lacRegisterAdvice').textContent=advice[zone];return}
 const inside=hz>=targetLo&&hz<=targetHi,below=hz<lo,above=hz>hi;
 $('lacRegisterStatus').textContent=inside?'داخل '+names[zone]+' المريح':below?'أقل من مداك المقاس':above?'أعلى من مداك المقاس':'خارج منطقة '+names[zone];
 $('lacRegisterAdvice').textContent=below?'ارفع الطبقة قليلًا فقط إن كان ذلك مريحًا؛ لا تضغط الصوت.':above?'اخفض الطبقة إلى منطقة مريحة ولا تدفع الحنجرة.':inside?advice[zone]:'اقترب تدريجيًا من '+names[zone]+' مع بقاء التلاوة طبيعية.';
}
$('lacRegisterTarget').addEventListener('change',()=>updateRegisterGuide(lastPitch));

function drawGraph(){
 const c=$('lacPitchGraph'),g=c.getContext('2d'),w=c.width,h=c.height;
 g.clearRect(0,0,w,h);g.strokeStyle='#ffffff22';g.lineWidth=1;
 for(let y=25;y<h;y+=30){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}
 const valid=[...samples,...referenceContour].filter(v=>v>0);
 if(valid.length<2)return;
 const median=a=>{const q=[...a].sort((x,y)=>x-y);return q[Math.floor(q.length/2)]||1};
 const base=median(valid),yFor=v=>h/2-(12*Math.log2(v/base)/14)*(h*.42);
 const line=(arr,color,width)=>{if(arr.length<2)return;g.strokeStyle=color;g.lineWidth=width;g.lineJoin='round';g.lineCap='round';g.beginPath();arr.forEach((v,i)=>{const x=i/(Math.max(1,arr.length-1))*w,y=yFor(v);if(i===0)g.moveTo(x,y);else g.lineTo(x,y)});g.stroke()};
 line(referenceContour,'#66c5e7',2.5);line(samples,'#f0d69b',3);
}
function cadence(rms,now){
 const active=rms>.035;
 if(active&&!lastAbove&&now-lastPulse>220){pulses.push(now);lastPulse=now;if(pulses.length>30)pulses.shift()}
 if(!active&&lastAbove)silenceStart=now;
 if(active&&silenceStart&&now-silenceStart>1000){pauseCount++;$('lacPauses').textContent=String(pauseCount);silenceStart=0}
 lastAbove=active;
 const recent=pulses.filter(t=>now-t<60000);
 $('lacRate').textContent=recent.length+' / دقيقة';
 const pace=recent.length<45?'نشاط صوتي متباعد':recent.length<110?'نشاط متوسط':recent.length<180?'نشاط متتابع':'نشاط سريع';
 $('lacPace').textContent=pace+' — ليس تقييمًا لصحة التلاوة';
 const bars=$('lacRhythmBars').querySelectorAll('i');
 bars.forEach((b,i)=>{b.style.opacity=i<Math.min(12,recent.length/2)?'.95':'.25';b.style.height=(7+((recent[i%Math.max(1,recent.length)]||0)%15))+'px'});
 $('lacRhythmText').textContent='دفعات صوتية مرصودة: '+recent.length+' في الدقيقة تقريبًا. راقب انتظام النفس والوقفات دون إجبار القراءة على سرعة أو وزن محدد.';
}
function drawSpectrum(){
 const c=$('lacSpectrum');if(!c||!analyser)return;
 const g=c.getContext('2d'),data=new Uint8Array(analyser.frequencyBinCount),w=c.width,h=c.height;
 analyser.getByteFrequencyData(data);g.clearRect(0,0,w,h);
 const bars=64,step=Math.floor(data.length/bars),gap=3,bw=w/bars;
 const grad=g.createLinearGradient(0,h,0,0);grad.addColorStop(0,'#4c9a7b');grad.addColorStop(.65,'#d0ad61');grad.addColorStop(1,'#fff0c2');g.fillStyle=grad;
 for(let i=0;i<bars;i++){let v=0;for(let j=0;j<step;j++)v=Math.max(v,data[i*step+j]);const bh=Math.max(2,v/255*(h-8));g.fillRect(i*bw+gap/2,h-bh,bw-gap,bh)}
}
function renderFrame(now){
 if(!analyser||!ctx)return;
 if(now-lastFrame<110){raf=requestAnimationFrame(renderFrame);return}
 lastFrame=now;
 const buf=new Float32Array(analyser.fftSize);analyser.getFloatTimeDomainData(buf);
 const fallback=estimatePitch(buf,ctx.sampleRate),p=pitchNode?{...fallback,hz:workletPitch.hz,clarity:workletPitch.clarity}:fallback,percent=Math.round(p.rms*100);
 $('lacLevel').textContent=percent+'%';
 $('lacSignal').textContent=percent<2?'الإشارة ضعيفة':percent>70?'اقترب التشويش':'مستوى مناسب';
 const tracked=pitchNode?workletPitch: p;
 $('lacConfidence').textContent=tracked.clarity===undefined?'تحليل محلي':Math.round(tracked.clarity*100)+'%';
 updatePracticeMeter(p.hz,tracked.clarity||0,now);
 if(p.hz){
  updateMaqam(p.hz,now);
  lastPitch=p.hz;minHz=Math.min(minHz,p.hz);maxHz=Math.max(maxHz,p.hz);
  $('lacHz').textContent=p.hz.toFixed(1)+' Hz';$('lacNote').textContent=note(p.hz)+' • طبقة '+pitchBand(p.hz);updateRegisterGuide(p.hz);
  $('lacRange').textContent=Math.round(minHz)+'–'+Math.round(maxHz)+' Hz';
  $('lacPitchDot').style.left=(Math.log(clamp(p.hz,65,700)/65)/Math.log(700/65)*100)+'%';
  samples.push(p.hz);if(samples.length>180)samples.shift();
  if(calibrating)calibrationSamples.push(p.hz);
  if(samples.length>8){
   const mean=samples.reduce((a,b)=>a+b,0)/samples.length;
   const variance=samples.reduce((a,b)=>a+(b-mean)**2,0)/samples.length;
   const cv=Math.sqrt(variance)/mean*100;
   $('lacStability').textContent=cv<8?'مستقرة نسبيًا':cv<18?'متغيرة قليلًا':'متغيرة';
   $('lacStabilityHint').textContent='تذبذب التردد '+cv.toFixed(1)+'% — يتأثر بالحروف والتنفس';
  }
 }else{lastPitch=0;$('lacHz').textContent='— Hz';$('lacNote').textContent=percent<2?'لا توجد طبقة واضحة الآن':'الإشارة موجودة دون تردد واضح';updateRegisterGuide(0)}
 cadence(p.rms,now);drawGraph();drawSpectrum();raf=requestAnimationFrame(renderFrame);
}
function stopTracks(){if(mic)mic.getTracks().forEach(t=>t.stop());mic=null}
function cleanup(){
 if(raf)cancelAnimationFrame(raf);raf=0;
 stopTracks();
 if(ctx){ctx.close().catch(()=>{});ctx=null}
 analyser=null;source=null;dest=null;compressor=null;highpass=null;if(pitchNode){try{pitchNode.port.close()}catch(e){}pitchNode.disconnect();pitchNode=null}workletPitch={hz:0,clarity:0};
 $('lacState').textContent='متوقف';$('lacStart').disabled=false;$('lacStop').disabled=true;
}
async function start(){
 try{
  if(!navigator.mediaDevices?.getUserMedia)throw Error('يلزم متصفح حديث واتصال HTTPS مع دعم الميكروفون.');
  const noise=$('lacNoise').checked;
  mic=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:false,noiseSuppression:noise,autoGainControl:false}});
  ctx=new(window.AudioContext||window.webkitAudioContext)();await ctx.resume();
  source=ctx.createMediaStreamSource(mic);
  try{
   if(ctx.audioWorklet&&window.AudioWorkletNode){
    await ctx.audioWorklet.addModule('./academy-pitch-worklet.js');
    pitchNode=new AudioWorkletNode(ctx,'maqam-pitch-tracker',{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1]});
    pitchNode.port.onmessage=e=>{if(e.data&&Number.isFinite(e.data.hz)){workletPitch={hz:e.data.hz,clarity:e.data.clarity||0}}};
    source.connect(pitchNode);
   }
  }catch(workletError){pitchNode=null;workletPitch={hz:0,clarity:0};$('lacGraphHint').textContent='تحليل YIN محلي احتياطي — '+workletError.message.slice(0,90)}
  highpass=ctx.createBiquadFilter();highpass.type='highpass';highpass.frequency.value=$('lacMode').value==='clear'?90:65;highpass.Q.value=.7;
  compressor=ctx.createDynamicsCompressor();
  compressor.threshold.value=$('lacMode').value==='clear'?-23:-18;
  compressor.knee.value=18;compressor.ratio.value=$('lacMode').value==='clear'?2.5:1.5;compressor.attack.value=.012;compressor.release.value=.22;
  analyser=ctx.createAnalyser();analyser.fftSize=2048;analyser.smoothingTimeConstant=.72;
  dest=ctx.createMediaStreamDestination();
  (pitchNode||source).connect(highpass);highpass.connect(compressor);compressor.connect(analyser);compressor.connect(dest);
  const settings=mic.getAudioTracks()[0].getSettings?.()||{};
  $('lacState').textContent='الميكروفون يعمل';
  $('lacPrivacy').textContent='الميكروفون نشط الآن. تقليل الضوضاء المدعوم من المتصفح: '+(settings.noiseSuppression===undefined?'غير معلوم':settings.noiseSuppression?'مفعّل':'غير متاح')+'.';
  chunks=[];workletPitch={hz:0,clarity:0};const mime=['audio/webm;codecs=opus','audio/webm','audio/mp4'].find(t=>MediaRecorder.isTypeSupported?.(t));
  recorder=new MediaRecorder(dest.stream,mime?{mimeType:mime}:undefined);
  recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
  recorder.onstop=()=>{
   const blob=new Blob(chunks,{type:recorder.mimeType||'audio/webm'});
   if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(blob);
   $('lacPlayback').src=url;$('lacPlayback').hidden=false;$('lacDownload').disabled=false;
   $('lacState').textContent='اكتمل التسجيل';
  };
  recorder.start(300);samples=[];minHz=Infinity;maxHz=0;pulses=[];pauseCount=0;maqamNotes=[];lastMidi=null;lastMidiAt=0;$('lacMaqamGuess').textContent='جارٍ التحليل';$('lacMaqamScore').textContent='نجمع عينة لحنية أولية';$('lacMaqamEvents').textContent='0';lastPulse=0;lastAbove=false;silenceStart=0;
  $('lacRange').textContent='—';$('lacStability').textContent='جارٍ القياس';$('lacPauses').textContent='0';
  $('lacStart').disabled=true;$('lacStop').disabled=false;raf=requestAnimationFrame(renderFrame);
 }catch(e){cleanup();$('lacState').textContent='تعذر البدء';$('lacPrivacy').textContent='تعذر بدء الميكروفون: '+e.message}
}
function stop(){
 if(recorder&&recorder.state!=='inactive')recorder.stop();
 cleanup();
 $('lacPrivacy').textContent='تم إيقاف الميكروفون وتحرير صلاحيات التسجيل. يمكنك تشغيل المقطع أو حفظه محليًا.';
}
$('lacStart').addEventListener('click',start);
$('lacStop').addEventListener('click',stop);
$('lacDownload').addEventListener('click',()=>{if(!url)return;const a=document.createElement('a');a.href=url;a.download='maqam-enhanced-recitation-'+Date.now()+'.webm';a.click()});
panel.querySelectorAll('[data-tone]').forEach(btn=>btn.addEventListener('click',async()=>{
 try{const ac=new(window.AudioContext||window.webkitAudioContext)();await ac.resume();const osc=ac.createOscillator(),gain=ac.createGain();osc.type='sine';osc.frequency.value=Number(btn.dataset.tone);gain.gain.setValueAtTime(.0001,ac.currentTime);gain.gain.exponentialRampToValueAtTime(.12,ac.currentTime+.08);gain.gain.setValueAtTime(.12,ac.currentTime+1.35);gain.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+1.8);osc.connect(gain).connect(ac.destination);osc.start();osc.stop(ac.currentTime+1.85);osc.onended=()=>ac.close()}catch(e){$('lacCalibResult').textContent='تعذر تشغيل النغمة في هذا المتصفح.'}
}));
$('lacForgetRange').addEventListener('click',()=>{
 comfortRange=null;
 try{localStorage.removeItem('maqamVoiceComfortRange_v1')}catch(e){}
 $('lacCalibResult').textContent='تم مسح قياس الطبقة من هذا الجهاز.';
 $('lacPersonalRange').style.width='0%';$('lacPrivacyState').textContent='لا توجد بيانات معايرة محفوظة.';
 updateRegisterGuide(lastPitch);
});
$('lacReferenceFile').addEventListener('change',()=>{
 const file=$('lacReferenceFile').files?.[0];referenceFile=file||null;referenceContour=[];
 if(referenceUrl)URL.revokeObjectURL(referenceUrl);referenceUrl=null;
 $('lacReferenceAudio').hidden=true;$('lacReferenceAudio').removeAttribute('src');
 $('lacAnalyzeReference').disabled=!file;$('lacClearReference').disabled=!file;
 $('lacReferenceStatus').textContent=file?'تم اختيار '+file.name+' — جاهز للتحليل المحلي.':'لم يتم اختيار مرجع.';
 drawGraph();
});
$('lacAnalyzeReference').addEventListener('click',async()=>{
 if(!referenceFile)return;
 $('lacAnalyzeReference').disabled=true;$('lacReferenceStatus').textContent='جارٍ تحليل أول 12 ثانية على جهازك…';
 let temp=null;
 try{
  const bytes=await referenceFile.arrayBuffer();
  temp=new(window.AudioContext||window.webkitAudioContext)();
  const decoded=await temp.decodeAudioData(bytes.slice(0));
  const data=decoded.getChannelData(0),limit=Math.min(data.length,Math.floor(decoded.sampleRate*12));
  const frame=2048,hop=2048,contour=[];
  for(let pos=0;pos+frame<=limit;pos+=hop){
   const chunk=data.slice(pos,pos+frame),p=estimatePitch(chunk,decoded.sampleRate);
   if(p.hz&&p.clarity>=.68)contour.push(p.hz);
  }
  if(contour.length<5)throw new Error('لم نعثر على طبقة صوتية واضحة. اختر تلاوة منفردة دون موسيقى أو ضوضاء.');
  referenceContour=contour;
  if(referenceUrl)URL.revokeObjectURL(referenceUrl);
  referenceUrl=URL.createObjectURL(referenceFile);
  $('lacReferenceAudio').src=referenceUrl;$('lacReferenceAudio').hidden=false;
  $('lacReferenceStatus').textContent='تم تحليل '+contour.length+' نقطة صوتية من أول 12 ثانية. المسار الأزرق للمرجع والذهبي لصوتك.';
  $('lacGraphHint').textContent='مقارنة شكل المسار: الذهبي صوتك • الأزرق المرجع';
  drawGraph();
 }catch(err){$('lacReferenceStatus').textContent='تعذر تحليل المرجع: '+err.message}
 finally{if(temp)await temp.close().catch(()=>{});$('lacAnalyzeReference').disabled=!referenceFile}
});
$('lacClearReference').addEventListener('click',()=>{
 referenceFile=null;referenceContour=[];
 if(referenceUrl)URL.revokeObjectURL(referenceUrl);referenceUrl=null;
 $('lacReferenceFile').value='';$('lacReferenceAudio').pause();$('lacReferenceAudio').removeAttribute('src');$('lacReferenceAudio').hidden=true;
 $('lacAnalyzeReference').disabled=true;$('lacClearReference').disabled=true;$('lacReferenceStatus').textContent='تمت إزالة المرجع من الذاكرة المؤقتة.';
 $('lacGraphHint').textContent='الذهبي: صوتك • الأزرق: المرجع';drawGraph();
});
$('lacCalibrate').addEventListener('click',()=>{
 if(!analyser){$('lacCalibResult').textContent='ابدأ التحليل أولًا ثم اضغط القياس.';return}
 calibrating=true;calibrationSamples=[];
 $('lacCalibResult').textContent='اقرأ أو أصدر صوتًا مريحًا دون ضغط لمدة 5 ثوانٍ…';
 setTimeout(()=>{
  calibrating=false;
  if(calibrationSamples.length<8){$('lacCalibResult').textContent='العينة غير كافية؛ جرّب في مكان أهدأ.';return}
  const lo=Math.min(...calibrationSamples),hi=Math.max(...calibrationSamples);
  comfortRange={min:Math.round(lo),max:Math.round(hi),date:new Date().toISOString()};
  $('lacCalibResult').textContent='نطاقك المرصود في هذه المحاولة: '+Math.round(lo)+'–'+Math.round(hi)+' Hz. استخدمه للمقارنة الذاتية فقط.';
  $('lacPersonalRange').style.width=clamp((Math.log(hi/65)/Math.log(700/65)-Math.log(lo/65)/Math.log(700/65))*100,3,100)+'%';
  try{localStorage.setItem('maqamVoiceComfortRange_v1',JSON.stringify(comfortRange))}catch(e){}
  updateRegisterGuide(lastPitch);
 },5000);
});
let activeDrill=null,drillElapsed=0,drillTick=null,drillLastTime=0,drillGood=0,drillTotal=0,drillHistory=[];
const drillConfig={
 steady:{duration:60,title:'ثبات الصوت والنفس',phase:'صوت مريح مستمر',instruction:'قل «آ» بصوت طبيعي مريح لمدة 4–6 ثوانٍ، ثم استرح. كرر دون ضغط أو حبس للنفس.',steps:['أرخِ الفك والكتفين.','خذ شهيقًا طبيعيًا غير عميق بالقوة.','أخرج صوت «آ» مريحًا وثابتًا ثم استرح.','كرر مرتين أو ثلاثًا وتوقف عند الإجهاد.']},
 glide:{duration:75,title:'انتقال هادئ بين المناطق',phase:'انتقال تدريجي',instruction:'ابدأ من طبقتك المريحة، وانتقل قليلًا إلى أعلى ثم عد بهدوء. لا تصعد إلى أقصى طبقتك ولا تهبط إلى طبقة مجهدة.',steps:['ابدأ من المنطقة الوسطى المريحة.','انتقل درجة صغيرة إلى أعلى دون دفع الحنجرة.','عد تدريجيًا إلى نقطة البداية.','كرر ببطء؛ الراحة أهم من اتساع المدى.']},
 phrase:{duration:90,title:'قراءة جملة قصيرة ووضوح نهايتها',phase:'تلاوة ومراجعة',instruction:'اقرأ آية قصيرة من المصحف وفق أحكامها، ثم لاحظ وضوح آخر كلمة والوقف الصحيح. المؤشر يعرض الطبقة فقط.',steps:['اختر آية قصيرة تعرف أحكامها.','اقرأها دون تقليد طبقة قارئ آخر.','استمع إلى التسجيل وراجع وضوح الحروف والوقف.','اعرض المقطع على معلّمك عند الحاجة.']},
 listen:{duration:120,title:'استماع ثم ترديد ومقارنة',phase:'استماع ومقارنة',instruction:'استمع إلى مرجع موثوق تملكه أو لديك إذن باستخدامه، ثم سجل محاولتك بصوت مريح وقارن الوضوح والوقفات.',steps:['استمع إلى المرجع مرة دون ترديد.','حدد مواضع الوقف والجمل.','ردد المقطع مع الحفاظ على طبقتك المريحة.','قارن التسجيلين سمعيًا ولا تعتمد على نسبة آلية.']}
};
function fmtTime(s){return String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0')}
function setDrillUI(){const d=drillConfig[$('lacDrillType').value],left=Math.max(0,d.duration-drillElapsed);$('lacDrillTitle').textContent=d.title;$('lacDrillInstruction').textContent=d.instruction;$('lacDrillSteps').innerHTML=d.steps.map(x=>'<li>'+x+'</li>').join('');$('lacDrillClock').textContent=fmtTime(drillElapsed)+' / '+fmtTime(d.duration);$('lacDrillProgress').style.width=(drillElapsed/d.duration*100)+'%';$('lacDrillPhase').textContent=activeDrill?'جارٍ التدريب — '+d.phase:drillElapsed>=d.duration?'اكتمل التمرين':'جاهز للتمرين';$('lacDrillStart').disabled=!!activeDrill||drillElapsed>=d.duration;$('lacDrillPause').disabled=!activeDrill&&drillElapsed===0||drillElapsed>=d.duration;$('lacDrillPause').textContent=activeDrill?'إيقاف مؤقت':drillElapsed>0&&drillElapsed<d.duration?'استئناف':'متوقف'}
function finishDrill(){if(drillTick)clearInterval(drillTick);drillTick=null;activeDrill=false;setDrillUI();$('lacLiveCoach').textContent='أحسنت. انتهت الجلسة. خذ راحة قصيرة وراجع التلاوة مع معلّم؛ مدة التدريب لا تعني صحة الأداء.'}
function startDrill(){if(!analyser){$('lacLiveCoach').textContent='ابدأ «التسجيل والتحليل» واسمح بالميكروفون أولًا، ثم ابدأ التمرين.';return}if(drillElapsed>=drillConfig[$('lacDrillType').value].duration)drillElapsed=0;activeDrill=true;drillLastTime=Date.now();setDrillUI();drillTick=setInterval(()=>{if(!activeDrill)return;const now=Date.now();drillElapsed+=(now-drillLastTime)/1000;drillLastTime=now;const d=drillConfig[$('lacDrillType').value];if(drillElapsed>=d.duration){drillElapsed=d.duration;finishDrill()}else setDrillUI()},250);$('lacLiveCoach').textContent='ابدأ بهدوء. راقب المؤشر، ولا تحاول تثبيت التردد بالقوة.'}
$('lacDrillType').addEventListener('change',()=>{if(drillTick)clearInterval(drillTick);drillTick=null;activeDrill=false;drillElapsed=0;drillHistory=[];setDrillUI();$('lacLiveCoach').textContent='اختر التمرين ثم ابدأ الميكروفون.'});
$('lacDrillStart').addEventListener('click',startDrill);
$('lacDrillPause').addEventListener('click',()=>{if(activeDrill){activeDrill=false;if(drillTick)clearInterval(drillTick);drillTick=null;setDrillUI();$('lacLiveCoach').textContent='توقف مؤقت. استرح ثم اضغط استئناف.'}else startDrill()});
$('lacDrillReset').addEventListener('click',()=>{if(drillTick)clearInterval(drillTick);drillTick=null;activeDrill=false;drillElapsed=0;drillHistory=[];setDrillUI();$('lacLiveCoach').textContent='تمت إعادة التمرين. ابدأ عندما تكون مستعدًا.'});
function updatePracticeMeter(hz,clarity,now){if(!$('lacLivePitch'))return;
 $('lacLivePitch').textContent=hz?hz.toFixed(1)+' Hz':'—';
 $('lacLiveNote').textContent=hz?note(hz)+' • '+(clarity>=.75?'تتبع واضح':'تتبع متوسط'):'بانتظار قراءة صوتية واضحة';
 if(!comfortRange){$('lacLiveZone').textContent='غير مقاسة';$('lacLiveZoneHint').textContent='قِس مداك المريح أولًا'}else if(hz){const span=comfortRange.max-comfortRange.min,ratio=span>0?(hz-comfortRange.min)/span:0;$('lacLiveZone').textContent=hz<comfortRange.min?'أقل من المدى':hz>comfortRange.max?'أعلى من المدى':ratio<.33?'قرار':ratio<.67?'وسط':'جواب';$('lacLiveZoneHint').textContent='مدى مرصود '+comfortRange.min+'–'+comfortRange.max+' Hz'}
 if(hz){drillHistory.push({hz,t:now});drillHistory=drillHistory.filter(x=>now-x.t<2200);if(drillHistory.length>5){const vals=drillHistory.map(x=>x.hz),avg=vals.reduce((a,b)=>a+b,0)/vals.length,cv=Math.sqrt(vals.reduce((a,b)=>a+(b-avg)**2,0)/vals.length)/avg*100;$('lacLiveStability').textContent=cv<6?'ثابت نسبيًا':cv<13?'تذبذب بسيط':'متغير';$('lacLiveStabilityHint').textContent='تغير طبقة العينة '+cv.toFixed(1)+'%'}}
 if(activeDrill&&hz&&clarity>=.68){drillGood++;drillTotal++;if(drillTotal%18===0){$('lacLiveCoach').textContent=clarity>.82?'الإشارة واضحة. حافظ على الراحة ووضوح الحروف.':'خفف الضوضاء أو قرب الميكروفون باعتدال؛ لا ترفع الصوت.'}}
 else if(activeDrill&&now%5000<120){$('lacLiveCoach').textContent='إذا لم يظهر المؤشر، تحقق من إذن الميكروفون والهدوء المحيط.'}
}
setDrillUI();
window.addEventListener('beforeunload',()=>{if(recorder&&recorder.state!=='inactive')recorder.stop();cleanup();if(url)URL.revokeObjectURL(url)});
})();
