/* tách từ index.html, dòng 383 */
/*SKY-PATCH-ULTRA-v1*/
(function(){
var K='skUltra',R=document.documentElement,bak=null;
/* giá trị tối thiểu ép lên __GFX (chỉ trong bộ nhớ, KHÔNG ghi đè cấu hình đã lưu) */
var MIN={fps:0,res:'auto',autoq:false,anim:false,shadow:false,bg:'off',vig:false,shine:false,trail:false,dust:0,boom:0};
function isOn(){var v='';try{v=localStorage.getItem(K)||''}catch(e){}return v==='1'}
function force(){
 var G=window.__GFX,k;
 if(G){
  if(!bak){bak={};for(k in MIN)bak[k]=G[k]}
  for(k in MIN)G[k]=MIN[k];
 }
 window.__ULTRA=1;
 R.setAttribute('data-ultra','1');
 R.setAttribute('data-gfx-anim','off');
 R.setAttribute('data-gfx-shadow','off');
 R.setAttribute('data-gfx-bg','off');
 /* canvas: độ phân giải 1x, khoá không tự đổi */
 window.__QK=1;window.__DPRCAP=1;window.__QMIN=1;window.__GFX_NOAUTOQ=true;
}
function release(){
 var G=window.__GFX,k;
 if(G&&bak){for(k in bak)G[k]=bak[k]}
 bak=null;window.__ULTRA=0;
 R.removeAttribute('data-ultra');
 if(window.__gfxApply)window.__gfxApply();
 else if(window.__skFxApply){var v='';try{v=localStorage.getItem('skFx')||''}catch(e){}window.__skFxApply(/^(low|mid|high)$/.test(v)?v:'mid')}
}
/* mỗi lần áp lại mức "Hiệu ứng" thì ép lại SIÊU MƯỢT lên trên */
var base=window.__skFxApply;
window.__skFxApply=function(x){if(typeof base==='function')base(x);if(window.__ULTRA)force()};
/* Web Animations API (hiệu ứng JS như UNO...): chạy tức thì */
var oa=Element.prototype.animate;
if(typeof oa==='function'){
 Element.prototype.animate=function(kf,o){
  if(window.__ULTRA){
   if(typeof o==='number')o=0;
   else if(o&&typeof o==='object')o=Object.assign({},o,{duration:0,delay:0,endDelay:0,iterations:1});
  }
  return oa.call(this,kf,o);
 };
}
window.__skUltra={
 on:isOn,
 set:function(v){
  try{localStorage.setItem(K,v?'1':'0')}catch(e){}
  if(v){window.__ULTRA=1;force()}else release();
  try{window.dispatchEvent(new Event('resize'))}catch(e){}
  if(window.__gfxBg)window.__gfxBg();
  if(window.__gfxBuild)window.__gfxBuild();
 }
};
if(isOn()){window.__ULTRA=1;force()}
})();
