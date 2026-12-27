/* tách từ index.html, dòng 12606 */
/* iconFixAllV1: emoji nào chưa có SVG riêng -> ảnh Twemoji; placeholder/title/option/alert -> bỏ emoji */
(function(){
'use strict';
if(window.__ICONALL)return;window.__ICONALL=1;
var CDN='https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/';
/* các emoji đã có SVG riêng trong ICONFIX -> không đụng vào */
var KEEP={};['🎯','🕹','🟫','🪨','👾','⏫','🛡','🚀','❤','💖','🔄','🏠','▶','⚙','🎮','⏸','🎉','📣','🧪','🔧','💥','🏆','❓','✔','👆','💣','🔫'].forEach(function(k){KEEP[k]=1});
var RE=/(?:\p{Regional_Indicator}{2}|[#*0-9]\uFE0F?\u20E3|\p{Extended_Pictographic}(?:\uFE0F|\p{Emoji_Modifier})?(?:\u200D\p{Extended_Pictographic}(?:\uFE0F|\p{Emoji_Modifier})?)*)/gu;
var TEST=new RegExp(RE.source,'u');
var SKIPTAG={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,TITLE:1,NOSCRIPT:1};
function first(m){return m.codePointAt(0)}
function ignore(m){var c=first(m);return c===0xA9||c===0xAE||c===0x2122||(c>=0x2190&&c<=0x21FF)||(c>=0x30&&c<=0x39&&m.length<3&&!/\u20E3/.test(m))}
function keep(m){return KEEP[m.replace(/\uFE0F/g,'')]===1}
function url(m){
  var a=[],i,zwj=m.indexOf('\u200D')>=0;
  for(var ch of m){var h=ch.codePointAt(0).toString(16);if(h==='fe0f'&&!zwj)continue;a.push(h)}
  return CDN+a.join('-')+'.svg';
}
function img(m){
  var e=document.createElement('img');
  e.className='twe';e.alt=m;e.draggable=false;e.src=url(m);
  /* mất mạng: dùng emoji của máy */
  e.onerror=function(){var s=document.createElement('span');s.className='twt';s.textContent=m;if(e.parentNode)e.parentNode.replaceChild(s,e)};
  return e;
}
function strip(t){return String(t).replace(RE,function(m){return ignore(m)?m:''}).replace(/^\s+/,'')}
function fixText(n){
  var p=n.parentNode;if(!p)return;
  var nn=p.nodeName,t=n.nodeValue;
  if(!t||p.className==='twt'||SKIPTAG[nn]||(p.namespaceURI||'').indexOf('svg')>=0)return;
  if(!TEST.test(t))return;
  if(nn==='OPTION'){n.nodeValue=strip(t);return}
  var f=document.createDocumentFragment(),last=0,m,any=false;
  RE.lastIndex=0;
  while((m=RE.exec(t))){
    var s=m[0];
    if(ignore(s)||keep(s))continue;
    if(m.index>last)f.appendChild(document.createTextNode(t.slice(last,m.index)));
    f.appendChild(img(s));any=true;last=RE.lastIndex;
  }
  if(!any)return;
  if(last<t.length)f.appendChild(document.createTextNode(t.slice(last)));
  p.replaceChild(f,n);
}
var ATTR=['placeholder','title','aria-label'];
function fixAttr(el){
  if(!el.getAttribute)return;
  for(var i=0;i<ATTR.length;i++){
    var v=el.getAttribute(ATTR[i]);
    if(v&&TEST.test(v)){var s=strip(v);if(s!==v)el.setAttribute(ATTR[i],s)}
  }
}
function walk(r){
  if(!r)return;
  if(r.nodeType===3){fixText(r);return}
  if(r.nodeType!==1)return;
  fixAttr(r);
  var w=document.createTreeWalker(r,5,null),a=[],x;
  while((x=w.nextNode()))a.push(x);
  a.forEach(function(n){if(n.nodeType===3)fixText(n);else fixAttr(n)});
}
/* hộp thoại gốc của trình duyệt cũng không hiện được emoji */
['alert','confirm','prompt'].forEach(function(k){
  var o=window[k];if(typeof o!=='function')return;
  window[k]=function(a){var r=Array.prototype.slice.call(arguments);if(typeof r[0]==='string')r[0]=strip(r[0]);return o.apply(window,r)};
});
function go(){
  walk(document.body);
  new MutationObserver(function(ms){
    ms.forEach(function(m){
      if(m.type==='characterData')fixText(m.target);
      else if(m.type==='attributes')fixAttr(m.target);
      else m.addedNodes.forEach(walk);
    });
  }).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR});
}
if(document.body)go();else document.addEventListener('DOMContentLoaded',go);
})();
