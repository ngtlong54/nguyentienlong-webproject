/* uncap.js (patch_fps_bg) - bỏ khoá theo tần số quét: vòng lặp vẽ chạy nhanh nhất có thể.
   Tắt:  localStorage.skUncap='0'  (rồi tải lại)      Đặt trần FPS:  localStorage.skMaxFps='240'  (0/xoá = không giới hạn) */
(function(){
 if(window.__UNCAP||!window.MessageChannel||!window.requestAnimationFrame)return;
 var LIM=0;
 try{if(localStorage.getItem('skUncap')==='0')return;LIM=parseInt(localStorage.getItem('skMaxFps'),10)||0}catch(e){}
 window.__UNCAP=1;
 var raf=window.requestAnimationFrame.bind(window),caf=window.cancelAnimationFrame.bind(window);
 var ch=new MessageChannel(),q=[],nid=1e9,armed=false,gap=LIM>0?1000/LIM:0,lastRun=0;
 function arm(){if(!armed){armed=true;ch.port2.postMessage(0)}}
 ch.port1.onmessage=function(){
  armed=false;
  var now=performance.now();
  if(gap&&now-lastRun<gap){arm();return}
  lastRun=now;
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
