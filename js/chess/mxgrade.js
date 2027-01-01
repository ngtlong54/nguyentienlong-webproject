/* Chấm nước đi cho cờ lai (Cờ Vua × Cờ Tướng), cả bàn 9x10 lẫn bàn ô vuông.
   Engine: wasm/mxscore.wasm (nguồn rust/mxscore.rs), chạy trong Web Worker nên bàn cờ không bị khựng.
   Xếp loại, độ chính xác và CAPS2 dùng chung js/chess/score.js với cờ vua, cờ tướng. */
(function(){
'use strict';
if(window.__MXG)return;
var E=window.__MXE,SFT=window.__SF&&window.__SF._t;
if(!E||!SFT)return;
var $=function(id){return document.getElementById(id)};
var CLS=SFT.CLS,badgeUri=SFT.badgeUri,wp=SFT.wp;
var SRC=document.currentScript&&document.currentScript.src;
var DBURL='https://sky-nohope-default-rtdb.asia-southeast1.firebasedatabase.app',ROOMS='chess_rooms';
var ORDER=['brilliant','great','best','excellent','good','forced','tricky','inaccuracy','mistake','miss','blunder'];
/* RATE: ms cho một nước; CHUNK x CHUNKS: nghĩ sẵn thế đang chờ đi, chia nhỏ để nước vừa đi không phải đợi lâu */
var RATE=500,CHUNK=100,CHUNKS=8;
var CFG={rate:true};
try{if(JSON.parse(localStorage.getItem('mx_cfg')||'{}').rate===false)CFG.rate=false}catch(e){}
function saveCfg(){try{localStorage.setItem('mx_cfg',JSON.stringify(CFG))}catch(e){}}
function I(){return window.__SFI}
function isMx(){try{return I().vk()==='mx'}catch(e){return false}}
function redraw(){try{window.__cvRedraw&&window.__cvRedraw()}catch(e){}}

/* ================= ENGINE (Web Worker) ================= */
function workerMain(){
var X=null;
self.onmessage=function(ev){
var d=ev.data;
if(d.wasm){
WebAssembly.instantiate(d.wasm,{env:{now:function(){return performance.now()}}})
.then(function(r){X=r.instance.exports;self.postMessage({ready:1})},function(){self.postMessage({fail:1})});
return;
}
var r=-2,out=null;
try{
var mem=new Uint8Array(X.memory.buffer,X.board_ptr(),240);mem.fill(0);mem.set(d.board);
r=X.analyze(d.w,d.h,d.sq,d.white,d.castle,d.half,d.played,d.ms,40);
out=Array.prototype.slice.call(new Int32Array(X.memory.buffer,X.out_ptr(),16));
}catch(e){r=-3}
self.postMessage({id:d.id,r:r,out:out});
};
}
var EN={st:'idle',w:null,q:[],cur:null,bg:null,seq:0,tm:0};
function fail(){
EN.st='error';clearTimeout(EN.tm);
try{if(EN.w)EN.w.terminate()}catch(e){}
EN.w=null;EN.bg=null;
var c=EN.cur;EN.cur=null;if(c)c.res(null);
EN.q.splice(0).forEach(function(j){j.res(null)});
ui();
}
function load(){
if(EN.st!=='idle')return;
EN.st='loading';ui();
try{
var url=URL.createObjectURL(new Blob(['('+workerMain+')()'],{type:'text/javascript'}));
EN.w=new Worker(url);URL.revokeObjectURL(url);
}catch(e){fail();return}
EN.w.onerror=fail;
EN.w.onmessage=function(ev){
var d=ev.data;
if(d.ready){EN.st='ready';clearTimeout(EN.tm);ui();pump();return}
if(d.fail){fail();return}
var j=EN.cur;if(!j||j.msg.id!==d.id)return;
clearTimeout(EN.tm);EN.cur=null;
j.res(d.r===0||d.r===1?{r:d.r,out:d.out}:{r:d.r,out:null});
pump();
};
EN.tm=setTimeout(function(){if(EN.st==='loading')fail()},30000);
fetch(new URL('../../wasm/mxscore.wasm?v=1',SRC))
.then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()})
.then(function(b){if(EN.w)EN.w.postMessage({wasm:b},[b])})
.catch(fail);
}
function code(m){return m.f|m.t<<8|(m.pr?'qrbn'.indexOf(m.pr)+1:0)<<16}
function message(s,played,ms){
var d=s.d,c=s.c||'',b=new Uint8Array(s.b.length);
for(var i=0;i<s.b.length;i++)b[i]=s.b[i]?s.b[i].charCodeAt(0):0;
return {id:++EN.seq,w:d?d.w:9,h:d?d.h:10,sq:d?1:0,white:s.t==='w'?1:0,
castle:(c.indexOf('K')>=0?1:0)|(c.indexOf('Q')>=0?2:0),half:s.h||0,board:b,played:played,ms:ms};
}
function send(j){
EN.cur=j;EN.w.postMessage(j.msg);
EN.tm=setTimeout(fail,15000);
}
function pump(){
if(EN.st!=='ready'||EN.cur)return;
if(EN.q.length){send(EN.q.shift());return}
if(EN.bg&&EN.bg.left>0){EN.bg.left--;send({msg:message(EN.bg.s,-1,CHUNK),res:function(){}})}
}
function ask(s,played){
return new Promise(function(res){
if(EN.st==='error'){res(null);return}
EN.bg=null;
EN.q.push({msg:message(s,played,RATE),res:res});
if(EN.st==='idle')load();else pump();
});
}
/* tới lượt người chơi: tính sẵn để lúc chấm đào được sâu hơn */
var PRE='';
function prepare(V){
if(!CFG.rate||!V.mover||EN.st!=='ready'||EN.q.length)return;
var k=E.key(V.s);
if(PRE===k)return;
PRE=k;EN.bg={s:V.s,left:CHUNKS};pump();
}

/* ================= TIỆN ÍCH ================= */
var FILES='abcdefghijklmno';
var NM={K:'Vua',Q:'Hậu',R:'Xe',B:'Tượng',N:'Mã',P:'Tốt',t:'Tướng',d:'Sĩ',e:'Tượng',h:'Mã',x:'Xe',c:'Pháo',s:'Chốt'};
var VAL={K:0,Q:10,R:5.5,B:3.5,N:3.2,P:1,t:0,d:1.3,e:1.4,h:2.8,x:5.5,c:4.2,s:.8};
function dim(s){return {W:s.d?s.d.w:9,H:s.d?s.d.h:10}}
function sqName(s,i){var g=dim(s);return FILES.charAt(i%g.W)+(g.H-Math.floor(i/g.W))}
function san(s,m){
var p=s.b[m.f],cap=!!s.b[m.t],ns=E.apply(s,m),t;
if(p==='K'&&Math.abs(m.t-m.f)===2)t=m.t>m.f?'O-O':'O-O-O';
else t=(NM[p]||p)+' '+sqName(s,m.f)+(cap?'x':'-')+sqName(s,m.t)+(m.pr?'='+m.pr.toUpperCase():'');
var st=E.status(ns);
if(st==='mate')t+='#';else if(E.inCheck(ns,ns.t))t+='+';
return t;
}
function decode(s,v){
if(v<0)return null;
var f=v&255,t=(v>>8)&255,p='qrbn'[((v>>16)&15)-1],L=E.legal(s);
for(var i=0;i<L.length;i++)if(L[i].f===f&&L[i].t===t&&(!p||L[i].pr===p))return L[i];
return null;
}
/* điểm engine (chiếu hết = ±(30000 - số nửa nước)) -> thang centipawn và số nước tới chiếu hết */
function score(v){
if(Math.abs(v)<29000)return {cp:v,mate:null};
var n=Math.ceil((30000-Math.abs(v))/2),sg=v>0?1:-1;
return {cp:sg*(10000-Math.min(999,n)*10),mate:sg*Math.max(1,n)};
}
function material(s,col){
var t=0,g=dim(s),own=Math.ceil(g.H/2);
for(var i=0;i<s.b.length;i++){
var p=s.b[i];if(!p)continue;
var v=VAL[p]||0;if(p==='s'&&Math.floor(i/g.W)>=own)v=1.6;
t+=E.cl(p)===col?v:-v;
}
return t;
}
/* bỏ quân: theo chuỗi đáp trả tốt nhất, người đi vẫn thiếu từ 2 điểm quân trở lên */
function sacrificed(before,m,pv){
if(pv.length<2)return false;
var col=before.t,d0=material(before,col),s=E.apply(before,m),n=pv.length>=4?4:2;
for(var i=0;i<n;i++){
var x=decode(s,pv[i]);if(!x)return false;
s=E.apply(s,x);
if((i===1||i===3)&&material(s,col)-d0>-2)return false;
}
return true;
}
function evTxt(c){
if(c.over)return 'Kết thúc';
if(c.mate!=null)return (c.mate>0?'+':'-')+'M'+Math.abs(c.mate);
var v=c.cpW/100;return (v>0?'+':'')+v.toFixed(1);
}

/* ================= TRẠNG THÁI VÁN ================= */
var LOG=[],CUR=null,GAME={id:'',g:null,gen:0},SEEN='',BAD=false;
function gameId(){
var i=I(),M=i.M();
if(M==='off'){var G=i.G();if(G!==GAME.g){GAME.g=G;return 'off#'+(++GAME.gen)}return GAME.id}
var R=i.R();return M+':'+i.rid()+':'+(R?R.rid:'');
}
function resetGame(id){
GAME.id=id;LOG=[];CUR=null;SEEN='';PRE='';EN.bg=null;BAD=false;
if(EN.st==='error')EN.st='idle';
var b=$('mxBar');if(b){b.style.display='none';$('mxBarW').style.width='50%'}
ui();
}
function plyNow(){
var i=I();
if(i.M()==='off'){var G=i.G();return G&&G.stack?G.stack.length:0}
var R=i.R();return (R&&R.mc)||0;
}
/* tìm nước đã đi giữa hai thế */
function findMove(before,after,last){
var k=after.b.join(',')+after.t,L=E.legal(before);
for(var i=0;i<L.length;i++){
if(last&&(L[i].f!==last[0]||L[i].t!==last[1]))continue;
var n=E.apply(before,L[i]);
if(n.b.join(',')+n.t===k)return L[i];
}
return null;
}
/* đấu trên máy giữ đủ lịch sử nên chấm bù được nước bị lướt qua (đi trước, máy đáp quá nhanh) */
function moveAt(ply,V){
var i=I();
if(i.M()==='off'){
var st=i.G().stack;if(!st||!st[ply-1])return null;
var before=st[ply-1].s,after=ply<st.length?st[ply].s:V.s,m=findMove(before,after);
return m?{before:before,after:after,m:m,ply:ply}:null;
}
var R=i.R();
if(!R||!R.pf||ply!==R.mc||!V.last)return null;
var b0=E.parse(R.pf),m0=findMove(b0,V.s,V.last);
return m0?{before:b0,after:V.s,m:m0,ply:ply}:null;
}
function entry(ply){for(var n=LOG.length-1;n>=0;n--)if(LOG[n].ply===ply)return LOG[n];return null}
function setCur(s,cpW,mate){
var st=E.status(s);
if(st)CUR={key:E.key(s),cpW:st==='mate'?(s.t==='w'?-10000:10000):0,mate:null,over:true};
else CUR={key:E.key(s),cpW:Math.round(cpW),mate:mate,over:false};
}

/* ================= ĐIỂM CHUNG TRONG PHÒNG =================
   Cùng kiểu với cờ vua, cờ tướng: sfl/g<ván>/p<nước>. Đánh dấu v:'mx' để không lẫn dữ liệu khác. */
function online(){var M=I().M();return (M==='on'||M==='spec')&&!!I().R()}
function shMap(){var R=I().R();return (R&&R.sfl&&R.sfl['g'+(R.rid||1)])||{}}
function shGet(ply,key){var e=shMap()['p'+ply];return e&&e.v==='mx'&&e.key===key?e:null}
function shPut(e){
var i=I(),R=i.R(),g='g'+(R.rid||1);
R.sfl=R.sfl||{};R.sfl[g]=R.sfl[g]||{};R.sfl[g]['p'+e.ply]=e;
fetch(DBURL+'/'+ROOMS+'/'+i.rid()+'/sfl/'+g+'/p'+e.ply+'.json',{method:'PUT',body:JSON.stringify(e),cache:'no-store'}).catch(function(){});
}
function put(e){
LOG=LOG.filter(function(x){return x.ply!==e.ply});LOG.push(e);
LOG.sort(function(a,b){return a.ply-b.ply});
}
function shMerge(k){
if(!online())return false;
var mc=I().R().mc||0,m=shMap(),ch=false;
Object.keys(m).forEach(function(p){
var e=m[p];if(!e||e.v!=='mx'||!CLS[e.cls]||!(e.ply<=mc)||(e.ply===mc&&e.key!==k))return;
var old=entry(e.ply);
if(old&&old.key===e.key&&old.cls===e.cls&&old.acc===e.acc&&old.cpW===e.cpW&&old.loss===e.loss)return;
put(e);ch=true;
});
return ch;
}

/* ================= CHẤM MỘT NƯỚC ================= */
async function rate(d,gid,quiet){
var res=await ask(d.before,code(d.m));
if(gid!==GAME.id||!res)return;
if(!res.out){BAD=true;ui();return}
await window.__SCORE.ready;
if(gid!==GAME.id||d.ply>plyNow())return; /* đã hoàn tác */
var o=res.out,best=score(o[1]),mine=score(o[4]),choices=o[6],key=E.key(d.after),prev=entry(d.ply-1);
var bm=decode(d.before,o[0]),isBest=!!bm&&code(bm)===code(d.m);
var r=window.__SCORE.rate({cb:best.cp,ca:mine.cp,isBest:isBest,choices:choices,
second:o[2]>=0?score(o[3]).cp:NaN,sac:sacrificed(d.before,d.m,o.slice(9,9+o[8])),book:false,
hadMate:best.mate!=null&&best.mate>0,prevLoss:prev?prev.loss:0});
if(!r)return;
if(choices===1)r.cls='forced';
var sg=d.before.t==='w'?1:-1;
var ent={v:'mx',ply:d.ply,color:d.before.t,san:san(d.before,d.m),uci:d.m.f+'-'+d.m.t,cls:r.cls,
loss:Math.round(r.loss*1000)/1000,acc:Math.round(r.acc*10)/10,key:key,
bestUci:bm?bm.f+'-'+bm.t:'',bestSan:bm?san(d.before,bm):'',cpW:sg*mine.cp,
mate:mine.mate!=null?sg*mine.mate:null};
if(online()){
var had=shGet(d.ply,key);
if(had)ent=had;
else if(!quiet)shPut(ent);
/* máy không đi nước này: chờ lâu mà phòng chưa có điểm chung thì mới gửi lên */
else setTimeout(function(){if(gid===GAME.id&&online()&&d.ply<=plyNow()&&!shGet(d.ply,key))shPut(ent)},8000);
}
BAD=false;put(ent);
var now=I().view();
if(now&&now.s&&E.key(now.s)===key)setCur(now.s,ent.cpW,ent.mate==null?null:ent.mate);
ui();redraw();
if(now&&now.s)prepare(now);
}
function rateShared(d){
var gid=GAME.id;
if(!online()){rate(d,gid);return}
var C=window.__CVR,mine=I().M()==='on'&&C&&C.role&&d.before.t===(I().R().wh===C.role?'w':'b');
rate(d,gid,!mine);
}
/* thế không suy ra được nước vừa đi (mới vào phòng, admin chỉnh bàn): chỉ cần thanh đánh giá */
function evalOnly(V){
var gid=GAME.id,k=E.key(V.s);
ask(V.s,-1).then(function(res){
if(gid!==GAME.id||!res)return;
var now=I().view();if(!now||!now.s||E.key(now.s)!==k)return;
if(!res.out){BAD=true;ui();return}
var v=score(res.out[1]),sg=now.s.t==='w'?1:-1;
BAD=false;setCur(now.s,sg*v.cp,v.mate!=null?sg*v.mate:null);ui();redraw();
});
}
function tick(){
if(!isMx())return;
var i=I(),V=null;try{V=i.view()}catch(e){}
if(!V||!V.s)return;
var id=gameId();
if(id!==GAME.id)resetGame(id);
var k=E.key(V.s),ply=plyNow(),mark=ply+'#'+k,ch=false;
if(mark!==SEEN){
SEEN=mark;ch=true;BAD=false;
/* hoàn tác: bỏ điểm của các nước không còn trên bàn */
var n0=LOG.length;
LOG=LOG.filter(function(x){return x.ply<ply||(x.ply===ply&&x.key===k)});
if(n0!==LOG.length||(CUR&&CUR.key!==k))PRE='';
var last=entry(ply);
if(last&&last.key===k)setCur(V.s,last.cpW,last.mate==null?null:last.mate);
else if(CFG.rate){
var want=[],first=Math.max(1,ply-3);
if(i.M()!=='off')first=Math.max(1,ply);
for(var p=first;p<=ply;p++)if(!entry(p)){var d=moveAt(p,V);if(d)want.push(d)}
want.forEach(rateShared);
if(!want.some(function(d){return d.ply===ply}))evalOnly(V);
}
}
if(shMerge(k)){ch=true;var e=entry(ply);if(e&&e.key===k)setCur(V.s,e.cpW,e.mate==null?null:e.mate)}
prepare(V);
if(ch)ui();
}

/* ================= VẼ TRÊN BÀN CỜ ================= */
var IMG={};
function badgeImg(c){
var m=IMG[c];
if(!m){m=IMG[c]=new Image();m.onload=redraw;m.src=badgeUri(c)}
return m;
}
function paint(x,V,size){
tick();
if(!V||!V.s||!V.last||V.last[1]<0)return;
var k=E.key(V.s),r=null;
for(var n=LOG.length-1;n>=0;n--)if(LOG[n].key===k){r=LOG[n];break}
if(!r)return;
var g=dim(V.s),cs=size/g.W,row=Math.floor(V.last[1]/g.W),col=V.last[1]%g.W;
if(V.flip){row=g.H-1-row;col=g.W-1-col}
var rad=Math.max(7,cs*.25),px=Math.min(size-rad,col*cs+cs*.9),py=Math.max(rad,row*cs+cs*.1);
x.save();x.globalAlpha=.4;x.fillStyle=CLS[r.cls].col;x.fillRect(col*cs,row*cs,cs,cs);x.restore();
var im=badgeImg(r.cls);
if(im.complete&&im.naturalWidth)x.drawImage(im,px-rad,py-rad,rad*2,rad*2);
}
var prevPaint=window.__sfPaint;
window.__sfPaint=function(x,V,size){
if(isMx()){try{paint(x,V,size)}catch(e){console.warn('[chấm cờ lai]',e)}return}
if(prevPaint)return prevPaint(x,V,size);
};

/* ================= KHUNG CHẤM ================= */
var BOX=null;
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!==undefined)e.innerHTML=h;return e}
function icon(c,sz){return '<img class="mxic" alt="" width="'+sz+'" height="'+sz+'" src="'+badgeUri(c)+'" title="'+CLS[c].vn+'">'}
function setHTML(e,h){if(e._h!==h){e._h=h;e.innerHTML=h}}
function setText(e,v){if(e.textContent!==v)e.textContent=v}
function status(){
if(!CFG.rate)return 'Đã tắt chấm điểm';
if(EN.st==='error')return '⚠ Không tải được bộ chấm cờ lai (lần đầu cần có mạng). Sang ván mới để thử lại.';
if(EN.st==='loading')return '⏳ Đang tải bộ chấm cờ lai…';
if(BAD)return '⚠ Thế cờ đã bị chỉnh, không chấm được.';
if(EN.q.length||(EN.cur&&EN.cur.msg.ms===RATE))return '🔍 Đang chấm…';
return EN.st==='ready'?'✅ Sẵn sàng · mỗi nước chấm dưới 0,7 giây':'Chờ nước đi đầu tiên…';
}
function on(){var u=$('cvUI');return !!(u&&u.classList.contains('on')&&isMx())}
function ui(){
if(!BOX)return;
var show=on();
BOX.style.display=show?'':'none';
if(!show)return;
$('mxTog').checked=CFG.rate;
setText($('mxSt'),status());
if(CUR){
var pct=CUR.mate!=null?(CUR.mate>0?100:0):wp(CUR.cpW);
if(CUR.over)pct=CUR.cpW>0?100:CUR.cpW<0?0:50;
$('mxBarW').style.width=pct.toFixed(1)+'%';setText($('mxEv'),evTxt(CUR));$('mxBar').style.display='';
}
var V=null;try{V=I().view()}catch(e){}
var shown=null;
if(V&&V.s){var k=E.key(V.s);for(var n=LOG.length-1;n>=0;n--)if(LOG[n].key===k){shown=LOG[n];break}}
var lm=$('mxLast');
if(shown){
var extra='';
if(['best','brilliant','great','forced'].indexOf(shown.cls)<0&&shown.bestSan&&shown.bestUci!==shown.uci)extra=' · Nước tốt nhất: <b>'+shown.bestSan+'</b>';
setHTML(lm,icon(shown.cls,22)+' <span><b style="color:'+CLS[shown.cls].col+'">'+CLS[shown.cls].vn+'</b> — '+(shown.color==='w'?'Cờ Vua':'Cờ Tướng')+' · '+shown.san+extra+'</span>');
lm.style.display='flex';
}else lm.style.display='none';
var ml=$('mxMoves'),has=LOG.length>0;
ml.style.display=has?'':'none';$('mxAcc').style.display=has?'':'none';$('mxLg').style.display=has?'':'none';
window.__gradeSlots('mx',CFG.rate,LOG.length,'Cờ Vua','Cờ Tướng');
var sig=LOG.map(function(e){return e.ply+'.'+e.key+'.'+e.cls}).join('|');
if(ml._sig===sig)return;
var atEnd=ml._sig===undefined||ml.scrollHeight-ml.scrollTop-ml.clientHeight<40,top=ml.scrollTop;
ml._sig=sig;ml.innerHTML='';
if(!has)return;
var rows={};
LOG.forEach(function(e){
var no=Math.ceil(e.ply/2),row=rows[no];
if(!row){row=rows[no]=el('div','mxrow');row.appendChild(el('span','mxn',no+(e.color==='b'?'…':'.')));ml.appendChild(row)}
row.appendChild(el('span','mxm',icon(e.cls,15)+'<span style="color:'+CLS[e.cls].col+'">'+e.san+'</span>'));
});
ml.scrollTop=atEnd?ml.scrollHeight:top;
var acc=function(c){return window.__CAPS2?window.__CAPS2(LOG,c):null};
setHTML($('mxAcc'),window.__capsHTML('Cờ Vua',acc('w'),'Cờ Tướng',acc('b')));
var cnt={w:{},b:{}};LOG.forEach(function(e){cnt[e.color][e.cls]=(cnt[e.color][e.cls]||0)+1});
var t='<table class="mxlg">';
ORDER.forEach(function(c){
var a=cnt.w[c]||0,b=cnt.b[c]||0;
t+='<tr'+(a||b?'':' class="z"')+'><th>'+CLS[c].vn+'</th><td>'+a+'</td><td>'+icon(c,18)+'</td><td>'+b+'</td></tr>';
});
setHTML($('mxLgBody'),t+'</table>');
}
function initUI(){
var host=$('cvSc');if(!host||!$('cvUI'))return false;
var css=el('style');
css.textContent='#mxBox{margin:8px auto;max-width:440px;padding:8px 10px;border-radius:12px;background:var(--soft);color:var(--ink);font-size:13px;text-align:left}'+
'#mxBox .mxh{display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:800}'+
'#mxBox .mxh label{display:flex;align-items:center;gap:5px;font-weight:700;font-size:12px;cursor:pointer}'+
'#mxSt{font-size:12px;opacity:.85;margin:3px 0}'+
'#mxBar{display:none!important}'+
'#mxLast{display:none;align-items:center;gap:8px;margin:6px 0;padding:6px 8px;border-radius:10px;background:var(--panel)}'+
'#mxMoves{max-height:120px;overflow-y:auto;margin:6px 0;padding:4px 6px;border-radius:10px;background:var(--panel)}'+
'.mxrow{display:flex;align-items:center;gap:4px;padding:1px 0;font-variant-numeric:tabular-nums}'+
'.mxn{width:30px;opacity:.6;flex:none;text-align:right}'+
'.mxm{display:flex;align-items:center;gap:4px;flex:1;min-width:0;font-weight:700}'+
'.mxic{vertical-align:middle;flex:none}'+
'#mxAcc{font-size:12px;font-weight:700;margin:4px 0}'+
'#mxLg summary{cursor:pointer;font-weight:700;font-size:12px}'+
'.mxlg{width:100%;border-collapse:collapse;margin-top:4px;font-size:12px}.mxlg th,.mxlg td{padding:2px 4px;text-align:center;width:34px;font-weight:800}'+
'.mxlg th{text-align:left;width:auto;font-weight:600}.mxlg tr.z{opacity:.35}';
document.head.appendChild(css);
BOX=el('div','',
'<div class="mxh"><span>⚔️ Chấm nước đi cờ lai</span><label><input type="checkbox" id="mxTog"> Bật</label></div>'+
'<div id="mxSt"></div><div id="mxBar" style="display:none"><div id="mxBarW"></div><span id="mxEv"></span></div>'+
'<div id="mxLast"></div><div id="mxMoves"></div><div id="mxAcc"></div>'+
'<details id="mxLg" style="display:none"><summary>Thống kê đánh giá (Cờ Vua | Cờ Tướng)</summary><div id="mxLgBody"></div></details>');
BOX.id='mxBox';BOX.style.display='none';
host.parentNode.insertBefore(BOX,host.nextSibling);
$('mxTog').addEventListener('change',function(){
CFG.rate=this.checked;saveCfg();
if(CFG.rate){SEEN='';redraw()}else{EN.bg=null}
ui();
});
setInterval(function(){try{if(on())tick();ui()}catch(e){console.warn('[chấm cờ lai]',e)}},500);
return true;
}

window.__MXG={cfg:CFG,ui:ui,_t:{EN:EN,log:function(){return LOG},ask:ask,tick:tick,score:score,san:san}};
if(!initUI()){var tries=0,iv=setInterval(function(){if(initUI()||++tries>20)clearInterval(iv)},500)}
})();
