(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s);
function navigate(id){
 const target=document.getElementById(id);if(!target)return false;
 document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v===target));
 document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===id));
 window.scrollTo({top:0,behavior:'smooth'});return true;
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-view],[data-go]');if(!b)return;
 const id=b.dataset.view||b.dataset.go;if(id)navigate(id);
},true);
const toast=document.createElement('div');toast.id='academyRuntimeNotice';toast.setAttribute('role','status');toast.setAttribute('aria-live','polite');
toast.style.cssText='position:fixed;z-index:1000;bottom:78px;left:12px;right:12px;max-width:680px;margin:auto;padding:10px 14px;border-radius:12px;background:#fff6df;color:#654d20;border:1px solid #d7bd7d;display:none;font-size:14px;box-shadow:0 4px 18px #0002';
document.body.append(toast);
let timer;window.addEventListener('error',e=>{toast.textContent='حدث خطأ تقني في جزء من الصفحة. يمكنك متابعة الأقسام الأخرى، وأعد تحميل الصفحة إذا توقف زر. تفاصيل الخطأ سُجلت للمراجعة.';toast.style.display='block';clearTimeout(timer);timer=setTimeout(()=>toast.style.display='none',7000);});
window.addEventListener('unhandledrejection',()=>{toast.textContent='تعذر إكمال العملية. تحقق من الاتصال أو أعد المحاولة.';toast.style.display='block';clearTimeout(timer);timer=setTimeout(()=>toast.style.display='none',7000);});
})();
