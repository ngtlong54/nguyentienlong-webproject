/* tách từ index.html, dòng 7224 */
(function(){
if(window.__NAMEAV)return;window.__NAMEAV=1;
var $=function(id){return document.getElementById(id)};
var pn=$('name'),inp=$('nameIn'),err=$('nameErr');if(!pn||!inp)return;
var K='skynohope_namelock',P='skynohope_pav',N='skyhop_name';
function ls(k){try{return localStorage.getItem(k)||''}catch(e){return ''}}
function lset(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function locked(){return ls(K)}
function okImg(u){return typeof u==='string'&&/^data:image\//.test(u)&&u.length<=130000}
function letter(n){var c=(String(n||'?').trim().charAt(0)||'?').toUpperCase();
return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#37506b"/><text x="32" y="44" text-anchor="middle" font-size="34" font-family="sans-serif" fill="#fff">'+c.replace(/[<>&]/g,'')+'</text></svg>')}
var box=document.createElement('div');
box.style.cssText='margin:12px 0 4px;padding:12px 8px;border-radius:16px;background:rgba(0,0,0,.06)';
box.innerHTML='<img id="naImg" alt="" style="width:72px;height:72px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 8px;border:2px solid rgba(0,0,0,.15)">'+
'<button type="button" id="naBtn" class="btn alt" style="margin-top:4px">📷 Tải avatar</button>'+
'<button type="button" id="naDel" class="btn alt" style="margin-top:6px;display:none">✕ Xóa avatar</button>'+
'<p id="naNote" style="font-size:12px;opacity:.75;margin:8px 0 0;line-height:1.4"></p>';
var ref=err||inp;ref.parentNode.insertBefore(box,ref.nextSibling);
var fi=document.createElement('input');fi.type='file';fi.accept='image/*';fi.style.display='none';document.body.appendChild(fi);
var saveBtn=pn.querySelector('[data-b="saveName"]');
function sync(){
var L=locked(),av=ls(P),nm=ls(N);
$('naImg').src=okImg(av)?av:letter(L||nm||inp.value);
$('naDel').style.display=okImg(av)?'':'none';
inp.disabled=!!L;
if(saveBtn)saveBtn.style.display=L?'none':'';
$('naNote').textContent=L?'🔒 Tên "'+L+'" đã bị khóa vì bạn đã đặt avatar, không thể đổi nữa.':'Lưu ý: đặt avatar sẽ KHÓA tên vĩnh viễn (không đổi được nữa).';
if(L&&err&&!err.textContent)err.textContent='';
}
document.addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('[data-b="saveName"]');
if(b&&locked()){e.preventDefault();e.stopImmediatePropagation();sync()}
},true);
document.addEventListener('keydown',function(e){
if(e.target===inp&&e.key==='Enter'&&locked()){e.preventDefault();e.stopImmediatePropagation()}
},true);
new MutationObserver(sync).observe(pn,{attributes:true,attributeFilter:['class']});
$('naBtn').onclick=function(){
var L=locked();
if(!L){
var nm=ls(N);
if(!nm){err.textContent='Hãy nhập tên và bấm Lưu trước, rồi mới đặt avatar.';return}
if(inp.value.normalize('NFC').trim().replace(/\s+/g,' ')!==nm){err.textContent='Bạn đã sửa tên nhưng chưa Lưu. Bấm Lưu trước khi đặt avatar.';return}
if(!confirm('Đặt avatar sẽ KHÓA tên "'+nm+'" vĩnh viễn, không đổi được nữa.\nTiếp tục?'))return;
}
err.textContent='';fi.click();
};
$('naDel').onclick=function(){
try{localStorage.removeItem(P)}catch(e){}
ls('skyhop_uid')&&fetch('https://sky-nohope-default-rtdb.asia-southeast1.firebasedatabase.app/chess_levi_av/'+encodeURIComponent(ls('skyhop_uid'))+'.json',{method:'DELETE',cache:'no-store'}).catch(function(){});
sync();
};
fi.onchange=function(){
var f=fi.files&&fi.files[0];fi.value='';if(!f)return;
var fr=new FileReader();
fr.onload=function(){var im=new Image();
im.onload=function(){
var s=96,c=document.createElement('canvas');c.width=c.height=s;
var x=c.getContext('2d'),m=Math.min(im.width,im.height);
x.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,s,s);
var d='';try{d=c.toDataURL('image/jpeg',.85)}catch(er){err.textContent='Không xử lý được ảnh';return}
lset(P,d);
if(!locked())lset(K,ls(N));
sync();
};
im.onerror=function(){err.textContent='Không đọc được ảnh'};im.src=fr.result};
fr.readAsDataURL(f);
};
if(!locked()&&okImg(ls(P))&&ls(N))lset(K,ls(N));
sync();
})();
