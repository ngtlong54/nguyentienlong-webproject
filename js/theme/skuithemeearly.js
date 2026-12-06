/* tách từ index.html, dòng 262 */
/*SKY-PATCH-THEMEFIX-v1*/
(function(){
var v='';try{v=localStorage.getItem('skUiTheme')||''}catch(e){}
if(!/^(light|dark|auto)$/.test(v))v='light';
var r=document.documentElement;
function meta(x){var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',x==='light'?'#e9f2fb':'#0b0f17')}
window.__skUiApply=function(x){r.setAttribute('data-ui',x);meta(x)};
window.__skUiApply(v);
})();
