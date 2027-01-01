/* tách từ index.html, dòng 11219 */
(function(){
'use strict';
if(window.__XF)return;
var E=window.__XQE,SFT=window.__SF&&window.__SF._t;
if(!E||!SFT)return;
var $=function(id){return document.getElementById(id)};
var CLS=SFT.CLS,badgeUri=SFT.badgeUri,wp=SFT.wp;

/* ================= CẤU HÌNH ================= */
var JS_FILE='fairy-stockfish.js',WASM_FILE='fairy-stockfish.wasm',WORKER_FILE='fairy-stockfish.worker.js';
var DBURL='https://sky-nohope-default-rtdb.asia-southeast1.firebasedatabase.app',ROOMS='chess_rooms';
var LEVELS={max:{d:20,skill:20},strong:{d:14,skill:15},mid:{d:8,skill:8},weak:{d:4,skill:0}};
var ORDER=['brilliant','great','best','excellent','good','book','forced','tricky','inaccuracy','mistake','miss','blunder'];
var CODE={brilliant:'B',great:'G',best:'S',excellent:'X',good:'O',book:'K',forced:'F',tricky:'T',inaccuracy:'I',mistake:'M',miss:'Z',blunder:'D'},DECODE={};
ORDER.forEach(function(k){DECODE[CODE[k]]=k});
var CFG={rate:true,hint:false,auto:false,lvl:'max',mt:1000};
try{var o=JSON.parse(localStorage.getItem('xf_cfg')||'{}');
if(o.rate===false)CFG.rate=false;if(o.hint)CFG.hint=true;if(LEVELS[o.lvl])CFG.lvl=o.lvl;if(+o.mt>=100&&+o.mt<=10000)CFG.mt=+o.mt}catch(e){}
function saveCfg(){try{localStorage.setItem('xf_cfg',JSON.stringify({rate:CFG.rate,hint:CFG.hint,lvl:CFG.lvl,mt:CFG.mt}))}catch(e){}}

/* ================= TIỆN ÍCH CỜ TƯỚNG ================= */
var FILES='abcdefghi',MAPF={T:'K',D:'A',E:'B',H:'N',X:'R',C:'C',S:'P'};
var NM={t:'Tướng',d:'Sĩ',e:'Tượng',h:'Mã',x:'Xe',c:'Pháo',s:'Chốt'};
function sqName(i){return FILES.charAt(i%9)+(10-Math.floor(i/9))}
function sqIdx(n){var m=/^([a-i])(10|[1-9])$/.exec(String(n));if(!m)return -1;return (10-(+m[2]))*9+FILES.indexOf(m[1])}
function toFen(s){
var rows=[],r,c,e,t,p,u;
for(r=0;r<10;r++){e=0;t='';for(c=0;c<9;c++){p=s.b[r*9+c];if(!p)e++;else{if(e){t+=e;e=0}u=MAPF[p.toUpperCase()]||'?';t+=(p<'a'?u:u.toLowerCase())}}if(e)t+=e;rows.push(t)}
return rows.join('/')+' '+(s.t==='w'?'w':'b')+' - - '+(s.h||0)+' 1';
}
function fenKey(s){return toFen(s).split(' ').slice(0,2).join(' ')}
var EL_R=[[5,2],[5,6],[7,0],[7,4],[7,8],[9,2],[9,6]],EL_B=[[4,2],[4,6],[2,0],[2,4],[2,8],[0,2],[0,6]];
function inList(L,r,c){for(var i=0;i<L.length;i++)if(L[i][0]===r&&L[i][1]===c)return true;return false}
var MAXC={D:2,E:2,H:2,X:2,C:2,S:5};
function validPos(s){
if(!s||!s.b||s.b.length!==90)return false;
var cnt={},i,p,r,c,w,u,pal;
for(i=0;i<90;i++){p=s.b[i];if(!p)continue;
u=p.toUpperCase();if('TDEHXCS'.indexOf(u)<0)return false;
cnt[p]=(cnt[p]||0)+1;r=Math.floor(i/9);c=i%9;w=p<'a';
pal=c>=3&&c<=5&&(w?r>=7:r<=2);
if(u==='T'&&!pal)return false;
if(u==='D'&&!(pal&&((r+c)%2===(w?0:1))))return false;
if(u==='E'&&!inList(w?EL_R:EL_B,r,c))return false;
if(u==='S'){if(w?r>6:r<3)return false;if((w?r<=5:r>=4)&&c%2)return false}
}
if(cnt.T!==1||cnt.t!==1)return false;
for(u in MAXC)if((cnt[u]||0)>MAXC[u]||(cnt[u.toLowerCase()]||0)>MAXC[u])return false;
if(E.inCheck(s,s.t==='w'?'b':'w'))return false;
return true;
}
function uciToMove(s,u){
var m=/^([a-i](?:10|[1-9]))([a-i](?:10|[1-9]))/.exec(String(u||''));
if(!m)return null;
var f=sqIdx(m[1]),t=sqIdx(m[2]);
if(f<0||t<0)return null;
var L=E.legal(s);
for(var i=0;i<L.length;i++)if(L[i].f===f&&L[i].t===t)return L[i];
return null;
}
function moveToUci(m){return sqName(m.f)+sqName(m.t)}
function san(s,m){
var p=s.b[m.f],cap=!!s.b[m.t],ns=E.apply(s,m),suf='';
if(E.inCheck(ns,ns.t))suf=E.legal(ns).length?'+':'#';
return (NM[(p||'').toLowerCase()]||p)+' '+sqName(m.f)+(cap?'x':'-')+sqName(m.t)+suf;
}
var MV={x:9,c:4.5,h:4,e:2,d:2,s:1};
function mat(s,col){
var t=0,i,p,k,v,r;
for(i=0;i<90;i++){p=s.b[i];if(!p)continue;k=p.toLowerCase();v=MV[k]||0;
if(k==='s'){r=Math.floor(i/9);if(p<'a'?r<=4:r>=5)v=2}
t+=((p<'a'?'w':'b')===col)?v:-v}
return t;
}
function cpOf(l){if(!l)return 0;if(l.mate!=null)return (l.mate>0?1:-1)*(10000-Math.min(999,Math.abs(l.mate))*10);return l.cp||0}
function evTxt(cpW,mateW){
if(mateW!=null)return (mateW>0?'+':'-')+'M'+Math.abs(mateW);
var v=cpW/100;return (v>0?'+':'')+v.toFixed(1);
}

/* ================= SÁCH KHAI CUỘC (nhỏ) ================= */
var LINES=[
'h3e3','b3e3','g4g5','c4c5','b1c3','h1g3','g1e3','c1e3',
'h3e3 h10g8','h3e3 b10c8','h3e3 h8e8','h3e3 b8e8','h3e3 h10g8 h1g3 b10c8','h3e3 b10c8 h1g3 h10g8',
'h3e3 h10g8 h1g3 b10c8 i1h1','h3e3 h10g8 b1c3 b10c8','h3e3 h10g8 h1g3 b10c8 g4g5 g7g6',
'h3e3 h8e8 h1g3 h10g8','h3e3 c7c6 h1g3 h10g8','h3e3 g7g6 h1g3 h10g8',
'g1e3 h10g8','g1e3 b10c8','g1e3 h8e8','c1e3 h10g8','c1e3 h8e8',
'c4c5 h10g8','c4c5 b10c8','c4c5 h8e8','g4g5 h10g8','g4g5 b10c8',
'b1c3 b10c8','b1c3 h10g8','h1g3 b10c8','h1g3 h10g8','h1g3 h10g8 b1c3 b10c8',
'b3e3 b10c8 b1c3 h10g8','b3e3 h10g8 h1g3 b10c8'
];
var BOOK=null;
function buildBook(){
BOOK={};
LINES.forEach(function(line){
var s=E.start(),a=line.split(' ');
for(var i=0;i<a.length;i++){var m=uciToMove(s,a[i]);if(!m)break;s=E.apply(s,m);BOOK[fenKey(s)]=1}
});
}
function isBook(s){if(!BOOK)buildBook();return !!BOOK[fenKey(s)]}

/* ================= PHÂN LOẠI NƯỚC ĐI ================= */
function sacrifice(before,m,A1){
var col=before.t,d0=mat(before,col),s=E.apply(before,m);
var pv=(A1&&A1.lines&&A1.lines[0]&&A1.lines[0].pv)||[];
if(pv.length<2)return false;
var n=pv.length>=4?4:2;
for(var i=0;i<n;i++){var mm=uciToMove(s,pv[i]);if(!mm)return false;s=E.apply(s,mm);
if((i===1||i===3)&&(mat(s,col)-d0)>-2.5)return false}
return true;
}
/* A0: phân tích thế trước nước đi (bên đi = người đi), A1: phân tích thế sau nước đi (bên đi = đối thủ) */
function classify(before,m,after,A0,A1,prevLoss){
/* JS chỉ gom dữ liệu; việc chấm nằm trong rust/score.rs */
var L=A0.lines,cb=L[0]?cpOf(L[0]):0,ca=-A1.cp,uci=moveToUci(m);
var r=window.__SCORE.rate({cb:cb,ca:ca,isBest:A0.best===uci,choices:E.legal(before).length,second:L.length>1?cpOf(L[1]):NaN,
sac:sacrifice(before,m,A1),book:isBook(after),hadMate:!!(L[0]&&L[0].mate>0),prevLoss:prevLoss});
if(r&&r.cls!=='book'&&E.legal(before).length===1)r.cls='forced';
return r&&{cls:r.cls,loss:r.loss,acc:r.acc,cb:cb,ca:ca,uci:uci,best:A0.best};
}

/* ================= FAIRY-STOCKFISH (WASM, đa luồng) ================= */
var EN={st:'idle',sf:null,err:'',q:[],cur:null,opt:{},cache:{},pend:{},seq:0,hb:0,ri:0,gotUci:0};
function esend(t){try{EN.sf.postMessage(t)}catch(e){}}
function eopt(n,v){if(EN.opt[n]===v)return;EN.opt[n]=v;esend('setoption name '+n+' value '+v)}
function eflag(msg){
EN.st='error';EN.err=msg;clearInterval(EN.ri);clearTimeout(EN.hb);
try{if(EN.sf&&EN.sf.terminate)EN.sf.terminate()}catch(e){}
EN.sf=null;
var c=EN.cur;EN.cur=null;if(c)c.res(null);
EN.q.splice(0).forEach(function(j){j.res(null)});
EN.pend={};ui();
}
function absUrl(f){return new URL(f,document.baseURI).href}
function loadScript(src){return new Promise(function(res,rej){var s=document.createElement('script');s.src=src;s.async=true;s.onload=res;s.onerror=function(){rej(new Error('không tải được '+src))};document.head.appendChild(s)})}
function loadEngine(){
if(EN.st!=='idle')return;
EN.st='loading';ui();
if(!(window.crossOriginIsolated&&typeof SharedArrayBuffer!=='undefined')&&!window.__XF_NOISO_OK){
eflag('trình duyệt chưa bật cross-origin isolation (SharedArrayBuffer). Tải lại trang 1-2 lần để service worker kích hoạt; Safari/iOS có thể chưa hỗ trợ');
return;
}
var start=(typeof window.Stockfish==='function')?Promise.resolve():loadScript(JS_FILE);
start.then(function(){
return window.Stockfish({
locateFile:function(p,d){
if(/\.wasm$/i.test(p))return absUrl(WASM_FILE);
if(/worker\.js$/i.test(p))return absUrl(WORKER_FILE);
return (d||'')+p;
},
mainScriptUrlOrBlob:absUrl(JS_FILE)
});
}).then(function(sf){
if(EN.st!=='loading')return;
EN.sf=sf;
sf.addMessageListener(function(l){onLine(String(l))});
EN.gotUci=0;
esend('uci');
EN.ri=setInterval(function(){if(EN.st!=='loading'||EN.gotUci){clearInterval(EN.ri);return}esend('uci')},2000);
}).catch(function(e){if(EN.st==='loading')eflag(String(e&&e.message||e))});
clearTimeout(EN.hb);
EN.hb=setTimeout(function(){if(EN.st==='loading')eflag('engine không phản hồi (hết thời gian chờ)')},45000);
}
function onLine(l){
l=l.trim();if(!l)return;
if(l==='uciok'){
if(EN.st!=='loading'||EN.gotUci)return;
EN.gotUci=1;
esend('setoption name UCI_Variant value xiangqi');
esend('setoption name Use NNUE value false');
esend('setoption name Hash value 32');
esend('isready');return;
}
if(l==='readyok'){if(EN.st==='loading'){EN.st='ready';clearTimeout(EN.hb);clearInterval(EN.ri);ui()}pump();return}
var j=EN.cur;if(!j)return;
if(l.indexOf('info ')===0&&l.indexOf(' score ')>0&&l.indexOf('bound')<0){
var t=l.split(/\s+/),mp=1,i,ln={cp:null,mate:null,pv:[],depth:0};
for(i=1;i<t.length;i++){
if(t[i]==='multipv')mp=+t[++i]||1;
else if(t[i]==='depth')ln.depth=+t[++i]||0;
else if(t[i]==='score'){var k=t[++i];if(k==='cp')ln.cp=+t[++i];else if(k==='mate')ln.mate=+t[++i]}
else if(t[i]==='pv'){ln.pv=t.slice(i+1);break}
}
if(ln.cp!=null||ln.mate!=null)j.lines[mp-1]=ln;
return;
}
if(l.indexOf('bestmove')===0){
clearTimeout(j.tm);EN.cur=null;
var bm=l.split(/\s+/)[1];if(bm==='(none)'||bm==='0000')bm=null;
var lines=j.lines.filter(Boolean);
var r={lines:lines,best:bm,cp:lines[0]?cpOf(lines[0]):0,mate:lines[0]?lines[0].mate:null};
/* bị cắt ngang thì không ghi đè kết quả đã có trong kho */
if(j.ck&&!(j.cut&&(EN.cache[j.ck]||!lines[0]||lines[0].depth<10)))EN.cache[j.ck]=r;
if(j.ck&&EN.pend[j.ck]===j.p)delete EN.pend[j.ck];
j.res(r);pump();
}
}
function pump(){
if(EN.st!=='ready'||EN.cur||!EN.q.length)return;
var bi=0,i;for(i=1;i<EN.q.length;i++)if(EN.q[i].prio>EN.q[bi].prio)bi=i;
var j=EN.q.splice(bi,1)[0];
EN.cur=j;j.lines=[];j.cut=0;
eopt('MultiPV',j.mpv);eopt('Skill Level',j.skill);
eopt('UCI_Variant',j.variant||'xiangqi');
esend('position fen '+j.fen);
esend('go depth '+j.d+(j.mt?' movetime '+j.mt:''));
j.tm=setTimeout(function(){esend('stop')},(j.mt||3000)+8000);
}
/*FREEBOARD-v1: Fairy-Stockfish chạy hộ thế cờ vua mà Stockfish 19 không nhận */
function raw(fen,variant,o){
return new Promise(function(res){
if(EN.st==='error'){res(null);return}
EN.q.push({id:++EN.seq,fen:fen,variant:variant,d:o.d||window.__SCORE.depth(),mt:o.mt||window.__SCORE.ms(),mpv:o.mpv||2,skill:o.skill===undefined?20:o.skill,prio:o.prio||1,ck:'',res:res,lines:[],tm:0});
if(EN.cur&&EN.cur.bg){EN.cur.cut=1;esend('stop')}
if(EN.st==='idle')loadEngine();else pump();
});
}
/* trả về Promise<{lines,best,cp,mate}|null> */
var KING='T',VALS={D:200,E:200,H:400,X:900,C:450,S:100,Q:900,R:500,B:330,N:320,P:100};
/* ADM-SAFE: thế cờ bị admin chỉnh -> dùng bot nội bộ, không báo lỗi */
function fallbackRes(s){
try{
var L=E.legal(s);
if(!L.length)return {lines:[],best:null,cp:E.inCheck(s,s.t)?-10000:0,mate:null,terminal:true};
var king=L.filter(function(x){var p=s.b[x.t];return p&&p.toUpperCase()===KING})[0];
var m=king||E.best(s,2,0)||L[Math.random()*L.length|0];
var cp=0;for(var i=0;i<s.b.length;i++){var p=s.b[i];if(!p)continue;var v=VALS[p.toUpperCase()]||0;cp+=((p<'a')===(s.t==='w'))?v:-v}
var u=moveToUci(m);
return {lines:[{cp:cp,mate:null,pv:[u],depth:2}],best:u,cp:cp,mate:null};
}catch(e){console.warn('[ADM-SAFE]',e);return null}
}
function analyze(s,o){
o=o||{};
return new Promise(function(res){
var F=window.__FREE;
if((F&&F.active('xq'))||(!validPos(s)&&!(F&&F.fairyXq(s)))||EN.st==='error'){res(fallbackRes(s));return}
if(E.legal(s).length===0){res({lines:[],best:null,cp:-10000,mate:null,terminal:true});return}
var d=o.d||window.__SCORE.depth(),mt=o.mt===undefined?window.__SCORE.ms():o.mt,mpv=o.mpv||2,skill=o.skill===undefined?20:o.skill;
var ck=o.nocache?'':(fenKey(s)+'|'+d+'|'+mpv+'|'+skill);
if(ck&&!o.deep&&EN.cache[ck]){res(EN.cache[ck]);return}
if(ck&&EN.pend[ck]){EN.pend[ck].then(res);return}
var job={id:++EN.seq,fen:toFen(s),d:d,mt:mt,mpv:mpv,skill:skill,prio:o.bg?0:(o.prio||1),bg:!!o.bg,ck:ck,res:null,lines:[],tm:0};
var p=new Promise(function(r2){job.res=r2});
if(ck){EN.pend[ck]=p;job.p=p}
p.then(res);
EN.q.push(job);
if(!job.bg&&EN.cur&&EN.cur.bg){EN.cur.cut=1;esend('stop')}
if(EN.st==='idle')loadEngine();else pump();
});
}

/* ================= HUY HIỆU ================= */
var IMG={};
function badgeImg(c){
var m=IMG[c];
if(!m){m=IMG[c]=new Image();m.onload=function(){try{window.__cvRedraw&&window.__cvRedraw()}catch(e){}};m.src=badgeUri(c)}
return m;
}

/* ================= TRẠNG THÁI VÁN ================= */
var LOG=[],CUR={key:'',cpW:0,mateW:null,best:null,bestSan:'',stm:'w',terminal:false},PREV={s:null,key:''},GAME={id:'',g:null,gen:0};
var LASTPUB='',PUBBUSY=0;
var startKey=fenKey(E.start());
function I(){return window.__SFI}
function redraw(){try{window.__cvRedraw&&window.__cvRedraw()}catch(e){}}
function gameId(){
var i=I(),M=i.M();
if(M==='off'){var G=i.G();if(G!==GAME.g){GAME.g=G;return 'off#'+(++GAME.gen)}return GAME.id}
var R=i.R();return M+':'+i.rid()+':'+(R?R.rid:'');
}
function resetGame(id){var b0=$('xfBar');if(b0){b0.style.display='none';$('xfBarW').style.width='50%'}GAME.id=id;LOG=[];CUR={key:'',cpW:0,mateW:null,best:null,bestSan:'',stm:'w',terminal:false};PREV={s:null,key:''};AUTO.key='';ui()}
function derive(V){
var last=V.last;if(!last||last[0]<0||last[1]<0)return null;
var i=I(),M=i.M(),before=null;
if(M==='off'){var G=i.G();if(G&&G.stack&&G.stack.length)before=G.stack[G.stack.length-1].s}
else{var R=i.R();if(R&&R.pf)before=E.parse(R.pf)}
if(!before&&PREV.s&&PREV.key!==fenKey(V.s))before=PREV.s;
if(!before||!before.b||before.b.length!==90)return null;
var m=E.legal(before).filter(function(x){return x.f===last[0]&&x.t===last[1]})[0];
if(!m)return null;
var ap=E.apply(before,m);
if(ap.b.join('')!==V.s.b.join('')||ap.t!==V.s.t)return null;
return {before:before,m:m};
}
function plyNow(){
var i=I();
if(i.M()==='off'){var G=i.G();return G&&G.stack?G.stack.length:LOG.length+1}
var R=i.R();return (R&&R.mc)||LOG.length+1;
}
function setCur(s,A1){
var cpW=s.t==='w'?A1.cp:-A1.cp,mw=null;
if(A1.mate!=null&&!A1.terminal)mw=s.t==='w'?A1.mate:-A1.mate;
CUR={key:fenKey(s),cpW:cpW,mateW:mw,best:A1.best,bestSan:'',stm:s.t,terminal:!!A1.terminal};
if(A1.best){var bm=uciToMove(s,A1.best);if(bm)CUR.bestSan=san(s,bm)}
}
/* ================= CHUẨN BỊ TRƯỚC ================= */
var PRE={key:''};
function ckOf(s){return fenKey(s)+'|'+window.__SCORE.depth()+'|2|20'}
/* tới lượt mình: nghĩ sẵn thế hiện tại. Nước vừa đi chỉ còn phải chấm thế mới -> nhanh và chính xác hơn */
function prepare(V){
var k=fenKey(V.s);
if(!CFG.rate||!V.mover||PRE.key===k||EN.st==='error'||EN.cur||EN.q.length||!validPos(V.s))return;
PRE.key=k;
analyze(V.s,{bg:true,deep:true,mt:window.__SCORE.THINK});
}
/*CAPS-SYNC: kết quả chấm mỗi nước lưu chung trong phòng (sfl/g<ván>/p<nước>), hai người và khán giả cùng dùng một số*/
function online(){var M=I().M();return (M==='on'||M==='spec')&&!!I().R()}
function shMap(){var R=I().R();return (R&&R.sfl&&R.sfl['g'+(R.rid||1)])||{}}
function shGet(ply,key){var e=shMap()['p'+ply];return e&&e.key===key?e:null}
function shPut(e){
var i=I(),R=i.R(),g='g'+(R.rid||1);
R.sfl=R.sfl||{};R.sfl[g]=R.sfl[g]||{};R.sfl[g]['p'+e.ply]=e;
fetch(DBURL+'/'+ROOMS+'/'+i.rid()+'/sfl/'+g+'/p'+e.ply+'.json',{method:'PUT',body:JSON.stringify(e),cache:'no-store'}).catch(function(){});
}
function shMerge(k){
if(!online())return false;
var R=I().R(),mc=R.mc||0,m=shMap(),ch=false;
Object.keys(m).forEach(function(p){
var e=m[p];if(!e||!CLS[e.cls]||!(e.ply<=mc)||(e.ply===mc&&e.key!==k))return;
var old=null;for(var n=0;n<LOG.length;n++)if(LOG[n].ply===e.ply)old=LOG[n];
if(old&&old.key===e.key&&old.cls===e.cls&&old.acc===e.acc&&old.cpW===e.cpW&&old.loss===e.loss)return;
LOG=LOG.filter(function(x){return x.ply!==e.ply});LOG.push(e);ch=true;
});
if(ch)LOG.sort(function(a,b){return a.ply-b.ply});
return ch;
}
/* máy của người vừa đi chấm và gửi số chung; máy kia đợi một nhịp, chưa có thì chấm tạm để không phải chờ */
function rateShared(d,V,gid,pl){
var ply=plyNow();
if(!online()){rateMove(d,V,gid,pl,ply);return}
var k=fenKey(V.s),C=window.__CVR,mine=I().M()==='on'&&C&&C.role&&d.before.t===(I().R().wh===C.role?'w':'b');
if(mine){rateMove(d,V,gid,pl,ply);return}
setTimeout(function(){if(gid===GAME.id&&!shGet(ply,k))rateMove(d,V,gid,pl,ply,true)},0);
}
async function rateMove(d,V,gid,prevLoss,ply,quiet){
var s=V.s,SC=window.__SCORE,full=SC.ms(),have=!!EN.cache[ckOf(d.before)]||!!EN.pend[ckOf(d.before)];
/* đã nghĩ sẵn thế trước: dồn cả quỹ cho thế mới; chưa có thì chia đôi */
var t0=performance.now(),p1=analyze(s,{mt:have?full:full>>1,prio:4});ui();
var A1=await p1,A0=await analyze(d.before,{mt:Math.max(120,Math.round(full-(performance.now()-t0))),prio:4});
if(!A0||!A1||gid!==GAME.id)return;
await window.__SCORE.ready;
var r=classify(d.before,d.m,s,A0,A1,prevLoss);
if(!r)return;
var ent={ply:ply,color:d.before.t,san:san(d.before,d.m),uci:r.uci,cls:r.cls,loss:r.loss,acc:r.acc,key:fenKey(s),
bestUci:A0.best,bestSan:(function(){var bm=uciToMove(d.before,A0.best);return bm?san(d.before,bm):''})(),
cpW:Math.round(d.before.t==='w'?r.ca:-r.ca)};
if(online()){
ent.loss=Math.round(ent.loss*1000)/1000;ent.acc=Math.round(ent.acc*10)/10;
var had=shGet(ply,ent.key);if(had)ent=had;else if(!quiet)shPut(ent);
}
LOG=LOG.filter(function(x){return x.ply!==ply&&x.key!==ent.key});
LOG.push(ent);LOG.sort(function(a,b){return a.ply-b.ply});
if(fenKey(I().view().s)===ent.key)setCur(s,A1);
ui();redraw();
if(!quiet)publish(ent,V);
/* chấm tạm trên máy không đi nước này: chờ lâu mà phòng chưa có số chung thì mới gửi lên */
else setTimeout(function(){if(gid===GAME.id&&online()&&!shGet(ply,ent.key)){shPut(ent);publish(ent,V)}},8000);
var now=I().view();if(now&&now.s)prepare(now);
}
function publish(ent,V){
var i=I(),M=i.M();
if(M!=='on'&&M!=='spec')return;
var R=i.R();if(!R||PUBBUSY)return;
var mc=R.mc||0;if(!mc||ent.ply!==mc)return;
try{var o=R.sfr?JSON.parse(R.sfr):null;if(o&&o.mc===mc)return}catch(e){}
var str=JSON.stringify({mc:mc,c:CODE[ent.cls],l:Math.round(ent.loss*1000),e:Math.round(ent.cpW),u:ent.uci,b:ent.bestUci||'',s:ent.san,a:Math.round(ent.acc*10)});
if(str===LASTPUB)return;
PUBBUSY=1;
setTimeout(function(){
var R2=i.R();
try{var o2=R2&&R2.sfr?JSON.parse(R2.sfr):null;if(!R2||(o2&&o2.mc===mc)||(R2.mc||0)!==mc){PUBBUSY=0;return}}catch(e){}
LASTPUB=str;R2.sfr=str;
fetch(DBURL+'/'+ROOMS+'/'+i.rid()+'.json',{method:'PATCH',body:JSON.stringify({sfr:str}),cache:'no-store'}).catch(function(){}).then(function(){PUBBUSY=0});
},Math.floor(Math.random()*700));
}
function pubOf(V){
var i=I(),R=i.R();
if(i.M()==='off'||!R||!R.sfr)return null;
try{
var o=JSON.parse(R.sfr);
if(!o||o.mc!==(R.mc||0)||!DECODE[o.c])return null;
var l=V.last;if(!l||o.u!==sqName(l[0])+sqName(l[1]))return null;
var bsn='';try{if(R.pf&&o.b){var b0=E.parse(R.pf),bm=uciToMove(b0,o.b);if(bm)bsn=san(b0,bm)}}catch(e){}
return {cls:DECODE[o.c],loss:o.l/1000,cpW:o.e,uci:o.u,bestUci:o.b,bestSan:bsn,san:o.s,acc:o.a/10,ply:o.mc,color:V.s.t==='w'?'b':'w',pub:1};
}catch(e){return null}
}
function ratingFor(V){
var k=fenKey(V.s);
for(var n=LOG.length-1;n>=0;n--)if(LOG[n].key===k)return LOG[n];
return pubOf(V);
}
function tick(V){
if(!V||!V.s)return;
var i=I();if(!i||!i.XV()||(window.__cvDim&&window.__cvDim.mxs))return;
var id=gameId();
if(id!==GAME.id)resetGame(id);
var k=fenKey(V.s);
if(k!==CUR.key&&k!==PREV.key){
var ix=-1;for(var n=0;n<LOG.length;n++)if(LOG[n].key===k)ix=n;
if(ix>=0){LOG.length=ix+1;PREV={s:V.s,key:k};ui()}
else if(k===startKey){LOG=[];PREV={s:V.s,key:k};CUR={key:k,cpW:0,mateW:null,best:null,bestSan:'',stm:'w',terminal:false};ui()}
else if(CFG.rate&&!isMx()){
var d=derive(V),gid=GAME.id;
var pl=LOG.length?LOG[LOG.length-1].loss:0;
PREV={s:V.s,key:k};
if(d)rateShared(d,V,gid,pl);
else analyze(V.s).then(function(A){if(A&&gid===GAME.id&&fenKey(I().view().s)===k){setCur(V.s,A);ui();redraw()}});
}else PREV={s:V.s,key:k};
}
if(shMerge(k))ui();
prepare(V);
var R=i.R();var sf=R&&R.sfr?R.sfr:'';
if(sf!==tick.sf){tick.sf=sf;ui()}
autoTick(V);
if(CFG.hint&&isAdm()&&!CUR.best&&CUR.key!==k&&!tick.hq){
tick.hq=1;analyze(V.s,{prio:1}).then(function(A){tick.hq=0;if(A&&fenKey(I().view().s)===k){setCur(V.s,A);redraw()}});
}
}

/* ================= TỰ ĐỘNG ĐÁNH (CHỈ ADMIN) ================= */
var AUTO={key:'',busy:0,cool:0};
function isAdm(){try{return !!(window.__isAdm&&window.__isAdm())}catch(e){return false}}
function autoTick(V){
if(!CFG.auto)return;
if(!isAdm()){CFG.auto=false;syncAdm();return}
if(!V.mover||AUTO.busy||Date.now()<AUTO.cool)return;
var i=I();
if(i.AON()||!i.XV())return;
var s=V.s;if(!validPos(s))return;
var key=fenKey(s)+'|'+plyNow();
if(AUTO.key===key)return;
AUTO.key=key;AUTO.busy=1;
var L=LEVELS[CFG.lvl]||LEVELS.max;
analyze(s,{d:L.d,mt:CFG.mt,skill:L.skill,mpv:1,prio:2,nocache:true}).then(function(res){
AUTO.busy=0;
if(!res||!res.best){AUTO.cool=Date.now()+2500;AUTO.key='';syncAdm();return}
setTimeout(function(){
var V2=i.view();
if(!CFG.auto||!isAdm()||!i.XV()||!V2||!V2.mover||fenKey(V2.s)!==fenKey(s)){AUTO.key='';return}
var m=null,Lg=i.LG(V2),mm=/^([a-i](?:10|[1-9]))([a-i](?:10|[1-9]))/.exec(res.best);
if(mm){var f=sqIdx(mm[1]),t=sqIdx(mm[2]);for(var n=0;n<Lg.length;n++){if(Lg[n].f===f&&Lg[n].t===t){m=Lg[n];break}}}
if(!m){AUTO.cool=Date.now()+2500;AUTO.key='';return}
i.doMove(m);
setTimeout(function(){var V3=i.view();if(V3&&V3.s&&fenKey(V3.s)===fenKey(s))AUTO.key=''},1800);
},350);
});
}

/* ================= VẼ TRÊN BÀN CỜ ================= */
function geo(sq,V,size){var cs=size/9,r=Math.floor(sq/9),c=sq%9;if(V.flip){r=9-r;c=8-c}return [c*cs+cs/2,r*cs+cs/2,cs]}
function arrow(x,a,b,col,V,size){
var A1=geo(a,V,size),B1=geo(b,V,size),cs=A1[2],dx=B1[0]-A1[0],dy=B1[1]-A1[1],d=Math.sqrt(dx*dx+dy*dy);
if(d<1)return;
var ux=dx/d,uy=dy/d,w=cs*.16,hl=cs*.36,hw=cs*.34,sx=A1[0]+ux*cs*.3,sy=A1[1]+uy*cs*.3,ex=B1[0]-ux*cs*.1,ey=B1[1]-uy*cs*.1,bx=ex-ux*hl,by=ey-uy*hl;
x.fillStyle=col;x.beginPath();
x.moveTo(sx-uy*w/2,sy+ux*w/2);x.lineTo(bx-uy*w/2,by+ux*w/2);x.lineTo(bx-uy*hw,by+ux*hw);x.lineTo(ex,ey);
x.lineTo(bx+uy*hw,by-ux*hw);x.lineTo(bx+uy*w/2,by-ux*w/2);x.lineTo(sx+uy*w/2,sy-ux*w/2);x.closePath();x.fill();
}
function xqPaint(x,V,size){
if(!V||!V.s)return;
tick(V);
if(CFG.hint&&isAdm()&&V.mover&&CUR.best&&CUR.key===fenKey(V.s)){
var mm=/^([a-i](?:10|[1-9]))([a-i](?:10|[1-9]))/.exec(CUR.best);
if(mm){x.save();x.globalAlpha=.75;arrow(x,sqIdx(mm[1]),sqIdx(mm[2]),'#2ea043',V,size);x.restore()}
}
if(!V.last||V.last[1]<0)return;
var r=ratingFor(V);if(!r)return;
var g=geo(V.last[1],V,size),cs=g[2],rad=cs*.25,px=Math.min(size-rad,g[0]+cs*.4),py=Math.max(rad,g[1]-cs*.4);
x.save();x.globalAlpha=.45;x.fillStyle=CLS[r.cls].col;x.fillRect(g[0]-cs*.5,g[1]-cs*.5,cs,cs);x.restore();
var im=badgeImg(r.cls);
if(im.complete&&im.naturalWidth)x.drawImage(im,px-rad,py-rad,rad*2,rad*2);
}
var prevPaint=window.__sfPaint;
window.__sfPaint=function(x,V,size){
try{
var i=I();
if(window.__cvDim&&window.__cvDim.mxs)return;
if(i&&i.XV()){xqPaint(x,V,size);return}
}catch(e){}
if(prevPaint)return prevPaint(x,V,size);
};

/* ================= GIAO DIỆN ================= */
var BOX=null;
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!==undefined)e.innerHTML=h;return e}
function icon(c,sz){return '<img class="xfic" alt="" width="'+(sz||18)+'" height="'+(sz||18)+'" src="'+badgeUri(c)+'" title="'+CLS[c].vn+'">'}
function setHTML(e,h){if(e._h!==h){e._h=h;e.innerHTML=h}}
function setText(e,v){if(e.textContent!==v)e.textContent=v}
function accOf(col){if(window.__CAPS2)return window.__CAPS2(LOG,col);var a=LOG.filter(function(x){return x.color===col});if(!a.length)return null;var t=0;a.forEach(function(x){t+=x.acc});return t/a.length}
function engStatus(){
if(EN.st==='loading')return '⏳ Đang tải Fairy-Stockfish…';
if(EN.st==='error')return '⚠ Không chạy được Fairy-Stockfish ('+EN.err+'). Cần 3 file '+JS_FILE+', '+WASM_FILE+', '+WORKER_FILE+' cùng thư mục với index.html.';
if(EN.st==='ready')return (EN.cur||EN.q.length)?'🔍 Đang phân tích…':'✅ Fairy-Stockfish sẵn sàng';
return CFG.rate?'Chờ nước đi đầu tiên…':'Đã tắt chấm điểm';
}
/* cờ lai có quân cờ vua mà Fairy-Stockfish (cờ tướng) không hiểu: ẩn khung chấm */
function isMx(){try{return I().vk()==='mx'}catch(e){return false}}
function xqOn(){
var cvui=$('cvUI'),i=I();
return !!(cvui&&cvui.classList.contains('on')&&i&&i.XV()&&!(window.__cvDim&&window.__cvDim.mxs));
}
function ui(){
if(!BOX)return;
var i=I(),on=xqOn()&&!isMx();
BOX.style.display=on?'':'none';
if(!on)return;
var V=null;try{V=i.view()}catch(e){}
var pub=V&&V.s?pubOf(V):null;
$('xfTog').checked=CFG.rate;
setText($('xfSt'),engStatus());
var cp=CUR.key&&V&&V.s&&CUR.key===fenKey(V.s)?CUR:null;
var bar=$('xfBar');
if(cp){
var pct=wp(cp.cpW);if(cp.mateW!=null)pct=cp.mateW>0?100:0;
$('xfBarW').style.width=pct.toFixed(1)+'%';
setText($('xfEv'),cp.terminal?'Kết thúc':evTxt(cp.cpW,cp.mateW));
bar.style.display='';
}else if(pub){
$('xfBarW').style.width=wp(pub.cpW).toFixed(1)+'%';setText($('xfEv'),evTxt(pub.cpW,null));bar.style.display='';
}else if(LOG.length){/*giữ điểm của nước chấm gần nhất*/
var lc=LOG[LOG.length-1].cpW;
$('xfBarW').style.width=wp(lc).toFixed(1)+'%';setText($('xfEv'),evTxt(lc,null));bar.style.display='';
}
var shown=null;
if(V&&V.s){var k=fenKey(V.s);for(var n=LOG.length-1;n>=0;n--)if(LOG[n].key===k){shown=LOG[n];break}}
if(!shown)shown=pub;
var lm=$('xfLast');
if(shown){
var pre=(shown.color==='w'?'Đỏ':'Đen')+' · '+shown.san,extra='';
if(shown.cls!=='best'&&shown.cls!=='brilliant'&&shown.cls!=='great'&&shown.cls!=='book'&&shown.cls!=='forced'&&shown.bestUci){
extra=' · Nước tốt nhất: <b>'+(shown.bestSan||shown.bestUci)+'</b>';
}
setHTML(lm,icon(shown.cls,22)+' <span><b style="color:'+CLS[shown.cls].col+'">'+CLS[shown.cls].vn+'</b> — '+pre+extra+(shown.pub?' <i style="opacity:.6">(Fairy-Stockfish công khai)</i>':'')+'</span>');
lm.style.display='flex';
}else lm.style.display='none';
var ml=$('xfMoves');var __mS=LOG.map(function(x){return x.key+'.'+x.cls}).join('|'),__mK=(ml._sig===__mS),__mN=ml.scrollHeight-ml.scrollTop-ml.clientHeight<40,__mT=ml.scrollTop,__mF=(ml._sig===undefined);if(!__mK){ml.innerHTML='';ml._sig=__mS}
if(LOG.length){
var row=null;
if(!__mK)LOG.forEach(function(e2){
if(e2.color==='w'||!row){row=el('div','xfrow');row.appendChild(el('span','xfn',Math.ceil(e2.ply/2)+(e2.color==='b'?'…':'.')));ml.appendChild(row)}
row.appendChild(el('span','xfm',icon(e2.cls,15)+'<span style="color:'+CLS[e2.cls].col+'">'+e2.san+'</span>'));
});
ml.style.display='';
if(!__mK)ml.scrollTop=(__mN||__mF)?ml.scrollHeight:__mT;
var aw=accOf('w'),ab=accOf('b');
setHTML($('xfAcc'),window.__capsHTML('Đỏ',aw,'Đen',ab));
$('xfAcc').style.display='';
var cnt={w:{},b:{}};LOG.forEach(function(e3){cnt[e3.color][e3.cls]=(cnt[e3.color][e3.cls]||0)+1});
var lg='<table class="xflg">';
ORDER.forEach(function(c){var a=cnt.w[c]||0,b=cnt.b[c]||0,n='<td style="width:34px;text-align:center;font-weight:800">';lg+='<tr'+(a||b?'':' style="opacity:.35"')+'><td style="width:auto;text-align:left;font-weight:600">'+CLS[c].vn+'</td>'+n+a+'</td><td style="width:28px;text-align:center">'+icon(c,18)+'</td>'+n+b+'</td></tr>'});
lg+='</table>';setHTML($('xfLgBody'),lg);$('xfLg').style.display='';
}else{ml.style.display='none';$('xfAcc').style.display='none';$('xfLg').style.display='none'}
window.__gradeSlots('xf',CFG.rate,LOG.length,'Đỏ','Đen');
}
function syncAdm(){
var a=$('xfAuto');if(!a)return;
var xq=xqOn(),sec=$('xfAdmSec');
if(sec)sec.style.display=xq?'':'none';
var cs=$('sfAuto');if(cs&&cs.parentNode&&cs.parentNode.parentNode)cs.parentNode.parentNode.style.display=xq?'none':'';
if(!xq)return;
a.checked=!!CFG.auto;$('xfLvl').value=CFG.lvl;if(document.activeElement!==$('xfMt'))$('xfMt').value=String(CFG.mt);$('xfHint').checked=!!CFG.hint;
var i=I(),st='';
if(CFG.auto){
if(i&&i.AON())st='⚠ Đang bật "luật admin cho quân của tôi" nên Fairy-Stockfish tạm dừng (chỉ đánh được luật cờ tướng chuẩn).';
else if(EN.st==='error')st='⚠ Engine lỗi — xem khung Fairy-Stockfish dưới bàn cờ.';
else if(AUTO.busy)st='🤔 Fairy-Stockfish đang nghĩ…';
else st='🤖 Tự đánh đang BẬT: tới lượt phe của bạn, Fairy-Stockfish sẽ đi thay.';
}else st='Bật để Fairy-Stockfish tự đi nước cho phe của bạn (offline & online). Chỉ admin thấy mục này.';
$('xfAdmSt').textContent=st;
}
function initUI(){
var host=$('cvSc');if(!host||!$('cvUI'))return false;
var css=document.createElement('style');
css.textContent='#xfBox{margin:8px auto;max-width:440px;padding:8px 10px;border-radius:12px;background:var(--soft);color:var(--ink);font-size:13px;text-align:left}'+
'#xfBox .xfh{display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:800}'+
'#xfBox .xfh label{display:flex;align-items:center;gap:5px;font-weight:700;font-size:12px;cursor:pointer}'+
'#xfSt{font-size:12px;opacity:.85;margin:3px 0}'+
'#xfBar{position:relative;height:16px;border-radius:8px;background:#2b2b2b;overflow:hidden;margin:6px 0}'+
'#xfBarW{height:100%;background:#d9473a;width:50%;transition:width .35s}'+
'#xfEv{position:absolute;left:0;right:0;top:0;text-align:center;font-size:11px;line-height:16px;font-weight:900;color:#fff;text-shadow:0 0 3px rgba(0,0,0,.8)}'+
'#xfLast{display:none;align-items:center;gap:8px;margin:6px 0;padding:6px 8px;border-radius:10px;background:var(--panel)}'+
'#xfMoves{max-height:120px;overflow-y:auto;margin:6px 0;padding:4px 6px;border-radius:10px;background:var(--panel)}'+
'.xfrow{display:flex;align-items:center;gap:4px;padding:1px 0;font-variant-numeric:tabular-nums}'+
'.xfn{width:30px;opacity:.6;flex:none;text-align:right}'+
'.xfm{display:flex;align-items:center;gap:4px;flex:1;min-width:0;font-weight:700}'+
'.xfic{vertical-align:middle;flex:none}'+
'#xfAcc{font-size:12px;font-weight:700;margin:4px 0}'+
'#xfLg summary{cursor:pointer;font-weight:700;font-size:12px}'+
'.xflg{width:100%;border-collapse:collapse;margin-top:4px;font-size:12px}.xflg td{padding:2px 4px}.xflg td:first-child,.xflg td:last-child{width:34px;text-align:center;font-weight:800}';
document.head.appendChild(css);
BOX=el('div','',
'<div class="xfh"><span>🐉 Fairy-Stockfish chấm nước đi (cờ tướng)</span><label><input type="checkbox" id="xfTog"> Bật</label></div>'+
'<div id="xfSt"></div><div id="xfBar" style="display:none"><div id="xfBarW"></div><span id="xfEv"></span></div>'+
'<div id="xfLast"></div><div id="xfMoves"></div><div id="xfAcc"></div>'+
'<details id="xfLg" style="display:none"><summary>Thống kê đánh giá (Đỏ | Đen)</summary><div id="xfLgBody"></div></details>');
BOX.id='xfBox';BOX.style.display='none';
host.parentNode.insertBefore(BOX,host.nextSibling);
$('xfTog').addEventListener('change',function(){
CFG.rate=this.checked;saveCfg();
if(CFG.rate){PREV={s:null,key:''};CUR.key='';redraw()}
ui();
});
var adm=$('cvAdm');
if(adm){
var sec=el('div','','<b>🐉 Fairy-Stockfish (cờ tướng)</b>'+
'<label><input type="checkbox" id="xfAuto"> Tự động đánh bằng Fairy-Stockfish (phe của tôi)</label>'+
'<div class="axrow">Mức: <select id="xfLvl"><option value="max">Tối đa</option><option value="strong">Mạnh</option><option value="mid">Trung bình</option><option value="weak">Yếu</option></select>'+
' Nghĩ tối đa: <input type="number" id="xfMt" min="100" max="10000" step="100" value="1000" inputmode="numeric"> ms</div>'+
'<label><input type="checkbox" id="xfHint"> Hiện mũi tên gợi ý nước tốt nhất (chỉ admin thấy)</label>'+
'<div id="xfAdmSt" style="margin:4px 0 0;font-size:12px;opacity:.8"></div>');
sec.id='xfAdmSec';sec.style.display='none';
adm.appendChild(sec);
['keydown','keyup','keypress'].forEach(function(ev){$('xfMt').addEventListener(ev,function(e){e.stopPropagation()})});
$('xfAuto').addEventListener('change',function(){
if(this.checked&&!isAdm()){this.checked=false;return}
CFG.auto=this.checked;AUTO.key='';AUTO.cool=0;syncAdm();redraw();
});
$('xfLvl').addEventListener('change',function(){CFG.lvl=this.value;saveCfg();syncAdm()});
$('xfMt').addEventListener('change',function(){var v=parseInt(this.value,10);CFG.mt=isNaN(v)?1000:Math.max(100,Math.min(10000,v));saveCfg();syncAdm()});
$('xfHint').addEventListener('change',function(){CFG.hint=this.checked;saveCfg();redraw()});
syncAdm();
}
setInterval(function(){
ui();syncAdm();
try{if(xqOn()){var V=I().view();if(V&&V.s)tick(V)}}catch(e){}
},1000);
return true;
}

window.__XF={raw:raw,cfg:CFG,analyze:analyze,ui:ui,
_t:{toFen:toFen,fenKey:fenKey,validPos:validPos,uciToMove:uciToMove,moveToUci:moveToUci,san:san,classify:classify,isBook:isBook,tick:tick,derive:derive,EN:EN,sqName:sqName,sqIdx:sqIdx}};
if(typeof document!=='undefined'&&document.getElementById){
if(!initUI()){var tries=0,iv=setInterval(function(){if(initUI()||++tries>20)clearInterval(iv)},500)}
}

/* ================= CROSS-ORIGIN ISOLATION (cần cho đa luồng WASM) ================= */
/* sw.js gắn header COOP/COEP; sau khi service worker nhận trang thì tải lại đúng 1 lần để trang được "cô lập" */
try{
if(!window.crossOriginIsolated&&'serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){
var coiReload=function(){
if(window.crossOriginIsolated||window.__installing)return;
var k='xf_coi_ts',t=+sessionStorage.getItem(k)||0;
if(Date.now()-t<15000)return;
try{sessionStorage.setItem(k,String(Date.now()))}catch(e){}
location.reload();
};
navigator.serviceWorker.addEventListener('controllerchange',function(){setTimeout(coiReload,300)});
navigator.serviceWorker.ready.then(function(){if(!navigator.serviceWorker.controller)setTimeout(coiReload,300)}).catch(function(){});
}
}catch(e){}
})();
