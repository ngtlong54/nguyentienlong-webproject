/* Cầu nối tới wasm/score.wasm (nguồn: rust/score.rs).
   Chỉ có một mức chấm: engine đào tới độ sâu 15 trong quỹ thời gian, mỗi nước ra kết quả trong tối đa 0,7 giây. */
(function(){
var W=null,SRC=document.currentScript&&document.currentScript.src;
var NAMES=['brilliant','great','best','excellent','good','book','tricky','inaccuracy','mistake','miss','blunder'];
/* BUDGET: giới hạn từ lúc đi tới lúc có điểm. SEARCH: thời gian engine nghĩ, chừa phần dư cho việc gửi nhận và vẽ.
   THINK: đào thêm thế đang chờ người chơi đi (chạy nền, dừng ngay khi có nước mới). */
var BUDGET=700,SEARCH=550,THINK=1200,DEPTH=15;
var ready=fetch(new URL('../../wasm/score.wasm?v=1',SRC))
.then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()})
.then(function(b){return WebAssembly.instantiate(b,{})})
.then(function(r){W=r.instance.exports})
.catch(function(){console.warn('Không tải được score.wasm')});
window.__SCORE={
ready:ready,
BUDGET:BUDGET,THINK:THINK,
depth:function(){return DEPTH},
ms:function(){return SEARCH},
/* trả về {cls,loss,acc} hoặc null nếu chưa có WASM */
rate:function(x){
if(!W)return null;
var best=x.isBest?1:0,l=W.loss(x.cb,x.ca,best);
return {cls:NAMES[W.classify(x.cb,x.ca,best,x.choices,x.second,x.sac?1:0,x.book?1:0,x.hadMate?1:0,x.prevLoss||0)],loss:l,acc:W.accuracy(l,x.book?1:0)}}
};
/* hai thẻ CAPS2 kèm thanh mức độ */
window.__capsHTML=function(n1,v1,n2,v2){
function card(n,v){return '<div class="caps"><span>'+n+'</span><b>'+(v==null?'–':v.toFixed(1))+'</b><i><u style="width:'+(v==null?0:v)+'%"></u></i></div>'}
return '<div class="capsh">🎯 Độ chính xác CAPS2</div><div class="capsr">'+card(n1,v1)+card(n2,v2)+'</div>'};
/* khung chấm giữ nguyên chiều cao khi đang chấm (kiểu dáng ở css/ux.css): p = 'sf' | 'xf' | 'mx', n = số nước đã chấm */
window.__gradeSlots=function(p,rate,n,n1,n2){
function $(id){return document.getElementById(p+id)}
function set(e,h){if(e._h!==h){e._h=h;e.innerHTML=h}}
var box=$('Box');
box.classList.toggle('grfix',!!rate);
box.classList.toggle('grerr',$('St').textContent.indexOf('⚠')>=0);
if(n)return;
/* ván mới: bỏ nội dung của ván trước */
if($('Last').style.display==='none')set($('Last'),'');
set($('Acc'),window.__capsHTML(n1,null,n2,null));
set($('LgBody'),'');
};
window.__CAPS2=function(log,col){
if(!W||!log.length)return null;
var n=Math.min(log.length,2048),m=W.memory.buffer;
var c=new Uint8Array(m,W.color_ptr(),n),a=new Float64Array(m,W.acc_ptr(),n),p=new Float64Array(m,W.cp_ptr(),n);
for(var i=0;i<n;i++){c[i]=log[i].color.charCodeAt(0);a[i]=log[i].acc;p[i]=+log[i].cpW||0}
var v=W.caps2(n,col.charCodeAt(0));return v<0?null:v};
})();
