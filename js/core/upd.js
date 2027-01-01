/* tách từ index.html, dòng 10106 */
(function(){
if(window.__UPD)return;window.__UPD=1;
if(!/^https?:$/.test(location.protocol))return;
var RE=/Phiên bản\s+v?(\d+(?:[.\/]\d+)+)(?:\s*-\s*(?:ver\.?\s*(\d+)|v(PRO\+?)|(RUST\+?)|(NEWYEAR\+?)))?/i;
function parse(t){
 var m=RE.exec((t||'').replace(/<!--[\s\S]*?-->/g,''));if(!m)return null;
 var a=m[1].split(/[.\/]/).map(Number);a.push(m[5]?1001:m[4]?1000:m[3]?999:m[2]?+m[2]:0);
 return {a:a,s:m[1]+(m[5]?'-'+m[5].toUpperCase():m[4]?'-'+m[4].toUpperCase():m[3]?' - v'+m[3]:m[2]?'-ver.'+m[2]:'')};
}
function cmp(x,y){
 var n=Math.max(x.length,y.length);
 for(var i=0;i<n;i++){var p=x[i]||0,q=y[i]||0;if(p!==q)return p>q?1:-1}
 return 0;
}
function localVer(){
 var e=document.getElementById('verBtn')||document.querySelector('.chver');
 return parse(e?e.textContent:document.body.textContent);
}
var bar=document.createElement('div');bar.id='updBar';
bar.innerHTML='<button type="button" id="updGo"><span class="ic">🔄</span><span>Cập nhật</span><small></small></button><button type="button" id="updX" aria-label="Ẩn">✕</button>';
document.body.appendChild(bar);
var go=bar.querySelector('#updGo'),sm=go.querySelector('small'),cur=localVer(),dismissed='',last=0,busy=0;
function show(v){
 if(dismissed===v.s)return;
 sm.textContent='v'+v.s;bar.classList.add('on');
}
function check(force){
 if(busy||!cur)return;
 var now=Date.now();
 if(!force&&now-last<60000)return;
 last=now;busy=1;
 var ctl=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(ctl)ctl.abort()},15000);
 var u=location.origin+location.pathname+'?_upd='+now;
 fetch(u,{cache:'no-store',signal:ctl?ctl.signal:undefined})
  .then(function(r){return r.ok?r.text():''})
  .then(function(t){
   var v=parse(t);
   if(v&&cmp(v.a,cur.a)>0)show(v);
   else if(v)bar.classList.remove('on');
  })
  .catch(function(){})
  .then(function(){clearTimeout(tm);busy=0});
}
async function doUpdate(){
 go.classList.add('busy');go.querySelector('span:nth-child(2)').textContent='Đang cập nhật…';
 try{
  if(navigator.serviceWorker){var rs=await navigator.serviceWorker.getRegistrations();await Promise.all(rs.map(function(r){return r.unregister()}))}
 }catch(e){}
 try{
  if(window.caches){var ks=await caches.keys();await Promise.all(ks.map(function(k){return caches.delete(k)}))}
 }catch(e){}
 try{await fetch(location.origin+location.pathname,{cache:'reload'})}catch(e){}
 location.reload();
}
go.addEventListener('click',doUpdate);
bar.querySelector('#updX').addEventListener('click',function(){dismissed=sm.textContent.replace(/^v/,'');bar.classList.remove('on')});
window.__updCheck=function(){check(true)};
setTimeout(function(){check(true)},4000);
setInterval(function(){if(!document.hidden)check(false)},300000);
document.addEventListener('visibilitychange',function(){if(!document.hidden)check(false)});
addEventListener('online',function(){check(true)});
})();
