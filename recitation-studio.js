(()=>{
'use strict';
if(document.querySelector('#recitationStudio'))return;
const host=document.querySelector('#recitation');if(!host)return;
const box=document.createElement('section');box.id='recitationStudio';box.className='card';box.style.marginTop='14px';
box.innerHTML=`
<div class="sectionhead"><div><h2>المصحف الشريف</h2><div class="muted">فهرس السور والآيات بالرسم العثماني — اختر السورة وابدأ القراءة.</div></div><span class="badge">114 سورة</span></div>
<div class="notice">النص القرآني يعرض كما يرد من مصدره الإلكتروني دون تعديل. راجع المصحف المطبوع المعتمد عند الضبط، ولا تعتمد على الهاتف وحده في تصحيح التلاوة.</div>
<div class="card" id="maqamDailyProgress" style="margin:12px 0">
<div class="sectionhead"><div><h3>سجل الحفظ والمراجعة اليومي</h3><div class="muted">سجل إنجازك بنفسك؛ البيانات تحفظ على هذا الجهاز فقط.</div></div><span class="badge" id="progressTodayLabel">اليوم</span></div>
<div class="rec-grid">
<div><label for="progressMinutes">دقائق التعلم اليوم</label><input id="progressMinutes" class="field" type="number" min="0" max="1440" value="20"></div>
<div><label for="progressAyahs">آيات جديدة / تمت مراجعتها</label><input id="progressAyahs" class="field" type="number" min="0" max="286" value="0"></div>
<div><label for="progressPages">صفحات تمت مراجعتها</label><input id="progressPages" class="field" type="number" min="0" max="604" value="0"></div>
<div><label for="progressGoal">هدف يومي بالدقائق</label><input id="progressGoal" class="field" type="number" min="1" max="1440" value="20"></div>
</div>
<div class="rec-actions"><button class="btn gold" id="saveDailyProgress">حفظ إنجاز اليوم</button><button class="btn light" id="exportDailyProgress">تصدير سجل التقدم</button><button class="btn light" id="exportAcademyBackup">نسخة بيانات التقدم</button><button class="btn light" id="importAcademyBackup">استعادة نسخة</button><input id="academyBackupFile" type="file" accept="application/json,.json" hidden></div>
<div class="rec-progress"><div id="dailyProgressBar"></div></div>
<p class="muted" id="dailyProgressSummary" aria-live="polite">لم يتم تسجيل إنجاز اليوم بعد.</p>
<div class="grid" id="dailyProgressStats"></div>
<div id="dailyProgressHistory" class="muted"></div>
</div>
<div class="surah-index-head"><h3>فهرس السور الـ114</h3><span class="muted">اختر اسم السورة للقراءة</span></div><div class="rec-grid"><div><label for="recSurah">اسم السورة</label><select id="recSurah" class="field"><option>جارٍ تحميل فهرس السور…</option></select></div><div><label for="recAyah">رقم الآية</label><input id="recAyah" class="field" type="number" min="1" value="1"></div></div><label for="surahIndexSearch">ابحث عن سورة</label><input id="surahIndexSearch" class="field" type="search" placeholder="اكتب اسم السورة أو رقمها"><div id="surahIndexGrid" class="surah-index-grid" aria-label="فهرس السور"></div>
<div class="mushaf-pages"><div class="sectionhead"><div><h3>عرض المصحف حسب صفحات المصحف الشريف</h3><div class="muted">تنقّل بين صفحات المصحف الـ604 واحفظ الصفحات التي تحتاجها على جهازك.</div></div><span class="badge">604 صفحة</span></div><div class="rec-grid"><div><label for="mushafSearchInput">ابحث في آيات القرآن</label><input id="mushafSearchInput" class="field" type="search" placeholder="اكتب كلمة من الآية"></div><div class="rec-actions"><button class="btn" id="mushafSearchBtn">بحث في المصحف</button></div></div><div id="mushafSearchResults" class="muted" aria-live="polite"></div><div class="rec-grid"><div><label for="mushafPage">رقم الصفحة</label><select id="mushafPage" class="field">${Array.from({length:604},(_,i)=>'<option value="'+(i+1)+'">الصفحة '+(i+1)+'</option>').join('')}</select><label for="mushafJuz">الجزء (1–30)</label><select id="mushafJuz" class="field"><option value="">اختر الجزء</option>${Array.from({length:30},(_,i)=>'<option value="'+(i+1)+'">الجزء '+(i+1)+'</option>').join('')}</select><button class="btn gold" id="goMushafJuz" type="button">انتقال إلى الجزء</button></div><div class="rec-actions"><button class="btn" id="loadMushafPage">عرض الصفحة</button><button class="btn light" id="prevMushafPage">السابق</button><button class="btn light" id="nextMushafPage">التالي</button><button class="btn light" id="hideMushafText">إخفاء النص للتسميع</button><button class="btn light" id="showMushafText">إظهار النص</button><button class="btn gold" id="saveMushafPosition">حفظ موضع الصفحة</button><button class="btn gold" id="downloadMushafPages">حفظ صفحات المصحف 604 دون إنترنت</button></div></div><p id="mushafPageStatus" class="muted" aria-live="polite">اختر صفحة لعرض آياتها بالتشكيل.</p>
<div class="rec-reader-tools" aria-label="أدوات متابعة القراءة">
<div class="reader-toolbar"><strong>📖 وضع القراءة والتسجيل</strong><span id="readerCursorStatus" aria-live="polite">المؤشر عند بداية القراءة</span></div>
<div class="rec-actions"><button class="btn light" id="readerPrevAyah" type="button">السابق ←</button><button class="btn gold" id="readerNextAyah" type="button">التالي →</button><button class="btn light" id="readerFollowToggle" type="button" aria-pressed="true">متابعة المؤشر: مفعّلة</button><button class="btn light" id="readerFocusMode" type="button" aria-pressed="false">وضع المصحف الكبير</button><button class="btn light" id="readerBookmarkAdd" type="button">حفظ علامة مرجعية</button><button class="btn light" id="readerBookmarkOpen" type="button">علاماتي</button></div>
<p class="muted">حرّك المؤشر مع القراءة بزر «التالي» أو بالنقر على الآية. ينتقل التحديد تلقائيًا إلى موضع الآية في الصفحة المعروضة؛ لا يعتمد على تخمين آلي لكلمات التلاوة.</p>
</div><div id="mushafPageView" class="quran-verses" aria-live="polite"><p class="muted">لم يتم اختيار صفحة بعد.</p></div><div class="mushaf-page-nav" role="group" aria-label="تقليب صفحات المصحف"><button id="mushafFlipPrev" type="button" aria-label="الصفحة السابقة">❯ السابقة</button><label for="mushafPageNumber">رقم الصفحة</label><input id="mushafPageNumber" type="number" min="1" max="604" value="1" inputmode="numeric"><button id="mushafPageGo" type="button">اذهب</button><button id="mushafFlipNext" type="button" aria-label="الصفحة التالية">التالية ❮</button><span class="page-number-label" id="mushafPageLabel" aria-live="polite">صفحة ١ من ٦٠٤</span></div></div>
<div class="rec-actions"><button class="btn" id="loadSurah">عرض السورة</button><button class="btn light" id="downloadQuran">تحميل المصحف كاملًا للاستخدام دون إنترنت</button></div>
<div class="rec-progress"><div id="quranProgressBar"></div></div><p id="quranStatus" class="muted" aria-live="polite">سيتم تحميل السورة عند اختيارها، ويمكن حفظ السور على الجهاز للاستخدام دون اتصال.</p>
<div id="quranAttribution" class="muted">مصدر النص الحالي: AlQuran Cloud API — المعرّف quran-uthmani. توثيق API يشرح الإتاحة التقنية ولا يثبت وحده ترخيص إعادة توزيع النص أو مطابقته لطبعة محددة؛ لذلك يُعرض النص كما يصل من المصدر دون تعديل، وتبقى المطابقة المرجعية الشاملة بوابة اعتماد قبل وصفه بالمصحف المدقّق. <a href="https://alquran.cloud/api" target="_blank" rel="noopener">توثيق API</a> · <a href="https://tanzil.net/docs/text_license" target="_blank" rel="noopener">شروط نص Tanzil</a>. هذا عرض نصي حسب الصفحات وليس صورة طبق الأصل من طبعة مطبوعة. خلفية الكعبة: Farazbinyusuf / Wikimedia Commons، CC0. <a href="https://commons.wikimedia.org/wiki/File:Al-Kaaba_in_Mecca.jpg" target="_blank" rel="noopener">تفاصيل الصورة</a>.</div>
<div id="quranVerses" class="quran-verses" aria-live="polite"><p class="muted">اختر سورة لعرض آياتها بالتشكيل.</p></div>
<div class="rec-actions"><button class="btn light" id="hideQuranText">إخفاء النص</button><button class="btn light" id="showQuranText">إظهار النص</button><button class="btn gold" id="saveQuranPosition">حفظ موضع الحفظ</button></div>
<div class="sectionhead"><div><h3>مؤشر صوت القارئ المباشر</h3><div class="muted">تردد الصوت اللحظي، الطبقة التقريبية، واستقرار الإشارة.</div></div><span id="micState" class="badge">الميكروفون متوقف</span></div>
<div class="pitch-panel"><div class="pitch-top"><div><small>التردد الحالي</small><strong id="pitchHz">— Hz</strong></div><div><small>الطبقة التقريبية</small><strong id="pitchName">—</strong></div><div><small>شدة الإشارة</small><strong id="pitchLevel">—</strong></div></div>
<div class="pitch-meter"><div id="pitchMarker"></div></div><div class="pitch-scale"><span>منخفض</span><span>متوسط</span><span>مرتفع</span></div>
<canvas id="pitchCanvas" width="720" height="150" aria-label="منحنى تغير طبقة الصوت"></canvas>
<div class="pitch-top"><div><small>أقل تردد مرصود</small><strong id="pitchMin">—</strong></div><div><small>أعلى تردد مرصود</small><strong id="pitchMax">—</strong></div><div><small>جودة الإشارة</small><strong id="pitchQuality">بانتظار القراءة</strong></div></div></div>
<div class="card" id="recitationMixer" style="margin:12px 0">
<div class="sectionhead"><div><h3>🎚️ ميكسر الصوت المباشر</h3><div class="muted">تحكم في مستوى التسجيل ووضوحه أثناء القراءة. الإعدادات تطبق على الملف المسجل نفسه.</div></div><span class="badge" id="mixerState">جاهز</span></div>
<div class="rec-grid">
<div><label for="mixerGain">مستوى الصوت النهائي <b id="mixerGainValue">0 dB</b></label><input id="mixerGain" class="field" type="range" min="-9" max="9" step="0.5" value="0"></div>
<div><label for="mixerPresence">وضوح الصوت <b id="mixerPresenceValue">0 dB</b></label><input id="mixerPresence" class="field" type="range" min="-6" max="6" step="0.5" value="0"></div>
<div><label for="mixerCompression">ضغط ديناميكي <b id="mixerCompressionValue">3:1</b></label><input id="mixerCompression" class="field" type="range" min="1" max="6" step="0.5" value="3"></div>
<div><label for="mixerThreshold">عتبة الضغط <b id="mixerThresholdValue">-20 dB</b></label><input id="mixerThreshold" class="field" type="range" min="-36" max="-12" step="1" value="-20"></div>
</div>
<div class="rec-grid">
<div><label for="mixerLow">دفء الصوت (Low) <b id="mixerLowValue">0 dB</b></label><input id="mixerLow" class="field" type="range" min="-6" max="6" step="0.5" value="0"></div>
<div><label for="mixerAir">الهواء والنعومة (High) <b id="mixerAirValue">0 dB</b></label><input id="mixerAir" class="field" type="range" min="-6" max="6" step="0.5" value="0"></div>
<div><label for="mixerWindCut">خفض الهواء والوشش (High-pass) <b id="mixerWindCutValue">100 Hz</b></label><input id="mixerWindCut" class="field" type="range" min="60" max="180" step="5" value="100"></div>
<div><label for="mixerNoise">تقليل ضوضاء الميكروفون</label><select id="mixerNoise" class="field"><option value="browser" selected>تقليل الضوضاء من المتصفح</option><option value="off">إيقاف المعالجة التلقائية</option></select></div>
</div>
<div class="rec-actions"><button class="btn light" id="mixerReset" type="button">إعادة ضبط الميكسر</button><span class="muted" id="mixerAdvice" aria-live="polite">ابدأ بمستوى 0 dB، وارفع تدريجيًا إذا كان التسجيل منخفضًا.</span></div>
</div>
<div class="rec-actions"><button class="btn gold" id="startRecitation">● بدء التسجيل والتحليل</button><button class="btn" id="stopRecitation" disabled>إيقاف التسجيل</button><button class="btn light" id="downloadRecitation" disabled>حفظ التسجيل</button></div>
<audio id="recitationPlayback" class="audio" controls hidden></audio>
<div class="card" id="recitationMastering" style="margin:12px 0">
<div class="sectionhead"><div><h3>🎛️ إخراج المقطع النهائي</h3><div class="muted">قص الزوائد، توحيد مستوى الصوت، وتصدير ملف WAV بجودة مناسبة للمراجعة والأرشفة.</div></div><span class="badge" id="masteringState">بانتظار التسجيل</span></div>
<div class="rec-grid">
<div><label for="trimStart">بداية المقطع بالثواني</label><input id="trimStart" class="field" type="number" min="0" step="0.1" value="0"></div>
<div><label for="trimEnd">نهاية المقطع بالثواني</label><input id="trimEnd" class="field" type="number" min="0" step="0.1" placeholder="نهاية التسجيل"></div>
<div><label for="masterPeak">الذروة المستهدفة</label><select id="masterPeak" class="field"><option value="-1">-1 dBFS • قوي وآمن نسبيًا</option><option value="-2" selected>-2 dBFS • متوازن</option><option value="-3">-3 dBFS • مساحة أمان أكبر</option></select></div>
<div><label for="masterFormat">جودة WAV</label><select id="masterFormat" class="field"><option value="48000">48 kHz • جودة عالية</option><option value="44100">44.1 kHz • توافق واسع</option></select></div>
</div>
<div class="rec-actions"><button class="btn gold" id="exportMasterWav" disabled>إخراج WAV احترافي</button><button class="btn light" id="downloadOriginalRecitation" disabled>حفظ التسجيل الأصلي</button></div>
<p class="muted" id="masteringInfo" aria-live="polite">الأصل يظل محفوظًا كما سُجل؛ ملف WAV نسخة معالجة مستقلة. لا يتم تغيير طبقة القارئ أو تصحيح أحكام التلاوة آليًا.</p>
</div>
<div id="readerGuidance" class="notice" aria-live="polite">ابدأ التسجيل في مكان هادئ وعلى مسافة مناسبة من الميكروفون. سيعرض المؤشر طبقة الصوت فقط، وليس صحة التجويد.</div>

<div class="sectionhead"><div><h3>ملاحظات مراجعة الآيات</h3><div class="muted">علّم موضعًا تريد عرضه على معلّمك؛ لا يصدر النظام حكمًا آليًا.</div></div></div>
<div class="rec-grid"><select id="reviewType" class="field"><option value="مخرج حرف">مخرج حرف</option><option value="حركة أو تشكيل">حركة أو تشكيل</option><option value="مد">مد</option><option value="غنة">غنة</option><option value="وقف وابتداء">وقف وابتداء</option><option value="صفة حرف">صفة حرف</option><option value="أخرى">أخرى</option></select><input id="reviewNote" class="field" placeholder="ملاحظة اختيارية للمعلم"></div>
<div class="rec-actions"><button class="btn" id="addAyahReview">إضافة موضع للمراجعة</button><button class="btn light" id="showAyahReviews">عرض قائمة المراجعة</button></div><div id="ayahReviewList" class="muted"></div><div class="card" id="reviewScheduler" style="margin-top:12px"><h3>جدول المراجعة المتباعدة</h3><p class="muted">بعد مراجعة الموضع، اختر حالته ليقترح النظام موعدًا لاحقًا. هذا تنظيم للمذاكرة وليس تقييمًا آليًا للتلاوة.</p><p id="reviewQueueSummary" aria-live="polite">جارٍ تجهيز قائمة المراجعة…</p><div id="reviewQueue"></div></div>\n<div class="notice" style="margin-top:10px">لا نقوم بتغيير طبقة التلاوة تلقائيًا أو تطبيق Auto-Tune؛ فهذا قد يغيّر هيئة الأداء ويخفي مواضع تحتاج إلى تصحيح حقيقي. المؤشر يساعدك على ملاحظة مدى الصوت وثباته، أما مخارج الحروف والمدود والغنة والوقف فلا بد من تقييمها بنموذج متخصص ومراجعة معلّم متقن.</div>`;
host.prepend(box);
/* Put the printed-page reader first; keep secondary workflows available but folded away. */
(()=>{
 const original=[...box.children],byId=id=>box.querySelector('#'+id);
 const heading=original.find(el=>el.classList.contains('sectionhead'));
 const notice=original.find(el=>el.classList.contains('notice'));
 const progress=byId('maqamDailyProgress');
 const pageReader=original.find(el=>el.classList.contains('mushaf-pages'));
 const surahSelect=original.find(el=>el.querySelector?.('#recSurah'));
 const quranVerses=byId('quranVerses');
 const pitchIndex=original.findIndex(el=>el.querySelector?.('#micState')||el.querySelector?.('#pitchHz'));
 if(!heading||!pageReader)return;
 const fold=(title,description)=>{
  const d=document.createElement('details');d.className='maqam-reader-fold';
  const summary=document.createElement('summary');summary.textContent=title;d.appendChild(summary);
  if(description){const p=document.createElement('p');p.className='muted';p.textContent=description;d.appendChild(p)}
  return d;
 };
 const progressFold=fold('سجل الحفظ والإنجاز','افتحه عند تسجيل دقائق الحفظ أو مراجعة تقدمك.');
 if(progress)progressFold.appendChild(progress);
 const surahFold=fold('قراءة السورة كاملة','افتح هذا القسم لعرض السورة كاملة بالتشكيل مع التنقل بين الآيات.');
 if(quranVerses)surahFold.appendChild(quranVerses);
 const surahPicker=document.createElement('div');surahPicker.className='mushaf-surah-picker';
 const pickerGrid=surahSelect;if(pickerGrid){const labels=pickerGrid.querySelectorAll('label');if(labels[0])labels[0].textContent='فهرس السور الـ١١٤';surahPicker.appendChild(pickerGrid)}
  const surahLoadButton=byId('loadSurah');if(surahLoadButton){const loadRow=surahLoadButton.closest('.rec-actions');if(loadRow)surahPicker.appendChild(loadRow)}
 for(const id of ['hideQuranText','showQuranText','saveQuranPosition']){
  const button=byId(id);if(button){const row=button.closest('.rec-actions');if(row&&!surahFold.contains(row))surahFold.appendChild(row)}
 }
 const reviewFold=fold('مراجعة الآيات وملاحظات المعلّم','أضف موضعًا يحتاج إلى مراجعة، وحدد نوع الملاحظة ثم اعرضها على معلمك.');
 reviewFold.classList.add('maqam-review-fold');
 const reviewIds=['reviewType','reviewNote','addAyahReview','showAyahReviews','ayahReviewList','reviewScheduler'];
 const reviewNodes=original.filter(el=>el!==heading&&(
  reviewIds.some(id=>el.id===id||el.querySelector?.('#'+id))
  ||(el.classList.contains('sectionhead')&&el.textContent.includes('ملاحظات مراجعة الآيات'))
  ||(el.classList.contains('notice')&&el.textContent.includes('لا نقوم بتغيير طبقة التلاوة'))
 ));
 reviewNodes.forEach(el=>reviewFold.appendChild(el));
 const pageExtras=fold('خيارات المصحف والتحميل','أدوات إضافية للبحث والتحميل وحفظ الموضع.');
 const excluded=new Set([heading,notice,progress,pageReader,surahSelect,quranVerses,...reviewNodes]);
 if(pitchIndex>=0)for(const el of original.slice(pitchIndex))excluded.add(el);
 for(const el of original){if(!excluded.has(el)&&el.parentElement===box)pageExtras.appendChild(el)}
 const tail=fold('التسجيل ومؤشرات الصوت','أدوات الميكروفون والتسجيل والتحليل تظهر عند الطلب فقط.');
 if(pitchIndex>=0)for(const el of original.slice(pitchIndex))if(el.parentElement===box)tail.appendChild(el);
 const disclaimer=fold('تنبيهات ومعلومات المصدر','معلومات المصدر وإرشادات الاستخدام.');
 if(notice)disclaimer.appendChild(notice);
 /* Keep only page-turn controls and the Quran text in the first viewport. */
 const pageView=byId('mushafPageView'),pageNav=box.querySelector('.mushaf-page-nav');
 const pageTools=fold('البحث وأدوات القراءة','ابحث داخل الآيات أو استخدم خيارات المتابعة وإخفاء النص.');
 pageTools.open=false;
 if(pageReader){
  const pageHeading=[...pageReader.children].find(el=>el.classList.contains('sectionhead'));
  const pageControls=pageReader.querySelector('#mushafPage')?.closest('.rec-grid');
  const movable=[...pageReader.children].filter(el=>el!==pageView&&el!==pageNav&&el!==pageHeading&&el!==pageControls);
  movable.forEach(el=>pageTools.appendChild(el));
  if(pageNav&&pageView)pageReader.replaceChildren(...[pageHeading,pageControls,pageNav,pageView,pageTools].filter(Boolean));
 }
 const bookmarkFold=fold("علاماتي المرجعية","مواضع تحفظها يدويًا على هذا الجهاز لتعود إليها بسهولة.");bookmarkFold.id="maqamMushafBookmarks";const bookmarkSave=document.createElement("button");bookmarkSave.id="maqamSaveBookmark";bookmarkSave.type="button";bookmarkSave.className="btn gold";bookmarkSave.textContent="حفظ الموضع الحالي كعلامة";const bookmarkList=document.createElement("div");bookmarkList.id="maqamMushafBookmarksList";bookmarkFold.append(bookmarkSave,bookmarkList);
 box.replaceChildren(heading,surahPicker,pageReader,bookmarkFold,surahFold,reviewFold,progressFold,pageExtras,tail,disclaimer);
})();
const style=document.createElement('style');style.textContent=`
#recitationStudio .rec-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
#recitationStudio .rec-reader-tools{background:#fffdf5;border:1px solid #cdb77f;border-radius:14px;padding:12px;margin:12px 0;color:#243b32}
#recitationStudio .reader-toolbar{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
#recitationStudio .reader-toolbar strong{color:#76591f}
#recitationStudio .ayah.reader-current{background:#f3d98f!important;outline:2px solid #a77a24;box-shadow:0 0 0 4px #e8d6a566}
#recitationStudio .quran-verses.reader-focus{max-height:76vh;min-height:60vh;padding:28px 22px;line-height:2.9}
#recitationStudio .quran-verses.reader-focus .ayah{font-size:clamp(1.8rem,4vw,2.45rem);line-height:2.9}
#recitationStudio #mushafPageView{max-height:76vh;min-height:60vh;overflow-y:auto;scroll-behavior:smooth}
#recitationStudio #mushafPageView .ayah{line-height:2.9}
#recitationStudio #recitationMixer{border:1px solid var(--line);background:var(--card,#fff)}
#recitationStudio #recitationMixer input[type=range]{width:100%;accent-color:#98732e;min-height:30px}
#recitationStudio #recitationMixer label b{float:left;color:#98732e;font-variant-numeric:tabular-nums}
#recitationStudio #mixerAdvice{font-size:.82rem}

#recitationStudio #maqamDailyProgress .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}
#recitationStudio #maqamDailyProgress .stat{padding:10px;border:1px solid var(--line);border-radius:12px;text-align:center}
#recitationStudio #maqamDailyProgress .stat strong{display:block;font-size:1.15rem;color:#98732e}
#recitationStudio #dailyProgressHistory .lessonrow{display:flex;justify-content:space-between;gap:8px;padding:8px 0;border-bottom:1px solid var(--line)}
#recitationStudio #dailyProgressHistory small{display:block}

#recitationStudio .rec-actions{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}
#recitationStudio #maqamSaveBookmark{margin:10px 0}
#recitationStudio .maqam-bookmark-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px;border-bottom:1px solid #d5c394}
#recitationStudio .maqam-bookmark-copy{display:flex;min-width:0;flex-direction:column;gap:3px}
#recitationStudio .maqam-bookmark-copy strong{color:#5c4720}
#recitationStudio .maqam-bookmark-copy small{color:#776b54}
#recitationStudio .maqam-bookmark-row .rec-actions{margin:0}
@media(max-width:520px){#recitationStudio .maqam-bookmark-row{align-items:flex-start;flex-direction:column}#recitationStudio .maqam-bookmark-row .rec-actions{width:100%}#recitationStudio .maqam-bookmark-row .btn{flex:1}}
#recitationStudio .rec-progress{height:9px;background:#e8e4d8;border-radius:20px;overflow:hidden}
#recitationStudio .rec-progress div{height:100%;width:0;background:#236b54;transition:width .2s}
#recitationStudio .mushaf-pages{background:linear-gradient(145deg,#fffdf5,#f3ead4);border:1px solid #d7c49a;border-radius:18px;padding:14px;box-shadow:inset 0 0 0 4px #fff9e8,inset 0 0 0 5px #d9c89f}
#recitationStudio .quran-verses{max-height:620px;overflow:auto;padding:22px 18px;margin:14px 0;border:1px solid #d8c89f;border-radius:14px;background:radial-gradient(ellipse at center,#fffef8 0%,#fff9e9 72%,#f4ebd5 100%);box-shadow:inset 0 0 0 5px #ffffffaa,inset 0 0 0 6px #e4d6b8}
#recitationStudio .ayah{display:inline;line-height:2.65;font-family:"Amiri Quran","Amiri","Noto Naskh Arabic",serif;font-size:clamp(1.45rem,2.8vw,1.9rem);font-weight:500;color:#183d31;cursor:pointer;border-radius:8px;padding:3px;letter-spacing:.01em}
#recitationStudio .ayah-mark{font:.85rem Tahoma,Arial;color:#967333;white-space:nowrap;margin:0 5px}
#recitationStudio .quran-verses:focus-within{outline:2px solid #b38a3d;outline-offset:2px}
#recitationStudio .ayah.active{background:#f5e8c8;outline:1px solid #c7a35d}
#recitationStudio .ayah-mark{font:.8rem Tahoma,Arial;color:#9a7737;white-space:nowrap;margin:0 4px}
#recitationStudio .pitch-panel{background:#103d32;color:#fff;border-radius:16px;padding:14px}
#recitationStudio .pitch-top{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center}
#recitationStudio .pitch-top small{display:block;color:#d6e3d9;font-size:.72rem}
#recitationStudio .pitch-top strong{display:block;color:#f0d69b;font-size:1.1rem}
#recitationStudio .pitch-meter{height:14px;background:#ffffff24;border-radius:30px;position:relative;margin:18px 3px 4px;overflow:visible}
#recitationStudio #pitchMarker{position:absolute;top:-5px;left:0;width:5px;height:24px;border-radius:5px;background:#f0d69b;transition:left .08s}
#recitationStudio .pitch-scale{display:flex;justify-content:space-between;color:#d6e3d9;font-size:.7rem}
#recitationStudio canvas{width:100%;height:110px;display:block;margin-top:10px;background:#ffffff0d;border-radius:10px}
@media(max-width:600px){#recitationStudio .rec-grid{grid-template-columns:1fr}#recitationStudio .ayah{font-size:1.35rem}#recitationStudio .pitch-top strong{font-size:.95rem}}
`;document.head.appendChild(style);
const $=s=>box.querySelector(s),API='https://api.alquran.cloud/v1',API_MIRRORS=['https://alquran.api.islamic.network/v1'],DB='maqam-quran-cache-v1',STORE='surahs';
function esc(v){return String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
const PROGRESS_KEY='maqamDailyProgress_v1';
const localDay=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function readProgress(){try{const v=JSON.parse(localStorage.getItem(PROGRESS_KEY)||'{"goal":20,"days":{}}');if(!v.days||typeof v.days!=='object')v.days={};return v}catch(e){return {goal:20,days:{}}}}
function renderProgress(){
 const p=readProgress(),today=localDay(),entry=p.days[today]||{minutes:0,ayahs:0,pages:0};
 $('#progressTodayLabel').textContent=today;$('#progressGoal').value=p.goal||20;
 $('#dailyProgressBar').style.width=Math.min(100,entry.minutes/Math.max(1,p.goal||20)*100)+'%';
 $('#dailyProgressSummary').textContent='إنجاز اليوم: '+entry.minutes+' دقيقة من '+(p.goal||20)+' دقيقة ('+Math.round(entry.minutes/Math.max(1,p.goal||20)*100)+'%) — '+entry.ayahs+' آية — '+entry.pages+' صفحة.';
 const days=Object.keys(p.days).sort(),total=days.reduce((a,k)=>({minutes:a.minutes+(p.days[k].minutes||0),ayahs:a.ayahs+(p.days[k].ayahs||0),pages:a.pages+(p.days[k].pages||0)}),{minutes:0,ayahs:0,pages:0});
 let streak=0;for(let offset=0;offset<365;offset++){const d=new Date();d.setDate(d.getDate()-offset);const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if((p.days[k]?.minutes||0)>0)streak++;else if(offset>0)break}
 $('#dailyProgressStats').innerHTML='<div class="stat"><strong>'+total.minutes+'</strong><small>إجمالي الدقائق</small></div><div class="stat"><strong>'+total.ayahs+'</strong><small>الآيات المسجلة</small></div><div class="stat"><strong>'+streak+'</strong><small>أيام متتالية</small></div>';
 $('#dailyProgressHistory').innerHTML=days.length?'<b>آخر الأيام المسجلة</b>'+days.slice(-7).reverse().map(k=>'<div class="lessonrow"><span>'+k+'</span><span>'+p.days[k].minutes+' د • '+p.days[k].ayahs+' آية • '+p.days[k].pages+' صفحة</span></div>').join(''):'لا يوجد سجل بعد. ابدأ بتسجيل أول جلسة تعلم.';
}
$('#saveDailyProgress').onclick=()=>{const p=readProgress(),day=localDay(),minutes=Number($('#progressMinutes').value),ayahs=Number($('#progressAyahs').value),pages=Number($('#progressPages').value),goal=Number($('#progressGoal').value);if(![minutes,ayahs,pages,goal].every(Number.isFinite)||minutes<0||minutes>1440||ayahs<0||ayahs>286||pages<0||pages>604||goal<1||goal>1440){$('#dailyProgressSummary').textContent='راجع القيم: الدقائق 0–1440، الآيات 0–286، الصفحات 0–604، والهدف 1–1440.';return}p.goal=goal;p.days[day]={minutes:(p.days[day]?.minutes||0)+minutes,ayahs:(p.days[day]?.ayahs||0)+ayahs,pages:(p.days[day]?.pages||0)+pages,updatedAt:new Date().toISOString()};localStorage.setItem(PROGRESS_KEY,JSON.stringify(p));renderProgress();$('#dailyProgressSummary').textContent='تم حفظ إنجازك اليوم على هذا الجهاز.'};
$('#exportDailyProgress').onclick=()=>{const blob=new Blob([JSON.stringify(readProgress(),null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='maqam-daily-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
renderProgress();
const BACKUP_KEYS=['maqamAcademy_v2','maqamDailyProgress_v1','maqamAyahReview_v1','maqamQuranPosition','maqamMushafPosition','maqamMushafBookmarks_v1','maqamSurahIndex'];
function downloadJsonFile(name,data){const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1200)}
$('#exportAcademyBackup').onclick=()=>{const data={};BACKUP_KEYS.forEach(k=>{const v=localStorage.getItem(k);if(v!==null)data[k]=v});downloadJsonFile('maqam-academy-backup-'+localDay()+'.json',{format:'maqam-academy-backup',version:1,exportedAt:new Date().toISOString(),data})};
$('#importAcademyBackup').onclick=()=>$('#academyBackupFile').click();
$('#academyBackupFile').onchange=async e=>{const file=e.target.files?.[0];if(!file)return;try{if(file.size>2*1024*1024)throw Error('حجم النسخة أكبر من الحد المسموح (2 ميجابايت).');const backup=JSON.parse(await file.text());if(backup.format!=='maqam-academy-backup'||backup.version!==1||!backup.data||typeof backup.data!=='object')throw Error('ملف النسخة الاحتياطية غير صالح أو غير مدعوم.');const entries=Object.entries(backup.data).filter(([k])=>BACKUP_KEYS.includes(k));if(!entries.length)throw Error('لا توجد بيانات أكاديمية معروفة داخل الملف.');for(const [k,v] of entries){if(typeof v!=='string')throw Error('تنسيق بيانات النسخة غير صالح.');JSON.parse(v)}if(!confirm('سيتم استبدال بيانات التقدم والمراجعة الموجودة على هذا الجهاز بالبيانات الموجودة في النسخة. هل تريد المتابعة؟'))return;entries.forEach(([k,v])=>localStorage.setItem(k,v));alert('تمت استعادة بيانات الأكاديمية. ستُعاد الصفحة لعرض التقدم المستعاد.');location.reload()}catch(err){alert('تعذر استعادة النسخة: '+err.message)}finally{e.target.value=''}};
let mixerNodes=null;let db=null,allSurahs=[],currentData=null;const memorySurahs=new Map(),memoryPages=new Map();let selectedAyah=1,selectedReviewSurahName=null,hideText=false,hideMushafText=false,stream=null,recorder=null,chunks=[],audioCtx=null,analyser=null,raf=0,blobUrl=null,originalBlob=null,pitchValues=[],minHz=Infinity,maxHz=0,startedAt=0;
function openDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open(DB,2);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(STORE))req.result.createObjectStore(STORE,{keyPath:'number'});if(!req.result.objectStoreNames.contains('pages'))req.result.createObjectStore('pages',{keyPath:'number'})};req.onsuccess=()=>{db=req.result;resolve(db)};req.onerror=()=>reject(req.error)})}
function dbGet(n){if(!db)return Promise.resolve(memorySurahs.get(Number(n))||null);return new Promise((resolve,reject)=>{const r=db.transaction(STORE).objectStore(STORE).get(n);r.onsuccess=()=>resolve(r.result||null);r.onerror=()=>reject(r.error)})}
function dbPut(v){if(!db){memorySurahs.set(Number(v.number),v);return Promise.resolve()}return new Promise((resolve,reject)=>{const t=db.transaction(STORE,'readwrite');t.objectStore(STORE).put(v);t.oncomplete=()=>resolve();t.onerror=()=>reject(t.error)})}
function dbGetPage(n){if(!db)return Promise.resolve(memoryPages.get(Number(n))||null);return new Promise((resolve,reject)=>{const r=db.transaction('pages').objectStore('pages').get(n);r.onsuccess=()=>resolve(r.result||null);r.onerror=()=>reject(r.error)})}
function dbPutPage(v){if(!db){memoryPages.set(Number(v.number),v);return Promise.resolve()}return new Promise((resolve,reject)=>{const t=db.transaction('pages','readwrite');t.objectStore('pages').put(v);t.oncomplete=()=>resolve();t.onerror=()=>reject(t.error)})}
let pageCurrentAyahs=[];async function loadMushafPage(){
 const n=Math.max(1,Math.min(604,Number($('#mushafPage').value)||1));
 $('#mushafPageStatus').textContent='جارٍ تحميل الصفحة '+n+'…';
 try{
  let d=await dbGetPage(n);
  if(!d){d=await getJson(API+'/page/'+n+'/quran-uthmani');await dbPutPage(d)}
  const view=$('#mushafPageView');view.replaceChildren();
  const ayahs=d.ayahs||[];pageCurrentAyahs=ayahs;
  if(!ayahs.length)throw Error('لا توجد آيات في بيانات الصفحة');
  let currentSurah=0,flow=null;
  const surahName=a=>a.surah?.name||FALLBACK_SURAH_NAMES[(Number(a.surah?.number)||1)-1]||'سورة';
  const addSurahHeading=a=>{
   const surahNo=Number(a.surah?.number)||1;
   const header=document.createElement('header');header.className='mushaf-surah-heading';
   const ornament=document.createElement('span');ornament.className='mushaf-surah-ornament';ornament.setAttribute('aria-hidden','true');ornament.textContent='۞';
   const title=document.createElement('strong');title.textContent='سُورَةُ '+surahName(a);
   const meta=document.createElement('small');meta.textContent=(a.surah?.revelationType==='Meccan'?'مكيّة':a.surah?.revelationType==='Medinan'?'مدنيّة':'')+' • '+(Number(a.surah?.numberOfAyahs)||'')+' آية';
   header.append(ornament,title,meta);view.appendChild(header);
   if(Number(a.numberInSurah)===1&&surahNo!==1&&surahNo!==9){
    const basmala=document.createElement('div');basmala.className='mushaf-basmala';basmala.lang='ar';basmala.textContent='بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ';view.appendChild(basmala);
   }
   flow=document.createElement('p');flow.className='mushaf-ayah-flow';flow.setAttribute('dir','rtl');view.appendChild(flow);
  };
  ayahs.forEach(a=>{
   const surahNo=Number(a.surah?.number)||1;
   if(surahNo!==currentSurah){currentSurah=surahNo;addSurahHeading(a)}
   const line=document.createElement('span');line.className='ayah';line.dataset.ayah=String(a.numberInSurah);line.dataset.surah=String(surahNo);line.dataset.globalAyah=String(a.number||'');line.tabIndex=0;line.setAttribute('role','button');line.setAttribute('aria-label','سورة '+surahName(a)+'، الآية '+a.numberInSurah);line.textContent=a.text;line.title='اضغط لتحديد موضع الحفظ والمراجعة';
   const mark=document.createElement('span');mark.className='mushaf-ayah-marker';mark.setAttribute('aria-hidden','true');mark.textContent=' ۞'+toArabicDigits(Number(a.numberInSurah)||0)+' ';
   const selectAyah=()=>{
    const pos={page:n,surah:surahNo,ayah:Number(a.numberInSurah)||1,surahName:surahName(a),juz:Number(a.juz)||null};
    selectedReviewSurahName=pos.surahName;selectedAyah=pos.ayah;readerPosition={page:n,surah:surahNo,ayah:pos.ayah,juz:pos.juz};
    $('#recSurah').value=String(surahNo);$('#recAyah').value=String(pos.ayah);
    localStorage.setItem('maqamMushafPosition',JSON.stringify(pos));
    view.querySelectorAll('.ayah.selected').forEach(el=>el.classList.remove('selected'));line.classList.add('selected');
    $('#mushafPageStatus').textContent='موضعك: سورة '+pos.surahName+' — الآية '+pos.ayah+' — الصفحة '+n+'.';
    updateReaderCursor();
   };
   line.addEventListener('click',selectAyah);line.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectAyah()}});
   flow.append(line,mark,document.createTextNode(' '));
  });
  const footer=document.createElement('footer');footer.className='mushaf-page-footer';footer.innerHTML='<span>القرآن الكريم • رواية حفص عن عاصم</span><b>'+toArabicDigits(n)+'</b><span>أكاديمية مقام</span>';view.appendChild(footer);
  const previous=JSON.parse(localStorage.getItem('maqamMushafPosition')||'{}');
  localStorage.setItem('maqamMushafPosition',JSON.stringify({...previous,page:n}));
  applyMushafVisibility();
  $('#mushafPageNumber').value=String(n);$('#mushafPageLabel').textContent='صفحة '+toArabicDigits(n)+' من ٦٠٤';
  $('#mushafFlipPrev').disabled=n<=1;$('#mushafFlipNext').disabled=n>=604;
  $('#mushafPageStatus').textContent='الصفحة '+toArabicDigits(n)+' — '+ayahs.length+' آية — '+[...new Set(ayahs.map(a=>surahName(a)))].join('، ');
  view.classList.remove('page-turn-next');void view.offsetWidth;view.classList.add('page-turn-next');
  const saved=JSON.parse(localStorage.getItem('maqamMushafPosition')||'{}');
  readerPosition={page:n,surah:Number(saved.surah)||Number(ayahs[0]?.surah?.number)||1,ayah:Number(saved.ayah)||Number(ayahs[0]?.numberInSurah)||1,juz:Number(saved.juz)||Number(ayahs[0]?.juz)||null};
  $("#mushafJuz").value=String(readerPosition.juz||"");
  const current=view.querySelector('.ayah[data-surah="'+readerPosition.surah+'"][data-ayah="'+readerPosition.ayah+'"]');if(current)current.classList.add('selected');
  updateReaderCursor();
 }catch(e){$('#mushafPageStatus').textContent='تعذر تحميل الصفحة: '+e.message}
}
function toArabicDigits(value){return String(value).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[Number(d)])}


async function searchQuran(){const input=$('#mushafSearchInput'),q=input.value.trim(),out=$('#mushafSearchResults');if(q.length<2){out.textContent='اكتب حرفين على الأقل للبحث.';return}out.textContent='جارٍ البحث في نص المصحف…';$('#mushafSearchBtn').disabled=true;try{const d=await getJson(API+'/search/'+encodeURIComponent(q)+'/all/quran-uthmani'),matches=d.matches||[];if(!matches.length){out.textContent='لم نعثر على نتائج مطابقة.';return}out.innerHTML='<div class="notice">نتائج البحث: '+matches.length+' موضعًا. البحث يحتاج اتصالًا بالإنترنت.</div>'+matches.slice(0,30).map((m,i)=>'<button type="button" class="choice" data-result="'+i+'"><b>'+esc(m.surah?.name||'السورة')+' — الآية '+Number(m.numberInSurah||0)+'</b><br>'+esc(m.text||'')+'</button>').join('');out.querySelectorAll('[data-result]').forEach(b=>b.onclick=async()=>{const m=matches[Number(b.dataset.result)];if(!m)return;$('#recSurah').value=Number(m.surah?.number)||1;await loadSurah();goAyah(Number(m.numberInSurah)||1);$('#quranStatus').textContent='تم فتح موضع نتيجة البحث في السورة '+(m.surah?.name||'')+' — الآية '+Number(m.numberInSurah||0)+'.'});}catch(e){out.textContent='تعذر البحث: '+e.message+'. تحقق من الاتصال ثم أعد المحاولة.'}finally{$('#mushafSearchBtn').disabled=false}}

async function getJson(url){const bases=[API,...API_MIRRORS];let lastError=null;for(const base of bases){const target=url.startsWith(API)?base+url.slice(API.length):url;try{const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);const res=await fetch(target,{signal:controller.signal,headers:{Accept:'application/json'}});clearTimeout(timer);if(!res.ok)throw Error('HTTP '+res.status);const json=await res.json();if(json.code!==200||!json.data)throw Error('استجابة مصدر المصحف غير مكتملة');return json.data}catch(error){lastError=error}}throw Error('تعذر الوصول إلى مصدر المصحف الأساسي والاحتياطي. '+(lastError?.message||'تحقق من الاتصال'))}
const FALLBACK_SURAH_NAMES='الفاتحة|البقرة|آل عمران|النساء|المائدة|الأنعام|الأعراف|الأنفال|التوبة|يونس|هود|يوسف|الرعد|إبراهيم|الحجر|النحل|الإسراء|الكهف|مريم|طه|الأنبياء|الحج|المؤمنون|النور|الفرقان|الشعراء|النمل|القصص|العنكبوت|الروم|لقمان|السجدة|الأحزاب|سبأ|فاطر|يس|الصافات|ص|الزمر|غافر|فصلت|الشورى|الزخرف|الدخان|الجاثية|الأحقاف|محمد|الفتح|الحجرات|ق|الذاريات|الطور|النجم|القمر|الرحمن|الواقعة|الحديد|المجادلة|الحشر|الممتحنة|الصف|الجمعة|المنافقون|التغابن|الطلاق|التحريم|الملك|القلم|الحاقة|المعارج|نوح|الجن|المزمل|المدثر|القيامة|الإنسان|المرسلات|النبأ|النازعات|عبس|التكوير|الانفطار|المطففين|الانشقاق|البروج|الطارق|الأعلى|الغاشية|الفجر|البلد|الشمس|الليل|الضحى|الشرح|التين|العلق|القدر|البينة|الزلزلة|العاديات|القارعة|التكاثر|العصر|الهمزة|الفيل|قريش|الماعون|الكوثر|الكافرون|النصر|المسد|الإخلاص|الفلق|الناس'.split('|');
function renderSurahIndex(){const host=$('#surahIndexGrid'),search=$('#surahIndexSearch');if(!host||!search)return;const draw=()=>{const term=search.value.trim().toLocaleLowerCase('ar');const list=allSurahs.filter(s=>!term||String(s.number)===term||String(s.name||'').toLocaleLowerCase('ar').includes(term));host.innerHTML=list.map(s=>'<button type="button" class="surah-index-item" data-surah="'+Number(s.number)+'"><span class="surah-index-number">'+Number(s.number)+'</span><span class="surah-index-name">'+esc(s.name)+'</span><small>'+Number(s.numberOfAyahs||0)+' آية</small></button>').join('')||'<p class="muted">لا توجد سورة بهذا الاسم.</p>';host.querySelectorAll('[data-surah]').forEach(b=>b.addEventListener('click',async()=>{$('#recSurah').value=b.dataset.surah;$('#recAyah').value='1';await loadSurah();host.querySelectorAll('.surah-index-item').forEach(x=>x.classList.toggle('active',x===b));$('#quranVerses').scrollIntoView({behavior:'smooth',block:'start'})}))};search.addEventListener('input',draw);draw()}
async function init(){const sel=$('#recSurah');try{try{await openDB()}catch(dbError){db=null}try{allSurahs=await getJson(API+'/surah');localStorage.setItem('maqamSurahIndex',JSON.stringify(allSurahs))}catch(netErr){try{allSurahs=JSON.parse(localStorage.getItem('maqamSurahIndex')||'[]')}catch(parseError){allSurahs=[]}if(!Array.isArray(allSurahs)||allSurahs.length!==114)allSurahs=FALLBACK_SURAH_NAMES.map((name,i)=>({number:i+1,name,numberOfAyahs:0}))}sel.innerHTML=allSurahs.map(s=>'<option value="'+Number(s.number)+'">'+Number(s.number)+' - '+esc(s.name)+(Number(s.numberOfAyahs)>0?' ('+Number(s.numberOfAyahs)+' آية)':'')+'</option>').join('');
renderSurahIndex();const saved=JSON.parse(localStorage.getItem('maqamQuranPosition')||'null');if(saved){sel.value=String(saved.surah||1);$('#recAyah').value=saved.ayah||1}await loadSurah();const mushafSaved=JSON.parse(localStorage.getItem('maqamMushafPosition')||'null');if(mushafSaved?.page){$('#mushafPage').value=Math.max(1,Math.min(604,Number(mushafSaved.page)||1));await loadMushafPage()}else{$('#mushafPage').value='1';await loadMushafPage()}}catch(e){$('#quranStatus').textContent='تعذر تجهيز المصحف: '+e.message+' — اختر السورة مجددًا بعد التأكد من الاتصال.'}}
let surahLoadToken=0;async function loadSurah(){const token=++surahLoadToken;selectedReviewSurahName=null;currentData=null;const n=Number($('#recSurah').value)||1;$('#quranStatus').textContent='جارٍ تحميل السورة…';$('#quranVerses').textContent='جارٍ تجهيز الآيات بالتشكيل…';try{let d=await dbGet(n);if(!d){d=await getJson(API+'/surah/'+n+'/quran-uthmani');await dbPut(d)}if(token!==surahLoadToken)return;if(!d?.ayahs?.length)throw Error('لم يرجع مصدر المصحف آيات لهذه السورة.');currentData=d;renderVerses();$('#quranStatus').textContent='تم عرض '+d.name+' — '+d.ayahs.length+' آية. اضغط على أي آية لتحديد موضع الحفظ.'}catch(e){if(token!==surahLoadToken)return;$('#quranVerses').textContent='تعذر عرض السورة. أعد المحاولة بعد التأكد من الاتصال.';$('#quranStatus').textContent=e.message}}
function renderVerses(){if(!currentData)return;const wrap=$('#quranVerses');wrap.innerHTML='';currentData.ayahs.forEach(a=>{const span=document.createElement('span');span.className='ayah';span.dataset.ayah=a.numberInSurah;span.dataset.surah=String(Number($('#recSurah').value)||1);span.textContent=a.text;span.addEventListener('click',()=>{selectedAyah=a.numberInSurah;readerPosition={page:Number($('#mushafPage').value)||1,surah:Number($('#recSurah').value)||1,ayah:selectedAyah};$('#recAyah').value=selectedAyah;updateReaderCursor();box.querySelectorAll('.ayah').forEach(x=>x.classList.toggle('active',x===span));$('#readerGuidance').textContent='تم تحديد الآية '+selectedAyah+'. اقرأها من المصحف المعروض، ثم راجع أداءك مع معلّمك.'});wrap.appendChild(span);const mark=document.createElement('span');mark.className='ayah-mark';mark.textContent='۞ '+a.numberInSurah+' ';wrap.appendChild(mark)});goAyah(Number($('#recAyah').value)||1);applyVisibility()}
function goAyah(n){selectedAyah=Math.max(1,Math.min(n,currentData?.ayahs?.length||1));$('#recAyah').value=selectedAyah;readerPosition={...readerPosition,surah:Number($('#recSurah').value)||1,ayah:selectedAyah};const el=box.querySelector('.ayah[data-ayah="'+selectedAyah+'"]');if(el){box.querySelectorAll('.ayah').forEach(x=>x.classList.toggle('active',x===el));el.scrollIntoView({block:'center',behavior:'smooth'})}}
function applyVisibility(){$('#quranVerses').style.filter=hideText?'blur(8px)':'none';$('#quranVerses').style.userSelect=hideText?'none':'auto'}
let readerFollow=true,readerFocus=false,readerPosition={page:1,surah:1,ayah:1};
function updateReaderCursor(){
 const n=Number($('#mushafPage').value)||readerPosition.page||1;
 const pageLines=[...$('#mushafPageView').querySelectorAll('.ayah')];
 const surahLines=[...$('#quranVerses').querySelectorAll('.ayah')];
 [...pageLines,...surahLines].forEach(el=>el.classList.remove('reader-current'));
 let found=pageLines.find(el=>Number(el.dataset.ayah)===readerPosition.ayah&&Number(el.dataset.surah)===readerPosition.surah);
 if(!found)found=surahLines.find(el=>Number(el.dataset.ayah)===readerPosition.ayah);
 if(found){found.classList.add('reader-current');if(readerFollow)found.scrollIntoView({block:'center',behavior:'smooth'})}
 $('#readerCursorStatus').textContent='السورة '+readerPosition.surah+' • الآية '+readerPosition.ayah+' • '+(found?'المؤشر ظاهر':'انتقل إلى السورة أو الصفحة المطابقة');
}
function moveReader(delta){
 const source=pageCurrentAyahs?.length?pageCurrentAyahs:currentData?.ayahs||[];
 if(!source.length){$('#readerCursorStatus').textContent='حمّل صفحة المصحف أولًا.';return}
 let idx=source.findIndex(a=>Number(a.numberInSurah)===readerPosition.ayah&&Number(a.surah?.number||readerPosition.surah)===readerPosition.surah);
 if(idx<0)idx=0;idx=Math.max(0,Math.min(source.length-1,idx+delta));
 const a=source[idx];readerPosition={page:Number($('#mushafPage').value)||1,surah:Number(a.surah?.number)||readerPosition.surah,ayah:Number(a.numberInSurah)||1,juz:Number(a.juz)||null};
 selectedReviewSurahName=a.surah?.name||selectedReviewSurahName;selectedAyah=readerPosition.ayah;
 $('#recAyah').value=selectedAyah; if(a.surah?.number)$('#recSurah').value=a.surah.number;
 updateReaderCursor();
}
$('#readerPrevAyah').addEventListener('click',()=>moveReader(-1));
$('#readerNextAyah').addEventListener('click',()=>moveReader(1));
function readMushafBookmarks(){try{const value=JSON.parse(localStorage.getItem('maqamMushafBookmarks_v1')||'[]');return Array.isArray(value)?value.filter(x=>x&&typeof x==='object'):[]}catch(_){return []}}
function renderMushafBookmarks(){
 const list=$('#maqamMushafBookmarksList');if(!list)return;
 const items=readMushafBookmarks();list.replaceChildren();
 if(!items.length){const empty=document.createElement('p');empty.className='muted';empty.textContent='لم تحفظ علامات بعد. حدّد آية من الصفحة ثم اضغط «حفظ علامة مرجعية».';list.appendChild(empty);return}
 items.forEach((item,index)=>{
  const row=document.createElement('article');row.className='lessonrow maqam-bookmark-row';
  const copy=document.createElement('div');copy.className='maqam-bookmark-copy';
  const title=document.createElement('strong');title.textContent=(item.surahName||('السورة '+(item.surah||'')))+' — الآية '+(Number(item.ayah)||'—');
  const meta=document.createElement('small');meta.textContent='الصفحة '+(Number(item.page)||'—')+' • الجزء '+(Number(item.juz)||'غير محدد');
  copy.append(title,meta);
  const actions=document.createElement('div');actions.className='rec-actions';
  const open=document.createElement('button');open.type='button';open.className='btn gold';open.textContent='فتح الموضع';open.dataset.bookmarkOpen=String(index);
  const remove=document.createElement('button');remove.type='button';remove.className='btn light';remove.textContent='حذف';remove.dataset.bookmarkRemove=String(index);
  actions.append(open,remove);row.append(copy,actions);list.appendChild(row);
 });
}
function addMushafBookmark(){
 const visible=$('#mushafPageView').querySelector('.ayah.selected')||$('#mushafPageView').querySelector('.ayah.reader-current');
 const previous=(()=>{try{return JSON.parse(localStorage.getItem('maqamMushafPosition')||'{}')}catch(_){return {}}})();
 const surahNo=Number(visible?.dataset.surah)||Number(readerPosition.surah)||Number(previous.surah)||1;
 const ayahNo=Number(visible?.dataset.ayah)||Number(readerPosition.ayah)||Number(previous.ayah)||1;
 const pageNo=Number($('#mushafPage').value)||Number(readerPosition.page)||Number(previous.page)||1;
 const surahLabel=previous.surahName||FALLBACK_SURAH_NAMES[surahNo-1]||('السورة '+surahNo);
 const juzNo=Number(readerPosition.juz)||Number(previous.juz)||null;
 const items=readMushafBookmarks();
 const duplicate=items.findIndex(x=>Number(x.surah)===surahNo&&Number(x.ayah)===ayahNo);
 const record={page:pageNo,surah:surahNo,ayah:ayahNo,surahName:surahLabel,juz:juzNo,createdAt:new Date().toISOString()};
 if(duplicate>=0)items[duplicate]=record;else items.unshift(record);
 try{localStorage.setItem('maqamMushafBookmarks_v1',JSON.stringify(items));renderMushafBookmarks();$('#readerCursorStatus').textContent='تم حفظ علامة سورة '+surahLabel+'، الآية '+ayahNo+'.';$('#maqamMushafBookmarks').open=true}
 catch(error){$('#readerCursorStatus').textContent='تعذر حفظ العلامة. قد تكون مساحة التخزين ممتلئة.'}
}
$('#readerBookmarkAdd').addEventListener('click',addMushafBookmark);
$('#maqamSaveBookmark').addEventListener('click',addMushafBookmark);
$('#readerBookmarkOpen').addEventListener('click',()=>{const panel=$('#maqamMushafBookmarks');panel.open=!panel.open;if(panel.open){renderMushafBookmarks();panel.scrollIntoView({behavior:'smooth',block:'start'})}});
$('#maqamMushafBookmarksList').addEventListener('click',async event=>{
 const open=event.target.closest('[data-bookmark-open]');
 const remove=event.target.closest('[data-bookmark-remove]');
 const items=readMushafBookmarks();
 if(remove){const index=Number(remove.dataset.bookmarkRemove);if(!Number.isInteger(index)||index<0||index>=items.length)return;items.splice(index,1);localStorage.setItem('maqamMushafBookmarks_v1',JSON.stringify(items));renderMushafBookmarks();return}
 if(open){const index=Number(open.dataset.bookmarkOpen),item=items[index];if(!item)return;const pageNo=Math.max(1,Math.min(604,Number(item.page)||1));localStorage.setItem('maqamMushafPosition',JSON.stringify(item));$('#mushafPage').value=String(pageNo);$('#recSurah').value=String(Number(item.surah)||1);$('#recAyah').value=String(Number(item.ayah)||1);await loadMushafPage();const target=$('#mushafPageView').querySelector('.ayah[data-surah="'+Number(item.surah)+'"][data-ayah="'+Number(item.ayah)+'"]');if(target)target.click();$('#mushafPageView').scrollIntoView({behavior:'smooth',block:'start'})}
});
renderMushafBookmarks();
$('#readerFollowToggle').addEventListener('click',()=>{readerFollow=!readerFollow;$('#readerFollowToggle').textContent='متابعة المؤشر: '+(readerFollow?'مفعّلة':'متوقفة');$('#readerFollowToggle').setAttribute('aria-pressed',String(readerFollow));updateReaderCursor()});
$('#readerFocusMode').addEventListener('click',()=>{readerFocus=!readerFocus;$('#mushafPageView').classList.toggle('reader-focus',readerFocus);$('#quranVerses').classList.toggle('reader-focus',readerFocus);$('#readerFocusMode').textContent=readerFocus?'إنهاء وضع المصحف الكبير':'وضع المصحف الكبير';$('#readerFocusMode').setAttribute('aria-pressed',String(readerFocus))});
function applyMushafVisibility(){$('#mushafPageView').style.filter=hideMushafText?'blur(8px)':'none';$('#mushafPageView').style.userSelect=hideMushafText?'none':'auto'}
$('#loadSurah').addEventListener('click',loadSurah);$('#loadMushafPage').addEventListener('click',loadMushafPage);$('#downloadMushafPages').addEventListener('click',async()=>{const btn=$('#downloadMushafPages');btn.disabled=true;let done=0;try{await openDB();for(let n=1;n<=604;n++){let page=await dbGetPage(n);if(!page){page=await getJson(API+'/page/'+n+'/quran-uthmani');await dbPutPage(page)}done++;$('#quranProgressBar').style.width=(done/604*100)+'%';$('#mushafPageStatus').textContent='حفظ صفحات المصحف: '+done+' من 604 ('+Math.round(done/604*100)+'%)';if(n%20===0)await new Promise(resolve=>setTimeout(resolve,120))}$('#mushafPageStatus').textContent='اكتمل حفظ صفحات المصحف الـ604 على هذا الجهاز. يمكنك فتحها دون إنترنت.'}catch(e){$('#mushafPageStatus').textContent='توقف حفظ الصفحات عند '+done+' صفحة: '+e.message+'؛ أعد المحاولة وسيتم تجاوز الصفحات المحفوظة.'}finally{btn.disabled=false}});$('#mushafSearchBtn').addEventListener('click',searchQuran);$('#mushafSearchInput').addEventListener('keydown',e=>{if(e.key==='Enter')searchQuran()});
function flipMushafPage(delta){const el=$('#mushafPage');const next=Math.max(1,Math.min(604,(Number(el.value)||1)+delta));if(next===Number(el.value))return;el.value=String(next);const shell=$('#mushafPageView').closest('.mushaf-pages');shell?.classList.toggle('page-turn-prev',delta<0);loadMushafPage().finally(()=>setTimeout(()=>shell?.classList.remove('page-turn-prev'),380))}
$('#mushafFlipPrev').addEventListener('click',()=>flipMushafPage(-1));$('#mushafFlipNext').addEventListener('click',()=>flipMushafPage(1));$('#mushafPageGo').addEventListener('click',()=>{const n=Math.max(1,Math.min(604,Number($('#mushafPageNumber').value)||1));$('#mushafPage').value=String(n);loadMushafPage()});$('#mushafPageNumber').addEventListener('keydown',e=>{if(e.key==='Enter')$('#mushafPageGo').click()});
let touchStartX=0,touchStartY=0;$('#mushafPageView').addEventListener('touchstart',e=>{const p=e.changedTouches?.[0];if(p){touchStartX=p.clientX;touchStartY=p.clientY}},{passive:true});$('#mushafPageView').addEventListener('touchend',e=>{const p=e.changedTouches?.[0];if(!p)return;const dx=p.clientX-touchStartX,dy=p.clientY-touchStartY;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.25)flipMushafPage(dx<0?1:-1)},{passive:true});
$('#mushafPage').addEventListener('change',loadMushafPage);
async function goToMushafJuz(){
 const juz=Math.max(1,Math.min(30,Number($('#mushafJuz').value)||1)),button=$('#goMushafJuz');
 button.disabled=true;$('#mushafPageStatus').textContent='جارٍ تحديد بداية الجزء '+juz+'…';
 try{
  const data=await getJson(API+'/juz/'+juz+'/quran-uthmani?limit=1');
  const first=data?.ayahs?.[0],pageNo=Number(first?.page),surahNo=Number(first?.surah?.number),ayahNo=Number(first?.numberInSurah);
  if(!pageNo||!surahNo||!ayahNo)throw new Error('لم يرجع مصدر المصحف موضع بداية الجزء.');
  const position={page:pageNo,surah:surahNo,ayah:ayahNo,surahName:first.surah?.name||FALLBACK_SURAH_NAMES[surahNo-1],juz};
  localStorage.setItem('maqamMushafPosition',JSON.stringify(position));
  $('#mushafPage').value=String(pageNo);$('#recSurah').value=String(surahNo);$('#recAyah').value=String(ayahNo);
  await loadMushafPage();
  $('#mushafPageStatus').textContent='بداية الجزء '+juz+' — صفحة '+pageNo+' — '+position.surahName+'، الآية '+ayahNo+'.';
  const target=$('#mushafPageView').querySelector('.ayah[data-surah="'+surahNo+'"][data-ayah="'+ayahNo+'"]');
  if(target){target.click();target.scrollIntoView({behavior:'smooth',block:'center'})}
  $('#mushafPageStatus').textContent='بداية الجزء '+juz+' — صفحة '+toArabicDigits(pageNo)+' — '+position.surahName+'، الآية '+toArabicDigits(ayahNo)+'.';
 }catch(error){$('#mushafPageStatus').textContent='تعذر الانتقال إلى الجزء: '+(error.message||'تحقق من اتصال الإنترنت ثم أعد المحاولة.')}
 finally{button.disabled=false}
}
$('#goMushafJuz').addEventListener('click',goToMushafJuz);$('#prevMushafPage').addEventListener('click',()=>{const el=$('#mushafPage');el.value=Math.max(1,Number(el.value)-1);loadMushafPage()});$('#nextMushafPage').addEventListener('click',()=>{const el=$('#mushafPage');el.value=Math.min(604,Number(el.value)+1);loadMushafPage()});$('#recSurah').addEventListener('change',()=>{$('#recAyah').value=1;loadSurah()});$('#recAyah').addEventListener('change',()=>goAyah(Number($('#recAyah').value)||1));
$('#hideQuranText').onclick=()=>{hideText=true;applyVisibility()};$('#showQuranText').onclick=()=>{hideText=false;applyVisibility()};
$('#hideMushafText').onclick=()=>{hideMushafText=true;applyMushafVisibility();$('#mushafPageStatus').textContent='تم إخفاء نص الصفحة للتسميع.'};$('#showMushafText').onclick=()=>{hideMushafText=false;applyMushafVisibility();$('#mushafPageStatus').textContent='تم إظهار نص الصفحة.'};
$('#saveMushafPosition').onclick=()=>{const page=Number($('#mushafPage').value)||1,previous=JSON.parse(localStorage.getItem('maqamMushafPosition')||'{}');localStorage.setItem('maqamMushafPosition',JSON.stringify({...previous,page}));$('#mushafPageStatus').textContent='تم حفظ الصفحة '+page+' للعودة إليها لاحقًا على هذا الجهاز.'};
$('#saveQuranPosition').onclick=()=>{localStorage.setItem('maqamQuranPosition',JSON.stringify({surah:Number($('#recSurah').value),ayah:selectedAyah}));$('#quranStatus').textContent='تم حفظ موضع الحفظ على هذا الجهاز.'};
$('#downloadQuran').onclick=async()=>{const btn=$('#downloadQuran');btn.disabled=true;try{await openDB();let done=0;for(let n=1;n<=114;n++){let d=await dbGet(n);if(!d){d=await getJson(API+'/surah/'+n+'/quran-uthmani');await dbPut(d)}done++;$('#quranProgressBar').style.width=(done/114*100)+'%';$('#quranStatus').textContent='حُفظت '+done+' من 114 سورة…'}$('#quranStatus').textContent='اكتمل حفظ نص السور الـ114 على هذا الجهاز. يمكنك فتحها دون إنترنت بعد تحميلها.'}catch(e){$('#quranStatus').textContent='توقف التحميل: '+e.message+' يمكنك إعادة المحاولة وسيكمل من السور المحفوظة.'}finally{btn.disabled=false}};
function autoCorrelate(buf,sr){let rms=0;for(let i=0;i<buf.length;i++)rms+=buf[i]*buf[i];rms=Math.sqrt(rms/buf.length);if(rms<.012)return {rms,hz:0};const factor=4,n=Math.floor(buf.length/factor),x=new Float32Array(n);for(let i=0;i<n;i++)x[i]=buf[i*factor];const rate=sr/factor,minLag=Math.max(2,Math.floor(rate/900)),maxLag=Math.min(n-2,Math.floor(rate/55));let best=-1,bestLag=-1;for(let lag=minLag;lag<=maxLag;lag++){let sum=0,norm=0;for(let i=0;i<n-lag;i++){sum+=x[i]*x[i+lag];norm+=x[i]*x[i]}const score=norm?sum/norm:0;if(score>best){best=score;bestLag=lag}}if(bestLag>0&&best>.45){const hz=rate/bestLag;if(hz>55&&hz<900)return {rms,hz}}return {rms,hz:0}}
function noteName(hz){if(!hz)return 'غير واضح';const midi=Math.round(69+12*Math.log2(hz/440)),names=['دو','دو♯','ري','ري♯','مي','فا','فا♯','صول','صول♯','لا','لا♯','سي'];return names[(midi%12+12)%12]+' '+(Math.floor(midi/12)-1)}
function drawPitch(){if(!analyser)return;const arr=new Float32Array(analyser.fftSize);analyser.getFloatTimeDomainData(arr);const p=autoCorrelate(arr,audioCtx.sampleRate),level=Math.round(p.rms*100);$('#pitchLevel').textContent=level+'%';$('#pitchQuality').textContent=level<2?'ضعيفة':level>75?'مرتفعة جدًا':'جيدة';if(level<2)$('#readerGuidance').textContent='الصوت منخفض أو بعيد عن الميكروفون؛ قرّب الجهاز قليلًا واقرأ بصوت طبيعي.';else if(level>75)$('#readerGuidance').textContent='الإشارة مرتفعة جدًا وقد يحدث تشويش؛ أبعد الميكروفون قليلًا.';else if(p.hz){pitchValues.push(p.hz);if(pitchValues.length>500)pitchValues.shift();minHz=Math.min(minHz,p.hz);maxHz=Math.max(maxHz,p.hz);$('#pitchHz').textContent=p.hz.toFixed(1)+' Hz';$('#pitchName').textContent=noteName(p.hz);$('#pitchMin').textContent=minHz.toFixed(0)+' Hz';$('#pitchMax').textContent=maxHz.toFixed(0)+' Hz';$('#pitchMarker').style.left=Math.max(0,Math.min(100,Math.log(p.hz/65)/Math.log(700/65)*100))+'%';$('#readerGuidance').textContent='المؤشر يرصد طبقة صوتك الحالية فقط. لا توجد نغمة واحدة صحيحة للتلاوة؛ الأهم سلامة الحروف والأحكام والراحة الصوتية.'}else if(level>=2)$('#pitchName').textContent='صوت غير دوري';const canvas=$('#pitchCanvas'),ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h);ctx.strokeStyle='#ffffff35';for(let y=30;y<h;y+=30){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke()}ctx.strokeStyle='#f0d69b';ctx.lineWidth=2;ctx.beginPath();pitchValues.forEach((v,i)=>{let x=i/Math.max(1,499)*w,y=h-10-Math.log(v/65)/Math.log(700/65)*(h-20);if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)});ctx.stroke();raf=requestAnimationFrame(drawPitch)}
async function start(){try{if(!navigator.mediaDevices?.getUserMedia)throw Error('المتصفح لا يدعم الميكروفون. افتح الموقع عبر HTTPS أو متصفح حديث.');stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:false,noiseSuppression:$('#mixerNoise').value==='browser',autoGainControl:false}});audioCtx=new(window.AudioContext||window.webkitAudioContext)();await audioCtx.resume();const input=audioCtx.createMediaStreamSource(stream),filter=audioCtx.createBiquadFilter(),low=audioCtx.createBiquadFilter(),presence=audioCtx.createBiquadFilter(),air=audioCtx.createBiquadFilter(),compressor=audioCtx.createDynamicsCompressor(),makeup=audioCtx.createGain(),limiter=audioCtx.createDynamicsCompressor(),recordOut=audioCtx.createMediaStreamDestination();filter.type='highpass';filter.frequency.value=Number($('#mixerWindCut').value)||100;filter.Q.value=.7;low.type='lowshelf';low.frequency.value=160;low.gain.value=Number($('#mixerLow').value);presence.type='peaking';presence.frequency.value=2800;presence.Q.value=.8;air.type='highshelf';air.frequency.value=6500;air.gain.value=Number($('#mixerAir').value);compressor.threshold.value=Number($('#mixerThreshold').value);compressor.knee.value=20;compressor.ratio.value=Number($('#mixerCompression').value);compressor.attack.value=.012;compressor.release.value=.22;makeup.gain.value=Math.pow(10,Number($('#mixerGain').value)/20);limiter.threshold.value=-3;limiter.knee.value=3;limiter.ratio.value=12;limiter.attack.value=.003;limiter.release.value=.12;analyser=audioCtx.createAnalyser();analyser.fftSize=2048;analyser.smoothingTimeConstant=.7;input.connect(filter);filter.connect(low);low.connect(presence);presence.connect(air);air.connect(compressor);compressor.connect(makeup);makeup.connect(limiter);limiter.connect(analyser);limiter.connect(recordOut);mixerNodes={low,presence,air,compressor,makeup,filter};updateMixer();chunks=[];recorder=new MediaRecorder(recordOut.stream);recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};recorder.onstop=()=>{const blob=new Blob(chunks,{type:recorder.mimeType||'audio/webm'});originalBlob=blob;if(blobUrl)URL.revokeObjectURL(blobUrl);blobUrl=URL.createObjectURL(blob);$('#recitationPlayback').src=blobUrl;$('#recitationPlayback').hidden=false;$('#downloadRecitation').disabled=false;$('#downloadOriginalRecitation').disabled=false;$('#exportMasterWav').disabled=false;$('#masteringState').textContent='التسجيل جاهز للتحرير';$('#trimStart').value='0';$('#trimEnd').value='';$('#recitationPlayback').onloadedmetadata=()=>{$('#trimEnd').value=Number.isFinite($('#recitationPlayback').duration)?$('#recitationPlayback').duration.toFixed(1):''}};recorder.start(250);pitchValues=[];minHz=Infinity;maxHz=0;startedAt=Date.now();const micSettings=stream.getAudioTracks()[0].getSettings?.()||{};$('#micState').textContent='الميكروفون يعمل • معالجة خفيفة';$('#startRecitation').disabled=true;$('#stopRecitation').disabled=false;$('#readerGuidance').textContent='تحسين الالتقاط مفعّل: تقليل ضوضاء المتصفح '+(micSettings.noiseSuppression===undefined?'(غير معلوم)':micSettings.noiseSuppression?'مفعّل':'غير متاح')+'، ومرشح منخفض وضاغط لطيف. هذه معالجة تقنية لا تصحح التجويد ولا تغيّر طبقة صوتك.';drawPitch()}catch(e){$('#readerGuidance').textContent='تعذر بدء التسجيل: '+e.message}}
function stop(){const recording=recorder&&recorder.state!=='inactive';if(recording){const ctx=audioCtx;recorder.addEventListener('stop',()=>{if(ctx)ctx.close().catch(()=>{})},{once:true});recorder.stop()}if(stream)stream.getTracks().forEach(t=>t.stop());if(raf)cancelAnimationFrame(raf);if(audioCtx&&!recording)audioCtx.close().catch(()=>{});analyser=null;stream=null;mixerNodes=null;$('#mixerState').textContent='جاهز للتسجيل';$('#micState').textContent='الميكروفون متوقف';$('#startRecitation').disabled=false;$('#stopRecitation').disabled=true;if(startedAt){const mins=Math.max(1,Math.round((Date.now()-startedAt)/60000));try{const key='maqamAcademy_v2',s=JSON.parse(localStorage.getItem(key)||'{"done":[],"minutes":0,"hifz":null}');s.minutes=(s.minutes||0)+mins;localStorage.setItem(key,JSON.stringify(s))}catch(e){}}}
function updateMixer(){const windCut=Number($('#mixerWindCut').value),gain=Number($('#mixerGain').value),presence=Number($('#mixerPresence').value),low=Number($('#mixerLow').value),air=Number($('#mixerAir').value),ratio=Number($('#mixerCompression').value),threshold=Number($('#mixerThreshold').value);$('#mixerWindCutValue').textContent=windCut+' Hz';$('#mixerGainValue').textContent=gain.toFixed(1)+' dB';$('#mixerPresenceValue').textContent=presence.toFixed(1)+' dB';$('#mixerLowValue').textContent=low.toFixed(1)+' dB';$('#mixerAirValue').textContent=air.toFixed(1)+' dB';$('#mixerCompressionValue').textContent=ratio.toFixed(1)+':1';$('#mixerThresholdValue').textContent=threshold+' dB';if(mixerNodes&&audioCtx){mixerNodes.filter.frequency.setTargetAtTime(windCut,audioCtx.currentTime,.04);mixerNodes.low.gain.setTargetAtTime(low,audioCtx.currentTime,.025);mixerNodes.air.gain.setTargetAtTime(air,audioCtx.currentTime,.025);mixerNodes.makeup.gain.setTargetAtTime(Math.pow(10,gain/20),audioCtx.currentTime,.025);mixerNodes.presence.gain.setTargetAtTime(presence,audioCtx.currentTime,.025);mixerNodes.compressor.ratio.setTargetAtTime(ratio,audioCtx.currentTime,.025);mixerNodes.compressor.threshold.setTargetAtTime(threshold,audioCtx.currentTime,.025)}$('#mixerAdvice').textContent=gain>4?'تنبيه: رفع الكسب كثيرًا قد يسبب تشويشًا؛ خفّضه إذا ظهر تقطيع.':presence>3?'زيادة الوضوح كبيرة؛ راقب حدة السين والشين ولا تبالغ.':'اضبط الصوت باعتدال، وتجنب رفعه حتى التشويش.';$('#mixerState').textContent=mixerNodes?'يُطبّق على التسجيل':'جاهز للتسجيل'}
['mixerGain','mixerPresence','mixerLow','mixerAir','mixerCompression','mixerThreshold','mixerWindCut'].forEach(id=>$('#'+id).addEventListener('input',updateMixer));
$('#mixerReset').onclick=()=>{[['mixerGain',0],['mixerPresence',0],['mixerLow',0],['mixerAir',0],['mixerWindCut',100],['mixerCompression',3],['mixerThreshold',-20]].forEach(([id,v])=>$('#'+id).value=v);updateMixer()};
updateMixer();
$('#startRecitation').onclick=start;$('#stopRecitation').onclick=stop;
$('#downloadRecitation').onclick=()=>{if(!blobUrl)return;const a=document.createElement('a');a.href=blobUrl;a.download='maqam-recitation-'+Date.now()+'.webm';a.click()};
function saveBlob(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)}
$('#downloadOriginalRecitation').onclick=()=>{if(originalBlob)saveBlob(originalBlob,'maqam-original-'+Date.now()+'.webm')};
function wavBlob(buffer){const channels=buffer.numberOfChannels,samples=buffer.length,rate=buffer.sampleRate,bytes=44+samples*channels*2,view=new DataView(new ArrayBuffer(bytes));let p=0;const str=t=>{for(let i=0;i<t.length;i++)view.setUint8(p++,t.charCodeAt(i))};str('RIFF');view.setUint32(p,bytes-8,true);p+=4;str('WAVE');str('fmt ');view.setUint32(p,16,true);p+=4;view.setUint16(p,1,true);p+=2;view.setUint16(p,channels,true);p+=2;view.setUint32(p,rate,true);p+=4;view.setUint32(p,rate*channels*2,true);p+=4;view.setUint16(p,channels*2,true);p+=2;view.setUint16(p,16,true);p+=2;str('data');view.setUint32(p,samples*channels*2,true);p+=4;const data=Array.from({length:channels},(_,c)=>buffer.getChannelData(c));for(let i=0;i<samples;i++)for(let c=0;c<channels;c++){const v=Math.max(-1,Math.min(1,data[c][i]));view.setInt16(p,v<0?v*32768:v*32767,true);p+=2}return new Blob([view],{type:'audio/wav'})}
$('#exportMasterWav').onclick=async()=>{try{if(!blobUrl)throw Error('سجّل مقطعًا أولًا.');const button=$('#exportMasterWav');button.disabled=true;button.textContent='جارٍ تجهيز WAV…';$('#masteringState').textContent='معالجة المقطع';const response=await fetch(blobUrl),encoded=await response.arrayBuffer(),decoder=new(window.AudioContext||window.webkitAudioContext)(),decoded=await decoder.decodeAudioData(encoded.slice(0));await decoder.close();const startSec=Math.max(0,Number($('#trimStart').value)||0),endRaw=Number($('#trimEnd').value),endSec=Number.isFinite(endRaw)&&endRaw>0?Math.min(decoded.duration,endRaw):decoded.duration;if(endSec<=startSec)throw Error('نهاية المقطع يجب أن تكون بعد بدايته.');const rate=Number($('#masterFormat').value),length=Math.max(1,Math.floor((endSec-startSec)*rate)),offline=new OfflineAudioContext(decoded.numberOfChannels,length,rate),source=offline.createBufferSource(),gain=offline.createGain();source.buffer=decoded;source.connect(gain);gain.connect(offline.destination);source.start(0,startSec,endSec-startSec);const rendered=await offline.startRendering();let peak=0;for(let c=0;c<rendered.numberOfChannels;c++){const data=rendered.getChannelData(c);for(let i=0;i<data.length;i++)peak=Math.max(peak,Math.abs(data[i]))}const target=Math.pow(10,Number($('#masterPeak').value)/20),scale=peak>0?Math.min(target/peak,12):1;for(let c=0;c<rendered.numberOfChannels;c++){const data=rendered.getChannelData(c);for(let i=0;i<data.length;i++)data[i]*=scale}saveBlob(wavBlob(rendered),'maqam-mastered-'+Date.now()+'.wav');$('#masteringState').textContent='تم تجهيز نسخة WAV';$('#masteringInfo').textContent='تم قص المقطع من '+startSec.toFixed(1)+' إلى '+endSec.toFixed(1)+' ثانية، وتوحيد الذروة إلى '+$('#masterPeak').value+' dBFS. الأصل لم يتغير.'}catch(e){$('#masteringState').textContent='تعذر الإخراج';$('#masteringInfo').textContent='تعذر تجهيز الملف: '+e.message}finally{$('#exportMasterWav').disabled=!blobUrl;$('#exportMasterWav').textContent='إخراج WAV احترافي'}};


const REVIEW_KEY='maqamAyahReview_v1';
function readReviews(){try{return JSON.parse(localStorage.getItem(REVIEW_KEY)||'[]')}catch(e){return []}}
function renderReviews(){
 const items=readReviews();
 $('#ayahReviewList').innerHTML=items.length?items.map((r,i)=>'<div class="lessonrow"><div><b>'+esc(r.surahName)+' — الآية '+Number(r.ayah)+'</b><small>'+esc(r.type)+(r.note?' • '+esc(r.note):'')+'</small></div><button class="btn light" data-review="'+i+'">فتح</button></div>').join(''):'لا توجد مواضع مراجعة محفوظة.';
 $('#ayahReviewList').querySelectorAll('[data-review]').forEach(b=>b.onclick=()=>{const r=readReviews()[+b.dataset.review];if(!r)return;$('#recSurah').value=r.surah;loadSurah().then(()=>goAyah(r.ayah))});
 renderReviewSchedule();
}
function renderReviewSchedule(){
 const items=readReviews(),now=Date.now();
 const due=items.map((r,i)=>({r,i,due:Date.parse(r.dueAt||r.createdAt||0)})).filter(x=>!Number.isFinite(x.due)||x.due<=now);
 const upcoming=items.map((r,i)=>({r,i,due:Date.parse(r.dueAt||r.createdAt||0)})).filter(x=>Number.isFinite(x.due)&&x.due>now).sort((a,b)=>a.due-b.due);
 $('#reviewQueueSummary').textContent='مواضع مستحقة الآن: '+due.length+' من إجمالي '+items.length+' موضع محفوظ.';
 const queue=$('#reviewQueue');
 if(!due.length){queue.innerHTML=upcoming.length?'<p class="muted">موعد المراجعة التالية: '+new Date(upcoming[0].due).toLocaleDateString('ar-EG')+' — '+esc(upcoming[0].r.surahName)+'، الآية '+Number(upcoming[0].r.ayah)+'.</p>':'<p class="muted">لا توجد مواضع بعد. أضف موضعًا من المصحف ليظهر هنا.</p>';return}
 queue.innerHTML=due.map(x=>'<div class="lessonrow"><div><b>'+esc(x.r.surahName)+' — الآية '+Number(x.r.ayah)+'</b><small>'+esc(x.r.type)+(x.r.note?' • '+esc(x.r.note):'')+'</small></div><div class="rec-actions"><button class="btn light" data-schedule="'+x.i+'" data-days="1">صعب • غدًا</button><button class="btn light" data-schedule="'+x.i+'" data-days="3">مراجعة • 3 أيام</button><button class="btn gold" data-schedule="'+x.i+'" data-days="7">متقن • 7 أيام</button></div></div>').join('');
 queue.querySelectorAll('[data-schedule]').forEach(b=>b.onclick=()=>{const list=readReviews(),i=Number(b.dataset.schedule),days=Number(b.dataset.days);if(!list[i]||![1,3,7].includes(days))return;const next=new Date();next.setDate(next.getDate()+days);list[i].dueAt=next.toISOString();list[i].lastReviewedAt=new Date().toISOString();list[i].status=days===1?'صعب':days===3?'يحتاج مراجعة':'متقن';localStorage.setItem(REVIEW_KEY,JSON.stringify(list));renderReviews();$('#reviewQueueSummary').textContent='تم تحديث موعد مراجعة الموضع بنجاح.'});
}
$('#addAyahReview').onclick=()=>{const items=readReviews(),createdAt=new Date().toISOString();items.push({surah:Number($('#recSurah').value),surahName:selectedReviewSurahName||currentData?.name||'السورة',ayah:selectedAyah,type:$('#reviewType').value,note:$('#reviewNote').value.trim(),createdAt,dueAt:createdAt,status:'جديد'});localStorage.setItem(REVIEW_KEY,JSON.stringify(items));$('#reviewNote').value='';renderReviews();$('#readerGuidance').textContent='تم حفظ موضع للمراجعة مع المعلّم، ولم يصدر النظام حكمًا على القراءة.'};
$('#showAyahReviews').onclick=renderReviews;renderReviews();

window.addEventListener('beforeunload',()=>{if(stream)stream.getTracks().forEach(t=>t.stop());if(blobUrl)URL.revokeObjectURL(blobUrl)});
init();
})();