(()=>{'use strict';
if(document.getElementById('maqamCompletePath'))return;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const KEY='maqamCompletePath_v1';
const stages=[
{id:'start',title:'صفر: كيف أبدأ؟',level:'تمهيدي',goal:'فهم رحلة التعلم وآدابها وأدواتها قبل البدء.',lessons:[
['كيف تستخدم الأكاديمية؟','ابدأ بالمرحلة الأولى ولا تنتقل لمجرد الفضول. اقرأ الشرح، نفّذ التمرين، أجب عن أسئلة المراجعة، ثم سجّل ما لم تفهمه. استخدم المصحف المعتمد، واستمع إلى قارئ متقن، واعرض الأداء على معلم.','افتح لوحة التقدم، وحدد وقتًا ثابتًا قصيرًا للتعلم، واكتب هدفك لهذا الأسبوع.'],
['ما الذي يعنيه إتقان التلاوة؟','الإتقان ليس جمال الصوت وحده ولا سرعة القراءة. هو صحة الحروف والحركات، وضبط أحكام التجويد التي تلقيتها، وفهم الوقف والابتداء، والقدرة على القراءة بثبات وراحة.','استمع إلى تلاوة مرتلة واكتب ثلاثة أمور تريد تعلمها: الحروف، الأحكام، أو الحفظ.'],
['آداب التعلم والتصحيح','التعلم يحتاج صبرًا وتكرارًا وتواضعًا. لا تخجل من الخطأ؛ حدّد موضعه، استمع إلى التصحيح، ثم أعده. لا تقلد قارئًا بما يرهق صوتك أو يغيّر الحروف.','سجّل سؤالًا واحدًا تريد عرضه على معلمك، ولا تحاول تخمين الإجابة في مسائل الأداء.']]},
{id:'letters',title:'الحروف العربية من البداية',level:'مبتدئ ١',goal:'التعرف إلى الحروف وأسمائها وأشكالها وتمييز المتشابه.',lessons:[
['أسماء الحروف وترتيبها','تعرف إلى الحروف العربية حرفًا حرفًا. ميّز اسم الحرف عن صوته داخل الكلمة؛ فاسم الحرف ليس هو طريقة نطقه في كل موضع.','اقرأ الحروف بترتيبها من لوحة تعليم موثوقة، ثم أشر إلى كل حرف عند سماع اسمه.'],
['الأشكال والنقاط','قد يتغير شكل الحرف بحسب موقعه أول الكلمة أو وسطها أو آخرها. النقاط جزء أساسي من تمييز الحروف، مثل ب وت وث، وج ح خ.','اكتب مجموعات الحروف المتشابهة في الشكل، وحدد موضع النقاط دون استعجال.'],
['التمييز بين الحروف المتقاربة','هناك حروف تتقارب في الشكل أو المخرج، ولا يكفي النظر إلى شكلها لإتقان النطق. استمع إلى النموذج الصحيح وكرر أمام المعلم.','اختر حرفين متقاربين، استمع إلى نطقهما من معلم، وسجل الفرق الذي لاحظته.']]},
{id:'vowels',title:'الحركات وبناء القراءة',level:'مبتدئ ٢',goal:'فهم الفتحة والضمة والكسرة والسكون والشدة والتنوين والمد.',lessons:[
['الفتحة والضمة والكسرة','الحركات القصيرة علامات تضبط صوت الحرف. الفتحة والضمة والكسرة ليست حروف مد، ولا ينبغي إطالة الحركة القصيرة.','اقرأ أمثلة تعليمية غير قرآنية أولًا: بَ، بِ، بُ، ثم اعرض النطق على معلم.'],
['السكون والشدة','السكون يدل على خلو الحرف من الحركة، والشدة تدل على حرف مشدد في الأداء. فك الشدة أو إسقاط جزء منها يغيّر سلامة النطق.','استمع إلى معلم يشرح الفرق، ثم تدرب على كلمات يختارها من كتاب معتمد.'],
['التنوين وحروف المد','التنوين له أحكامه عند الوصل، وحروف المد وأسباب المد تدرس بالتدرج. لا تحدد مقدار المد من التخمين أو من سرعة القارئ.','ضع خطًا تحت أمثلة الحركة القصيرة والمد في ورقة تدريب يراجعها المعلم.']]},
{id:'articulation',title:'مخارج الحروف وصفاتها',level:'مبتدئ ٣',goal:'معرفة الخريطة العامة للمخارج وفهم أن الإتقان يكون بالتلقي.',lessons:[
['المخارج العامة والخاصة','المخارج العامة خمسة: الجوف والحلق واللسان والشفتان والخيشوم. وتحتها مخارج خاصة للحروف، وتفاصيلها تؤخذ بالسماع والمشافهة.','ارسم الخريطة العامة من كتاب التجويد، ثم اطلب من المعلم شرح مخرج حرف واحد.'],
['حروف الحلق واللسان والشفتين','تختلف مواضع خروج الحروف؛ وبعضها يحتاج ملاحظة دقيقة لحركة اللسان أو الشفتين. لا تحاول تغيير موضع اللسان بقوة.','استمع إلى مجموعات الحروف التي يعرضها المعلم وكررها بهدوء.'],
['صفات الحروف','من الصفات الهمس والجهر، والشدة والرخاوة والتوسط، والاستعلاء والاستفال وغيرها. الصفة لا تعني المبالغة في الصوت أو النفس.','اختر صفة واحدة، اكتب تعريفها من مرجع معتمد، ودوّن مثالًا يشرحه معلمك.']]},
{id:'tajweed',title:'أحكام التجويد خطوة بخطوة',level:'متوسط ١',goal:'فهم أبواب التجويد وتطبيق كل حكم في موضعه وفق الرواية المتلقاة.',lessons:[
['النون الساكنة والتنوين','أحكامهما المشهورة أربعة: الإظهار والإدغام والإقلاب والإخفاء. يحدد الحكم بحسب الحرف التالي وموضعه، وتتعلم أمثلته بالتلقي.','حلل أمثلة يحددها المعلم، واكتب سبب الحكم والحرف الذي جاء بعد النون أو التنوين.'],
['الميم الساكنة والغنة','تدرس أحكام الميم الساكنة، كما تدرس الغنة في مواضعها. الغنة ليست مجرد رفع الصوت أو إطالة عشوائية.','استمع إلى أمثلة الإخفاء الشفوي والإدغام الشفوي والإظهار الشفوي من معلمك.'],
['المدود والقلقلة واللام والراء','توجد أنواع للمد وأحكام للقلقلة واللام والراء، ويختلف التطبيق باختلاف الموضع والرواية. لا تعتمد على عدد حركات محفوظ دون سماع.','أنشئ جدولًا: اسم الحكم، علامته، مثال من المصحف، وتصحيح المعلم.'],
['الوقف والابتداء','الوقف والابتداء مرتبطان بالمعنى وسلامة القراءة. لا تقف حيث يختل المعنى، ولا تبدأ بما يوهم معنى غير صحيح.','اختر مواضع وقف من درس معلمك، واشرح لماذا يصلح الموضع أو لا يصلح.']]},
{id:'mushaf',title:'المصحف والقراءة الصحيحة',level:'متوسط ٢',goal:'التعامل مع المصحف والآيات والصفحات ومواضع القراءة بثقة.',lessons:[
['التعرف إلى السورة والآية والجزء والصفحة','تعلم فهرس السور وأرقام الآيات والأجزاء والأحزاب والصفحات. هذه أدوات لتحديد الموضع وليست بديلًا عن متابعة النص بعناية.','افتح سورة قصيرة من المصحف، وحدد اسمها وعدد آياتها ورقم الصفحة والآية التي تقرؤها.'],
['علامات المصحف والضبط','علامات الوقف والضبط والرسم العثماني لها دلالات تعليمية. ارجع إلى مصحف معتمد عند وجود اختلاف في العرض الرقمي أو الخط.','اختر صفحة واحدة، وتعرف إلى علامات الضبط التي يشرحها المعلم، ولا تستنتج معنى علامة مجهولة.'],
['تدريب القراءة المتصلة','اقرأ مقدارًا صغيرًا ببطء، وراقب الحروف والحركات والوقف. صحح خطأ واحدًا في كل مرة بدل محاولة إصلاح كل شيء دفعة واحدة.','سجل دقيقة قراءة، ثم استمع وحدد موضعين لعرضهما على المعلم.']]},
{id:'memorize',title:'الحفظ والمراجعة المتقنة',level:'متوسط ٣',goal:'استخدام دورة استماع وترديد واسترجاع ومراجعة متباعدة.',lessons:[
['تقسيم المقدار','ابدأ بمقدار صغير يناسب وقتك وقدرتك. افهم بداية المقطع ونهايته، ولا تنتقل إلى مقدار جديد قبل ثبات السابق.','اختر آيات قليلة بمساعدة المعلم، وحدد مقدارًا يوميًا يمكن الالتزام به.'],
['دورة الحفظ الأربع','استمع إلى قراءة صحيحة، وردد مع النظر، ثم استرجع دون نظر، ثم راجع وصحح. كرر الدورة بدل الاكتفاء بقراءة واحدة.','طبق الدورة على آية واحدة، وسجل عدد مرات الاسترجاع والأخطاء التي صححتها.'],
['المراجعة المتباعدة والربط','راجع الجديد في اليوم نفسه، ثم في اليوم التالي، ثم بعد عدة أيام. اربط نهاية المقطع ببداية التالي لتقليل السقط.','أنشئ جدول مراجعة أسبوعيًا، واجعل فيه وقتًا للمحفوظ القديم والجديد.']]},
{id:'voice',title:'بناء الصوت والتنفس',level:'متقدم ١',goal:'تحسين الراحة الصوتية والثبات والتحكم دون إجهاد أو تقليد قسري.',lessons:[
['التنفس المريح ووضعية الجسم','اجلس أو قف بوضع طبيعي، واترك الكتفين مرتاحين. خذ نفسًا مريحًا ولا تحبس الهواء أو تدفعه بقوة.','تدرب على تنفس هادئ لمدة دقيقة، وتوقف إذا شعرت بدوار أو ضيق.'],
['الطبقة والمدى الصوتي','الطبقة هي التردد الأساسي للصوت، والمدى هو المساحة التي تستطيع الأداء فيها براحة. اختلاف طبقة القارئ لا يعني اختلاف المقام.','سجل عبارة قصيرة في طبقتك الطبيعية، ولا تحاول الوصول إلى طبقة أعلى من المريح.'],
['الثبات والرنين والراحة','تدرب على ثبات الصوت ووضوحه مع الحفاظ على الحروف. الألم أو البحة أو الإجهاد إشارات للتوقف والراحة، لا للمزيد من التدريب.','سجل قراءة قصيرة، ولاحظ وضوح الصوت والراحة، واطلب من المعلم تقييم الأداء.']]},
{id:'maqamat',title:'مدرسة المقامات القرآنية',level:'متقدم ٢',goal:'التعرف السمعي على المقامات وفهم مسار الجملة دون تقديم اللحن على التجويد.',lessons:[
['ما المقام وما الفرق بينه وبين الطبقة؟','المقام إطار لحني له سمات ومسارات، أما طبقة الصوت فهي حدة الصوت أو غلظه. لا يكفي قياس التردد لتسمية المقام.','استمع إلى مثالين موثوقين، واكتب أين تستقر الجملة وكيف تتحرك قبل تخمين اسم المقام.'],
['المقامات الأساسية الثمانية','تتعرف إلى البياتي والرست والنهاوند والحجاز والعجم والصبا والسيكاه والكرد. تختلف طرق الأداء والمدارس، لذلك يحتاج التعرف إلى أمثلة موثقة ومعلم.','ابدأ بمقامين فقط، واستمع إلى أمثلة يحددها المعلم، ثم اكتب الفروق السمعية.'],
['الجملة والقرار والجواب والانتقال','حلل الجملة إلى بداية وحركة واستقرار وعودة. لا تعتبر كل صعود انتقالًا إلى مقام آخر، ولا تتبع الرسم التقريبي بوصفه مرجعًا صوتيًا.','استخدم استوديو المسار البصري لملاحظة اتجاه الطبقة، ثم قارن السماع مع المعلم.']]},
{id:'mastery',title:'التطبيق المتقدم ومراجعة المعلّم',level:'متقدم ٣',goal:'جمع المهارات في تلاوة متزنة مع تقييم بشري موثق وخطة تحسين.',lessons:[
['خطة قراءة متكاملة','اختر مقطعًا مناسبًا لمستواك، وحدد مواضع الأحكام والوقف والابتداء، ثم اقرأه ببطء قبل تحسين الأداء الصوتي.','حضّر صفحة أو مقطعًا يختاره المعلم، وحدد ثلاثة مواضع تريد التأكد منها.'],
['التسجيل والتحليل الذاتي','استخدم التسجيل لملاحظة السرعة والوضوح والراحة والتوقفات. تحليل التردد أداة مساعدة فقط ولا يثبت صحة المخرج أو الحكم أو المقام.','سجل المقطع مرتين، وقارن وضوح الحروف والوقفات دون إعطاء نفسك حكمًا علميًا آليًا.'],
['التقييم العملي وخطة التطوير','اعرض قراءتك على معلم مؤهل، واطلب ملاحظات محددة قابلة للتدريب. لا تمنح الشهادة أو الإجازة إلا جهة مؤهلة ووفق ضوابطها.','اطلب تقييمًا في المخارج والصفات والأحكام والوقف والراحة الصوتية، ثم اكتب خطة مراجعة.']] }
];
let state={completed:{},passed:{}};try{const saved=JSON.parse(localStorage.getItem(KEY)||'{}');if(saved&&typeof saved==='object'){state.completed=saved.completed&&typeof saved.completed==='object'?saved.completed:{};state.passed=saved.passed&&typeof saved.passed==='object'?saved.passed:{}}}catch(e){}
const host=document.createElement('section');host.id='maqamCompletePath';host.className='card';host.style.marginTop='18px';
host.innerHTML='<div class="sectionhead"><div><h2>مسارك التعليمي</h2><p class="muted" id="mcpSummary">تابع من حيث توقفت</p></div><span class="badge" id="mcpTotal">0%</span></div><div class="progress"><i id="mcpBar"></i></div><section id="mcpCurrent" class="mcp-current" aria-live="polite"></section><details class="mcp-stage-picker"><summary>عرض المراحل السابقة والتالية</summary><div class="grid" id="mcpStages"></div></details><div id="mcpLesson" class="card" hidden></div><div id="mcpQuiz" class="card" hidden></div>'
const home=document.getElementById('curriculum');if(!home)return;home.appendChild(host);
const style=document.createElement('style');style.textContent='#maqamCompletePath .mcp-stage{background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:13px}#maqamCompletePath .mcp-stage h3{margin:4px 0}#maqamCompletePath .mcp-stage p{font-size:.88rem;color:var(--muted)}#maqamCompletePath .mcp-stage button{margin:5px 4px 0 0}#maqamCompletePath .mcp-lesson{border-bottom:1px solid var(--line);padding:10px 0}#maqamCompletePath .mcp-lesson button{margin-top:7px}#maqamCompletePath .mcp-quiz-choice{display:block;width:100%;text-align:right;background:white;border:1px solid var(--line);padding:10px;border-radius:10px;margin:7px 0}#maqamCompletePath .mcp-quiz-choice:focus{outline:2px solid var(--green)}';document.head.append(style);
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(_){const note=$('#mcpSummary');if(note)note.textContent='تعذر حفظ التقدم على هذا الجهاز.'}render()}
function stageOpen(i){return i===0||!!state.passed[stages[i-1].id]}
function count(){return stages.reduce((n,s)=>n+s.lessons.filter((_,j)=>state.completed[s.id+'_'+j]).length,0)}
function render(){
 const total=stages.reduce((n,x)=>n+x.lessons.length,0),done=count(),pct=Math.round(done/total*100);
 $('#mcpTotal').textContent=pct+'%';$('#mcpBar').style.width=pct+'%';
 const currentIndex=stages.findIndex((x,i)=>!state.passed[x.id]);
 const current=currentIndex<0?null:stages[currentIndex];
 const lessonIndex=current?current.lessons.findIndex((_,j)=>!state.completed[current.id+'_'+j]):-1;
 $('#mcpSummary').textContent=done+' من '+total+' درسًا';
 if(!current){
  $('#mcpCurrent').innerHTML='<h3>أكملت جميع مراحل المنهج</h3><p>يمكنك العودة إلى أي مرحلة للمراجعة، واستمر في القراءة والتطبيق مع معلّمك.</p>';
 }else{
  const ready=lessonIndex<0;
  const lesson=ready?null:current.lessons[lessonIndex];
  const today=new Date().toISOString().slice(0,10);
  let dueReview=null;
  stages.forEach((st,si)=>st.lessons.forEach((ls,li)=>{const dates=state.reviewDue?.[st.id+'_'+li];if(!dueReview&&Array.isArray(dates)&&dates.length&&dates[0]<=today)dueReview={stage:si,lesson:li,title:ls[0]}}));
  $('#mcpCurrent').innerHTML='<span class="tag">'+esc(current.level)+'</span><h3>'+esc(current.title)+'</h3><p>'+esc(current.goal)+'</p><div class="mcp-current-meta">'+(ready?'اكتملت دروس المرحلة — الاختبار جاهز':'الدرس التالي: '+esc(lesson[0]))+'</div><button class="btn gold" id="mcpContinue">'+(ready?'ابدأ اختبار المرحلة':'تابع الدرس')+'</button>'+(dueReview?'<div class="mcp-due-review"><b>مراجعة مستحقة</b><span>'+esc(dueReview.title)+'</span><button class="btn light" id="mcpReviewDue">ابدأ المراجعة</button></div>':'');
  $('#mcpContinue').onclick=()=>ready?openQuiz(currentIndex):openStage(currentIndex,lessonIndex);
  if(dueReview)$('#mcpReviewDue').onclick=()=>openStage(dueReview.stage,dueReview.lesson,true);
 }
 $('#mcpStages').innerHTML=stages.map((x,i)=>{
  const n=x.lessons.filter((_,j)=>state.completed[x.id+'_'+j]).length;
  const passed=!!state.passed[x.id],open=stageOpen(i);
  return '<article class="mcp-stage"><span class="tag">'+esc(x.level)+'</span><h3>'+esc(x.title)+'</h3><p>'+n+' / '+x.lessons.length+' دروس'+(passed?' · مكتملة':'')+'</p><button class="btn light" data-stage="'+i+'" '+(!open?'disabled':'')+'>'+(passed?'مراجعة المرحلة':open?'فتح المرحلة':'تُفتح بعد المرحلة السابقة')+'</button></article>';
 }).join('');
 $$('[data-stage]').forEach(btn=>btn.onclick=()=>openStage(+btn.dataset.stage));
 $('#mcpLesson').hidden=true;$('#mcpQuiz').hidden=true;
}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function targetForStage(id){
 return ({start:'tajweed',letters:'tajweed',vowels:'tajweed',articulation:'tajweed',tajweed:'tajweed',mushaf:'hifz',memorize:'hifz',voice:'voice',maqamat:'maqam',mastery:'tajweed'})[id]||'tajweed';
}
function openStage(i,j,reviewMode=false){
 if(!stageOpen(i))return;
 const stage=stages[i],index=Number.isInteger(j)?j:Math.max(0,stage.lessons.findIndex((_,k)=>!state.completed[stage.id+'_'+k]));
 if(index<0||index>=stage.lessons.length){openQuiz(i);return}
 const lesson=stage.lessons[index],key=stage.id+'_'+index,el=$('#mcpLesson');
 $('#mcpQuiz').hidden=true;el.hidden=false;
 el.innerHTML='<button class="btn light" id="mcpBack">رجوع للمسار</button><div class="mcp-lesson-progress"><span>المرحلة '+(i+1)+' · الدرس '+(index+1)+' من '+stage.lessons.length+'</span><div class="progress"><i style="width:'+((index+1)/stage.lessons.length*100)+'%"></i></div></div><h2>'+esc(lesson[0])+'</h2><h3>افهم الفكرة</h3><p class="mcp-explain">'+esc(lesson[1])+'</p><div class="mcp-practice"><b>طبّق الآن</b><p>'+esc(lesson[2])+'</p><button class="btn light" id="mcpOpenTool">افتح أداة التطبيق</button></div><label class="mcp-confirm"><input type="checkbox" id="mcpPracticeDone"> نفذت التدريب بنفسي</label><button class="btn gold" id="mcpComplete" '+(state.completed[key]?'':'disabled')+'>'+(reviewMode?'سجل إتمام المراجعة':state.completed[key]?'تم تسجيل التدريب ✓':'تأكيد إتمام التدريب')+'</button><p class="muted" id="mcpFeedback" aria-live="polite"></p>';
 $('#mcpBack').onclick=()=>{el.hidden=true;render()};
 $('#mcpOpenTool').onclick=()=>{try{localStorage.setItem('maqamGuidedPracticePreset',targetForStage(stage.id))}catch(_){}if(typeof window.go==='function')window.go('practice')};
 const check=$('#mcpPracticeDone');
 check.checked=!!state.completed[key];
 $('#mcpComplete').disabled=!check.checked&&!state.completed[key];
 check.onchange=()=>{$('#mcpComplete').disabled=!check.checked};
 $('#mcpComplete').onclick=()=>{
  if(!check.checked)return;
  state.completed[key]=true;
  state.currentStage=i;state.currentLesson=Math.min(index+1,stage.lessons.length-1);
  state.reviewDue=state.reviewDue||{};
  if(reviewMode){const dates=state.reviewDue[key]||[];dates.shift();if(dates.length)state.reviewDue[key]=dates;else delete state.reviewDue[key];}
  else if(!state.reviewDue[key])state.reviewDue[key]=[1,3,7].map(days=>{const d=new Date();d.setDate(d.getDate()+days);return d.toISOString().slice(0,10)});
  save();
  if(reviewMode){$('#mcpLesson').hidden=true;render();return}
  const next=stage.lessons.findIndex((_,k)=>!state.completed[stage.id+'_'+k]);
  if(next>=0)openStage(i,next);else openQuiz(i);
 };
}
const quizBank=[
[['ما الهدف الأول من الأكاديمية؟',['جمال الصوت فقط','صحة القراءة والتدرج في التعلم','سرعة ختم القرآن'],1],['ماذا تفعل عند عدم فهم حكم؟',['تخمنه','تتركه دون سؤال','تسأل معلّمًا وتراجع مرجعًا موثوقًا'],2],['هل تحليل الصوت يثبت صحة التجويد؟',['لا','نعم دائمًا','إذا كان الصوت مرتفعًا'],0]],
[['ما الفرق بين اسم الحرف وصوته؟',['لا فرق','اسم الحرف اسمه التعليمي وصوته يتحدد في النطق','كل حرف ينطق باسمه كاملًا'],1],['ما أهمية النقاط؟',['زينة فقط','تساعد على تمييز الحروف','لا تؤثر في القراءة'],1],['كيف تتعلم الحروف المتقاربة؟',['بالنظر فقط','بالتخمين','بالسماع والتطبيق والتصحيح'],2]],
[['هل الفتحة حرف مد؟',['نعم','لا، حركة قصيرة','هي سكون'],1],['ما معنى الشدة في أساسها؟',['حرف مشدد في الأداء','إطالة كل كلمة','رفع الصوت'],0],['هل يحدد مقدار المد عشوائيًا؟',['نعم','بحسب سرعة القارئ','لا، يتلقى وفق الحكم والرواية'],2]],
[['كم عدد المخارج العامة المشهورة؟',['خمسة','ثلاثة','سبعة'],0],['هل تكفي الرسوم لضبط مخرج الحرف؟',['نعم','لا، لا بد من التلقي والتطبيق','إذا حفظنا الاسم فقط'],1],['هل الهمس يعني خفض الصوت دائمًا؟',['نعم','يعني الصراخ','لا، صفة حرف تدرس بضوابطها'],2]],
[['ما أحكام النون الساكنة والتنوين؟',['اثنان','أربعة','ستة'],1],['هل الغنة تعني رفع الصوت؟',['لا','نعم','تعني المد الطويل دائمًا'],0],['ما المرجع في تطبيق المدود؟',['التخمين','تقليد السرعة','المعلم والرواية والقاعدة المتلقاة'],2]],
[['ماذا تفعل عند اختلاف عرض رقمي عن المصحف؟',['تعتمد أي تطبيق','تتحقق من مصحف معتمد','تعدل النص بنفسك'],1],['ما الذي يحدد الصفحة والسورة؟',['بيانات المصحف المعتمد','تردد الصوت','سرعة القراءة'],0],['كيف تصحح خطأ قراءة؟',['تخفيه','تسرع','تحدده وتعرضه على معلم'],2]],
[['ما دورة الحفظ؟',['استمع وردد واسترجع وراجع','اقرأ مرة وانتهى','احفظ دون مراجعة'],0],['لماذا نراجع على فترات؟',['لزيادة السرعة','لتثبيت المحفوظ وتقليل النسيان','لإلغاء الجديد'],1],['هل مقدار الحفظ ثابت للجميع؟',['نعم','يجب أن يكون كبيرًا','لا، يناسب قدرة المتعلم'],2]],
[['ما الطبقة الصوتية؟',['حدة الصوت أو غلظه','اسم المقام','حكم التجويد'],0],['ماذا تفعل عند ألم أو بحة؟',['تزيد التدريب','تتوقف وترتاح','ترفع الصوت'],1],['هل يجب تقليد طبقة قارئ آخر؟',['نعم','دائمًا','لا، الأداء في مدى مريح'],2]],
[['هل الطبقة وحدها تحدد المقام؟',['لا','نعم','إذا كانت عالية'],0],['ما المقامات الثمانية التي تدرسها الأكاديمية؟',['البياتي والرست والنهاوند والحجاز والعجم والصبا والسيكاه والكرد','أسماء طبقات الصوت','أحكام النون فقط'],0],['ما الأولوية في التلاوة؟',['الزخرفة','سلامة الحروف والتجويد','رفع الصوت'],1]],
[['هل التحليل الآلي يمنح إجازة؟',['لا','نعم','إذا سجل 100%'],0],['من يراجع الأداء العملي؟',['التطبيق وحده','المتعلم فقط','معلم مؤهل يستمع مباشرة'],2],['ما أفضل خطة تحسين؟',['تحديد الأخطاء والتدرب ومراجعتها','تقليد أي صوت','زيادة الطبقة'],0]]
];
function openQuiz(i){
 const stage=stages[i],qs=quizBank[i],el=$('#mcpQuiz');
 if(stage.lessons.some((_,j)=>!state.completed[stage.id+'_'+j])){openStage(i);return}
 $('#mcpLesson').hidden=true;el.hidden=false;
 el.innerHTML='<button class="btn light" id="mcpQuizBack">رجوع للدروس</button><h2>اختبار '+esc(stage.title)+'</h2><p>أجب عن الأسئلة الثلاثة. تحتاج إلى إجابتين صحيحتين للانتقال، ويمكنك إعادة المحاولة دون عقوبة.</p>'+qs.map((q,j)=>'<fieldset class="mcp-question"><legend>'+(j+1)+'. '+esc(q[0])+'</legend>'+q[1].map((answer,k)=>'<label class="mcp-quiz-choice"><input type="radio" name="mcpq'+j+'" value="'+k+'"> '+esc(answer)+'</label>').join('')+'</fieldset>').join('')+'<button class="btn gold" id="mcpSubmit">تصحيح الإجابات</button><p id="mcpResult" aria-live="polite"></p>';
 $('#mcpQuizBack').onclick=()=>openStage(i);
 $('#mcpSubmit').onclick=()=>{
  let score=0;
  for(let j=0;j<qs.length;j++){const value=$('input[name="mcpq'+j+'"]:checked',el);if(!value){$('#mcpResult').textContent='أكمل الإجابات الثلاثة أولًا.';return}if(+value.value===qs[j][2])score++}
  const pct=Math.round(score/qs.length*100);
  if(score>=2){
   state.passed[stage.id]={score:pct,date:new Date().toISOString()};
   try{localStorage.setItem(KEY,JSON.stringify(state))}catch(_){}
   $('#mcpResult').textContent='نتيجتك '+pct+'% — اجتزت المرحلة.';
   const nextButton=document.createElement('button');nextButton.className='btn gold';nextButton.type='button';nextButton.textContent='انتقل إلى المرحلة التالية';nextButton.onclick=()=>render();$('#mcpResult').append(' ',nextButton);
  }else{$('#mcpResult').textContent='نتيجتك '+pct+'%. راجع الدروس ثم أعد الاختبار.'}
 };
}

render();
})();