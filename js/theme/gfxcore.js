/* tách từ index.html, dòng 396 */
(function(){
if(window.__GFX&&window.__GFX.__v)return;
var K='skGfx',D={fps:0,res:'auto',autoq:true,anim:true,shadow:true,bg:'anim',vig:true,shine:true,trail:true,dust:16,boom:8,showfps:false};
var G=window.__GFX=Object.assign({__v:1},D);
try{var o=JSON.parse(localStorage.getItem(K)||'null');if(o&&typeof o==='object')for(var k in D)if(k in o&&typeof o[k]===typeof D[k])G[k]=o[k]}catch(e){}
/* tối giản 1 lần: nền tĩnh, bỏ bóng/hiệu ứng thừa; vẫn bật lại được trong cài đặt */
try{if(!localStorage.getItem('skGfxMin')){G.bg='static';G.shadow=G.vig=G.shine=G.trail=false;localStorage.setItem(K,JSON.stringify(G));localStorage.setItem('skGfxMin','1')}}catch(e){}
G.fps=0;/* ver.52: không giới hạn FPS */
var R=document.documentElement;
function preset(){var v='';try{v=localStorage.getItem('skFx')||''}catch(e){}return /^(low|mid|high)$/.test(v)?v:'mid'}
function overlay(){
 R.setAttribute('data-gfx-anim',G.anim?'on':'off');
 R.setAttribute('data-gfx-shadow',G.shadow?'on':'off');
 R.setAttribute('data-gfx-bg',G.bg);
 var r=G.res==='auto'?0:(+G.res||0);
 window.__GFX_NOAUTOQ=!(G.autoq&&G.res==='auto');
 if(r>0){window.__QK=r;window.__DPRCAP=Math.max(1,Math.ceil(r));window.__QMIN=Math.min(1,r)}else window.__QMIN=1;
}
var base=window.__skFxApply;
if(typeof base==='function'){window.__skFxApply=function(x){base(x);overlay()};window.__skFxApply(preset())}else overlay();
window.__gfxApply=function(){
 if(window.__skFxApply)window.__skFxApply(preset());else overlay();
 try{window.dispatchEvent(new Event('resize'))}catch(e){}
 if(window.__gfxBg)window.__gfxBg();
};
/* giới hạn FPS: bọc requestAnimationFrame (cộng thêm mức "Thấp" cũ nếu có) */
var raf0=window.requestAnimationFrame,lastRun=-1e9,lastT=-1,fr=0,frT=-1;
window.requestAnimationFrame=function(cb){
 var f=function(t){
  lastT=t;if(t!==frT){frT=t;fr++}
  cb(t)};
 return raf0(f)};
/* bộ đếm FPS */
var el=null,f0=performance.now(),n0=0;
setInterval(function(){
 if(!G.showfps){if(el)el.style.display='none';f0=performance.now();n0=fr;return}
 if(!el&&document.body){el=document.createElement('div');el.id='gfxFps';document.body.appendChild(el)}
 if(!el)return;
 var n=performance.now(),v=(fr-n0)*1000/Math.max(1,n-f0);f0=n;n0=fr;
 el.textContent=Math.round(v)+' FPS';el.style.display='block'},500);
})();
