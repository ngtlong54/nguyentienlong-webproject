/* tách từ index.html, dòng 3150 */
/*FIXUI-PATCH-v1*/
(function(){
var b=document.getElementById('installBtn');if(!b)return;
var ua=navigator.userAgent,
ios=/iphone|ipad|ipod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),
inApp=/FBAN|FBAV|FB_IAB|Instagram|Zalo|Line\/|MicroMessenger|TikTok|musical_ly|; wv\)/i.test(ua),
standalone=matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches&&!document.fullscreenElement||navigator.standalone===true;
if(standalone)return;
var done=false,waiting=0;
window.__canInstall=function(){return !done};
function label(t){var s=b.querySelector('span');if(s)s.textContent=t;window.__installText=t}
function reset(){clearTimeout(waiting);waiting=0;label('Cài đặt ứng dụng')}
function help(){
if(inApp){
var m='Trình duyệt trong app (Zalo, Facebook...) không cài được.\nHãy mở link này bằng '+(ios?'Safari':'Chrome')+':';
prompt(m,location.origin+location.pathname);
}else if(ios){
alert('Cài đặt trên iPhone/iPad:\n1. Mở trang này bằng Safari\n2. Bấm nút Chia sẻ\n3. Chọn "Thêm vào MH chính"');
}else{
alert('Mở menu ⋮ của trình duyệt rồi chọn "Cài đặt ứng dụng" hoặc "Thêm vào màn hình chính".\nNếu đã cài rồi, hãy tìm Sky NoHope trong danh sách ứng dụng.');
}
}
function ask(){
var d=window.__dip;window.__dip=null;window.__installing=1;
try{
d.prompt();
d.userChoice.then(function(r){window.__installing=0;
if(r&&r.outcome==='accepted'){label('Đang cài, chờ chút…');done=true}else reset();
}).catch(function(){window.__installing=0;reset()});
}catch(e){window.__installing=0;reset();help()}
}
b.style.display='flex';
addEventListener('dip-ready',function(){done=false;if(waiting){reset();label('Sẵn sàng: bấm để cài')}});
addEventListener('appinstalled',function(){window.__dip=null;window.__installing=0;done=true;b.style.display='none';alert(/android/i.test(ua)?'Trình duyệt đã nhận lệnh cài Sky NoHope.\nIcon có thể mất vài phút mới xuất hiện. Nếu không thấy ở màn hình chính, hãy vuốt mở danh sách ứng dụng, tìm "Sky NoHope" rồi nhấn giữ và kéo ra màn hình.':'Đã cài Sky NoHope. Hãy tìm trong danh sách ứng dụng.')});
b.onclick=function(){
if(window.__dip)return ask();
if(ios||inApp||!('onbeforeinstallprompt' in window))return help();
if(waiting)return;
label('Đang chuẩn bị…');
waiting=setTimeout(function(){reset();help()},5000);
};
})();
