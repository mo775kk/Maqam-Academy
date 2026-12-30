(()=>{'use strict';
if(document.getElementById('maqamReciterPractice'))return;
const root=document.querySelector('#learn');if(!root)return;
const reciters=[
{id:'basit',name:'عبد الباسط عبد الصمد',style:'ترتيل ومجوّد',note:'استمع إلى وضوح الحروف والتحكم في النفس دون تقليد الطبقة بالقوة.'},
{id:'husary',name:'محمود خليل الحصري',style:'ترتيل وتعليم',note:'مرجع مناسب للانتباه إلى مخارج الحروف والوقف والابتداء.'},
{id:'minshawi',name:'محمد صديق المنشاوي',style:'ترتيل ومجوّد',note:'لاحظ وضوح الأداء والانتقالات مع بقاء الحروف منضبطة.'},
{id:'afasy',name:'مشاري العفاسي',style:'ترتيل',note:'راقب انتظام الجملة والوقفات، ولا تجعل التشابه الصوتي هدفًا.'},
{id:'muaiqly',name:'ماهر المعيقلي',style:'ترتيل',note:'استمع إلى سلاسة الأداء والوضوح، ثم طبّق بصوتك الطبيعي.'},
{id:'shuraim',name:'سعود الشريم',style:'ترتيل',note:'تدرّب على متابعة الآيات والوقفات من غير استعجال.'},
{id:'sudais',name:'عبد الرحمن السديس',style:'ترتيل',note:'انتبه إلى وضوح الكلمات وتوزيع النفس.'},
{id:'dosari',name:'ياسر الدوسري',style:'ترتيل',note:'حلّل الجملة السمعية بهدوء مع تقديم التجويد على المقام.'}
];
const style=document.createElement('style');style.textContent=`
#maqamReciterPractice{margin:18px 0;border:1px solid #cbb77f;border-radius:22px;padding:clamp(14px,3vw,24px);background:linear-gradient(145deg,#fffdf5,#f2ead5);color:#243b32;box-shadow:0 14px 38px #182f2514}
#maqamReciterPractice .mrp-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
#maqamReciterPractice .mrp-kicker{color:#92702e;font-size:.78rem;font-weight:800;letter-spacing:.04em}
#maqamReciterPractice h2,#maqamReciterPractice h3{color:#174b3b;margin:4px 0}
#maqamReciterPractice .mrp-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:14px}
#maqamReciterPractice .mrp-box{background:#fff;border:1px solid #e6dcc1;border-radius:15px;padding:13px;min-width:0}
#maqamReciterPractice label{display:block;font-size:.84rem;font-weight:700;margin:5px 0}
#maqamReciterPractice input,#maqamReciterPractice select{width:100%;min-width:0;padding:10px;border:1px solid #d8cfb8;border-radius:10px;background:#fff;color:#243b32;margin:4px 0 8px}
#maqamReciterPractice button,#maqamReciterPractice a.mrp-link{border:1px solid #d7c69b;border-radius:10px;padding:8px 11px;background:#174b3b;color:#fff;text-decoration:none;font:inherit;font-size:.84rem;cursor:pointer}
#maqamReciterPractice button.secondary,#maqamReciterPractice a.mrp-link.secondary{background:#fff;color:#174b3b}
#maqamReciterPractice button:disabled{opacity:.45;cursor:not-allowed}
#maqamReciterPractice .mrp-actions{display:flex;gap:7px;flex-wrap:wrap;margin-top:8px}
#maqamReciterPractice .mrp-note{font-size:.84rem;color:#66756c}
#maqamReciterPractice .mrp-status{min-height:24px;font-size:.84rem;color:#174b3b}
#maqamReciterPractice .mrp-steps{padding-right:20px;margin:7px 0}
#maqamReciterPractice .mrp-wave{height:54px;border-radius:10px;background:repeating-linear-gradient(90deg,#e7dfc9 0 3px,transparent 3px 8px);position:relative;overflow:hidden}
#maqamReciterPractice .mrp-wave:after{content:"مسار الاستماع والترديد";position:absolute;inset:0;display:grid;place-items:center;color:#6e765f;font-size:.8rem;background:#ffffffa8}
#maqamReciterPractice .mrp-recording{background:#f2f6ef;border:1px solid #d7e4d5;border-radius:12px;padding:10px;margin-top:10px}
@media(max-width:650px){#maqamReciterPractice .mrp-grid{grid-template-columns:1fr}}
`;document.head.append(style);
const panel=document.createElement('section');panel.id='maqamReciterPractice';panel.className='card';panel.innerHTML=`
<div class="mrp-head"><div><span class="mrp-kicker">LISTEN · REPEAT · RECORD · REVIEW</span><h2>مدرسة الاستماع والمحاكاة الصوتية</h2><p class="mrp-note">تعلّم عملي مع تلاوات مرجعية تختارها من مصدر موثوق، ثم سجّل قراءتك وقارنها بنفسك.</p></div><span class="tag">تدريب عملي</span></div>
<div class="mrp-grid">
 <div class="mrp-box"><h3>١. اختر القارئ والمرجع</h3>
 <label for="mrpReciter">القارئ</label><select id="mrpReciter"></select>
 <p id="mrpReciterNote" class="mrp-note"></p>
 <label for="mrpAudioUrl">رابط ملف صوتي تملك حق استخدامه (اختياري)</label><input id="mrpAudioUrl" type="url" inputmode="url" placeholder="https://…mp3">
 <label for="mrpAudioFile">أو اختر ملفًا صوتيًا من جهازك</label><input id="mrpAudioFile" type="file" accept="audio/*">
 <div class="mrp-actions"><button id="mrpLoadUrl" type="button">تحميل الرابط</button><button id="mrpOpenSource" class="secondary" type="button">فتح مكتبة التلاوات</button></div>
 <audio id="mrpReference" controls preload="none" style="width:100%;margin-top:10px"></audio>
 <p class="mrp-note">اسم القارئ هنا لتوجيه الاختيار فقط؛ لا يتم عرض تسجيل على أنه صوته إلا بعد ربط ملف موثّق ومصرّح به.</p></div>
 <div class="mrp-box"><h3>٢. اختر طريقة التدريب</h3>
 <label for="mrpSurah">السورة / المقطع</label><input id="mrpSurah" type="text" placeholder="مثال: سورة الفاتحة">
 <label for="mrpAyah">الآية أو نطاق الآيات</label><input id="mrpAyah" type="text" placeholder="مثال: ١–٧">
 <label for="mrpRepeat">عدد مرات التكرار</label><select id="mrpRepeat"><option value="1">مرة واحدة</option><option value="3" selected>٣ مرات</option><option value="5">٥ مرات</option><option value="10">١٠ مرات</option></select>
 <label for="mrpSpeed">سرعة الاستماع</label><select id="mrpSpeed"><option value="0.75">بطيئة ٧٥٪</option><option value="0.9">هادئة ٩٠٪</option><option value="1" selected>السرعة الأصلية</option><option value="1.1">أسرع ١١٠٪</option></select>
 <div class="mrp-actions"><button id="mrpRepeatStart" type="button">ابدأ التكرار</button><button id="mrpRepeatStop" class="secondary" type="button">إيقاف التكرار</button></div><p class="mrp-status" id="mrpStatus" aria-live="polite">حمّل مرجعًا صوتيًا للبدء.</p></div>
 <div class="mrp-box"><h3>٣. سجّل قراءتك</h3><p class="mrp-note">سجّل من الميكروفون بعد سماع المرجع. التسجيل يبقى محليًا في هذه الجلسة ولا يُرفع إلى خادم.</p>
 <div class="mrp-actions"><button id="mrpRecord" type="button">● بدء التسجيل</button><button id="mrpStopRecord" class="secondary" type="button" disabled>إيقاف التسجيل</button></div>
 <div class="mrp-recording"><audio id="mrpStudent" controls style="width:100%" hidden></audio><p id="mrpRecordStatus" class="mrp-status" aria-live="polite">لم يبدأ التسجيل بعد.</p><a id="mrpDownload" class="mrp-link secondary" hidden download="maqam-student-practice.webm">حفظ تسجيلك</a></div></div>
 <div class="mrp-box"><h3>٤. تمرين التقليد الصحيح</h3><ol class="mrp-steps"><li>استمع إلى المقطع كاملًا مرة دون تقليد.</li><li>استمع مرة ثانية وركّز على مخرج حرف أو حكم تجويد واحد.</li><li>أوقف المرجع، ثم اقرأ المقطع بصوتك الطبيعي.</li><li>أعد الاستماع وقارن وضوح الحروف والوقف والنفس، لا تطابق خامة صوت الشيخ.</li><li>اعرض النتيجة على معلّم مؤهل لتصحيح التلاوة.</li></ol><div class="mrp-wave" aria-hidden="true"></div><p class="mrp-note">المخطط التوضيحي لا يمثل موجة صوتك الفعلية ولا يحكم على صحة التلاوة.</p></div>
</div>
<div class="notice" style="margin-top:12px">أمانة التسجيلات: حقوق كل أداء صوتي تعود للقارئ أو الجهة صاحبة التسجيل. لا ننسخ التسجيلات إلى مستودع الأكاديمية ولا نعيد نشرها دون إذن. عند ربط مصدر خارجي يجب مراجعة شروطه وإظهار اسم القارئ والمصدر.</div>
`;
root.prepend(panel);
const $=id=>panel.querySelector('#'+id),ref=$('mrpReference'),student=$('mrpStudent');
$('mrpReciter').innerHTML=reciters.map(r=>'<option value="'+r.id+'">'+r.name+' — '+r.style+'</option>').join('');
function reciterNote(){const r=reciters.find(x=>x.id===$('mrpReciter').value);$('mrpReciterNote').textContent=r?r.note:''}
$('mrpReciter').addEventListener('change',reciterNote);reciterNote();
let refUrl='',studentUrl='',stream=null,recorder=null,chunks=[],repeatLeft=0,repeatHandler=null;
function setStatus(s){$('mrpStatus').textContent=s}
function releaseRef(){if(refUrl.startsWith('blob:'))URL.revokeObjectURL(refUrl);refUrl=''}
function setReference(url){if(!/^https:\/\//i.test(url)&&!url.startsWith('blob:')){setStatus('استخدم رابط HTTPS صالحًا أو اختر ملفًا من جهازك.');return false}releaseRef();refUrl=url;ref.src=url;ref.load();setStatus('تم تجهيز المرجع. اضغط تشغيل للاستماع.');return true}
$('mrpLoadUrl').addEventListener('click',()=>{const url=$('mrpAudioUrl').value.trim();if(setReference(url)){try{ref.playbackRate=Number($('mrpSpeed').value)}catch(e){}}});
$('mrpAudioFile').addEventListener('change',e=>{const file=e.target.files?.[0];if(file){const url=URL.createObjectURL(file);setReference(url)}});
$('mrpOpenSource').addEventListener('click',()=>window.open('https://quran.com/reciters','_blank','noopener,noreferrer'));
$('mrpSpeed').addEventListener('change',()=>{ref.playbackRate=Number($('mrpSpeed').value)});
$('mrpRepeatStart').addEventListener('click',async()=>{if(!ref.src){setStatus('اختر ملفًا أو رابطًا صوتيًا أولًا.');return}repeatLeft=Number($('mrpRepeat').value);ref.playbackRate=Number($('mrpSpeed').value);ref.currentTime=0;try{await ref.play();setStatus('استمع وكرر المقطع. المتبقي '+repeatLeft+' مرات.')}catch(e){setStatus('تعذر التشغيل. تحقق من الرابط واتصال الإنترنت.')}});
ref.addEventListener('ended',async()=>{if(repeatLeft>1){repeatLeft--;ref.currentTime=0;setStatus('إعادة المقطع — المتبقي '+repeatLeft+' مرات.');try{await ref.play()}catch(e){repeatLeft=0;setStatus('توقف التكرار بسبب تعذر تشغيل الصوت.')}}else if(repeatLeft===1){repeatLeft=0;setStatus('اكتمل التكرار. سجّل قراءتك الآن.')}});
$('mrpRepeatStop').addEventListener('click',()=>{repeatLeft=0;ref.pause();setStatus('تم إيقاف التكرار.')});
$('mrpRecord').addEventListener('click',async()=>{try{if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw Error('التسجيل يحتاج متصفحًا حديثًا واتصال HTTPS.');stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});const mime=['audio/webm;codecs=opus','audio/webm','audio/mp4'].find(x=>MediaRecorder.isTypeSupported(x));recorder=new MediaRecorder(stream,mime?{mimeType:mime}:undefined);chunks=[];recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};recorder.onstop=()=>{const blob=new Blob(chunks,{type:recorder.mimeType||'audio/webm'});if(studentUrl)URL.revokeObjectURL(studentUrl);studentUrl=URL.createObjectURL(blob);student.src=studentUrl;student.hidden=false;$('mrpDownload').href=studentUrl;$('mrpDownload').hidden=false;$('mrpRecordStatus').textContent='تم حفظ التسجيل مؤقتًا داخل الصفحة. يمكنك الاستماع إليه أو تنزيله.';stream?.getTracks().forEach(t=>t.stop());stream=null};recorder.start();$('mrpRecord').disabled=true;$('mrpStopRecord').disabled=false;$('mrpRecordStatus').textContent='التسجيل جارٍ… اقرأ بهدوء ودون إجهاد.'}catch(e){$('mrpRecordStatus').textContent=e.message||'تعذر الوصول إلى الميكروفون. راجع إذن المتصفح.'}});
$('mrpStopRecord').addEventListener('click',()=>{if(recorder&&recorder.state!=='inactive'){recorder.stop();$('mrpRecord').disabled=false;$('mrpStopRecord').disabled=true}});
window.addEventListener('beforeunload',()=>{repeatLeft=0;stream?.getTracks().forEach(t=>t.stop());if(refUrl.startsWith('blob:'))URL.revokeObjectURL(refUrl);if(studentUrl)URL.revokeObjectURL(studentUrl)});
})();