/* tách từ index.html, dòng 3125 */
(function(){
var d=null;
document.addEventListener('pointerdown',function(e){
if(e.pointerType!=='mouse'||e.button!==0)return;
var w=e.target.closest&&e.target.closest('.lbw');
if(!w||/INPUT|SELECT|BUTTON|TEXTAREA/.test(e.target.tagName))return;
d={w:w,x:e.clientX,y:e.clientY,sx:w.scrollLeft,sy:w.scrollTop};
});
addEventListener('pointermove',function(e){
if(!d)return;
d.w.scrollLeft=d.sx-(e.clientX-d.x);d.w.scrollTop=d.sy-(e.clientY-d.y);
});
addEventListener('pointerup',function(){d=null});
addEventListener('wheel',function(e){
var w=e.target.closest&&e.target.closest('.lbw');
if(w&&Math.abs(e.deltaY)>Math.abs(e.deltaX)&&w.scrollHeight<=w.clientHeight+1)w.scrollLeft+=e.deltaY;
},{passive:true});
})();
