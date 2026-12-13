/* uncap.js (v3) - vòng lặp vẽ bám tần số quét màn hình (vsync) của trình duyệt.
   Bản cũ thay requestAnimationFrame bằng MessageChannel chạy "nhanh nhất có thể": đo thực tế ~30.000 lượt vẽ/giây
   trong khi màn hình chỉ hiện 60-144 hình/giây => CPU kịch trần, lag, nóng máy, và chặn luôn cả việc nhận
   dữ liệu phòng chơi. Hiệu ứng KHÔNG đổi (game dùng delta-time), chỉ bỏ phần vẽ thừa không ai nhìn thấy.
   Bật lại kiểu cũ (không khuyến nghị):  localStorage.skUncap='1'  rồi tải lại trang.
   Khi bật kiểu cũ có thể đặt trần FPS:   localStorage.skMaxFps='120'  (0 / xoá = không giới hạn) */
(function(){
 if(window.__UNCAP||!window.MessageChannel||!window.requestAnimationFrame)return;
 var LIM=0;
 try{if(localStorage.getItem('skUncap')!=='1')return;LIM=parseInt(localStorage.getItem('skMaxFps'),10)||0}catch(e){return}
 window.__UNCAP=1;
 var raf=window.requestAnimationFrame.bind(window),caf=window.cancelAnimationFrame.bind(window);
 var ch=new MessageChannel(),q=[],nid=1e9,armed=false,gap=LIM>0?1000/LIM:0,lastRun=0;
 function arm(){if(!armed){armed=true;ch.port2.postMessage(0)}}
 ch.port1.onmessage=function(){
  var now=performance.now();
  /* chưa tới nhịp: chờ bằng timer thay vì quay vòng postMessage (tránh ngốn 100% CPU) */
  if(gap&&now-lastRun<gap-0.5){setTimeout(function(){armed=false;arm()},Math.max(1,gap-(now-lastRun)));return}
  armed=false;lastRun=now;
  var cbs=q;q=[];
  for(var i=0;i<cbs.length;i++){
   var c=cbs[i];
   if(c.cb){try{c.cb(now)}catch(e){(function(x){setTimeout(function(){throw x})})(e)}}
  }
 };
 window.requestAnimationFrame=function(cb){
  if(document.hidden)return raf(cb);
  var o={id:++nid,cb:cb};q.push(o);arm();return o.id;
 };
 window.cancelAnimationFrame=function(id){
  if(id>=1e9){for(var i=0;i<q.length;i++)if(q[i].id===id){q[i].cb=null;break}}
  else caf(id);
 };
})();
