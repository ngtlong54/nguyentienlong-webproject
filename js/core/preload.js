/* Ô "Tài nguyên" (mở từ nút ở sảnh): chọn mục và tải về để chơi (và chấm điểm) khi mất mạng.
   Engine lưu ở 'sky-assets-v1' (đổi file engine thì tăng số ở đây VÀ trong sw.js),
   trang/code ở 'sky-offline-v1'. Cả hai không bị xóa khi cập nhật game. */
(function(){
if(!window.caches||!window.fetch)return;
var ENG='sky-assets-v1',APP='sky-offline-v1',MAX='sfmax-engine-19',MAXSIZE=99169054;
var PAGES=['','index.html','caro/','gomoku/','covua/','cotuong/','covuatuong/','uno/','jump/','sky/','deep/'];
var GROUPS=[
{id:'app',name:'Giao diện game (bắt buộc)',size:'vài MB',must:true,eng:[]},
{id:'cv',name:'Cờ vua: bot và chấm điểm',size:'≈4 MB',on:true,eng:['stockfish-19-lite.js','stockfish-19-lite.wasm','stockfish-19-lite-single.js','stockfish-19-lite-single.wasm','wasm/chess.wasm?v=3','wasm/score.wasm?v=1']},
{id:'xq',name:'Cờ tướng: bot và chấm điểm',size:'≈2 MB',on:true,eng:['fairy-stockfish.js','fairy-stockfish.wasm','fairy-stockfish.worker.js','wasm/xiangqi.wasm?v=2','wasm/score.wasm?v=1']},
{id:'other',name:'Caro, Uno, cờ lai',size:'< 1 MB',on:true,eng:['wasm/caro.wasm?v=rust1','wasm/uno.wasm?v=1','wasm/mixed.wasm?v=1']},
{id:'max',name:'Stockfish MAX',size:'≈99 MB',eng:['stockfish-19-single.js'],big:'stockfish-19-single.wasm'}];
function url(f){return new URL(f,document.baseURI).href}
function saved(){try{return JSON.parse(localStorage.getItem('res_pick'))||[]}catch(e){return []}}
/* danh sách file giao diện: đọc từ chính các trang và từ sw.js nên luôn đúng phiên bản */
function appFiles(){
var set={};PAGES.forEach(function(p){set[url(p)]=1});
function text(f){return fetch(url(f),{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.text()})}
return Promise.all(PAGES.slice(1).map(function(p){return text(p).then(function(h){
var re=/<(?:script|link)[^>]+?(?:src|href)="([^"]+)"/g,m;while((m=re.exec(h)))set[url(m[1])]=1})}).concat(
text('sw.js').then(function(s){var re=/'\.\/([^'\s]+)'/g,m;while((m=re.exec(s)))set[url(m[1])]=1})))
.then(function(){return Object.keys(set)});
}
function put(store,u,fresh){
return caches.open(store).then(function(c){return (fresh?Promise.resolve():c.match(u)).then(function(hit){
if(hit)return;
return fetch(u,fresh?{cache:'no-cache'}:{}).then(function(r){if(!r.ok)throw new Error(r.status);return c.put(u,r)})})});
}
function jobs(ids){
var list=[];
GROUPS.forEach(function(g){if(ids.indexOf(g.id)<0)return;
g.eng.forEach(function(f){list.push([ENG,url(f),false])});
if(g.big)list.push([MAX,url(g.big),false])});
if(ids.indexOf('app')<0)return Promise.resolve(list);
return appFiles().then(function(a){return list.concat(a.map(function(u){return [APP,u,true]}))});
}
/* tải lần lượt 4 file một để máy không giật; trả về số file lỗi */
function download(ids,step){
return jobs(ids).then(function(list){
var i=0,done=0,fail=0;
function next(){
if(i>=list.length)return Promise.resolve();
var j=list[i++];
return put(j[0],j[1],j[2]).catch(function(){fail++;console.warn('[tài nguyên] lỗi',j[1])}).then(function(){done++;step(done,list.length);return next()});
}
return Promise.all([next(),next(),next(),next()]).then(function(){return fail});
});
}
function has(g){
if(g.id==='app')return Promise.resolve(saved().indexOf('app')>=0);
return Promise.all(g.eng.map(function(f){return caches.open(ENG).then(function(c){return c.match(url(f))})})
.concat(g.big?[caches.open(MAX).then(function(c){return c.match(url(g.big))}).then(function(r){return r&&r.blob().then(function(b){return b.size===MAXSIZE})})]:[]))
.then(function(a){return a.every(Boolean)});
}
function mount(){
if(document.getElementById('resBox'))return;
var veil=document.createElement('div');veil.id='resVeil';
veil.style.cssText='position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.65);display:none;align-items:center;justify-content:center;padding:16px;overflow:auto';
var box=document.createElement('details');box.id='resBox';box.open=true;
box.style.cssText='margin:auto;width:100%;max-width:380px;background:#1c232d;color:#fff;text-align:left;font-size:14px;border:1px solid rgba(127,127,127,.5);border-radius:10px;padding:8px 12px';
box.innerHTML='<summary style="cursor:pointer;font-weight:700">📦 Tài nguyên (chơi offline)</summary>'+
GROUPS.map(function(g){return '<label style="display:flex;gap:8px;align-items:center;margin:6px 0"><input type="checkbox" value="'+g.id+'"'+(g.must?' checked disabled':(g.on?' checked':''))+'><span style="flex:1">'+g.name+' · '+g.size+'</span><b></b></label>'}).join('')+
'<button type="button" style="width:100%;padding:10px;border:0;border-radius:8px;background:#2e7d4f;color:#fff;font:inherit;font-weight:700;cursor:pointer">⬇ Tải mục đã chọn</button><p role="status" style="margin:6px 0 0;color:#fff"></p>';
var close=document.createElement('button');close.type='button';close.textContent='Đóng';
close.style.cssText='width:100%;margin-top:8px;padding:8px;background:transparent;color:inherit;border:1px solid rgba(127,127,127,.5);border-radius:8px;cursor:pointer';
box.appendChild(close);veil.appendChild(box);document.body.appendChild(veil);
function hide(){veil.style.display='none'}
close.addEventListener('click',hide);
veil.addEventListener('click',function(e){e.stopPropagation();if(e.target===veil)hide()});
box.querySelector('summary').addEventListener('click',function(e){e.preventDefault()});
window.__openRes=function(){veil.style.display='flex';marks()};
var btn=box.querySelector('button'),note=box.querySelector('p');
function marks(){GROUPS.forEach(function(g,i){has(g).then(function(y){box.querySelectorAll('label b')[i].textContent=y?'✅':''})})}
btn.addEventListener('click',function(e){
e.stopPropagation();
var ids=Array.prototype.filter.call(box.querySelectorAll('input'),function(c){return c.checked}).map(function(c){return c.value});
btn.disabled=true;note.textContent='Đang chuẩn bị…';
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(function(){});
download(ids,function(d,n){note.textContent='Đang tải '+d+'/'+n+'…'}).then(function(fail){
if(!fail){try{localStorage.setItem('res_pick',JSON.stringify(ids))}catch(x){}}
note.textContent=fail?'Còn '+fail+' file chưa tải được, hãy bấm tải lại.':'Xong. Giờ có thể chơi khi mất mạng.';
}).catch(function(){note.textContent='Không tải được, hãy kiểm tra mạng.'}).then(function(){btn.disabled=false;marks()});
});
marks();
/* có mạng: lặng lẽ cập nhật bản giao diện đã tải cho khớp phiên bản mới */
if(saved().indexOf('app')>=0&&navigator.onLine)setTimeout(function(){download(['app'],function(){}).catch(function(){})},5000);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
