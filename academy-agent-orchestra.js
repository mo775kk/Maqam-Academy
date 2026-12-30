(()=>{'use strict';
if(document.getElementById('maqamAgentOrchestra'))return;
const agents=[
{id:'curriculum',icon:'📚',name:'وكيل هندسة المنهج',role:'يرتب الدروس من التأسيس إلى الإتقان ويقترح الخطوة التعليمية التالية.',target:'tajweed',task:'راجع درسًا واحدًا ثم نفّذ تمرينه. لا تنتقل قبل فهم الأساس.'},
{id:'quran',icon:'📖',name:'وكيل المصحف والمصادر',role:'يتابع مصدر النص والصفحات والمواضع والتنزيل دون اتصال.',target:'hifz',task:'افتح المصحف، وتأكد من السورة والموضع ومصدر النص قبل الحفظ.'},
{id:'tajweed',icon:'🧭',name:'وكيل التجويد والمخارج',role:'ينظم موضوعات المخارج والصفات والأحكام ويجهز أسئلة مراجعة.',target:'tajweed',task:'اختر حكمًا أو مخرجًا واحدًا، واستمع إلى نموذج موثوق ثم اعرض أداءك على معلم.'},
{id:'voice',icon:'🎙️',name:'وكيل هندسة الصوت',role:'يساعدك على فهم الطبقة والتردد والاستقرار وحدود القياس الرقمي.',target:'identify',task:'سجل عينة قصيرة في مكان هادئ، وراقب المؤشر دون مطاردة طبقة أعلى.'},
{id:'maqam',icon:'🎼',name:'وكيل المقامات',role:'يرتب التعرف السمعي على المقامات ويمنع الخلط بين النغمة وصحة التلاوة.',target:'learn',task:'اختر مثالًا موثقًا، واكتب ما تسمعه، ثم راجع وصفك مع متخصص.'},
{id:'hifz',icon:'🧠',name:'وكيل الحفظ والمراجعة',role:'يبني جلسة تجمع الاستماع والترديد والاسترجاع والمراجعة المتباعدة.',target:'hifz',task:'ابدأ بمقطع صغير، استرجعه دون نظر، ثم راجع مواضع النسيان.'},
{id:'mentor',icon:'🤝',name:'وكيل متابعة المعلم',role:'يجهز نقاطًا واضحة لعرضها على معلمك ويؤكد أن التقييم العملي بشري.',target:'progress',task:'سجل سؤالًا محددًا أو موضعًا يحتاج تصحيحًا واعرضه على معلم مؤهل.'},
{id:'quality',icon:'🛡️',name:'وكيل الجودة والخصوصية',role:'يراجع حدود الأدوات، وحفظ التسجيلات محليًا، ووضوح التنبيهات.',target:'progress',task:'تأكد من أن الميكروفون متوقف بعد التسجيل وأن ملفاتك لم تُشارك دون إذنك.'},
{id:'access',icon:'⚡',name:'وكيل الأداء وتجربة الاستخدام',role:'يركز على سهولة الوصول، سرعة الهاتف، العمل دون إنترنت، وسلامة التنقل.',target:'home',task:'جرّب التطبيق على هاتفك، وتأكد أن النص والأزرار واضحة وسهلة الاستخدام.'}
];
const style=document.createElement('style');style.textContent=`
#maqamAgentOrchestra{--mao-ink:#153c32;--mao-gold:#b78d43;margin:16px 0}
#maqamAgentOrchestra .mao-hero{background:linear-gradient(130deg,#102f29,#1c5946);color:#fff;border-radius:22px;padding:22px;position:relative;overflow:hidden}
#maqamAgentOrchestra .mao-hero:after{content:'۞';position:absolute;left:12px;bottom:-68px;font-size:180px;color:#ffffff0d;pointer-events:none}
#maqamAgentOrchestra .mao-kicker{color:#efd49a;font-size:.82rem}
#maqamAgentOrchestra .mao-hero h2{margin:4px 0 8px;font-size:1.45rem}
#maqamAgentOrchestra .mao-hero p{max-width:720px;color:#e1eee6;margin:0}
#maqamAgentOrchestra .mao-status{display:inline-flex;align-items:center;gap:7px;border:1px solid #ffffff3a;background:#ffffff12;border-radius:99px;padding:5px 10px;font-size:.76rem;margin-top:12px}
#maqamAgentOrchestra .mao-dot{width:8px;height:8px;border-radius:50%;background:#e8c979;display:inline-block}
#maqamAgentOrchestra .mao-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:11px;margin-top:14px}
#maqamAgentOrchestra .mao-agent{background:var(--paper,#fffdf7);border:1px solid var(--line,#e5ddc9);border-radius:16px;padding:14px;min-width:0}
#maqamAgentOrchestra .mao-agent h3{font-size:1rem;margin:5px 0;color:var(--mao-ink)}
#maqamAgentOrchestra .mao-agent p{font-size:.84rem;color:var(--muted,#66766d);margin:5px 0 10px;min-height:48px}
#maqamAgentOrchestra .mao-icon{font-size:1.5rem}
#maqamAgentOrchestra .mao-chip{display:inline-block;font-size:.7rem;border-radius:99px;padding:3px 8px;background:#edf2e9;color:#27543e}
#maqamAgentOrchestra .mao-agent button{font-size:.82rem;padding:8px 11px}
#maqamAgentOrchestra .mao-board{display:grid;grid-template-columns:1.2fr .8fr;gap:12px;margin-top:14px}
#maqamAgentOrchestra .mao-panel{background:var(--paper,#fffdf7);border:1px solid var(--line,#e5ddc9);border-radius:16px;padding:16px}
#maqamAgentOrchestra .mao-panel h3{margin:0 0 8px;color:var(--mao-ink)}
#maqamAgentOrchestra .mao-steps{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}
#maqamAgentOrchestra .mao-step{border:1px solid var(--line,#e5ddc9);border-radius:12px;padding:9px;text-align:center;font-size:.78rem}
#maqamAgentOrchestra .mao-step b{display:block;color:var(--mao-gold);font-size:1rem}
#maqamAgentOrchestra .mao-task{background:#f4f0e4;border-right:3px solid var(--mao-gold);border-radius:10px;padding:12px;margin:9px 0;font-size:.9rem}
#maqamAgentOrchestra .mao-disclaimer{font-size:.78rem;color:var(--muted,#66766d);margin-top:10px}
@media(max-width:800px){#maqamAgentOrchestra .mao-grid{grid-template-columns:repeat(2,minmax(0,1fr))}#maqamAgentOrchestra .mao-board{grid-template-columns:1fr}}
@media(max-width:420px){#maqamAgentOrchestra .mao-grid{grid-template-columns:1fr}#maqamAgentOrchestra .mao-steps{grid-template-columns:repeat(2,1fr)}#maqamAgentOrchestra .mao-agent p{min-height:0}}
`;document.head.appendChild(style);
const section=document.createElement('section');section.className='view';section.id='agent-team';section.innerHTML=`
<div id="maqamAgentOrchestra">
 <div class="mao-hero"><span class="mao-kicker">مركز قيادة الأكاديمية</span><h2>مجلس الخبراء وتنسيق المهام</h2><p>تسع تخصصات تعمل وفق مسار واحد: فهم احتياج الطالب، توجيهه إلى الأداة المناسبة، حماية خصوصيته، ثم مراجعة التقدم. الوظائف الحالية إرشادية ومحلية؛ لا ندّعي اتصال وكلاء ذكاء اصطناعي سحابيين قبل إعداد خادم آمن.</p><span class="mao-status"><i class="mao-dot"></i> التنسيق المحلي متاح • الاتصال الذكي السحابي غير مفعّل</span></div>
 <div class="sectionhead"><h2>فريق التخصصات</h2><span class="muted">اختر التخصص لتنفيذ مهمته الإرشادية</span></div>
 <div class="mao-grid" id="maoAgents"></div>
 <div class="mao-board">
  <div class="mao-panel"><h3>سير العمل الموحد</h3><div class="mao-steps"><div class="mao-step"><b>01</b>فهم المستوى</div><div class="mao-step"><b>02</b>اختيار المهمة</div><div class="mao-step"><b>03</b>تنفيذ وتدريب</div><div class="mao-step"><b>04</b>مراجعة التقدم</div></div><div class="mao-task" id="maoPlan" aria-live="polite">اضغط «جهّز خطة اليوم» ليقترح النظام خطوة عملية من بيانات التقدم المحفوظة على جهازك.</div><button class="btn gold" id="maoBuildPlan">جهّز خطة اليوم</button> <button class="btn light" id="maoOpenTask">افتح المهمة المقترحة</button></div>
  <div class="mao-panel"><h3>مؤشرات الجاهزية</h3><p class="muted">هذه مؤشرات توفر المزايا في نسخة الويب، وليست تقرير تدقيق أمني أو اعتمادًا علميًا.</p><div id="maoChecks"></div><p class="mao-disclaimer">لا يوجد رفع تلقائي للتسجيلات. لا يصدر النظام حكمًا آليًا بصحة التلاوة أو يمنح إجازة. أي وكيل متصل بخدمة خارجية سيحتاج موافقة واضحة وسياسة خصوصية وخادمًا يحتفظ بالأسرار.</p></div>
 </div>
</div>`;
const main=document.querySelector('main.main');if(!main)return;const home=document.getElementById('home');if(home)home.insertAdjacentElement('afterend',section);else main.appendChild(section);
const side=document.querySelector('.side');if(side&&!side.querySelector('[data-view="agent-team"]')){const b=document.createElement('button');b.className='navbtn';b.dataset.view='agent-team';b.innerHTML='<span>✦</span>مجلس الخبراء';side.appendChild(b)}
const bottom=document.querySelector('.bottomnav');if(bottom&&!bottom.querySelector('[data-view="agent-team"]')){const b=document.createElement('button');b.dataset.view='agent-team';b.innerHTML='✦<br>الفريق';bottom.appendChild(b)}
const homeHero=home?.querySelector('.hero');if(homeHero&&!home.querySelector('[data-go="agent-team"]')){const b=document.createElement('button');b.className='btn light';b.dataset.go='agent-team';b.textContent='مجلس الخبراء';b.style.marginInlineStart='7px';homeHero.querySelector('button')?.insertAdjacentElement('afterend',b)}
const $=s=>section.querySelector(s);let suggested='home';
function go(id){document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id===id));document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===id));window.scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('[data-view="agent-team"]').forEach(b=>b.addEventListener('click',()=>go('agent-team')));
home?.querySelectorAll('[data-go="agent-team"]').forEach(b=>b.addEventListener('click',()=>go('agent-team')));
$('#maoAgents').innerHTML=agents.map(a=>'<article class="mao-agent"><span class="mao-icon">'+a.icon+'</span><h3>'+a.name+'</h3><p>'+a.role+'</p><span class="mao-chip">مسار: '+a.target+'</span><div style="margin-top:10px"><button class="btn" type="button" data-agent="'+a.id+'">تنفيذ المهمة</button></div></article>').join('');
section.querySelectorAll('[data-agent]').forEach(b=>b.addEventListener('click',()=>{const a=agents.find(x=>x.id===b.dataset.agent);if(!a)return;suggested=a.target;$('#maoPlan').textContent=a.name+': '+a.task;go(a.target);}));
const checks=[['مصحف وتصفح','hifz'],['تدريب صوت','identify'],['مكتبة المقامات','learn'],['منهج تدريجي','maqamCompletePath'],['مدرس صوتي','maqamAudioTeacher']];
$('#maoChecks').innerHTML=checks.map(([n,id])=>'<div style="display:flex;justify-content:space-between;gap:8px;padding:7px 0;border-bottom:1px solid var(--line,#e5ddc9)"><span>'+n+'</span><b data-check="'+id+'">جارٍ الفحص</b></div>').join('');
checks.forEach(([n,id])=>{const el=document.getElementById(id);const b=$('[data-check="'+id+'"]');b.textContent=el?'متاح في الواجهة':'غير موجود';b.style.color=el?'#28754b':'#9a5a35';});
$('#maoBuildPlan').addEventListener('click',()=>{
 const read=(key,fallback)=>{try{const value=JSON.parse(localStorage.getItem(key)||'null');return value??fallback}catch(_){return fallback}};
 const progress=read('maqamAcademy_v2',{});
 const completed=Array.isArray(progress.done)?progress.done.filter(Number.isInteger).filter(n=>n>=0&&n<8).length:0;
 const reviews=read('maqamAyahReview_v1',[]);
 const today=new Date();today.setHours(0,0,0,0);
 const due=Array.isArray(reviews)?reviews.filter(item=>{if(!item||item.status==='مكتمل'||item.status==='done')return false;const date=new Date(item.dueAt||item.createdAt||0);return Number.isFinite(date.getTime())&&date<=today}):[];
 let plan;
 if(due.length){
  plan={target:'hifz',priority:'مراجعة مستحقة',text:'خطة اليوم: ابدأ بمراجعة '+due.length+' موضعًا مستحقًا. استمع أو اقرأ من المصحف، استرجع دون نظر، ثم حدّد ما يحتاج إلى تصحيح مع معلمك.'};
 }else if(completed===0){
  plan={target:'tajweed',priority:'تأسيس',text:'خطة اليوم: ابدأ بدرس تأسيسي واحد في الحروف أو التجويد. استمع للنموذج، نفّذ التمرين، ثم اطلب تصحيحًا مباشرًا من معلم.'};
 }else if(completed<4){
  plan={target:'hifz',priority:'تثبيت التعلم',text:'خطة اليوم: ثبّت ما تعلمته بمراجعة قصيرة، ثم احفظ مقطعًا صغيرًا بالاستماع والترديد والاسترجاع دون استعجال.'};
 }else{
  plan={target:'identify',priority:'تطبيق صوتي آمن',text:'خطة اليوم: نفّذ جلسة صوتية قصيرة ومريحة، راقب وضوح الإشارة وثبات الأداء، ثم اعرض موضعًا واحدًا على معلمك. لا ترفع طبقتك لإرضاء المؤشر.'};
 }
 suggested=plan.target;
 const result={date:new Date().toISOString().slice(0,10),generatedAt:new Date().toISOString(),completedLessons:completed,dueReviews:due.length,...plan};
 $('#maoPlan').textContent=plan.text+' (الدروس المكتملة: '+completed+' • المراجعات المستحقة: '+due.length+' • الأولوية: '+plan.priority+')';
 try{localStorage.setItem('maqamAgentOrchestra_v1',JSON.stringify(result))}catch(_){}
});
$('#maoOpenTask').addEventListener('click',()=>go(suggested));
document.addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(b&&b.dataset.view!=='agent-team'){const id=b.dataset.view;const viewId=id==='assessment'?'maqamAssessment':id;document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id===viewId));document.querySelectorAll('[data-view]').forEach(x=>x.classList.toggle('active',x.dataset.view===id));}});
})();