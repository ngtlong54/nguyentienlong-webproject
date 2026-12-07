/* tách từ index.html, dòng 3951 */
(function(){
if(window.__LOGO_TEXT)return;window.__LOGO_TEXT=1;
var TAB='think';
var menu=document.getElementById('menu');if(!menu)return;
var logo=menu.querySelector('.logo');if(!logo)return;
var orig=logo.innerHTML;
function apply(){
var think=menu.classList.contains('tt');
var on=TAB==='both'||(TAB==='think'&&think)||(TAB==='skill'&&!think);
if(on){logo.classList.add('bgtxt');if(logo.textContent!=='Board Games')logo.textContent='Board Games'}
else{logo.classList.remove('bgtxt');if(logo.textContent==='Board Games')logo.innerHTML=orig}
}
new MutationObserver(apply).observe(menu,{attributes:true,attributeFilter:['class']});
apply();
})();
