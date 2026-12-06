/* tách từ index.html, dòng 13010 */
(function(){
if(window.__ADMDOCK)return;window.__ADMDOCK=1;
var adm=document.getElementById('admin'),menu=document.getElementById('menu');
if(!adm||!menu)return;
/* ghi nhận menu có đang hiện NGAY TRƯỚC khi bấm (pha capture chạy trước mọi handler) */
var was=false;
function snap(){was=menu.classList.contains('on')}
document.addEventListener('pointerdown',snap,true);
document.addEventListener('click',snap,true);
document.addEventListener('touchstart',snap,true);
var dk=0;
new MutationObserver(function(){
 if(adm.classList.contains('on')){
  if(!dk){dk=1;adm.classList.toggle('fw-dock',was)}
 }else{
  dk=0;if(adm.classList.contains('fw-dock'))adm.classList.remove('fw-dock')} /*FIXUI-PATCH-v1*/
}).observe(adm,{attributes:true,attributeFilter:['class']});
/* cố định: chặn kéo thanh tiêu đề */
adm.addEventListener('pointerdown',function(e){
 if(adm.classList.contains('fw-dock')&&e.target.closest&&e.target.closest('.fwBar'))e.stopPropagation()},true);
})();
