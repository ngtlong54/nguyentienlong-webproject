/* tách từ index.html, dòng 5484 */
(function(){
if(window.__XQE)return;
var W=9,H=10,N=90;
var DR=[[-1,0],[1,0],[0,-1],[0,1]],DX=[[-1,-1],[-1,1],[1,-1],[1,1]];
var V={T:0,D:200,E:200,H:400,X:900,C:450,S:100,Q:1100,R:900,B:350,N:400,K:350,P:100};
function cl(p){return !p?'':(p<'a'?'w':'b')}
function ok(r,c){return r>=0&&r<H&&c>=0&&c<W}
function pal(r,c,w){return c>=3&&c<=5&&(w?r>=7:r<=2)}
function gen(s,co,o){
o=o||{};var b=s.b,out=[],w=co==='w',sq,p,ty,r,c,i,k,rr,cc,t,n,seen,d,rg=o.range|0,adm=!!(o.as&&o.as!=='own');
function add(rr,cc){if(!ok(rr,cc))return;var t=rr*W+cc;if(t!==sq&&(o.own||cl(b[t])!==co))out.push({f:sq,t:t})}
function line(mx){for(i=0;i<4;i++){d=DR[i];for(n=1;n<=mx;n++){rr=r+d[0]*n;cc=c+d[1]*n;if(!ok(rr,cc))break;add(rr,cc);if(b[rr*W+cc]&&!o.jump)break}}}
function horse(){for(i=0;i<4;i++){d=DR[i];if(!ok(r+d[0],c+d[1])||(b[(r+d[0])*W+c+d[1]]&&!o.jump))continue;
for(k=-1;k<=1;k+=2)add(d[0]?r+2*d[0]:r+k,d[0]?c+k:c+2*d[1])}}
for(sq=0;sq<N;sq++){
p=b[sq];if(!p||cl(p)!==co)continue;ty=adm?o.as:p.toUpperCase();r=Math.floor(sq/W);c=sq%W;
if(ty==='F'){for(t=0;t<N;t++)add(Math.floor(t/W),t%W)}
else if(ty==='X')line(rg||9);
else if(ty==='Q'||ty==='R'||ty==='B'||ty==='K'||ty==='N'||ty==='P'){
if(ty==='R')line(rg||9);
else if(ty==='Q'||ty==='B'||ty==='K'){
var DS=ty==='B'?DX:DX.concat(DR),mxc=rg||(ty==='K'?1:9);
for(i=0;i<DS.length;i++){d=DS[i];for(n=1;n<=mxc;n++){rr=r+d[0]*n;cc=c+d[1]*n;if(!ok(rr,cc))break;add(rr,cc);if(b[rr*W+cc]&&!o.jump)break}}
}else if(ty==='N'){
[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]].forEach(function(q){add(r+q[0],c+q[1])});
}else{
var pf=w?-1:1,hm=w?6:3;
for(n=1;n<=(rg||(r===hm?2:1));n++){rr=r+pf*n;if(!ok(rr,c)||b[rr*W+c])break;add(rr,c)}
for(k=-1;k<=1;k+=2){rr=r+pf;cc=c+k;if(ok(rr,cc)&&b[rr*W+cc])add(rr,cc)}
}
}
else if(ty==='A'){line(rg||9);horse()}
else if(ty==='H')horse();
else if(ty==='C'){
for(i=0;i<4;i++){d=DR[i];seen=false;
for(n=1;n<=(rg||9);n++){rr=r+d[0]*n;cc=c+d[1]*n;if(!ok(rr,cc))break;t=rr*W+cc;
if(o.jump){add(rr,cc);continue}
if(!seen){if(!b[t])add(rr,cc);else seen=true}
else if(b[t]){add(rr,cc);break}}}
}else if(ty==='T'||ty==='D'){
var D=ty==='T'?DR:DX;
for(i=0;i<4;i++)for(n=1;n<=(rg||1);n++){rr=r+D[i][0]*n;cc=c+D[i][1]*n;
if(!ok(rr,cc)||(!adm&&!rg&&!pal(rr,cc,w)))break;add(rr,cc);if(b[rr*W+cc]&&!o.jump)break}
}else if(ty==='E'){
for(i=0;i<4;i++){d=DX[i];rr=r+2*d[0];cc=c+2*d[1];
if(!ok(rr,cc)||(b[(r+d[0])*W+c+d[1]]&&!o.jump))continue;
if(!adm&&(w?rr<5:rr>4))continue;add(rr,cc)}
}else if(ty==='S'){
var f=w?-1:1,over=w?r<=4:r>=5;
for(n=1;n<=(rg||1);n++){if(!ok(r+f*n,c))break;add(r+f*n,c);if(b[(r+f*n)*W+c]&&!o.jump)break}
if(over){add(r,c-1);add(r,c+1)}
}
}
return out;
}
function att(b,sq,by){
if(window.__FREE&&window.__FREE.attacks('xq',b,sq,by))return true;
var L=gen({b:b},by),i;for(i=0;i<L.length;i++)if(L[i].t===sq)return true;
var king=by==='w'?'T':'t';
if((b[sq]||'').toUpperCase()==='T'){for(var d=-1;d<=1;d+=2)for(i=sq+d*W;i>=0&&i<N;i+=d*W)if(b[i]){if(b[i]===king)return true;break}}
return false;
}
function inCheck(s,co){var k=s.b.indexOf(co==='w'?'T':'t');return k>=0&&att(s.b,k,co==='w'?'b':'w')}
function apply(s,m){var b=s.b.slice(),p=b[m.f],cap=b[m.t];if(p==='P'&&m.t<W)p='Q';else if(p==='p'&&m.t>=N-W)p='q';b[m.t]=p;b[m.f]='';
return {b:b,t:s.t==='w'?'b':'w',c:'',ep:-1,h:cap?0:(s.h||0)+1}}
function pseudo(s){var L=gen(s,s.t);if(window.__FREE)window.__FREE.addMoves('xq',s,L);return L}
function legal(s){return pseudo(s).filter(function(m){return !inCheck(apply(s,m),s.t)})}
function status(s){
if(s.b.indexOf(s.t==='w'?'T':'t')<0)return 'mate';
if(!legal(s).length)return 'mate';
if(s.h>=120)return 'fifty';
if(!s.b.some(function(p){return 'XHCSQRBNPK'.indexOf(p.toUpperCase())>=0&&p}))return 'ins';
return '';
}
function parse(f){var a=String(f||'').split('|');if(a[0].length!==N)return start();
return {b:a[0].split('').map(function(x){return x==='.'?'':x}),t:a[1]==='b'?'b':'w',c:'',ep:-1,h:+a[4]||0}}
function ser(s){return s.b.map(function(x){return x||'.'}).join('')+'|'+s.t+'|-|-1|'+(s.h||0)}
function start(){var e='.........';return parse(['xhedtdehx',e,'.c.....c.','s.s.s.s.s',e,e,'S.S.S.S.S','.C.....C.',e,'XHEDTDEHX'].join('')+'|w|-|-1|0')}
function key(s){var f=ser(s);return f.slice(0,f.lastIndexOf('|'))}
function ev(b){var s=0,i,p,u,v,r,c,w,adv;
for(i=0;i<N;i++){p=b[i];if(!p)continue;u=p.toUpperCase();w=p===u;r=Math.floor(i/W);c=i%W;v=V[u]||0;adv=w?9-r:r;
if(u==='S'){if(adv>=5)v+=80+(4-Math.abs(c-4))*10}
else if(u==='H')v+=(4-Math.abs(c-4))*6+Math.min(adv,7)*5;
else if(u==='X')v+=Math.min(adv,8)*4;
else if(u==='C')v+=(c===4?25:0);
s+=w?v:-v}
return s}
function order(s,L){L.forEach(function(m){var t=s.b[m.t];m.o=t?(t.toUpperCase()==='T'?1e6:V[t.toUpperCase()]*10-(V[s.b[m.f].toUpperCase()]||0)/10):0});return L.sort(function(a,b){return b.o-a.o})}
function neg(s,d,a,bt){
var me=s.t==='w'?'T':'t';if(s.b.indexOf(me)<0)return -100000-d;
var sp=(s.t==='w'?1:-1)*ev(s.b),L;
if(d<=0){
if(sp>=bt||d<=-3)return sp;if(sp>a)a=sp;
L=order(s,pseudo(s).filter(function(m){return s.b[m.t]}));
}else L=order(s,pseudo(s));
var any=0;
for(var i=0;i<L.length;i++){var n=apply(s,L[i]);if(inCheck(n,s.t))continue;any=1;var v=-neg(n,d-1,-bt,-a);if(v>a){a=v;if(a>=bt)break}}
if(d>0&&!any)return -100000-d;
return a}
function best(s,depth,noise){
var L=order(s,legal(s)),bm=null,bv=-1e12;
for(var i=0;i<L.length;i++){var v=-neg(apply(s,L[i]),depth-1,-1e9,1e9)+(noise?Math.random()*noise:0);if(v>bv){bv=v;bm=L[i]}}
return bm}
/* RUST-XQ: tìm nước đi bằng WebAssembly (rust/xiangqi.rs). Chưa tải được, hoặc có quân lạ, thì dùng bản JS ở trên. */
var RS=null;
try{fetch(new URL('../../wasm/xiangqi.wasm?v=2',document.currentScript.src)).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(a){return WebAssembly.instantiate(a,{})}).then(function(w){RS=w.instance.exports}).catch(function(){})}catch(e){}
function bestFast(s,depth,noise){
var F=window.__FREE;
if(RS&&RS.set_rules&&!(F&&!F.mask&&F.active&&F.active('xq'))){
RS.set_rules(F&&F.mask?F.mask('xq'):0);
new Uint8Array(RS.memory.buffer,RS.board_ptr(),N).set(s.b.map(function(p){return p?p.charCodeAt(0):0}));
var v=RS.best_move(s.t==='w'?1:0,depth,+noise||0,(Math.random()*4294967296)>>>0);
if(v===-1)return null;
if(v>=0)return {f:v>>8,t:v&255};
}
return best(s,depth,noise)}
window.__XQE={cl:cl,legal:legal,apply:apply,status:status,inCheck:inCheck,start:start,ser:ser,parse:parse,key:key,best:bestFast,bestJS:best,pseudo:pseudo};
window.__XQA={gen:gen,
moves:function(s,co,cfg){var L=gen(s,co,cfg);
if(!cfg.chk)L=L.filter(function(m){return !inCheck(apply({b:s.b,t:co,h:s.h},m),co)});return L},
apply:function(s,m,cfg){var co=cl(s.b[m.f]),cap=s.b[m.t],ns=apply({b:s.b,t:co,h:s.h},m);
if(cap&&cap.toLowerCase()==='t')ns.t=cl(cap);else if(cfg&&cfg.again)ns.t=co;return ns}};
})();
