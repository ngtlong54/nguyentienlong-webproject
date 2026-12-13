/* tách từ index.html, dòng 3155 */
addEventListener('keydown',function(e){
if(e.code!=='KeyF'||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
try{
if(document.fullscreenElement)document.exitFullscreen();
else document.documentElement.requestFullscreen();
}catch(x){}
});
