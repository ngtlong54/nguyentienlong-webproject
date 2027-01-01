/* tách từ index.html, dòng 13190 */
(function(){
function sync(){
var hub=document.getElementById('hub');if(!hub)return;
var bar=hub.querySelector('.hbar'),old=document.getElementById('hubInstall');
if(!bar||!(window.__canInstall&&window.__canInstall())){if(old)old.remove();return}
if(!old){
old=document.createElement('button');old.type='button';old.id='hubInstall';old.className='hbtn';
old.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 2h10v20H7zM12 7v8m-3-3 3 3 3-3"/></svg><span></span>';
old.onclick=function(e){e.stopPropagation();var b=document.getElementById('installBtn');if(b)b.onclick()};
}
if(old.parentNode!==bar)bar.insertBefore(old,document.getElementById('exitBtn'));
var t=(window.__installText||'Tải ứng dụng');
if(old.lastChild.textContent!==t)old.lastChild.textContent=t;
}
sync();setInterval(sync,400);
})();
