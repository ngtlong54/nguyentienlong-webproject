/* Cờ Tướng × Cờ Vua: bàn 9x10. Trắng = cờ vua (đi trước), Đen = cờ tướng */
(function(){
if(window.__MXE||!window.__XQE)return;
var X=window.__XQE,XA=window.__XQA,W=9,H=10,N=90;
var D4=[[-1,0],[1,0],[0,-1],[0,1]],DG=[[-1,-1],[-1,1],[1,-1],[1,1]],D8=D4.concat(DG);
var KN=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
var V={T:0,D:200,E:200,H:400,X:900,C:450,S:100,K:0,Q:900,R:500,B:330,N:320,P:100};
var cl=X.cl;
function ok(r,c){return r>=0&&r<H&&c>=0&&c<W}
function chess(s,out){
var b=s.b;
for(var f=0;f<N;f++){
var p=b[f];if(!p||'KQRBNP'.indexOf(p)<0)continue;
var r=Math.floor(f/W),c=f%W;
var add=function(t){if(p==='P'&&t<W)'qrbn'.split('').forEach(function(x){out.push({f:f,t:t,pr:x})});else out.push({f:f,t:t})};
var step=function(L,max){L.forEach(function(d){for(var n=1;n<=max;n++){var y=r+d[0]*n,x=c+d[1]*n;if(!ok(y,x))break;var t=y*W+x;if(cl(b[t])!=='w')add(t);if(b[t])break}})};
if(p==='R')step(D4,9);else if(p==='B')step(DG,9);else if(p==='Q')step(D8,9);else if(p==='K')step(D8,1);else if(p==='N')step(KN,1);
else if(r>0){
if(!b[f-W]){add(f-W);if(r===8&&!b[f-2*W])add(f-2*W)}
[-1,1].forEach(function(k){if(ok(r-1,c+k)&&cl(b[f-W+k])==='b')add(f-W+k)})}
}}
function gen(s,co){
if(co==='b')return XA.gen(s,'b',{});
var out=[];chess(s,out);return out}
function att(b,sq,by){return gen({b:b},by).some(function(m){return m.t===sq})}
function inCheck(s,co){var k=s.b.indexOf(co==='w'?'K':'t');return k>=0&&att(s.b,k,co==='w'?'b':'w')}
function rights(b,c){var o='';if(b[85]==='K'){if(c.indexOf('K')>=0&&b[88]==='R')o+='K';if(c.indexOf('Q')>=0&&b[81]==='R')o+='Q'}return o}
/* Ô: hàng*9+cột. Vua e1 = 85, Xe a1 = 81, Xe h1 = 88 */
function apply(s,m){
var b=s.b.slice(),p=b[m.f],cap=b[m.t];
if(p==='P'&&m.t<W)p=(m.pr||'q').toUpperCase();
b[m.t]=p;b[m.f]='';
if(p==='K'&&m.f===85&&m.t===87){b[86]=b[88];b[88]=''}
if(p==='K'&&m.f===85&&m.t===83){b[84]=b[81];b[81]=''}
return {b:b,t:s.t==='w'?'b':'w',c:rights(b,s.c||''),ep:-1,h:(cap||s.b[m.f]==='P')?0:(s.h||0)+1}}
function castles(s,out){
var b=s.b,c=s.c||'';
if(s.t!=='w'||b[85]!=='K'||!c||att(b,85,'b'))return;
function safe(t){var n=b.slice();n[85]='';n[t]='K';return !att(n,t,'b')}
if(c.indexOf('K')>=0&&b[88]==='R'&&!b[86]&&!b[87]&&safe(86)&&safe(87))out.push({f:85,t:87});
if(c.indexOf('Q')>=0&&b[81]==='R'&&!b[82]&&!b[83]&&!b[84]&&safe(84)&&safe(83))out.push({f:85,t:83})}
function pseudo(s){return gen(s,s.t)}
function legal(s){var L=pseudo(s).filter(function(m){return !inCheck(apply(s,m),s.t)});castles(s,L);return L}
function status(s){
if(s.b.indexOf(s.t==='w'?'K':'t')<0)return 'mate';
if(!legal(s).length)return (s.t==='b'||inCheck(s,s.t))?'mate':'stale';
if(s.h>=120)return 'fifty';
if(!s.b.some(function(p){return p&&'XHCSQRBNP'.indexOf(p.toUpperCase())>=0}))return 'ins';
return ''}
function ser(s){return s.b.map(function(x){return x||'.'}).join('')+'|'+s.t+'|'+(s.c||'-')+'|-1|'+(s.h||0)}
function parse(f){var a=String(f||'').split('|');if(a[0].length!==N)return start();
return {b:a[0].split('').map(function(x){return x==='.'?'':x}),t:a[1]==='b'?'b':'w',c:a[2]==='-'?'':(a[2]||''),ep:-1,h:+a[4]||0}}
function start(){var e='.........';return parse(['xhedtdehx',e,'.c.....c.','s.s.s.s.s',e,e,e,e,'PPPPPPPP.','RNBQKBNR.'].join('')+'|w|KQ|-1|0')}
function key(s){var f=ser(s);return f.slice(0,f.lastIndexOf('|'))}
function ev(b){var s=0;for(var i=0;i<N;i++){var p=b[i];if(!p)continue;var u=p.toUpperCase(),w=p===u,r=Math.floor(i/W),adv=w?9-r:r;
var v=V[u]+(4-Math.abs(i%W-4))*4;if(u==='P')v+=adv*8;if(u==='S'&&adv>=5)v+=80;s+=w?v:-v}return s}
function order(s,L){L.forEach(function(m){var t=s.b[m.t];m.o=t?(t.toUpperCase()==='T'||t==='K'?1e6:V[t.toUpperCase()]*10-V[s.b[m.f].toUpperCase()]/10):0});return L.sort(function(a,b){return b.o-a.o})}
function neg(s,d,a,bt){
if(s.b.indexOf(s.t==='w'?'K':'t')<0)return -100000-d;
var sp=(s.t==='w'?1:-1)*ev(s.b),L=pseudo(s);
if(d<=0){if(sp>=bt||d<=-2)return sp;if(sp>a)a=sp;L=L.filter(function(m){return s.b[m.t]})}
order(s,L);var any=0;
for(var i=0;i<L.length;i++){var n=apply(s,L[i]);if(inCheck(n,s.t))continue;any=1;var v=-neg(n,d-1,-bt,-a);if(v>a){a=v;if(a>=bt)break}}
if(d>0&&!any)return (s.t==='b'||inCheck(s,s.t))?-100000-d:0;
return a}
function best(s,depth,noise){var L=order(s,legal(s)),bm=null,bv=-1e12;
for(var i=0;i<L.length;i++){var v=-neg(apply(s,L[i]),depth-1,-1e9,1e9)+(noise?Math.random()*noise:0);if(v>bv){bv=v;bm=L[i]}}
return bm}
window.__MXE={cl:cl,legal:legal,apply:apply,status:status,inCheck:inCheck,start:start,ser:ser,parse:parse,key:key,best:best,pseudo:pseudo};
/* luật admin */
window.__MXA={
gen:function(s,co,o){o=o||{};return ((o.as&&o.as!=='own')||o.range||o.jump||o.own)?XA.gen(s,co,o):gen(s,co)},
moves:function(s,co,cfg){var L=this.gen(s,co,cfg);if(!cfg.chk)L=L.filter(function(m){return !inCheck(apply({b:s.b,t:co,c:s.c,h:s.h},m),co)});return L},
apply:function(s,m,cfg){var co=cl(s.b[m.f]),cap=s.b[m.t],ns=apply({b:s.b,t:co,c:s.c,h:s.h},m);
if(cap&&(cap==='t'||cap==='K'))ns.t=cl(cap);else if(cfg&&cfg.again)ns.t=co;return ns}};
})();
