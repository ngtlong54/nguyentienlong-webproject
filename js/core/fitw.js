/* tách từ index.html, dòng 232 */
/*MOBILE-BG-PATCH-v1*/
/* bề rộng thật còn lại cho bàn cờ: trừ padding của màn hình và của khung bên trong */
window.__fitW=function(ui,w){
 function pad(e){var s=getComputedStyle(e);return (parseFloat(s.paddingLeft)||0)+(parseFloat(s.paddingRight)||0)}
 var inner=(w||innerWidth)-pad(ui),box=ui.querySelector('.olbox,.cr-box');
 if(box){var mw=parseFloat(getComputedStyle(box).maxWidth);if(mw>0&&String(getComputedStyle(box).maxWidth).indexOf('%')<0)inner=Math.min(inner,mw);inner-=pad(box)}
 return Math.floor(inner);
};
