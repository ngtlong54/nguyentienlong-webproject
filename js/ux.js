/* Nút Thoát + hộp xác nhận */
(function(){
var d=document.createElement('dialog');d.id='exitDlg';d.setAttribute('aria-labelledby','exitT');
d.innerHTML='<form method="dialog"><h2 id="exitT">Thoát game?</h2><p>Bạn có chắc muốn thoát không?</p><div><button value="no" autofocus>Ở lại</button><button value="yes">Thoát</button></div></form>';
document.body.appendChild(d);
d.addEventListener('click',function(e){e.stopPropagation();if(e.target===d)d.close('no')});
/* phím bấm trong hộp thoại không lọt xuống game */
d.addEventListener('keydown',function(e){e.stopPropagation()});
d.addEventListener('close',function(){
 if(d.returnValue!=='yes')return;
 window.close();   /* chỉ đóng được cửa sổ do script mở / app đã cài */
 setTimeout(function(){location.replace('bye.html')},250);
});
/* hộp xác nhận hiện 3 giây, không chọn gì thì ở lại */
var tm=null,stay=d.querySelector('button[value="no"]');
d.addEventListener('close',function(){clearInterval(tm)});
window.__askExit=function(){
 if(d.open)return;
 var end=Date.now()+3000;d.returnValue='no';d.showModal();
 function tick(){var s=Math.ceil((end-Date.now())/1000);if(s<=0){d.close('no');return}stay.textContent='Ở lại ('+s+')'}
 clearInterval(tm);tick();tm=setInterval(tick,200);
};
})();

/* bề rộng thật của bàn cờ, để bố cục ngang chừa đúng chỗ */
(function(){
if(!window.ResizeObserver)return;
var ro=new ResizeObserver(function(l){l.forEach(function(e){var t=e.target;if(t.offsetWidth){t.parentElement.style.setProperty('--bw',t.offsetWidth+'px');t.parentElement.style.setProperty('--bh',t.offsetHeight+'px')}})});
var seen=new WeakSet();
setInterval(function(){['cvBw','crCv'].forEach(function(id){var t=document.getElementById(id);if(t&&!seen.has(t)){seen.add(t);ro.observe(t)}})},300);
})();

/* thoát giữa ván: hỏi lại, phải chờ 5 giây mới bấm Thoát được, thoát = thua */
(function(){
var d=document.createElement('dialog');d.id='leaveDlg';
d.innerHTML='<h2>Thoát ván đấu?</h2><p>Bạn có chắc không? Thoát lúc này sẽ bị tính là thua.</p><div><button type="button">Ở lại</button><button type="button" class="yes"></button></div>';
document.body.appendChild(d);
var no=d.querySelector('button'),yes=d.querySelector('.yes'),tm,cb;
function done(ok){clearInterval(tm);var f=cb;cb=null;d.close();if(ok&&f)f()}
d.addEventListener('click',function(e){e.stopPropagation()});
d.addEventListener('keydown',function(e){e.stopPropagation();if(e.key==='Escape')e.preventDefault()});
d.addEventListener('cancel',function(e){e.preventDefault()});
no.onclick=function(){done(false)};
yes.onclick=function(){done(true)};
window.__askLeave=function(f){
 if(d.open)return;cb=f;var end=Date.now()+5000;
 function tick(){var s=Math.ceil((end-Date.now())/1000);yes.disabled=s>0;yes.textContent=s>0?'Thoát ('+s+')':'Thoát';if(s<=0)clearInterval(tm)}
 d.showModal();tick();tm=setInterval(tick,200);
};
})();

/* báo ngay khi mất mạng / có mạng lại, để khỏi tưởng game bị đơ */
(function(){
var t=document.createElement('div');t.id='netToast';t.setAttribute('role','status');document.body.appendChild(t);
var tm=0;
function show(msg,ok,ms){clearTimeout(tm);t.textContent=msg;t.className='on'+(ok?' ok':'');tm=setTimeout(function(){t.classList.remove('on')},ms)}
addEventListener('offline',function(){show('📴 Mất mạng: vẫn chơi offline được, phần online tạm ngưng',false,5000)});
addEventListener('online',function(){show('✅ Đã có mạng lại',true,2500)});
})();
