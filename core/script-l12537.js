/* tách từ index.html, dòng 12537 */
/* fbChipToggleV1 */
(function(){
var g=document.getElementById('fbShowGrid');if(!g)return;
function hid(){try{return localStorage.getItem('fbChipHide')==='1'}catch(e){return false}}
function paint(){var h=hid();g.querySelectorAll('.dbtn').forEach(function(b){b.classList.toggle('sel',(b.dataset.fbshow==='0')===h)})}
g.addEventListener('click',function(e){
  var b=e.target.closest('.dbtn');if(!b)return;
  try{localStorage.setItem('fbChipHide',b.dataset.fbshow==='0'?'1':'0')}catch(x){}
  paint();if(window.__fbSync)window.__fbSync();
});
paint();
})();
