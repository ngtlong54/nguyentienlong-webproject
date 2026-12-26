/* tách từ index.html, dòng 12987 */
(function(){
if(window.__ADMFLOAT)return;window.__ADMFLOAT=1;
var K='skAdmFloat',adm=document.getElementById('admin');
if(!adm)return;
var S={x:null,y:null,w:null,h:null,max:0,min:0,o:1};
try{var j=JSON.parse(localStorage.getItem(K)||'{}');for(var k in j)if(k in S)S[k]=j[k]}catch(e){}
 S.x=S.y=null;
function save(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
function vw(){return window.innerWidth}function vh(){return window.innerHeight}
function clamp(){
 var w=adm.offsetWidth||320,h=adm.offsetHeight||120;
 if(S.x==null)S.x=(vw()-w)/2;
 if(S.y==null)S.y=(vh()-h)/2;
 S.x=Math.max(4,Math.min(S.x,vw()-w-4));   /* toàn bộ khung luôn nằm trong màn hình */
 S.y=Math.max(4,Math.min(S.y,vh()-h-4))}
function apply(){
 clamp();var st=adm.style;
 st.setProperty('--fw-x',S.x+'px');st.setProperty('--fw-y',S.y+'px');
 if(S.w)st.setProperty('--fw-w',S.w+'px');else st.removeProperty('--fw-w');
 if(S.h)st.setProperty('--fw-h',S.h+'px');else st.removeProperty('--fw-h');
 st.setProperty('--fw-o',S.o);
 adm.classList.toggle('fw-max',!!S.max);adm.classList.toggle('fw-min',!!S.min&&!S.max);
 if(bMax)bMax.textContent=S.max?'\u2750':'\u25A2';
 if(bMin)bMin.textContent=S.min&&!S.max?'+':'\u2013'}
var bar=document.createElement('div');bar.className='fwBar';
bar.innerHTML='<span class="t">\uD83D\uDEE0 Quản trị</span>';
function mkb(txt,title,fn){var b=document.createElement('button');b.type='button';b.textContent=txt;b.title=title;b.setAttribute('aria-label',title);
 b.addEventListener('pointerdown',function(e){e.stopPropagation()});
 b.addEventListener('click',function(e){e.stopPropagation();fn()});bar.appendChild(b);return b}
var bOp=mkb('\u25D0','Độ trong suốt',function(){S.o=S.o>.9?.75:S.o>.7?.55:1;apply();save()});
var bMin=mkb('\u2013','Thu nhỏ',function(){S.min=S.min?0:1;if(S.max&&S.min)S.max=0;apply();save()});
var bMax=mkb('\u25A2','Phóng to / khôi phục',function(){S.max=S.max?0:1;if(S.max)S.min=0;apply();save()});
bar.addEventListener('dblclick',function(e){if(e.target.closest('button'))return;S.max=S.max?0:1;if(S.max)S.min=0;apply();save()});
function ensure(){if(bar.parentNode!==adm||adm.firstChild!==bar)adm.insertBefore(bar,adm.firstChild)}
ensure();
new MutationObserver(function(){if(adm.firstChild!==bar){ensure()}}).observe(adm,{childList:true});
/* kéo di chuyển */
var drag=null;
bar.addEventListener('pointerdown',function(e){
 if(S.max||e.button>0)return;
 var r=adm.getBoundingClientRect();drag={dx:e.clientX-r.left,dy:e.clientY-r.top,id:e.pointerId};
 try{bar.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault()});
bar.addEventListener('pointermove',function(e){
 if(!drag)return;S.x=e.clientX-drag.dx;S.y=e.clientY-drag.dy;apply()});
function endDrag(){if(drag){drag=null;save()}}
bar.addEventListener('pointerup',endDrag);bar.addEventListener('pointercancel',endDrag);
/* nhớ kích thước khi người dùng kéo góc */
if(window.ResizeObserver){
 var rt=0;new ResizeObserver(function(){
  if(!adm.classList.contains('on')||S.max||S.min||drag)return;
  clearTimeout(rt);rt=setTimeout(function(){
   var w=Math.round(adm.offsetWidth),h=Math.round(adm.offsetHeight);
   if(w>0&&h>0&&(w!==S.w||h!==S.h)){S.w=w;S.h=h;save()}},250)}).observe(adm)}
/* mở bảng: áp lại vị trí */
new MutationObserver(function(){if(adm.classList.contains('on'))apply()}).observe(adm,{attributes:true,attributeFilter:['class']});
window.addEventListener('resize',function(){if(adm.classList.contains('on'))apply()});
document.addEventListener('keydown',function(e){
 if(!adm.classList.contains('on'))return;
 if(e.key==='Escape'&&S.max){S.max=0;apply();save()}},true);
apply();
})();
