/* tách từ index.html, dòng 12743 */
(function(){
if(window.__skLock)return;
var K='skThemeLock',OK=['jump','sky','deep','caro','chess','xq','uno'],root=document.documentElement;
function get(){try{return localStorage.getItem(K)||''}catch(e){return ''}}
function put(v){try{if(v)localStorage.setItem(K,v);else localStorage.removeItem(K)}catch(e){}}
function apply(){var v=get();if(OK.indexOf(v)>=0)root.setAttribute('data-sklock',v);else root.removeAttribute('data-sklock')}
/* id: 'jump'|'sky'|'deep'|'caro'|'chess'|'xq'|'uno'|'hell'|'lib_...'|'' (mặc định) */
window.__skLock=function(id){
 if(!id){put('')}
 else{var k=id==='hell'?'jump':id;if(OK.indexOf(k)>=0)put(k)} /* nền công khai (lib_) không có bảng màu: giữ nguyên giao diện hiện tại */
 apply()};
apply();
})();
