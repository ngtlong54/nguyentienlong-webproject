/* tách từ index.html, dòng 286 */
/*SKY-PATCH-FX-v1*/
(function(){
var r=document.documentElement,raf=window.requestAnimationFrame.bind(window),lt=-1,lr=-1e9;
function get(){var v='';try{v=localStorage.getItem('skFx')||''}catch(e){}return /^(low|mid|high)$/.test(v)?v:'mid'}
window.__skFxApply=function(x){
 window.__FX=x;r.setAttribute('data-fx',x);
 if(x==='low'){window.__QK=1;window.__DPRCAP=1}
 else if(x==='high'){window.__QK=2.5;window.__DPRCAP=3}
 else{try{delete window.__QK}catch(e){window.__QK=undefined}window.__DPRCAP=2}
};
/* Chế độ Thấp: giới hạn ~30 FPS (game dùng delta-time nên tốc độ không đổi) */
window.requestAnimationFrame=function(cb){
 var f=function(t){
  if(window.__FX==='low'&&!window.__ULTRA){
   if(t!==lt){if(t-lr<28){raf(f);return}lr=t}
   lt=t;
  }
  cb(t)
 };
 return raf(f)
};
window.__skFxApply(get());
})();
