/* cvtidy v1: gộp các nút phụ của màn hình bàn cờ vào ô "Công cụ" */
(function(){
if(window.__CVTIDY)return;window.__CVTIDY=1;
var KEY='skynohope_cv_more';
function $(i){return document.getElementById(i)}
function css(){if($('cvTidyCss'))return;var s=document.createElement('style');s.id='cvTidyCss';
s.textContent='#cvMore{display:none;margin:8px 0;padding:10px;border-radius:14px;border:1px solid rgba(128,128,128,.28);background:rgba(128,128,128,.08)}'
+'#cvMore.on{display:block}#cvMore>*{margin-top:8px}#cvMore>*:first-child{margin-top:0}'
+'#cvMore .cvtools{margin:0}#cvMore .cvhint{margin:8px 0 0;font-size:12px;opacity:.8}'
+'#cvMoreBtn.on{outline:2px solid currentColor;outline-offset:-2px}'
+'#cvMore .olacts{margin:0}';
document.head.appendChild(s)}
function build(){
var ui=$('cvUI'),a1=$('cvA1');if(!ui||!a1||$('cvMore'))return !!$('cvMore');
var row=a1.parentNode,tools=$('cvTools'),hint=$('cvToolHint'),onA=$('cvOnA');if(!tools)return false;
css();
var btn=document.createElement('button');btn.type='button';btn.id='cvMoreBtn';btn.className='alt';row.appendChild(btn);
var box=document.createElement('div');box.id='cvMore';row.parentNode.insertBefore(box,row.nextSibling);
[tools,hint,onA].forEach(function(e){if(e)box.appendChild(e)});
var open=false;try{open=localStorage.getItem(KEY)==='1'}catch(e){}
function set(v){open=v;box.classList.toggle('on',v);btn.classList.toggle('on',v);btn.textContent='Công cụ '+(v?'▴':'▾');btn.setAttribute('aria-expanded',v?'true':'false');
try{localStorage.setItem(KEY,v?'1':'0')}catch(e){}
try{window.dispatchEvent(new Event('resize'))}catch(e){}}
btn.addEventListener('click',function(e){e.stopPropagation();set(!open)});
set(open);
/* nút thêm động (Texture quân cờ...) cũng đưa vào ô gộp */
function grab(){var t=$('pskOpen2');if(t&&t.parentNode!==box)box.appendChild(t)}
grab();new MutationObserver(grab).observe(ui,{childList:true,subtree:true});
return true}
var n=0;(function t(){if(!build()&&n++<200)setTimeout(t,150)})();
})();
