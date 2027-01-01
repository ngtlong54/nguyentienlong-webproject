/* Ô "Tài nguyên" (mở từ nút ở sảnh): chọn mục và tải về để chơi (và chấm điểm) khi mất mạng.
   Mục nào đã tải thì khoá lại, không tải lần nữa; muốn tải lại phải bấm "Xoá tài nguyên" trước.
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
{id:'other',name:'Caro, Uno, cờ lai',size:'< 1 MB',on:true,eng:['wasm/caro.wasm?v=rust1','wasm/uno.wasm?v=1','wasm/mixed.wasm?v=1','wasm/mxscore.wasm?v=1']},
{id:'max',name:'Stockfish MAX',size:'≈99 MB',eng:['stockfish-19-single.js'],big:'stockfish-19-single.wasm'}];
function url(f){return new URL(f,document.baseURI).href}
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function set(k,v){try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}
function saved(){try{return JSON.parse(get('res_pick'))||[]}catch(e){return []}}
function text(f){return fetch(url(f),{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.text()})}
function version(){return text('sw.js').then(function(s){var m=/const VERSION = '([^']*)'/.exec(s);return m?m[1]:''})}
/* danh sách file giao diện: đọc từ chính các trang và từ sw.js nên luôn đúng phiên bản */
function appFiles(){
var set={};PAGES.forEach(function(p){set[url(p)]=1});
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
var list=[],seen={};
function add(store,u,fresh){if(!seen[u]){seen[u]=1;list.push([store,u,fresh])}}
GROUPS.forEach(function(g){if(ids.indexOf(g.id)<0)return;
g.eng.forEach(function(f){add(ENG,url(f),false)});
if(g.big)add(MAX,url(g.big),false)});
if(ids.indexOf('app')<0)return Promise.resolve(list);
return appFiles().then(function(a){a.forEach(function(u){add(APP,u,true)});return list});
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
function cached(store,f){return caches.open(store).then(function(c){return c.match(url(f))})}
/* file lớn tải dở (sai kích thước) thì bỏ luôn để lần sau tải lại được */
function bigOk(f){return cached(MAX,f).then(function(r){return r&&r.blob().then(function(b){
if(b.size===MAXSIZE)return true;
return caches.open(MAX).then(function(c){return c.delete(url(f))}).then(function(){return false})})})}
function has(g){
if(g.id==='app')return saved().indexOf('app')<0?Promise.resolve(false):cached(APP,'index.html').then(Boolean);
return Promise.all(g.eng.map(function(f){return cached(ENG,f)}).concat(g.big?[bigOk(g.big)]:[]))
.then(function(a){return a.every(Boolean)});
}
function wipe(){
set('res_pick',null);set('res_ver',null);
return Promise.all([ENG,APP,MAX].map(function(n){return caches.delete(n)}));
}
var CSS='#resVeil{position:fixed;inset:0;z-index:2147483000;display:none;padding:16px;overflow:auto;background:rgba(5,10,18,.65)}'+
'#resVeil.on{display:flex}'+
'#resBox{margin:auto;width:100%;max-width:380px;box-sizing:border-box;padding:16px;border-radius:22px;text-align:left;font-size:14px;background:var(--s1,#1c232d);color:var(--on,#fff);box-shadow:0 24px 70px rgba(0,0,0,.45)}'+
'#resBox h2{margin:0 0 10px;font-size:17px;text-align:center}'+
'#resBox label{display:flex;align-items:center;gap:10px;min-height:44px;margin:6px 0;padding:6px 10px;border-radius:14px;border:1px solid rgba(127,127,127,.3);cursor:pointer}'+
'#resBox label.done{cursor:default;border-color:#2e9e5b;background:rgba(46,158,91,.12)}'+
'#resBox input{width:18px;height:18px;flex:none;margin:0}'+
'#resBox label span{flex:1}#resBox label small{display:block;opacity:.7;font-size:12px}'+
'#resBox button{width:100%;min-height:46px;margin-top:8px;border:0;border-radius:999px;font:inherit;font-weight:800;cursor:pointer}'+
'#resGo{background:#2e7d4f;color:#fff}#resGo:disabled{opacity:.55;cursor:default}'+
'#resDel{background:transparent;color:#e5534b;border:1px solid #e5534b!important}#resDel.sure{background:#c62f35;color:#fff}'+
'#resDel[hidden],#resBar[hidden]{display:none}#resDel:disabled{opacity:.45}'+
'#resClose{background:rgba(127,127,127,.18);color:inherit}'+
'#resBar{height:8px;margin-top:10px;border-radius:4px;overflow:hidden;background:rgba(127,127,127,.25)}#resBar i{display:block;height:100%;width:0;background:#2e9e5b;transition:width .2s}'+
'#resNote{margin:8px 0 0;font-size:13px;text-align:center;min-height:1.2em}#resUse{margin:4px 0 0;font-size:12px;text-align:center;opacity:.65}';
function mount(){
if(document.getElementById('resBox'))return;
var css=document.createElement('style');css.textContent=CSS;document.head.appendChild(css);
var veil=document.createElement('div');veil.id='resVeil';
veil.innerHTML='<div id="resBox" role="dialog" aria-modal="true" aria-labelledby="resT"><h2 id="resT">📦 Tài nguyên chơi offline</h2>'+
GROUPS.map(function(g){return '<label><input type="checkbox" value="'+g.id+'"'+(g.must||g.on?' checked':'')+(g.must?' disabled':'')+'><span>'+g.name+'<small>'+g.size+'</small></span><b></b></label>'}).join('')+
'<div id="resBar" hidden><i></i></div><p id="resNote" role="status"></p>'+
'<button type="button" id="resGo" disabled>Đang kiểm tra…</button>'+
'<button type="button" id="resDel" hidden>🗑 Xoá tài nguyên đã tải</button>'+
'<button type="button" id="resClose">Đóng</button><p id="resUse"></p></div>';
document.body.appendChild(veil);
var q=function(s){return veil.querySelector(s)};
var go=q('#resGo'),del=q('#resDel'),note=q('#resNote'),bar=q('#resBar'),fill=q('#resBar i');
var inputs=[].slice.call(veil.querySelectorAll('input')),done={},busy=false,sureTm=0;
/* mục cần tải = đang chọn và chưa có trong máy */
function wanted(){return inputs.filter(function(c){return c.checked&&!done[c.value]}).map(function(c){return c.value})}
function paint(){
var all=GROUPS.every(function(g){return done[g.id]}),any=GROUPS.some(function(g){return done[g.id]});
inputs.forEach(function(c,i){
var g=GROUPS[i],y=!!done[g.id],row=c.parentNode;
if(y)c.checked=true;
c.disabled=busy||y||!!g.must;
row.classList.toggle('done',y);row.querySelector('b').textContent=y?'✅ Đã tải':'';
});
go.disabled=busy||!wanted().length;
go.textContent=busy?'Đang tải…':all?'✅ Đã tải đủ tài nguyên':wanted().length?'⬇ Tải mục đã chọn':'Chọn mục chưa tải để tải thêm';
del.hidden=!any;del.disabled=busy;
}
function usage(){
if(!navigator.storage||!navigator.storage.estimate)return;
navigator.storage.estimate().then(function(e){q('#resUse').textContent='Game đang dùng khoảng '+(e.usage/1048576).toFixed(1)+' MB trên máy'}).catch(function(){});
}
function refresh(){
return Promise.all(GROUPS.map(function(g){return has(g).then(function(y){done[g.id]=!!y},function(){done[g.id]=false})})).then(function(){paint();usage()});
}
function unsure(){clearTimeout(sureTm);del.classList.remove('sure');del.textContent='🗑 Xoá tài nguyên đã tải'}
function hide(){veil.classList.remove('on');unsure()}
window.__openRes=function(){veil.classList.add('on');if(!busy){note.textContent='';refresh()}};
q('#resClose').addEventListener('click',hide);
veil.addEventListener('click',function(e){e.stopPropagation();if(e.target===veil)hide()});
veil.addEventListener('change',function(){if(!busy)paint()});
addEventListener('keydown',function(e){if(e.key==='Escape'&&veil.classList.contains('on')){e.stopPropagation();hide()}},true);
go.addEventListener('click',function(){
var ids=wanted();if(busy||!ids.length)return;
busy=true;unsure();paint();bar.hidden=false;fill.style.width='0';note.textContent='Đang chuẩn bị…';
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(function(){});
download(ids,function(d,n){fill.style.width=(d*100/n)+'%';note.textContent='Đang tải '+d+'/'+n+'…'}).then(function(fail){
/* giao diện thiếu file thì chưa tính là xong */
var keep=saved().concat(ids).filter(function(v,i,a){return a.indexOf(v)===i&&!(fail&&v==='app'&&ids.indexOf('app')>=0)});
set('res_pick',JSON.stringify(keep));
if(!fail&&ids.indexOf('app')>=0)version().then(function(v){set('res_ver',v)}).catch(function(){});
note.textContent=fail?'Còn '+fail+' file chưa tải được, hãy bấm tải tiếp.':'Xong. Giờ có thể chơi khi mất mạng.';
}).catch(function(){note.textContent='Không tải được, hãy kiểm tra mạng.'}).then(function(){busy=false;bar.hidden=true;refresh()});
});
del.addEventListener('click',function(){
if(busy)return;
if(!del.classList.contains('sure')){
del.classList.add('sure');del.textContent='Bấm lần nữa để xoá';sureTm=setTimeout(unsure,4000);return;
}
unsure();busy=true;paint();note.textContent='Đang xoá…';
wipe().then(function(){note.textContent='Đã xoá. Bạn có thể tải lại.'},function(){note.textContent='Không xoá được, hãy thử lại.'})
.then(function(){busy=false;refresh()});
});
/* có mạng và game đã lên bản mới: lặng lẽ cập nhật bản giao diện đã tải (cùng bản thì không tải lại) */
if(saved().indexOf('app')>=0&&navigator.onLine)setTimeout(function(){
version().then(function(v){
if(!v||v===get('res_ver')||busy)return;
return download(['app'],function(){}).then(function(fail){if(!fail&&saved().indexOf('app')>=0)set('res_ver',v)});
}).catch(function(){});
},5000);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
