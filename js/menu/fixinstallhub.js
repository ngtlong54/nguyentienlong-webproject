/* tách từ index.html, dòng 13035 */
/*FIXUI-PATCH-v1: menu mới ẩn nút cài đặt cũ nên thêm nút vào hub*/
(function(){
function sync(){
var hub=document.getElementById('hub');if(!hub)return;
var bar=hub.querySelector('.hbar'),old=document.getElementById('hubInstall');
if(!bar||!(window.__canInstall&&window.__canInstall())){if(old)old.remove();return}
if(!old){
old=document.createElement('button');old.type='button';old.id='hubInstall';old.className='hbtn';
old.appendChild(document.createElement('span'));
old.onclick=function(e){e.stopPropagation();var b=document.getElementById('installBtn');if(b)b.onclick()};
}
if(old.parentNode!==bar)bar.appendChild(old);
var t='📲 '+(window.__installText||'Cài đặt ứng dụng');
if(old.firstChild.textContent!==t)old.firstChild.textContent=t;
}
sync();setInterval(sync,400);
})();
