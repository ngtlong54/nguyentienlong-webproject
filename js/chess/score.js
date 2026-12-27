/* Cầu nối tới wasm/score.wasm (nguồn: rust/score.rs) và nút Nhanh / Kỹ. */
(function(){
var W=null,SRC=document.currentScript&&document.currentScript.src;
var NAMES=['brilliant','great','best','excellent','good','book','tricky','inaccuracy','mistake','miss','blunder'];
var fast=false;try{fast=localStorage.getItem('score_mode')==='fast'}catch(e){}
var ready=fetch(new URL('../../wasm/score.wasm?v=1',SRC))
.then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()})
.then(function(b){return WebAssembly.instantiate(b,{})})
.then(function(r){W=r.instance.exports})
.catch(function(){console.warn('Không tải được score.wasm')});
function paint(){Array.prototype.forEach.call(document.querySelectorAll('.scmode button'),function(b){
var on=(b.dataset.m==='fast')===fast;b.style.background=on?'#2e7d4f':'transparent';b.style.color=on?'#fff':'inherit';b.setAttribute('aria-pressed',on)})}
window.__SCORE={
ready:ready,
depth:function(){return fast?12:20},
ms:function(){return fast?1500:4000},
/* trả về {cls,loss,acc} hoặc null nếu chưa có WASM */
rate:function(x){
if(!W)return null;
var best=x.isBest?1:0,l=W.loss(x.cb,x.ca,best);
return {cls:NAMES[W.classify(x.cb,x.ca,best,x.choices,x.second,x.sac?1:0,x.book?1:0,x.hadMate?1:0,x.prevLoss||0)],loss:l,acc:W.accuracy(l,x.book?1:0)}},
mount:function(box){
var d=document.createElement('div');d.className='scmode';d.style.cssText='display:flex;gap:6px;align-items:center;margin:4px 0;font-size:12px';
d.innerHTML='Chấm: <button type="button" data-m="fast">⚡ Nhanh</button><button type="button" data-m="deep">🔍 Kỹ</button>';
Array.prototype.forEach.call(d.querySelectorAll('button'),function(b){
b.style.cssText='border:1px solid #2e7d4f;border-radius:6px;padding:3px 10px;cursor:pointer;font:inherit';
b.addEventListener('click',function(){fast=b.dataset.m==='fast';try{localStorage.setItem('score_mode',fast?'fast':'deep')}catch(e){}paint()})});
box.insertBefore(d,box.children[1]||null);paint()}
};
window.__CAPS2=function(log,col){
if(!W||!log.length)return null;
var n=Math.min(log.length,2048),m=W.memory.buffer;
var c=new Uint8Array(m,W.color_ptr(),n),a=new Float64Array(m,W.acc_ptr(),n),p=new Float64Array(m,W.cp_ptr(),n);
for(var i=0;i<n;i++){c[i]=log[i].color.charCodeAt(0);a[i]=log[i].acc;p[i]=+log[i].cpW||0}
var v=W.caps2(n,col.charCodeAt(0));return v<0?null:v};
})();
