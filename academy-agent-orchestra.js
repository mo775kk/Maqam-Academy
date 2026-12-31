(()=>{'use strict';
const main=document.querySelector('main.main');
if(!main||document.getElementById('agent-team'))return;
const agents=[
{id:'curriculum',icon:'📚',name:'خبير المنهج',role:'يرتب التعلم من الحروف والتجويد إلى الحفظ والتطبيق.',task:'ابدأ بدرس تأسيسي واحد، نفّذ تمرينه، ثم دوّن السؤال الذي يحتاج إلى مراجعة مع المعلم.',target:'tajweed',targetName:'التأسيس والتجويد'},
{id:'quran',icon:'📖',name:'خبير المصحف',role:'يساعد في الوصول إلى السورة والآية والصفحة ومصدر النص.',task:'افتح المصحف، اقرأ مقدارًا صغيرًا، وتأكد من موضعك ومصدر النص قبل الحفظ.',target:'recitation',targetName:'المصحف والتلاوة'},
{id:'tajweed',icon:'🧭',name:'خبير التجويد والمخارج',role:'ينظم دراسة المخارج والصفات وأحكام التلاوة.',task:'اختر مخرجًا أو حكمًا واحدًا، استمع إلى نموذج موثوق، واطلب تصحيح الأداء من معلم.',target:'tajweed',targetName:'التأسيس والتجويد'},
{id:'voice',icon:'🎙️',name:'خبير الصوت',role:'يفسر مؤشرات الطبقة والتردد والاستقرار وحدود القياس.',task:'سجل عينة قصيرة بصوت مريح، وراقب المؤشر دون رفع طبقتك أو إجهاد صوتك.',target:'identify',targetName:'مختبر الصوت'},
{id:'maqam',icon:'🎼',name:'خبير المقامات',role:'يرتب التعرف السمعي على المقامات ويشرح الفروق بينها.',task:'اختر مقامًا واحدًا، استمع إلى مثال موثوق، وسجل ما لاحظته عن مسار الجملة ثم راجعه مع متخصص.',target:'learn',targetName:'مدرسة المقامات'},
{id:'hifz',icon:'🧠',name:'خبير الحفظ والمراجعة',role:'ينظم الاستماع والترديد والاسترجاع والمراجعة المتباعدة.',task:'ابدأ بمقطع صغير، استرجعه دون نظر، ثم سجل موضعًا واحدًا يحتاج إلى إعادة.',target:'recitation',targetName:'المصحف والتلاوة'},
{id:'mentor',icon:'🤝',name:'خبير متابعة المعلم',role:'يساعد على تنظيم الأسئلة ومواضع التصحيح ومتابعة التقدم.',task:'حدد موضعًا واحدًا لا تتقنه، واكتب سؤالك بوضوح لعرضه على معلم مؤهل.',target:'progress',targetName:'إنجازاتي'},
{id:'quality',icon:'🛡️',name:'خبير الجودة والخصوصية',role:'يراجع وضوح الأدوات وخصوصية التسجيلات وحدود النتائج.',task:'تحقق من إيقاف الميكروفون بعد التسجيل، ولا تشارك أي ملف صوتي دون موافقتك.',target:'progress',targetName:'إنجازاتي'},
{id:'access',icon:'⚡',name:'خبير سهولة الاستخدام',role:'يركز على سهولة القراءة والتنقل وسرعة الاستخدام على الهاتف.',task:'اختر قسمًا واحدًا، أكمل مهمته دون فتح نوافذ إضافية، ثم ارجع للرئيسية.',target:'home',targetName:'الرئيسية'}
];
const style=document.createElement('style');
style.textContent=`
#agent-team{max-width:920px;margin:0 auto}
#agent-team .expert-intro{padding:22px 20px;border-radius:16px;background:#174b3b;color:#fffdf2}
#agent-team .expert-intro h2{margin:0 0 7px;font:700 clamp(1.5rem,3vw,2rem)/1.5 "Amiri",serif}
#agent-team .expert-intro p{margin:0;color:#e5eee7;line-height:1.9}
#agent-team .expert-list{display:grid;grid-template-columns:1fr;gap:8px;margin-top:14px}
#agent-team .expert-row{display:flex;align-items:center;gap:12px;width:100%;padding:13px 14px;border:1px solid #e3e8e0;border-radius:12px;background:#fffefa;text-align:right;color:#263a32}
#agent-team .expert-row:focus-visible{outline:3px solid #b89550;outline-offset:2px}
#agent-team .expert-icon{display:grid;place-items:center;flex:0 0 42px;width:42px;height:42px;border-radius:11px;background:#edf3ed;font-size:1.25rem}
#agent-team .expert-copy{flex:1;min-width:0}
#agent-team .expert-copy strong{display:block;color:#174b3b;font-size:1rem}
#agent-team .expert-copy small{display:block;margin-top:2px;color:#718078;line-height:1.6}
#agent-team .expert-open{color:#98783c;font-size:.8rem;font-weight:800;white-space:nowrap}
#maqamExpertReader{position:fixed;inset:0;z-index:1000;display:none;align-items:center;justify-content:center;padding:18px;background:#102c25d9}
#maqamExpertReader.is-open{display:flex}
#maqamExpertReader .expert-reader-sheet{width:min(100%,680px);max-height:min(88svh,900px);overflow:auto;padding:clamp(22px,5vw,42px);border:1px solid #c5a765;border-radius:18px;background:#fffdf5;color:#263a32;box-shadow:0 20px 70px #0005}
#maqamExpertReader .expert-reader-close{display:flex;justify-content:flex-start;width:100%;margin-bottom:18px}
#maqamExpertReader h2{margin:10px 0 12px;color:#174b3b;font:700 clamp(1.8rem,5vw,2.6rem)/1.5 "Amiri",serif}
#maqamExpertReader p{font-size:clamp(1.08rem,2.6vw,1.3rem);line-height:2.15;color:#364b40}
#maqamExpertReader .expert-task{margin:20px 0;padding:17px;border-right:4px solid #b89550;border-radius:10px;background:#f3f1e8;font-size:clamp(1.05rem,2.5vw,1.25rem);line-height:2}
#maqamExpertReader .expert-reader-actions{display:flex;gap:9px;flex-wrap:wrap;margin-top:20px}
@media(max-width:560px){#agent-team .expert-row{padding:11px 10px;gap:9px}#agent-team .expert-icon{flex-basis:38px;width:38px;height:38px}#agent-team .expert-copy small{font-size:.78rem}#agent-team .expert-open{font-size:.72rem}#maqamExpertReader{padding:9px}#maqamExpertReader .expert-reader-sheet{max-height:92svh;padding:21px 17px}}
`;
document.head.append(style);
const section=document.createElement('section');
section.className='view';section.id='agent-team';
section.innerHTML=`
<div class="sectionhead"><div><h2>مجلس الخبراء</h2><p class="muted">دليل متخصصين يساعدك على اختيار الخطوة التعليمية التالية.</p></div></div>
<div class="expert-intro"><h2>مجلس الخبراء في مقام</h2><p>اختر خبيرًا واحدًا لقراءة مهمته كاملة. ستظهر التفاصيل وحدها بخط واضح، ثم يمكنك الانتقال مباشرة إلى القسم المطلوب.</p></div>
<div class="expert-list" id="maqamExpertList"></div>`;
main.append(section);
const side=document.querySelector('.side');
if(side&&!side.querySelector('[data-view="agent-team"]')){const b=document.createElement('button');b.className='navbtn';b.dataset.view='agent-team';b.innerHTML='<span>✦</span>مجلس الخبراء';side.append(b)}
const bottom=document.querySelector('.bottomnav');
if(bottom&&!bottom.querySelector('[data-view="agent-team"]')){const b=document.createElement('button');b.dataset.view='agent-team';b.innerHTML='✦<br>الخبراء';bottom.append(b)}
const more=document.getElementById('more');
if(more&&!more.querySelector('[data-go="agent-team"]')){const b=document.createElement('button');b.className='card more-tool';b.type='button';b.dataset.go='agent-team';b.innerHTML='<h3>مجلس الخبراء</h3><p>افتح دليل الخبراء واختر المهمة التي تحتاجها.</p>';more.querySelector('.grid')?.append(b)}
const list=section.querySelector('#maqamExpertList');
list.innerHTML=agents.map(a=>`<button class="expert-row" type="button" data-expert="${a.id}"><span class="expert-icon" aria-hidden="true">${a.icon}</span><span class="expert-copy"><strong>${a.name}</strong><small>${a.role}</small></span><span class="expert-open">اقرأ المهمة ←</span></button>`).join('');
const reader=document.createElement('div');reader.id='maqamExpertReader';reader.setAttribute('role','dialog');reader.setAttribute('aria-modal','true');reader.setAttribute('aria-labelledby','maqamExpertTitle');
reader.innerHTML='<div class="expert-reader-sheet"><div class="expert-reader-close"><button type="button" class="btn light" data-expert-close>إغلاق ×</button></div><div id="maqamExpertIcon" class="expert-icon"></div><h2 id="maqamExpertTitle"></h2><p id="maqamExpertRole"></p><div id="maqamExpertTask" class="expert-task"></div><div class="expert-reader-actions"><button type="button" class="btn gold" id="maqamExpertGo">افتح القسم المطلوب</button><button type="button" class="btn light" data-expert-close>عودة إلى المجلس</button></div></div>';
document.body.append(reader);
let selected=agents[0],returnFocus=null;
function close(){reader.classList.remove('is-open');reader.setAttribute('aria-hidden','true');document.body.style.overflow='';returnFocus?.focus?.()}
function open(a,trigger){selected=a;returnFocus=trigger;reader.querySelector('#maqamExpertIcon').textContent=a.icon;reader.querySelector('#maqamExpertTitle').textContent=a.name;reader.querySelector('#maqamExpertRole').textContent=a.role;reader.querySelector('#maqamExpertTask').textContent=a.task;reader.querySelector('#maqamExpertGo').textContent='افتح '+a.targetName;reader.classList.add('is-open');reader.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';reader.querySelector('[data-expert-close]').focus()}
list.addEventListener('click',e=>{const b=e.target.closest('[data-expert]');if(b){const a=agents.find(x=>x.id===b.dataset.expert);if(a)open(a,b)}});
reader.addEventListener('click',e=>{if(e.target===reader||e.target.closest('[data-expert-close]'))close()});
reader.querySelector('#maqamExpertGo').addEventListener('click',()=>{const target=selected.target;close();if(typeof window.go==='function')window.go(target);else{const page=document.getElementById(target);if(page){document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v===page));window.scrollTo(0,0)}}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&reader.classList.contains('is-open'))close()});
})();