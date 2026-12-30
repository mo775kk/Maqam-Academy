(()=>{
'use strict';
const host=document.querySelector('#recitationStudio');
if(!host||document.querySelector('#maqamReviewManager'))return;
const KEY='maqamAyahReview_v1';
const panel=document.createElement('section');
panel.id='maqamReviewManager';panel.className='card';panel.style.marginTop='14px';
panel.innerHTML=`<div class="sectionhead"><div><h2>إدارة المراجعة الشخصية</h2><p class="muted">رتّب المواضع التي سجلتها، وابحث فيها، واعرف ما استحق مراجعته. القرار العلمي في صحة التلاوة يظل للمعلم المتقن.</p></div><span class="badge" id="mrmTotal">0 موضع</span></div>
<div class="rec-grid"><div><label for="mrmSearch">بحث في مواضع المراجعة</label><input id="mrmSearch" class="field" type="search" placeholder="اسم السورة أو نوع الملاحظة"></div><div><label for="mrmFilter">عرض المواضع</label><select id="mrmFilter" class="field"><option value="all">كل المواضع</option><option value="due">المستحقة الآن</option><option value="upcoming">المواعيد القادمة</option></select></div></div>
<div class="rec-actions"><button class="btn light" id="mrmExport" type="button">تصدير قائمة المراجعة CSV</button><button class="btn light" id="mrmRefresh" type="button">تحديث القائمة</button></div>
<div class="grid" id="mrmStats" aria-live="polite"></div><div id="mrmList" aria-live="polite"><p class="muted">جارٍ تجهيز القائمة…</p></div><p class="muted" id="mrmStatus" role="status">تُحفظ بياناتك محليًا على هذا الجهاز.</p>`;
host.after(panel);
const $=s=>panel.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function read(){try{const x=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(x)?x.filter(v=>v&&typeof v==='object'):[]}catch(_){return []}}
function dueAt(item){const n=Date.parse(item.dueAt||item.createdAt||'');return Number.isFinite(n)?n:0}
function render(){const items=read(),now=Date.now(),q=$('#mrmSearch').value.trim().toLocaleLowerCase('ar'),filter=$('#mrmFilter').value;const due=items.filter(x=>dueAt(x)<=now).length,upcoming=items.length-due;$('#mrmTotal').textContent=items.length+' موضع';$('#mrmStats').innerHTML='<div class="stat"><strong>'+items.length+'</strong><span>إجمالي المواضع</span></div><div class="stat"><strong>'+due+'</strong><span>مستحقة الآن</span></div><div class="stat"><strong>'+upcoming+'</strong><span>مواعيد قادمة</span></div>';
const rows=items.map((item,index)=>({item,index,due:dueAt(item)})).filter(x=>filter==='due'?x.due<=now:filter==='upcoming'?x.due>now:true).filter(x=>!q||[x.item.surahName,x.item.type,x.item.note].join(' ').toLocaleLowerCase('ar').includes(q)).sort((a,b)=>a.due-b.due);
$('#mrmList').innerHTML=rows.length?rows.map(x=>'<article class="lessonrow mrm-row"><div><b>'+esc(x.item.surahName||'سورة غير محددة')+' — الآية '+(Number(x.item.ayah)||'—')+'</b><small>'+esc(x.item.type||'ملاحظة')+(x.item.note?' • '+esc(x.item.note):'')+'</small><small>موعد المراجعة: '+(x.due?new Date(x.due).toLocaleDateString('ar-EG'):'غير محدد')+(x.item.status?' • '+esc(x.item.status):'')+'</small></div><button class="btn light" type="button" data-remove="'+x.index+'" aria-label="حذف موضع مراجعة '+esc(x.item.surahName)+' الآية '+(Number(x.item.ayah)||'')+'">حذف</button></article>').join(''):'<p class="muted">لا توجد مواضع مطابقة لهذا العرض. أضف موضعًا من المصحف أو غيّر فلتر البحث.</p>';
}
$('#mrmSearch').addEventListener('input',render);$('#mrmFilter').addEventListener('change',render);$('#mrmRefresh').addEventListener('click',render);
$('#mrmList').addEventListener('click',e=>{const b=e.target.closest('[data-remove]');if(!b)return;const i=Number(b.dataset.remove),items=read();if(!Number.isInteger(i)||i<0||i>=items.length)return;if(!confirm('هل تريد حذف موضع المراجعة هذا من جهازك؟'))return;items.splice(i,1);localStorage.setItem(KEY,JSON.stringify(items));render();$('#mrmStatus').textContent='تم حذف الموضع المحدد من سجل هذا الجهاز.'});
$('#mrmExport').addEventListener('click',()=>{const items=read();if(!items.length){$('#mrmStatus').textContent='لا توجد مواضع لتصديرها.';return}const quote=v=>'"'+String(v??'').replace(/"/g,'""')+'"';const rows=[['السورة','الآية','نوع الملاحظة','التفاصيل','الحالة','موعد المراجعة'],...items.map(x=>[x.surahName,x.ayah,x.type,x.note,x.status,x.dueAt])];const csv='\\uFEFF'+rows.map(r=>r.map(quote).join(',')).join('\\r\\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download='maqam-review-list.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);$('#mrmStatus').textContent='تم تجهيز ملف CSV من '+items.length+' موضع مراجعة.'});
document.querySelector('#addAyahReview')?.addEventListener('click',()=>setTimeout(render,0));document.querySelector('#reviewQueue')?.addEventListener('click',()=>setTimeout(render,0));
const observer=new MutationObserver(render);for(const target of ['#ayahReviewList','#reviewQueue']){const node=document.querySelector(target);if(node)observer.observe(node,{childList:true,subtree:true})}
window.addEventListener('storage',e=>{if(e.key===KEY)render()});render();
})();
