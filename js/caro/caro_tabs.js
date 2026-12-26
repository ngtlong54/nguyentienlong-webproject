/* tách từ index.html, dòng 3538 */
(function(){
if(window.__CARO_TABS)return;window.__CARO_TABS=1;
var $=function(id){return document.getElementById(id)};
var menu=$('menu'),KEY='skynohope_cat',cat='skill';
try{if(localStorage.getItem(KEY)==='think')cat='think'}catch(e){}
if(!menu)return;
var logo=menu.querySelector('.logo'),sub=menu.querySelector('.sub'),subOld=sub?sub.textContent:'';
var bar=document.createElement('div');bar.className='cat';bar.id='catBar';
bar.innerHTML=
'<button type="button" data-cat="skill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="7" width="19" height="11" rx="5.5"/><path d="M7.5 10v5M5 12.5h5"/><circle cx="15.5" cy="11.5" r="1" fill="currentColor"/><circle cx="18" cy="14" r="1" fill="currentColor"/></svg><span>Game Kỹ Năng</span></button>'+
'<button type="button" data-cat="think"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/></svg><span>Game Tư Duy</span></button>';
menu.insertBefore(bar,logo||menu.firstChild);
var box=document.createElement('div');box.id='thinkBox';
box.innerHTML=
'<button type="button" class="btn big-btn" data-n="3">Cờ caro Classic 3×3<small>3 ô thẳng hàng để thắng</small></button>'+
'<button type="button" class="btn big-btn" data-n="15">Cờ caro Gomoku 15×15<small>5 ô thẳng hàng để thắng</small></button>';
var mrow=$('musicRow');
if(mrow&&mrow.parentNode)mrow.parentNode.insertBefore(box,mrow.nextSibling);else menu.appendChild(box);
function paint(){
menu.classList.toggle('tt',cat==='think');
var bs=bar.querySelectorAll('button');
for(var i=0;i<bs.length;i++){var on=bs[i].getAttribute('data-cat')===cat;bs[i].classList.toggle('on',on);bs[i].setAttribute('aria-pressed',on?'true':'false')}
if(sub)sub.textContent=cat==='think'?'Chơi cờ=))':subOld;
}
bar.addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('button');if(!b)return;
cat=b.getAttribute('data-cat')==='think'?'think':'skill';
try{localStorage.setItem(KEY,cat)}catch(x){}
paint();
});
box.addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('button[data-n]');if(!b)return;
var o=$('crOpen');if(!o)return;
o.click();
var m=document.querySelector('#crMode button[data-m="'+b.getAttribute('data-n')+'"]');
if(m&&!m.classList.contains('on'))m.click();
});
paint();
})();
