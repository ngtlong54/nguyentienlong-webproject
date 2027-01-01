/* Cờ Tướng × Cờ Vua (MXBOARD-v65). Trắng = cờ vua (đi trước), Đen = cờ tướng.
   Hai loại bàn:
   - bàn cờ tướng 9x10 (s.d không có), xếp quân như cũ
   - bàn cờ vua ô vuông (s.d={w,h}): hai quân cùng chiếm đúng 9 cột ở giữa */
(function(){
if(window.__MXE||!window.__XQE)return;
var cl=window.__XQE.cl;
var D4=[[-1,0],[1,0],[0,-1],[0,1]],DG=[[-1,-1],[-1,1],[1,-1],[1,1]],D8=D4.concat(DG);
var KN=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
var V={T:0,D:200,E:200,H:400,X:900,C:450,S:100,K:0,Q:900,R:500,B:330,N:320,P:100};
var CAP=8; /* nerf: MỌI quân (Xe, Pháo, Hậu, Tượng...) đi/ăn tối đa 8 ô */
var COLS=[9,11,13,15],RMIN=8,RMAX=16,DEF={w:9,h:9};
function dimOk(w,h){return COLS.indexOf(w)>=0&&h===Math.floor(h)&&h>=RMIN&&h<=RMAX}
function geo(s){
var d=s&&s.d,W=d?d.w:9,H=d?d.h:10,m=d?(W-9)/2:0;
return {W:W,H:H,N:W*H,sq:!!d,
pal:m+3,               /* cột trái của cung */
own:Math.ceil(H/2),    /* số hàng bên nhà (trước sông) */
k:d?m+5:4,rk:d?m+8:7,rq:d?m:0}} /* cột Vua, Xe cánh vua, Xe cánh hậu */

/* đi quân kiểu cờ tướng (cũng dùng cho luật admin) */
function xgen(s,co,o){
o=o||{};var g=geo(s),W=g.W,H=g.H,N=g.N,b=s.b,out=[],w=co==='w',far=Math.max(W,H);
var sq,p,ty,r,c,i,k,rr,cc,t,n,seen,d,rg=o.range|0,adm=!!(o.as&&o.as!=='own');
function ok(r,c){return r>=0&&r<H&&c>=0&&c<W}
function add(rr,cc){if(!ok(rr,cc))return;var t=rr*W+cc;if(t!==sq&&(o.own||cl(b[t])!==co))out.push({f:sq,t:t})}
function slide(D,mx){for(var i=0;i<D.length;i++)for(var n=1;n<=mx;n++){var y=r+D[i][0]*n,x=c+D[i][1]*n;if(!ok(y,x))break;add(y,x);if(b[y*W+x]&&!o.jump)break}}
function horse(){for(var i=0;i<4;i++){var d=D4[i];if(!ok(r+d[0],c+d[1])||(b[(r+d[0])*W+c+d[1]]&&!o.jump))continue;
for(var k=-1;k<=1;k+=2)add(d[0]?r+2*d[0]:r+k,d[0]?c+k:c+2*d[1])}}
function pal(rr,cc){return cc>=g.pal&&cc<=g.pal+2&&(w?rr>=H-3:rr<=2)}
function home(rr){return w?rr>=H-g.own:rr<g.own}
for(sq=0;sq<N;sq++){
p=b[sq];if(!p||cl(p)!==co)continue;ty=adm?o.as:p.toUpperCase();r=Math.floor(sq/W);c=sq%W;
if(ty==='F'){for(t=0;t<N;t++)add(Math.floor(t/W),t%W)}
else if(ty==='X'||ty==='R')slide(D4,rg||CAP);
else if(ty==='Q')slide(D8,rg||CAP);
else if(ty==='B')slide(DG,rg||CAP);
else if(ty==='K')slide(D8,rg||1);
else if(ty==='N'){for(i=0;i<8;i++)add(r+KN[i][0],c+KN[i][1])}
else if(ty==='P'){
var pf=w?-1:1,hm=g.sq?(w?H-2:1):(w?6:3);
for(n=1;n<=(rg||(r===hm?2:1));n++){rr=r+pf*n;if(!ok(rr,c)||b[rr*W+c])break;add(rr,c)}
for(k=-1;k<=1;k+=2){rr=r+pf;cc=c+k;if(ok(rr,cc)&&b[rr*W+cc])add(rr,cc)}}
else if(ty==='A'){slide(D4,rg||CAP);horse()}
else if(ty==='H')horse();
else if(ty==='C'){ /* Pháo: đi/ăn tối đa CAP (8) ô */
for(i=0;i<4;i++){d=D4[i];seen=false;
for(n=1;n<=(rg||CAP);n++){rr=r+d[0]*n;cc=c+d[1]*n;if(!ok(rr,cc))break;t=rr*W+cc;
if(o.jump){add(rr,cc);continue}
if(!seen){if(!b[t])add(rr,cc);else seen=true}
else if(b[t]){add(rr,cc);break}}}}
else if(ty==='T'||ty==='D'){
var D=ty==='T'?D4:DG;
for(i=0;i<4;i++)for(n=1;n<=(rg||1);n++){rr=r+D[i][0]*n;cc=c+D[i][1]*n;
if(!ok(rr,cc)||(!adm&&!rg&&!pal(rr,cc)))break;add(rr,cc);if(b[rr*W+cc]&&!o.jump)break}}
else if(ty==='E'){
for(i=0;i<4;i++){d=DG[i];rr=r+2*d[0];cc=c+2*d[1];
if(!ok(rr,cc)||(b[(r+d[0])*W+c+d[1]]&&!o.jump))continue;
if(!adm&&!home(rr))continue;add(rr,cc)}}
else if(ty==='S'){
var f=w?-1:1,over=!home(r);
for(n=1;n<=(rg||1);n++){if(!ok(r+f*n,c))break;add(r+f*n,c);if(b[(r+f*n)*W+c]&&!o.jump)break}
if(over){add(r,c-1);add(r,c+1)}}
}
return out}

/* đi quân cờ vua (phe Trắng) */
function chess(s){
var g=geo(s),W=g.W,H=g.H,b=s.b,out=[],f,p,r,c;
function ok(r,c){return r>=0&&r<H&&c>=0&&c<W}
function add(t){if(p==='P'&&t<W)'qrbn'.split('').forEach(function(x){out.push({f:f,t:t,pr:x})});else out.push({f:f,t:t})}
function step(L,max){L.forEach(function(d){for(var n=1;n<=max;n++){var y=r+d[0]*n,x=c+d[1]*n;if(!ok(y,x))break;var t=y*W+x;if(cl(b[t])!=='w')add(t);if(b[t])break}})}
for(f=0;f<g.N;f++){
p=b[f];if(!p||'KQRBNP'.indexOf(p)<0)continue;
r=Math.floor(f/W);c=f%W;
if(p==='R')step(D4,CAP);else if(p==='B')step(DG,CAP);else if(p==='Q')step(D8,CAP);else if(p==='K')step(D8,1);else if(p==='N')step(KN,1);
else if(r>0){
if(!b[f-W]){add(f-W);if(r===H-2&&!b[f-2*W])add(f-2*W)}
[-1,1].forEach(function(k){if(ok(r-1,c+k)&&cl(b[f-W+k])==='b')add(f-W+k)})}
}
return out}

function gen(s,co){return co==='b'?xgen(s,'b',{}):chess(s)}
function att(s,b,sq,by){return gen({b:b,d:s.d},by).some(function(m){return m.t===sq})}
function inCheck(s,co){var k=s.b.indexOf(co==='w'?'K':'t');return k>=0&&att(s,s.b,k,co==='w'?'b':'w')}
function rights(s,b,c){var g=geo(s),row=(g.H-1)*g.W,o='';
if(b[row+g.k]==='K'){if(c.indexOf('K')>=0&&b[row+g.rk]==='R')o+='K';if(c.indexOf('Q')>=0&&b[row+g.rq]==='R')o+='Q'}return o}
function apply(s,m){
var g=geo(s),W=g.W,row=(g.H-1)*W,home=row+g.k,b=s.b.slice(),p=b[m.f],cap=b[m.t];
if(p==='P'&&m.t<W)p=(m.pr||'q').toUpperCase();
b[m.t]=p;b[m.f]='';
if(p==='K'&&m.f===home){
if(m.t===home+2&&b[row+g.rk]==='R'){b[home+1]='R';b[row+g.rk]=''}
else if(m.t===home-2&&b[row+g.rq]==='R'){b[home-1]='R';b[row+g.rq]=''}}
return {b:b,t:s.t==='w'?'b':'w',c:rights(s,b,s.c||''),ep:-1,h:(cap||s.b[m.f]==='P')?0:(s.h||0)+1,d:s.d}}
function castles(s,out){
var g=geo(s),row=(g.H-1)*g.W,home=row+g.k,b=s.b,c=s.c||'';
if(s.t!=='w'||b[home]!=='K'||!c||att(s,b,home,'b'))return;
function safe(t){var n=b.slice();n[home]='';n[t]='K';return !att(s,n,t,'b')}
function side(flag,rc,dir){
if(c.indexOf(flag)<0||b[row+rc]!=='R')return;
for(var x=Math.min(g.k,rc)+1;x<Math.max(g.k,rc);x++)if(b[row+x])return;
/* xét cả thế sau nhập thành: Xe vừa đặt cạnh Vua có thể thành ngòi cho Pháo */
if(safe(home+dir)&&safe(home+2*dir)&&!inCheck(apply(s,{f:home,t:home+2*dir}),'w'))out.push({f:home,t:home+2*dir})}
side('K',g.rk,1);side('Q',g.rq,-1)}
function pseudo(s){return gen(s,s.t)}
function legal(s){var L=pseudo(s).filter(function(m){return !inCheck(apply(s,m),s.t)});castles(s,L);return L}
function status(s){
if(s.b.indexOf(s.t==='w'?'K':'t')<0)return 'mate';
if(!legal(s).length)return (s.t==='b'||inCheck(s,s.t))?'mate':'stale';
if(s.h>=120)return 'fifty';
if(!s.b.some(function(p){return p&&'XHCSQRBNP'.indexOf(p.toUpperCase())>=0}))return 'ins';
return ''}
/* fen: quân|lượt|nhập thành|-1|đếm[|NGANGxDỌC] -> kích thước đi theo phòng/ván */
function ser(s){return s.b.map(function(x){return x||'.'}).join('')+'|'+s.t+'|'+(s.c||'-')+'|-1|'+(s.h||0)+(s.d?'|'+s.d.w+'x'+s.d.h:'')}
function parse(f){
var a=String(f||'').split('|'),x=/^(\d+)x(\d+)$/.exec(a[5]||''),d=null;
if(x){if(!dimOk(+x[1],+x[2])||a[0].length!==x[1]*x[2])return start();d={w:+x[1],h:+x[2]}}
else if(a[0].length!==90)return start();
var s={b:a[0].split('').map(function(v){return v==='.'?'':v}),t:a[1]==='b'?'b':'w',c:a[2]==='-'?'':(a[2]||''),ep:-1,h:+a[4]||0};
if(d)s.d=d;return s}
function start(d){
if(!d||!dimOk(d.w,d.h)){var e='.........';
return parse(['xhedtdehx',e,'.c.....c.','s.s.s.s.s',e,e,e,e,'PPPPPPPP.','RNBQKBNR.'].join('')+'|w|KQ|-1|0')}
var W=d.w,H=d.h,m=(W-9)/2,b=[],i;
for(i=0;i<W*H;i++)b.push('');
function put(r,str){for(var i=0;i<9;i++)if(str.charAt(i)!=='.')b[r*W+m+i]=str.charAt(i)}
put(0,'xhedtdehx');put(2,'.c.....c.');put(3,'s.s.s.s.s');
put(H-2,'PPPP.PPPP');put(H-1,'RNBQ.KBNR'); /* cột giữa trống để cân hai bên */
return {b:b,t:'w',c:'KQ',ep:-1,h:0,d:{w:W,h:H}}}
function key(s){var a=ser(s).split('|');a.splice(4,1);return a.join('|')}
function ev(s){var g=geo(s),W=g.W,mid=(W-1)/2,sum=0,i;
for(i=0;i<g.N;i++){var p=s.b[i];if(!p)continue;var u=p.toUpperCase(),w=p===u,r=Math.floor(i/W),adv=w?g.H-1-r:r;
var v=V[u]+Math.max(0,4-Math.abs(i%W-mid))*4;if(u==='P')v+=adv*8;if(u==='S'&&adv>=g.own)v+=80;sum+=w?v:-v}
return sum}
function order(s,L){L.forEach(function(m){var t=s.b[m.t];m.o=t?(t.toUpperCase()==='T'||t==='K'?1e6:V[t.toUpperCase()]*10-V[s.b[m.f].toUpperCase()]/10):0});return L.sort(function(a,b){return b.o-a.o})}
function neg(s,d,a,bt){
if(s.b.indexOf(s.t==='w'?'K':'t')<0)return -100000-d;
var sp=(s.t==='w'?1:-1)*ev(s),L=pseudo(s);
if(d<=0){if(sp>=bt||d<=-2)return sp;if(sp>a)a=sp;L=L.filter(function(m){return s.b[m.t]})}
order(s,L);var any=0;
for(var i=0;i<L.length;i++){var n=apply(s,L[i]);if(inCheck(n,s.t))continue;any=1;var v=-neg(n,d-1,-bt,-a);if(v>a){a=v;if(a>=bt)break}}
if(d>0&&!any)return (s.t==='b'||inCheck(s,s.t))?-100000-d:0;
return a}
function best(s,depth,noise){var L=order(s,legal(s)),bm=null,bv=-1e12;
for(var i=0;i<L.length;i++){var v=-neg(apply(s,L[i]),depth-1,-1e9,1e9)+(noise?Math.random()*noise:0);if(v>bv){bv=v;bm=L[i]}}
return bm}
/* RUST-MX: tìm nước đi bằng WebAssembly (rust/mixed.rs); chưa tải được thì dùng JS */
var RS=null;
try{fetch(new URL('../../wasm/mixed.wasm?v=1',document.currentScript.src)).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(a){return WebAssembly.instantiate(a,{})}).then(function(w){RS=w.instance.exports}).catch(function(){})}catch(e){}
function put(b){new Uint8Array(RS.memory.buffer,RS.board_ptr(),b.length).set(b.map(function(p){return p?p.charCodeAt(0):0}))}
function seed(){return (Math.random()*4294967296)>>>0}
function bestFast(s,depth,noise){
var g=geo(s);
if(RS&&g.N<=240){
put(s.b);var c=s.c||'';
var v=RS.best_move(g.W,g.H,g.sq?1:0,s.t==='w'?1:0,(c.indexOf('K')>=0?1:0)|(c.indexOf('Q')>=0?2:0),s.h||0,depth,+noise||0,seed());
if(v===-1)return null;
if(v>=0){var m={f:v&255,t:(v>>8)&255},p=(v>>16)&15;if(p)m.pr='qrbn'[p-1];
/* bản WebAssembly chưa xét ngòi Pháo sau nhập thành: nước như vậy thì tính lại bằng JS */
if(!(s.b[m.f]==='K'&&Math.abs(m.t-m.f)===2)||legal(s).some(function(x){return x.f===m.f&&x.t===m.t}))return m}
}
return best(s,depth,noise)}
window.__MXE={cl:cl,legal:legal,apply:apply,status:status,inCheck:inCheck,start:start,ser:ser,parse:parse,key:key,best:bestFast,bestJS:best,pseudo:pseudo,
dimOk:dimOk,COLS:COLS,RMIN:RMIN,RMAX:RMAX,DEF:DEF};
/* luật admin */
window.__MXA={
gen:function(s,co,o){o=o||{};return ((o.as&&o.as!=='own')||o.range||o.jump||o.own)?xgen(s,co,o):gen(s,co)},
moves:function(s,co,cfg){var L=this.gen(s,co,cfg);if(!cfg.chk)L=L.filter(function(m){return !inCheck(apply({b:s.b,t:co,c:s.c,h:s.h,d:s.d},m),co)});return L},
apply:function(s,m,cfg){var co=cl(s.b[m.f]),cap=s.b[m.t],ns=apply({b:s.b,t:co,c:s.c,h:s.h,d:s.d},m);
if(cap&&(cap==='t'||cap==='K'))ns.t=cl(cap);else if(cfg&&cfg.again)ns.t=co;return ns}};
})();
