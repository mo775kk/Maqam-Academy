(()=>{'use strict';
if(document.getElementById('academyPlus'))return;
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='maqamAcademyPlus_v1';
const modules=[
{title:'مخارج الحروف',level:'الأساس',goal:'فهم مواضع خروج الحروف إجمالًا والتمييز بين المخارج العامة والخاصة بالتلقي.',topics:['الجوف والحلق واللسان والشفتان والخيشوم','مواضع الحروف المتقاربة وكيفية التمييز بينها','تطبيق عملي مع معلّم على حرف واحد في كل مرة'],practice:'اختر حرفًا واحدًا من درس المعلّم، واستمع إلى أدائه الصحيح ثم سجّل محاولتك واطلب ملاحظة محددة.'},
{title:'صفات الحروف',level:'الأساس',goal:'التعرف على الصفات التي تميز الحروف عند النطق، دون تكلف أو ضغط.',topics:['الهمس والجهر','الشدة والرخاوة والتوسط','الاستعلاء والاستفال والإطباق والانفتاح','الصفات اللازمة والعارضة'],practice:'أنشئ مع معلّمك قائمة قصيرة بحرفين للمقارنة، ودوّن الفرق السمعي والعملي بينهما.'},
{title:'النون الساكنة والتنوين',level:'تطبيق',goal:'تمييز الأحكام الأربعة وتطبيقها في مواضعها من خلال التلقي.',topics:['الإظهار','الإدغام','الإقلاب','الإخفاء'],practice:'اطلب من معلّمك اختيار مواضع من المصحف لكل حكم، ثم اقرأها وسجّل الملاحظات دون الاعتماد على التقييم الآلي.'},
{title:'الميم الساكنة',level:'تطبيق',goal:'التعرف على أحكام الميم الساكنة ومراعاة الغنة ومخرج الشفتين.',topics:['الإخفاء الشفوي','الإدغام الشفوي','الإظهار الشفوي'],practice:'تدرّب على مواضع يحددها المعلم مع الانتباه إلى عدم المبالغة في الغنة.'},
{title:'الغنة',level:'تطبيق',goal:'فهم موضع الغنة ومقدارها في المواضع التي يشرحها المعلم.',topics:['الغنة صفة صوتية مرتبطة بالنون والميم','مواضع الغنة في الأحكام المختلفة','تجنب الضغط أو التصنع في الصوت'],practice:'استمع إلى نموذج معتمد ثم قارن وضوح الأداء مع المعلم، ولا تستخدم مؤشر التردد للحكم على صحة الغنة.'},
{title:'المدود',level:'متقدم',goal:'التعرف على أنواع المدود وأسبابها ومقاديرها وفق الرواية والطريق الذي تتعلمه.',topics:['المد الطبيعي','المدود الفرعية وأسبابها','المد المتصل والمنفصل واللازم والعارض للسكون','الالتزام بمقادير الرواية التي تتلقاها'],practice:'لا تعتمد على عدّ آلي أو مدة زمنية ثابتة من التطبيق؛ خذ مقدار المد من شيخك وفق الرواية.'},
{title:'أحكام اللام والراء',level:'متقدم',goal:'التعرف على مواضع التفخيم والترقيق كما يشرحها معلمك.',topics:['لام لفظ الجلالة','لام التعريف','مواضع تفخيم الراء وترقيقها','أثر السياق والحركة في الحكم'],practice:'دوّن المواضع التي يحددها المعلم وراجعها من المصحف المعتمد.'},
{title:'الوقف والابتداء',level:'متقدم',goal:'فهم أثر الوقف والابتداء في سلامة المعنى وصحة الأداء.',topics:['الوقف التام والكافي والحسن والقبيح في إطار تعليمي مبسط','علامات الوقف في المصحف','مراعاة المعنى عند الابتداء','التنفس دون الإخلال بالمعنى'],practice:'اختر موضعًا مع معلمك، واشرح سبب الوقف أو الوصل قبل التطبيق.'}
];
const plan=[
'تحديد هدف واقعي والاستماع إلى تلاوة مرتلة مع متابعة المصحف.',
'مراجعة مخارج الحروف العامة مع معلّم أو مصدر موثوق.',
'تدريب هادئ على حرفين متقاربين في المخرج.',
'الاستماع إلى تسجيلك وملاحظة وضوح الحروف فقط.',
'مراجعة صفات الهمس والجهر بالتلقي.',
'مقارنة الشدة والرخاوة في أمثلة يختارها المعلم.',
'مراجعة أسبوعية: ما الذي تحسن؟ وما السؤال الذي تحتاج طرحه؟',
'التعرف على أحكام النون الساكنة والتنوين.',
'تحديد مواضع الإظهار مع المعلم.',
'مراجعة الإدغام في مواضعه.',
'التعرف على الإقلاب والإخفاء.',
'تدريب تطبيقي على مواضع متنوعة يختارها المعلم.',
'مراجعة الميم الساكنة وأحكامها.',
'الاستماع إلى الغنة ومراجعة أدائها دون مبالغة.',
'مراجعة أسبوعية للتجويد وتسجيل الأسئلة.',
'التعرف على المد الطبيعي.',
'مراجعة المدود الفرعية وأسبابها.',
'التدرب على المد المتصل والمنفصل وفق الرواية.',
'مراجعة المد اللازم والعارض للسكون.',
'الاستماع إلى تلاوتك ومراجعة المد مع معلمك.',
'التعرف على أحكام اللام والراء.',
'تطبيق أحكام التفخيم والترقيق في مواضع مختارة.',
'مراجعة علامات الوقف في المصحف.',
'التعرف على الوقف والابتداء وأثرهما في المعنى.',
'تطبيق وقف وابتداء يحدده المعلم.',
'مراجعة عامة لمخارج الحروف وصفاتها.',
'مراجعة عامة لأحكام النون والميم والغنة.',
'مراجعة عامة للمدود والوقف والابتداء.',
'جلسة تلاوة كاملة مع تدوين الملاحظات.',
'تقييم ذاتي ووضع خطة الشهر التالي مع المعلّم.'
];
let state;try{state=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){state={}}
if(!Array.isArray(state.done))state.done=[];
if(!state.notes||typeof state.notes!=='object')state.notes={};
if(!Number.isInteger(state.day))state.day=1;
const host=$('#tajweed');if(!host)return;
const wrap=document.createElement('section');wrap.id='academyPlus';wrap.className='card';wrap.style.marginTop='16px';
wrap.innerHTML=`
<div class="sectionhead"><div><h2>المسار المتكامل للتجويد</h2><div class="muted">منهج منظم للمراجعة والتطبيق مع المعلّم، مستقل عن دراسة المقامات.</div></div><span class="badge">8 وحدات تعليمية</span></div>
<div class="notice">هذا منهج إرشادي للمذاكرة، وليس اعتمادًا علميًا أو تصحيحًا آليًا. تختلف بعض التفاصيل بحسب الرواية والطريق؛ اعتمد في التطبيق على معلّم متقن ومصحف معتمد.</div>
<div class="academy-plus-progress"><div id="tajweedProgressFill"></div></div>
<p class="muted" id="tajweedProgressText"></p>
<div class="grid" id="tajweedModules"></div>
<div id="tajweedModuleDetail" class="card" hidden style="margin-top:12px"></div>
<div class="sectionhead"><div><h2>خطة 30 يومًا</h2><div class="muted">خطة مرنة؛ يمكنك إنجاز الأيام بالترتيب أو الرجوع للمراجعة.</div></div><span class="badge" id="planCount">0 / 30</span></div>
<div class="academy-plan-head"><button class="btn light" id="planPrev">اليوم السابق</button><strong id="planDayTitle">اليوم 1</strong><button class="btn light" id="planNext">اليوم التالي</button></div>
<div class="card" id="planToday"></div>
<div class="academy-plan-grid" id="planDays"></div>
<div class="sectionhead"><div><h2>دفتر الملاحظات</h2><div class="muted">سجل أسئلتك وملاحظاتك لعرضها على معلّمك.</div></div></div>
<label for="academyNoteDate">تاريخ الملاحظة</label><input id="academyNoteDate" class="field" type="date">
<label for="academyNoteText">ملاحظتك أو السؤال الذي تريد مراجعته</label><textarea id="academyNoteText" class="field" rows="3" placeholder="اكتب الملاحظة هنا..."></textarea>
<div class="rec-actions"><button class="btn gold" id="saveAcademyNote">حفظ الملاحظة</button><button class="btn light" id="exportAcademyNotes">تصدير الدفتر</button></div>
<div id="academyNotesList" class="muted"></div>
`;
host.appendChild(wrap);
const style=document.createElement('style');style.textContent=`
#academyPlus .academy-plus-progress{height:10px;background:#e8e4d8;border-radius:20px;overflow:hidden;margin:10px 0}
#academyPlus .academy-plus-progress>div{height:100%;width:0;background:linear-gradient(90deg,#236b54,#b38a3d);transition:width .2s}
#academyPlus .academy-plan-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:10px 0}
#academyPlus .academy-plan-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:7px;margin-top:12px}
#academyPlus .day-chip{border:1px solid var(--line);background:white;color:var(--ink);border-radius:10px;padding:8px 3px}
#academyPlus .day-chip.active{outline:2px solid var(--gold);background:var(--soft)}
#academyPlus .day-chip.done{background:#e5f0e8;border-color:#8eb29a}
#academyPlus .module-card{display:flex;flex-direction:column;gap:7px}
#academyPlus .module-card p{flex:1}
#academyPlus .note-item{padding:10px 0;border-bottom:1px solid var(--line)}
@media(max-width:600px){#academyPlus .academy-plan-grid{grid-template-columns:repeat(5,minmax(0,1fr))}#academyPlus .academy-plan-head .btn{padding:8px;font-size:.8rem}}
`;document.head.appendChild(style);
function persist(){localStorage.setItem(KEY,JSON.stringify(state))}
function renderModules(){
 const list=$('#tajweedModules');list.innerHTML=modules.map((m,i)=>'<article class="card module-card"><span class="tag">'+esc(m.level)+'</span><h3>'+esc(m.title)+'</h3><p>'+esc(m.goal)+'</p><button class="btn '+(state.done.includes(i)?'light':'')+'" data-module="'+i+'">'+(state.done.includes(i)?'مكتملة ✓':'دراسة الوحدة')+'</button></article>').join('');
 list.querySelectorAll('[data-module]').forEach(b=>b.onclick=()=>showModule(+b.dataset.module));
 const n=state.done.length;$('#tajweedProgressFill').style.width=(n/modules.length*100)+'%';$('#tajweedProgressText').textContent='أنجزت '+n+' من '+modules.length+' وحدات تجويد.';
}
function showModule(i){const m=modules[i],el=$('#tajweedModuleDetail');el.hidden=false;el.innerHTML='<button class="btn light" id="closeTajweedModule">إغلاق</button><span class="tag">'+esc(m.level)+'</span><h3>'+esc(m.title)+'</h3><p>'+esc(m.goal)+'</p><h4>موضوعات الوحدة</h4><ul>'+m.topics.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul><h4>تطبيق مقترح</h4><p>'+esc(m.practice)+'</p><div class="notice">بعد التطبيق، سجّل ملاحظات معلّمك في دفتر الملاحظات. لا تعتمد على نتيجة مؤشر الصوت للحكم على صحة هذا الباب.</div><button class="btn gold" id="markTajweedDone">'+(state.done.includes(i)?'إلغاء إكمال الوحدة':'تسجيل إكمال الوحدة')+'</button>';$('#closeTajweedModule').onclick=()=>el.hidden=true;$('#markTajweedDone').onclick=()=>{state.done=state.done.includes(i)?state.done.filter(x=>x!==i):[...state.done,i];persist();renderModules();showModule(i)};el.scrollIntoView({behavior:'smooth',block:'start'})}
function renderPlan(){
 const day=Math.max(1,Math.min(30,state.day));state.day=day;
 $('#planDayTitle').textContent='اليوم '+day+' من 30';$('#planCount').textContent=state.planDone?.length||0+' / 30';
 const done=Array.isArray(state.planDone)?state.planDone:[];
 $('#planCount').textContent=done.length+' / 30';
 $('#planToday').innerHTML='<span class="tag">'+(done.includes(day)?'تم الإنجاز ✓':'مهمة اليوم')+'</span><h3>'+esc(plan[day-1])+'</h3><p class="muted">المدة المقترحة: 15–25 دقيقة، ويمكن تقليلها حسب قدرتك وظروفك.</p><button class="btn '+(done.includes(day)?'light':'gold')+'" id="togglePlanDay">'+(done.includes(day)?'إلغاء تسجيل الإنجاز':'تسجيل إنجاز اليوم')+'</button>';
 $('#togglePlanDay').onclick=()=>{state.planDone=done.includes(day)?done.filter(x=>x!==day):[...done,day];persist();renderPlan()};
 $('#planDays').innerHTML=plan.map((p,i)=>'<button class="day-chip '+(day===i+1?'active ':'')+(done.includes(i+1)?'done':'')+'" data-day="'+(i+1)+'" aria-label="اليوم '+(i+1)+'">'+(i+1)+(done.includes(i+1)?' ✓':'')+'</button>').join('');
 $('#planDays').querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>{state.day=+b.dataset.day;persist();renderPlan()});
}
$('#planPrev').onclick=()=>{state.day=Math.max(1,state.day-1);persist();renderPlan()};
$('#planNext').onclick=()=>{state.day=Math.min(30,state.day+1);persist();renderPlan()};
function renderNotes(){const entries=Object.entries(state.notes).sort((a,b)=>b[0].localeCompare(a[0]));$('#academyNotesList').innerHTML=entries.length?entries.map(([date,note])=>'<div class="note-item"><b>'+esc(date)+'</b><p>'+esc(note)+'</p><button class="btn light" data-edit-note="'+esc(date)+'">تعديل</button> <button class="btn light" data-delete-note="'+esc(date)+'">حذف</button></div>').join(''):'لا توجد ملاحظات محفوظة بعد.';$('#academyNotesList').querySelectorAll('[data-edit-note]').forEach(b=>b.onclick=()=>{$('#academyNoteDate').value=b.dataset.editNote;$('#academyNoteText').value=state.notes[b.dataset.editNote];$('#academyNoteText').focus()});$('#academyNotesList').querySelectorAll('[data-delete-note]').forEach(b=>b.onclick=()=>{if(confirm('حذف هذه الملاحظة؟')){delete state.notes[b.dataset.deleteNote];persist();renderNotes()}})}
$('#academyNoteDate').value=new Date().toISOString().slice(0,10);
$('#saveAcademyNote').onclick=()=>{const date=$('#academyNoteDate').value,text=$('#academyNoteText').value.trim();if(!date||!text){alert('أدخل التاريخ والملاحظة أولًا.');return}state.notes[date]=text;persist();$('#academyNoteText').value='';renderNotes()};
$('#exportAcademyNotes').onclick=()=>{const blob=new Blob([JSON.stringify({format:'maqam-academy-notes',version:1,notes:state.notes},null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='maqam-academy-notes.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
renderModules();renderPlan();renderNotes();persist();
})();