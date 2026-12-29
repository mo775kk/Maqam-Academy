(() => {
'use strict';
const ROOT = document.querySelector('#learn');
if (!ROOT || document.querySelector('#maqamReferenceLibrary')) return;
const KEY = 'maqamReferenceLibrary_v1';
const items = [
 {id:'bayati',name:'البياتي',family:'أساسي',mood:'دافئ ومتدرّج',about:'مدخل شائع للتعلم السمعي. ركّز على مسار الجملة ومواضع الاستقرار، مع تقديم صحة الحروف والتجويد على الزخرفة.',steps:['استمع إلى المثال أكثر من مرة دون تقليد.','لاحظ بداية الجملة وموضع الاستقرار والعودة.','اقرأ مقطعًا قصيرًا بصوتك الطبيعي بعد مراجعة التجويد.'],link:'https://www.youtube.com/watch?v=iDT3inZGZNc',source:'درس تعليمي من قناة Bayyinah؛ راجع تصنيف المثال مع معلّمك.'},
 {id:'rast',name:'الرست',family:'أساسي',mood:'متزن وواضح',about:'يُدرَس من خلال الاستقرار والتنقل بين درجات الجملة. لا يكفي وصفه بالكلمات لإتقانه؛ يلزم مثال موثوق وتوجيه مباشر.',steps:['استمع إلى جملة قصيرة موثقة.','دوّن مواضع الاستقرار والتحول.','راجع أداءك مع معلّم قبل اعتماد النتيجة.']},
 {id:'nahawand',name:'النهاوند',family:'أساسي',mood:'وجداني ومتدرّج',about:'يتطلب مقارنة سمعية متكررة بين الجمل، مع الانتباه إلى عدم تحويل التدريب إلى أداء غنائي أو الإخلال بأحكام التلاوة.',steps:['استمع إلى مثال يحدده معلّمك.','قسّم الجملة إلى مقاطع قصيرة.','قارن اتجاه اللحن لا سرعة الأداء أو قوة الصوت.']},
 {id:'hijaz',name:'الحجاز',family:'أساسي',mood:'مميز وذو انتقالات',about:'يحتاج إلى تمييز سمعي دقيق ومراعاة اختلاف المدارس والروايات. تجنب رفع الصوت أو ضغط الحنجرة لمحاكاة القارئ.',steps:['استمع إلى المثال المرجعي كاملًا.','لاحظ الانتقالات والعودة إلى الاستقرار.','جرّب بصوت مريح واعرض التسجيل على معلّم.'],link:'https://www.youtube.com/watch?v=Oqy5VHdWfl8',source:'درس تعليمي من قناة Bayyinah؛ راجع تصنيف المثال مع معلّمك.'},
 {id:'ajam',name:'العجم',family:'أساسي',mood:'مشرق',about:'يُضاف إلى المقامات الأساسية المتداولة في مناهج المقامات القرآنية. يحتاج إلى مثال قرآني موثق يختاره معلّم متخصص.',steps:['ابدأ بمثال موثق لا بنغمة مولدة.','استمع إلى الجملة ثم أعدها ذهنيًا.','لا تعتمد على التحليل الآلي وحده لتمييز المقام.']},
 {id:'saba',name:'الصبا',family:'أساسي',mood:'خاشع ومتأمل',about:'يتطلب إنصاتًا وتدرجًا وتوجيهًا مباشرًا. لا تجعل محاولة تقليد الإحساس سببًا للتكلف أو تغيير مخارج الحروف.',steps:['استمع إلى مثال يراجعه معلّمك.','لاحظ اتجاه الجملة ومواضع الوقف.','تدرّب لفترات قصيرة وتوقف عند الإجهاد.']},
 {id:'sikah',name:'السيكاه',family:'أساسي',mood:'دقيق المقام',about:'توجد فيه درجات دقيقة وفروق لا يستطيع متتبع الطبقة الأساسي في الأكاديمية إثباتها وحده؛ يحتاج إلى مرجع متخصص وأذن مدرّبة.',steps:['استمع إلى مرجع يحدده معلّم مختص.','لاحظ الفروق الدقيقة دون افتراض أن مخطط التردد يحسمها.','راجع التطبيق مع معلّم متمكن من المقام.']},
 {id:'kurd',name:'الكرد',family:'أساسي',mood:'هادئ',about:'يُتعرف عليه بالمقارنة السمعية مع أمثلة موثوقة، مع مراعاة اختلاف الأداء وعدم اختزال المقام في سلم ثابت.',steps:['استمع إلى مثال موثق.','قارن حركة الجملة بمقام تعلمته سابقًا.','سجل ملاحظاتك ثم ناقشها مع معلّمك.']}
];
const style = document.createElement('style');
style.textContent = `
#maqamReferenceLibrary{margin-top:18px}#maqamReferenceLibrary .mrl-head{display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap}#maqamReferenceLibrary .mrl-tools{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}#maqamReferenceLibrary .mrl-tools input,#maqamReferenceLibrary .mrl-tools select{min-width:0;flex:1;padding:10px;border:1px solid var(--line);border-radius:11px;background:white;color:var(--ink)}#maqamReferenceLibrary .mrl-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}#maqamReferenceLibrary .mrl-card{background:var(--paper);border:1px solid var(--line);border-radius:16px;padding:15px;min-width:0}#maqamReferenceLibrary .mrl-card h3{margin:4px 0;color:var(--green)}#maqamReferenceLibrary .mrl-card p{margin:6px 0;color:var(--muted);font-size:.9rem}#maqamReferenceLibrary .mrl-actions{display:flex;gap:7px;flex-wrap:wrap;margin-top:10px}#maqamReferenceLibrary .mrl-actions button,#maqamReferenceLibrary .mrl-actions a{border:1px solid var(--line);border-radius:10px;padding:7px 10px;background:white;color:var(--green);text-decoration:none;font:inherit;font-size:.84rem}#maqamReferenceLibrary .mrl-detail{border-top:1px solid var(--line);margin-top:12px;padding-top:10px}#maqamReferenceLibrary .mrl-detail[hidden]{display:none!important}#maqamReferenceLibrary .mrl-detail ol{padding-right:22px}#maqamReferenceLibrary .mrl-audio{width:100%;margin-top:8px}#maqamReferenceLibrary .mrl-status{font-size:.82rem;color:var(--muted)}#maqamReferenceLibrary .mrl-empty{padding:18px;text-align:center;color:var(--muted)}@media(max-width:600px){#maqamReferenceLibrary .mrl-grid{grid-template-columns:1fr}}
`;
document.head.append(style);
const section = document.createElement('section');
section.id = 'maqamReferenceLibrary';
section.className = 'card';
section.innerHTML = `
<div class="mrl-head"><div><h2 class="paneltitle">مكتبة المقامات المرجعية</h2><p class="muted">ثمانية مسارات للتعلم السمعي المنظم — مع توثيق حالة كل مرجع.</p></div><span class="badge">المرحلة الثانية</span></div>
<div class="notice">تنبيه علمي: لا نضع تسجيلًا تحت اسم مقام دون توثيق ومراجعة مختص. المرجعان الخارجيان المتاحان حاليًا درسان تعليميان، ويجب مراجعة تصنيف المثال داخلهما مع معلّم. بقية المسارات جاهزة لاستقبال تسجيلات تملك حق استخدامها أو لديك إذن بها.</div>
<div class="mrl-tools"><input id="mrlSearch" type="search" placeholder="ابحث عن مقام أو وصف..." aria-label="بحث في المقامات"><select id="mrlStatus" aria-label="تصفية حالة المراجع"><option value="all">كل الحالات</option><option value="linked">درس خارجي متاح</option><option value="local">لدي مرجع محلي</option><option value="empty">بانتظار مرجع موثق</option></select></div>
<div class="mrl-grid" id="mrlGrid"></div>
<p class="mrl-status" id="mrlSummary" aria-live="polite"></p>
`;
ROOT.append(section);
let saved = {};
try { const parsed = JSON.parse(localStorage.getItem(KEY) || '{}'); if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) saved = parsed; } catch (_) {}
const objectUrls = new Map();
const safe = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function status(item){ return saved[item.id]?.name ? 'local' : item.link ? 'linked' : 'empty'; }
function draw(){
 const q = document.querySelector('#mrlSearch').value.trim().toLowerCase(), filter = document.querySelector('#mrlStatus').value;
 const rows = items.filter(x => (filter==='all'||status(x)===filter) && (x.name+' '+x.about+' '+x.mood).toLowerCase().includes(q));
 document.querySelector('#mrlGrid').innerHTML = rows.map(x => {
  const st=status(x), local=saved[x.id]?.name;
  const label=st==='local'?'مرجع محلي محفوظ لهذه الجلسة':st==='linked'?'درس خارجي متاح':'بانتظار مرجع موثق';
  return `<article class="mrl-card" data-maqam="${x.id}"><span class="tag">${safe(x.family)}</span><span class="tag">${safe(label)}</span><h3>مقام ${safe(x.name)}</h3><p><b>الطابع التعليمي:</b> ${safe(x.mood)}</p><p>${safe(x.about)}</p><div class="mrl-actions"><button type="button" data-detail="${x.id}">خطة التعلم</button><button type="button" data-upload="${x.id}">إضافة مرجع صوتي</button>${x.link?`<a href="${x.link}" target="_blank" rel="noopener noreferrer">فتح الدرس الخارجي ↗</a>`:''}</div><div class="mrl-detail" id="mrl-detail-${x.id}" hidden><b>خطوات الممارسة</b><ol>${x.steps.map(s=>'<li>'+safe(s)+'</li>').join('')}</ol>${x.source?'<p class="mrl-status">'+safe(x.source)+'</p>':''}<input type="file" accept="audio/*" data-file="${x.id}" hidden><p class="mrl-status" id="mrl-file-status-${x.id}">${local?'الملف المحدد: '+safe(local)+' — لا يُحفظ الصوت بعد مغادرة الصفحة.':'اختر ملفًا صوتيًا تملكه أو لديك إذن باستخدامه؛ سيبقى محليًا في المتصفح.'}</p><audio class="mrl-audio" id="mrl-audio-${x.id}" controls ${local?'':'hidden'}></audio><div class="mrl-actions"><button type="button" data-remove="${x.id}" ${local?'':'hidden'}>إزالة المرجع</button></div></div></article>`;
 }).join('') || '<div class="mrl-empty">لا توجد نتائج مطابقة.</div>';
 const localCount=items.filter(x=>status(x)==='local').length;
 document.querySelector('#mrlSummary').textContent='المقامات: 8 • دروس خارجية مرتبطة: 2 • مراجع محلية مختارة: '+localCount+' • لا توجد تسجيلات مدمجة أو مرفوعة إلى الخادم.';
}
document.querySelector('#mrlSearch').addEventListener('input',draw);
document.querySelector('#mrlStatus').addEventListener('change',draw);
section.addEventListener('click', e=>{
 const detail=e.target.closest('[data-detail]'); if(detail){const box=document.querySelector('#mrl-detail-'+detail.dataset.detail);box.hidden=!box.hidden;return;}
 const upload=e.target.closest('[data-upload]'); if(upload){const input=section.querySelector('[data-file="'+upload.dataset.upload+'"]');input.click();return;}
 const remove=e.target.closest('[data-remove]'); if(remove){const id=remove.dataset.remove;if(objectUrls.has(id)){URL.revokeObjectURL(objectUrls.get(id));objectUrls.delete(id);}delete saved[id];try{localStorage.setItem(KEY,JSON.stringify(saved));}catch(_){}draw();return;}
});
section.addEventListener('change',e=>{
 const input=e.target.closest('[data-file]');if(!input)return;const file=input.files?.[0];if(!file)return;
 const id=input.dataset.file;if(objectUrls.has(id))URL.revokeObjectURL(objectUrls.get(id));
 const url=URL.createObjectURL(file);objectUrls.set(id,url);saved[id]={name:file.name.slice(0,180),type:file.type||'audio/unknown',selectedAt:new Date().toISOString()};
 try{localStorage.setItem(KEY,JSON.stringify(saved));}catch(_){}
 const audio=document.querySelector('#mrl-audio-'+id);audio.src=url;audio.hidden=false;
 const statusNode=document.querySelector('#mrl-file-status-'+id);statusNode.textContent='تم اختيار الملف محليًا: '+file.name+' — الصوت نفسه لا يُرفع ولا يُخزن دائمًا.';
 const remove=document.querySelector('[data-remove="'+id+'"]');if(remove)remove.hidden=false;
 draw();
});
window.addEventListener('pagehide',()=>{for(const url of objectUrls.values())URL.revokeObjectURL(url);objectUrls.clear();});
draw();
})();