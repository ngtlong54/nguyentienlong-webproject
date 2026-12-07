/* tách từ index.html, dòng 7272 */
(function(){
if(window.__ONLOFF)return;window.__ONLOFF=1;
var DB='https://sky-nohope-default-rtdb.asia-southeast1.firebasedatabase.app',URL_=DB+'/config/onlineOff.json';
var MSG='Chơi online đang tắt',off=false,busy=0,ver=0,btns=[];
var raw=window.fetch;
var BLOCK=/\/(caro|chess|uno)_(rooms|chat|hist|feed)(\/|\.json)/;
window.fetch=function(u){
var url=typeof u==='string'?u:((u&&u.url)||'');
if(off&&url.indexOf(DB)===0&&BLOCK.test(url))return Promise.reject(new Error(MSG));
return raw.apply(this,arguments);
};
function isAdm(){try{return !!(window.__isAdm&&window.__isAdm())}catch(e){return false}}
var host=document.getElementById('wrap')||document.body;
var box=document.createElement('div');box.id='onlOff';
box.setAttribute('role','alertdialog');
box.style.cssText='position:absolute;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.6);padding:16px';
box.innerHTML='<div style="max-width:320px;width:100%;background:#262421;color:#fff;border-radius:14px;padding:20px;text-align:center">'+
'<b style="font-size:18px">⛔ '+MSG+'</b><p style="margin:10px 0 16px;font-size:14px">Quản trị viên đã tạm ngừng Caro, Cờ vua và Cờ tướng online. Bạn vẫn chơi offline được.</p>'+
'<button type="button" style="padding:10px 28px;border:0;border-radius:8px;background:#81b64c;color:#fff;font-weight:700;cursor:pointer">Đã hiểu</button></div>';
host.appendChild(box);
box.querySelector('button').onclick=function(){box.style.display='none'};
function notice(){box.style.display='flex'}
function paint(){
btns=btns.filter(function(b){return b.isConnected||!b.__seen});
btns.forEach(function(b){if(b.isConnected)b.__seen=1;
b.textContent=off?'▶ Bật lại chơi online (đang TẮT)':'⛔ Ngừng đồng bộ Firebase (tắt online)';
b.style.background=off?'#2e7d32':'#c0392b'});
}
function kick(){['__cvKick','__olKick','__spKick','__unoKick'].forEach(function(k){try{window[k]&&window[k]()}catch(e){}})}
function set(v){
v=v===true;if(v===off)return;off=v;paint();
if(off){kick();notice()}else box.style.display='none';
}
function check(){
if(busy||document.hidden)return;busy=1;var at=ver;
raw.call(window,URL_,{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json()})
.then(function(v){if(at===ver)set(v)}).catch(function(){}).then(function(){busy=0});
}
function toggle(){
if(!isAdm())return;
var v=!off;
if(v&&!confirm('Tắt chơi online của TẤT CẢ mọi người? Các ván online đang chơi sẽ bị ngắt.'))return;
Promise.resolve(window.__admTok()).then(function(t){
return raw.call(window,URL_+'?auth='+encodeURIComponent(t),{method:'PUT',body:JSON.stringify(v)});
}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);ver++;set(v)})
.catch(function(e){alert('Không đổi được trạng thái online: '+(e&&e.message||e))});
}
function mkBtn(){
var b=document.createElement('button');b.type='button';b.className='onlbtn';
b.style.cssText='display:block;width:100%;margin:8px 0;padding:11px;border:0;border-radius:10px;color:#fff;font-weight:700;cursor:pointer';
b.onclick=toggle;btns.push(b);paint();return b;
}
window.__onlBtn=mkBtn;
var cv=document.getElementById('cvAdm');if(cv)cv.insertBefore(mkBtn(),cv.firstChild);
document.addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('#olPick [data-op="on"],#cvPick [data-op="on"],#unPick [data-op="on"]');
if(b&&off){e.stopPropagation();e.preventDefault();notice()}
},true);
check();setInterval(check,5000);
document.addEventListener('visibilitychange',check);
})();
