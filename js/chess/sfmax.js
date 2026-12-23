/* SFMAX-v1: Stockfish 19 bản đầy đủ (NNUE ~99MB), chạy 1 luồng trong Web Worker */
(function(){
'use strict';
if(window.__SFMAX)return;
var JS='stockfish-19-single.js',WASM='stockfish-19-single.wasm',SIZE=99169054,STORE='sfmax-engine-19';
var BASES=['','https://raw.githubusercontent.com/ngtlong54/nguyentienlong-webproject/main/'];
var st='idle',pct=0,err='',failAt=0,w=null,ready=null,onLine=null,chain=Promise.resolve();
function note(){
 var n=document.getElementById('sfBotNote');if(!n)return;
 var t=st==='download'?'⏳ Đang tải Stockfish MAX… '+pct+'%':(st==='init'?'⏳ Đang khởi động Stockfish MAX…':'');
 if(t){n.textContent=t;n.style.display='block'}else if(/Stockfish MAX…/.test(n.textContent)){n.style.display='none';n.textContent=''}
}
function set(s){st=s;note()}
async function download(){
 var key=new URL(WASM,document.baseURI).href,cache=null;
 try{cache=await caches.open(STORE);var hit=await cache.match(key);
  if(hit){var b=await hit.blob();if(b.size===SIZE)return b}}catch(e){}
 var last='';
 for(var i=0;i<BASES.length;i++){
  try{
   var r=await fetch(BASES[i]+WASM);if(!r.ok)throw new Error('HTTP '+r.status);
   var rd=r.body.getReader(),parts=[],got=0;
   for(;;){var c=await rd.read();if(c.done)break;parts.push(c.value);got+=c.value.length;pct=Math.min(100,Math.floor(got*100/SIZE));note()}
   if(got!==SIZE)throw new Error('file WASM sai kích thước ('+got+' byte)');
   var blob=new Blob(parts,{type:'application/wasm'});
   if(cache){try{await cache.put(key,new Response(blob,{headers:{'Content-Type':'application/wasm'}}))}catch(e){}}
   return blob;
  }catch(e){last=String(e&&e.message||e)}
 }
 throw new Error(last||'không tải được');
}
function kill(){if(w){try{w.terminate()}catch(e){}}w=null;ready=null;onLine=null}
function waitFor(test,ms,cmds){
 return new Promise(function(ok,no){
  var tm=setTimeout(function(){onLine=null;no(new Error('engine không phản hồi'))},ms);
  onLine=function(l,crash){
   if(crash){clearTimeout(tm);onLine=null;no(new Error(crash));return}
   var v=test(l);if(v!==undefined){clearTimeout(tm);onLine=null;ok(v)}
  };
  cmds.forEach(function(c){w.postMessage(c)});
 });
}
function load(){
 if(ready)return ready;
 if(st==='error'&&Date.now()-failAt<30000)return Promise.reject(new Error(err));
 pct=0;set('download');
 ready=(async function(){
  var url=URL.createObjectURL(await download());
  set('init');
  w=new Worker(JS+'#'+encodeURIComponent(url));
  w.onmessage=function(e){if(onLine)String(e.data).split('\n').forEach(function(l){if(onLine)onLine(l.trim())})};
  w.onerror=function(e){if(e&&e.preventDefault)e.preventDefault();var m='Worker lỗi (có thể thiếu RAM) '+(e&&e.message||'');if(onLine)onLine('',m);else{kill();set('idle')}};
  await waitFor(function(l){if(l==='uciok')return 1},90000,['uci']);
  await waitFor(function(l){if(l==='readyok')return 1},90000,['setoption name Hash value 64','isready']);
  set('ready');
 })().catch(function(e){err=String(e&&e.message||e);failAt=Date.now();kill();set('error');throw e});
 return ready;
}
/* trả về Promise<chuỗi UCI như "e2e4" | null> */
function best(s,mt,o){/*ADMAUTO-v1*/
 var F=window.__FREE;
 if(F&&window.__SF&&(F.active('cv')||!F.sf19ok(s))){
  return window.__SF.analyze(s,{d:(o&&o.d)||20,mt:mt,skill:(o&&o.skill!=null)?o.skill:20,mpv:1,prio:3,nocache:true})
   .then(function(r){return (r&&!r.fb&&r.best)||null},function(){return null});
 }
 var job=chain.then(async function(){
  var T=window.__SF&&window.__SF._t;
  if(!T||!T.validPos(s)||s.b.filter(Boolean).length>32)return null;
  await load();
  set('thinking');
  try{
   var mv=await waitFor(function(l){if(l.indexOf('bestmove')===0)return l.split(/\s+/)[1]||''},mt+20000,
    (o&&o.skill!=null?['setoption name Skill Level value '+(o.skill|0)]:[]).concat(['position fen '+T.toFen(s),'go '+(o&&o.d?'depth '+(o.d|0)+' ':'')+'movetime '+mt]));
   set('ready');
   return (mv&&mv!=='(none)'&&mv!=='0000')?mv:null;
  }catch(e){err=e.message;failAt=Date.now();kill();set('error');throw e}
 }).catch(function(e){console.warn('[SFMAX]',e);return null});
 chain=job;return job;
}
function status(){
 if(st==='download')return '⏳ Đang tải Stockfish MAX… '+pct+'%';
 if(st==='init')return '⏳ Đang khởi động Stockfish MAX…';
 if(st==='thinking')return '🤔 Stockfish MAX đang nghĩ…';
 if(st==='error')return '⚠ Stockfish MAX lỗi: '+err;
 return '';
}
window.__SFMAX={best:best,load:function(){load().catch(function(){})},status:status};
})();
