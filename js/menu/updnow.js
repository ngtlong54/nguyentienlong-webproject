/* tách từ index.html, dòng 10020 */

(function(){
try{
var KEY='skynohope_updinfo',busy=0;
var RE=/Phiên bản\s+v?(\d+(?:[.\/]\d+)+)(?:\s*-\s*(?:ver\.?\s*(\d+)|v(PRO)|(RUST\+?)))?/i;
function parse(t){var m=RE.exec((t||'').replace(/<!--[\s\S]*?-->/g,''));if(!m)return null;var a=m[1].split(/[.\/]/).map(Number);a.push(m[4]?(/\+/.test(m[4])?1001:1000):m[3]?999:m[2]?+m[2]:0);return {a:a,s:m[1]+(m[4]?'-'+m[4].toUpperCase():m[3]?' - vPRO':m[2]?'-ver.'+m[2]:'')}}
function cmp(x,y){var n=Math.max(x.length,y.length);for(var i=0;i<n;i++){var p=x[i]||0,q=y[i]||0;if(p!==q)return p>q?1:-1}return 0}
function localVer(){var e=document.getElementById('verBtn')||document.querySelector('.chver');return parse(e?e.textContent:document.body.textContent)}
function setLabel(t,b){var u=document.getElementById('updNowBtn');if(!u)return;u.classList.toggle('busy',!!b);if(u.lastChild)u.lastChild.textContent=t}
function box(ic,title,lines,from,to){
var o=document.getElementById('updMsg');if(o)o.remove();
o=document.createElement('div');o.id='updMsg';o.setAttribute('role','dialog');o.setAttribute('aria-label',title);
var c=document.createElement('div');c.className='um';
function add(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;c.appendChild(e);return e}
add('div','ic',ic);add('h3','',title);
(lines||[]).forEach(function(l){add('p','',l)});
if(from&&to){var v=add('div','vv');var a=document.createElement('b');a.textContent=from;var ar=document.createElement('span');ar.textContent='\u2192';var z=document.createElement('b');z.className='n';z.textContent=to;v.appendChild(a);v.appendChild(ar);v.appendChild(z)}
else if(to){var v2=add('div','vv');var z2=document.createElement('b');z2.className='n';z2.textContent=to;v2.appendChild(z2)}
var ok=add('button','','OK');ok.type='button';
function close(){o.remove()}
ok.onclick=close;o.addEventListener('click',function(e){if(e.target===o)close()});
o.appendChild(c);document.body.appendChild(o);try{ok.focus()}catch(e){}
}
async function wipe(){
try{if(navigator.serviceWorker){var rs=await navigator.serviceWorker.getRegistrations();await Promise.all(rs.map(function(r){return r.unregister()}))}}catch(e){}
try{if(window.caches){var ks=await caches.keys();await Promise.all(ks.map(function(k){return caches.delete(k)}))}}catch(e){}
try{await fetch(location.origin+location.pathname,{cache:'reload'})}catch(e){}
}
function saveInfo(from,to){try{localStorage.setItem(KEY,JSON.stringify({from:from,to:to,t:Date.now()}))}catch(e){}}
window.__updNow=async function(){
if(busy)return;busy=1;setLabel('Đang kiểm tra…',1);
var reloading=false;
try{
var cur=localVer();
if(!/^https?:$/.test(location.protocol)){box('ℹ️','Chưa kiểm tra được',['Bạn đang mở file trực tiếp từ máy. Hãy mở bằng đường link của web để kiểm tra cập nhật.']);return}
if(!cur){box('⚠️','Không kiểm tra được',['Không đọc được phiên bản hiện tại của trang.']);return}
var ctl=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(ctl)ctl.abort()},15000),txt='';
try{var r=await fetch(location.origin+location.pathname+'?_upd='+Date.now(),{cache:'no-store',signal:ctl?ctl.signal:undefined});txt=r.ok?await r.text():''}catch(e){txt=''}
clearTimeout(tm);
var nv=parse(txt);
if(!nv){box('⚠️','Không kiểm tra được',['Không kết nối được máy chủ hoặc không đọc được phiên bản mới. Kiểm tra mạng rồi thử lại.']);return}
if(cmp(nv.a,cur.a)>0){
saveInfo(cur.s,nv.s);setLabel('Đang cập nhật…',1);reloading=true;
await wipe();location.reload();return;
}
box('✅','Không có cập nhật mới',['Bạn đang dùng phiên bản mới nhất.'],null,cur.s);
}catch(e){box('⚠️','Có lỗi khi kiểm tra',['Vui lòng thử lại sau.'])}
finally{busy=0;if(!reloading)setLabel('CẬP NHẬT',0)}
};
/* nút nổi "Cập nhật" cũ (#updBar) cũng dùng chung hộp thông báo sau khi tải lại */
var g=document.getElementById('updGo');
if(g)g.addEventListener('click',function(){var s=g.querySelector('small'),cur=localVer(),to=s?s.textContent.replace(/^\s*v/,''):'';if(cur&&to)saveInfo(cur.s,to)},true);
/* sau khi tải lại: báo kết quả */
function afterReload(){
var raw=null;try{raw=localStorage.getItem(KEY);localStorage.removeItem(KEY)}catch(e){}
if(!raw)return;var o;try{o=JSON.parse(raw)}catch(e){return}
if(!o||!o.to||Date.now()-(o.t||0)>600000)return;
var cur=localVer(),tv=parse('Phiên bản '+o.to);
if(cur&&tv&&cmp(cur.a,tv.a)>=0)box('🎉','Đã cập nhật!',['Trang đã được tải bản mới nhất.'],o.from,cur.s);
else box('⚠️','Chưa tải được bản mới',['Trang vẫn đang ở phiên bản '+(cur?cur.s:'cũ')+'. Hãy bấm CẬP NHẬT lần nữa hoặc tải lại bằng Ctrl+F5.']);
}
setTimeout(afterReload,450);
}catch(e){}
})();
