/* tách từ index.html, dòng 3992 */
(function(){
if(window.__CARO_THINKUI)return;window.__CARO_THINKUI=1;
var $=function(id){return document.getElementById(id)};
var menu=$('menu'),wrap=$('wrap'),box=$('caroHelp');
if(!menu||!wrap||!box)return;
wrap.appendChild(box);
function tab(t){
var bs=box.querySelectorAll('#chTabs button');
for(var i=0;i<bs.length;i++)bs[i].classList.toggle('on',bs[i].getAttribute('data-t')===t);
$('chc3').classList.toggle('on',t==='c3');
$('chc15').classList.toggle('on',t==='c15');
box.scrollTop=0;
}
function open(){tab('c3');box.classList.add('on')}
function close(){box.classList.remove('on')}
menu.addEventListener('click',function(e){
if(!window.__helpThink)return;
var b=e.target.closest&&e.target.closest('.ibtn[data-a="help"]');
if(!b)return;
e.stopPropagation();e.preventDefault();open();
},true);
box.addEventListener('click',function(e){
var t=e.target.closest&&e.target.closest('#chTabs button');
if(t){tab(t.getAttribute('data-t'));return}
if(e.target.closest&&e.target.closest('#chClose'))close();
});
addEventListener('keydown',function(e){
if(e.code==='Escape'&&box.classList.contains('on')){e.stopPropagation();close()}
},true);
})();
