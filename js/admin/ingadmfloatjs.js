/* tách từ index.html, dòng 13085 */
(function(){
if(window.__INGADMFLOAT)return;window.__INGADMFLOAT=1;
function make(id,key,title){
 var adm=document.getElementById(id);if(!adm||adm._fw)return false;adm._fw=1;
 adm.classList.add('fwin');
 var S={x:null,y:null,w:null,h:null,max:0,min:0,o:1};
 try{var j=JSON.parse(localStorage.getItem(key)||'{}');for(var k in j)if(k in S)S[k]=j[k]}catch(e){}
 S.x=S.y=null;
 function save(){try{localStorage.setItem(key,JSON.stringify(S))}catch(e){}}
 function clamp(){
  var w=adm.offsetWidth||320,h=adm.offsetHeight||120;
  if(S.x==null)S.x=(window.innerWidth-w)/2;
  if(S.y==null)S.y=(window.innerHeight-h)/2;
  S.x=Math.max(4,Math.min(S.x,window.innerWidth-w-4));
  S.y=Math.max(4,Math.min(S.y,window.innerHeight-h-4))}
 var bMin,bMax;
 function apply(){
  clamp();var st=adm.style;
  st.setProperty('--fw-x',S.x+'px');st.setProperty('--fw-y',S.y+'px');
  if(S.w)st.setProperty('--fw-w',S.w+'px');else st.removeProperty('--fw-w');
  if(S.h)st.setProperty('--fw-h',S.h+'px');else st.removeProperty('--fw-h');
  st.setProperty('--fw-o',S.o);
  adm.classList.toggle('fw-max',!!S.max);adm.classList.toggle('fw-min',!!S.min&&!S.max);
  bMax.textContent=S.max?'\u2750':'\u25A2';bMin.textContent=(S.min&&!S.max)?'+':'\u2013'}
 var bar=document.createElement('div');bar.className='fwBar';
 var t=document.createElement('span');t.className='t';t.textContent=title;bar.appendChild(t);
 function mkb(txt,tt,fn){var b=document.createElement('button');b.type='button';b.textContent=txt;b.title=tt;b.setAttribute('aria-label',tt);
  b.addEventListener('pointerdown',function(e){e.stopPropagation()});
  b.addEventListener('click',function(e){e.stopPropagation();e.preventDefault();fn()});bar.appendChild(b);return b}
 mkb('\u25D0','Độ trong suốt',function(){S.o=S.o>.9?.75:S.o>.7?.55:1;apply();save()});
 bMin=mkb('\u2013','Thu nhỏ',function(){S.min=S.min?0:1;if(S.max&&S.min)S.max=0;apply();save()});
 bMax=mkb('\u25A2','Phóng to / khôi phục',function(){S.max=S.max?0:1;if(S.max)S.min=0;apply();save()});
 mkb('\u2715','Đóng',function(){adm.classList.remove('on')});
 bar.addEventListener('dblclick',function(e){if(e.target.closest('button'))return;S.max=S.max?0:1;if(S.max)S.min=0;apply();save()});
 function ensure(){if(adm.firstChild!==bar)adm.insertBefore(bar,adm.firstChild)}
 ensure();
 new MutationObserver(ensure).observe(adm,{childList:true});
 var drag=null;
 bar.addEventListener('pointerdown',function(e){
  if(S.max||e.button>0)return;
  var r=adm.getBoundingClientRect();drag={dx:e.clientX-r.left,dy:e.clientY-r.top};
  try{bar.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault()});
 bar.addEventListener('pointermove',function(e){if(!drag)return;S.x=e.clientX-drag.dx;S.y=e.clientY-drag.dy;apply()});
 function end(){if(drag){drag=null;save()}}
 bar.addEventListener('pointerup',end);bar.addEventListener('pointercancel',end);
 if(window.ResizeObserver){var rt=0;
  new ResizeObserver(function(){
   if(!adm.classList.contains('on')||S.max||S.min||drag)return;
   clearTimeout(rt);rt=setTimeout(function(){
    var w=Math.round(adm.offsetWidth),h=Math.round(adm.offsetHeight);
    if(w>0&&h>0&&(w!==S.w||h!==S.h)){S.w=w;S.h=h;save()}},250)}).observe(adm)}
 new MutationObserver(function(){if(adm.classList.contains('on'))apply()}).observe(adm,{attributes:true,attributeFilter:['class']});
 window.addEventListener('resize',function(){if(adm.classList.contains('on'))apply()});
 document.addEventListener('keydown',function(e){
  if(e.key==='Escape'&&adm.classList.contains('on')&&S.max){S.max=0;apply();save()}},true);
 apply();return true}
/* panel được game dựng lúc chạy nên thử lại cho tới khi có */
var need={cv:['cvAdm','skAdmFloatCv','\uD83D\uDEE0 Admin mode - cờ'],un:['unAdm','skAdmFloatUn','\uD83D\uDEE0 Admin - UNO']},tries=0;
function init(){
 for(var k in need){if(need[k])if(make(need[k][0],need[k][1],need[k][2]))need[k]=null}
 tries++;
 if(tries>240||(!need.cv&&!need.un))clearInterval(iv)}
var iv=setInterval(init,500);init();
})();
