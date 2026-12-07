/* tách từ index.html, dòng 9695 */
(function(){
function sync(){var b=document.querySelector('#gtype button.sel'),k=b?b.getAttribute('data-g'):'';k=k==='sky'||k==='deep'?k:'jump';k=window.__menuSk||window.__menuKey||k;var r=document.documentElement;if(r.getAttribute('data-sk')!==k)r.setAttribute('data-sk',k)}
sync();document.addEventListener('click',function(){setTimeout(sync,0)},true);setInterval(sync,500);
})();
