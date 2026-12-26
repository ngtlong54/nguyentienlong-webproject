/* tách từ index.html, dòng 5285 */
(function(){
if(window.__CVE)return;
var DN=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]],DK=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
var DR=[[-1,0],[1,0],[0,-1],[0,1]],DB=[[-1,-1],[-1,1],[1,-1],[1,1]];
var V={P:100,N:320,B:330,R:500,Q:900,K:0};V.T=0;V.D=120;V.E=150;V.H=300;V.X=500;V.C=400;V.S=80;
function cl(p){return !p?'':(p<'a'?'w':'b')}
function ok(r,c){return r>=0&&r<8&&c>=0&&c<8}
function att(b,sq,by){
if(window.__FREE&&window.__FREE.attacks('cv',b,sq,by))return true;
var r=sq>>3,c=sq&7,w=by==='w',i,d,rr,cc,p,pr=r+(w?1:-1);
for(i=-1;i<=1;i+=2){cc=c+i;if(ok(pr,cc)&&b[pr*8+cc]===(w?'P':'p'))return true}
for(i=0;i<8;i++){d=DN[i];rr=r+d[0];cc=c+d[1];if(ok(rr,cc)&&b[rr*8+cc]===(w?'N':'n'))return true}
for(i=0;i<8;i++){d=DK[i];rr=r+d[0];cc=c+d[1];if(ok(rr,cc)&&b[rr*8+cc]===(w?'K':'k'))return true}
for(i=0;i<4;i++){d=DR[i];rr=r+d[0];cc=c+d[1];while(ok(rr,cc)){p=b[rr*8+cc];if(p){if(p===(w?'R':'r')||p===(w?'Q':'q'))return true;break}rr+=d[0];cc+=d[1]}}
for(i=0;i<4;i++){d=DB[i];rr=r+d[0];cc=c+d[1];while(ok(rr,cc)){p=b[rr*8+cc];if(p){if(p===(w?'B':'b')||p===(w?'Q':'q'))return true;break}rr+=d[0];cc+=d[1]}}
return false;
}
function inCheck(s,co){var k=s.b.indexOf(co==='w'?'K':'k');return k>=0&&att(s.b,k,co==='w'?'b':'w')}
function xq(b,sq,u,co,r,c,out){
var w=co==='w',i,d,rr,cc,t,n,seen;
function can(t){return cl(b[t])!==co}
function push(t){out.push({f:sq,t:t})}
if(u==='X'){
for(i=0;i<4;i++){d=DR[i];rr=r+d[0];cc=c+d[1];
while(ok(rr,cc)){t=rr*8+cc;if(b[t]){if(can(t))push(t);break}push(t);rr+=d[0];cc+=d[1]}}
}else if(u==='T'){
for(i=0;i<4;i++){d=DR[i];rr=r+d[0];cc=c+d[1];if(ok(rr,cc)&&can(rr*8+cc))push(rr*8+cc)}
}else if(u==='D'){
for(i=0;i<4;i++){d=DB[i];rr=r+d[0];cc=c+d[1];if(ok(rr,cc)&&can(rr*8+cc))push(rr*8+cc)}
}else if(u==='E'){
for(i=0;i<4;i++){d=DB[i];
if(ok(r+d[0],c+d[1])&&!b[(r+d[0])*8+c+d[1]]){rr=r+2*d[0];cc=c+2*d[1];if(ok(rr,cc)&&can(rr*8+cc))push(rr*8+cc)}}
}else if(u==='H'){
for(i=0;i<4;i++){d=DR[i];rr=r+d[0];cc=c+d[1];
if(!ok(rr,cc)||b[rr*8+cc])continue;
var L=d[0]?[[2*d[0],-1],[2*d[0],1]]:[[-1,2*d[1]],[1,2*d[1]]];
for(n=0;n<2;n++){var r2=r+L[n][0],c2=c+L[n][1];if(ok(r2,c2)&&can(r2*8+c2))push(r2*8+c2)}}
}else if(u==='C'){
for(i=0;i<4;i++){d=DR[i];rr=r+d[0];cc=c+d[1];seen=false;
while(ok(rr,cc)){t=rr*8+cc;
if(!seen){if(!b[t])push(t);else seen=true}
else if(b[t]){if(can(t))push(t);break}
rr+=d[0];cc+=d[1]}}
}else if(u==='S'){
var f=w?-1:1,cross=w?r<=3:r>=4;
if(ok(r+f,c)&&can((r+f)*8+c))push((r+f)*8+c);
if(cross)for(i=-1;i<=1;i+=2)if(ok(r,c+i)&&can(r*8+c+i))push(r*8+c+i);
}else return false;
return true;
}
function pseudo(s){
var b=s.b,co=s.t,w=co==='w',op=w?'b':'w',out=[],sq,p,u,r,c,i,j,d,rr,cc,t,D;
function addP(f,to,lr){if((to>>3)===lr){'qrbn'.split('').forEach(function(x){out.push({f:f,t:to,pr:x})})}else out.push({f:f,t:to})}
for(sq=0;sq<64;sq++){
p=b[sq];if(!p||cl(p)!==co)continue;u=p.toUpperCase();r=sq>>3;c=sq&7;if(xq(b,sq,u,co,r,c,out))continue;
if(u==='P'){
var dir=w?-1:1,st=w?6:1,lr=w?0:7;rr=r+dir;
if(ok(rr,c)&&!b[rr*8+c]){addP(sq,rr*8+c,lr);if(r===st&&!b[(r+2*dir)*8+c])out.push({f:sq,t:(r+2*dir)*8+c,d:1})}
for(i=-1;i<=1;i+=2){cc=c+i;if(!ok(rr,cc))continue;t=rr*8+cc;if(b[t]&&cl(b[t])===op)addP(sq,t,lr);else if(t===s.ep)out.push({f:sq,t:t,e:1})}
}else if(u==='N'||u==='K'){
D=u==='N'?DN:DK;
for(i=0;i<8;i++){d=D[i];rr=r+d[0];cc=c+d[1];if(ok(rr,cc)){t=rr*8+cc;if(cl(b[t])!==co)out.push({f:sq,t:t})}}
if(u==='K'){
var k0=w?60:4,cs=s.c||'';
if(sq===k0&&!att(b,k0,op)){
if(cs.indexOf(w?'K':'k')>=0&&!b[k0+1]&&!b[k0+2]&&b[k0+3]===(w?'R':'r')&&!att(b,k0+1,op)&&!att(b,k0+2,op))out.push({f:k0,t:k0+2,k:1});
if(cs.indexOf(w?'Q':'q')>=0&&!b[k0-1]&&!b[k0-2]&&!b[k0-3]&&b[k0-4]===(w?'R':'r')&&!att(b,k0-1,op)&&!att(b,k0-2,op))out.push({f:k0,t:k0-2,k:2});
}
}
}else{
D=u==='R'?DR:u==='B'?DB:DR.concat(DB);
for(j=0;j<D.length;j++){d=D[j];rr=r+d[0];cc=c+d[1];
while(ok(rr,cc)){t=rr*8+cc;if(b[t]){if(cl(b[t])===op)out.push({f:sq,t:t});break}out.push({f:sq,t:t});rr+=d[0];cc+=d[1]}}
}
}
if(window.__FREE)window.__FREE.addMoves('cv',s,out);
return out;
}
function apply(s,m){
var b=s.b.slice(),p=b[m.f],cap=b[m.t],w=s.t==='w',c=s.c||'';
b[m.t]=m.pr?(w?m.pr.toUpperCase():m.pr):p;b[m.f]='';
if(m.e){b[m.t+(w?8:-8)]='';cap='p'}
if(m.k===1){b[m.t-1]=b[m.t+1];b[m.t+1]=''}
if(m.k===2){b[m.t+1]=b[m.t-2];b[m.t-2]=''}
if(p==='K')c=c.replace(/[KQ]/g,'');if(p==='k')c=c.replace(/[kq]/g,'');
if(m.f===63||m.t===63)c=c.replace('K','');if(m.f===56||m.t===56)c=c.replace('Q','');
if(m.f===7||m.t===7)c=c.replace('k','');if(m.f===0||m.t===0)c=c.replace('q','');
return {b:b,t:w?'b':'w',c:c,ep:m.d?(m.f+m.t)/2:-1,h:(p==='P'||p==='p'||cap)?0:(s.h||0)+1};
}
function legal(s){return pseudo(s).filter(function(m){return !inCheck(apply(s,m),s.t)})}
function insuff(b){var n=[],i;for(i=0;i<64;i++)if(b[i]&&b[i]!=='K'&&b[i]!=='k')n.push(b[i].toUpperCase());return !n.length||(n.length===1&&(n[0]==='B'||n[0]==='N'))}
function status(s){
if(!legal(s).length)return inCheck(s,s.t)?'mate':'stale';
if(s.h>=100)return 'fifty';
if(insuff(s.b))return 'ins';
return '';
}
function start(){return parse('rnbqkbnrpppppppp'+new Array(33).join('.')+'PPPPPPPPRNBQKBNR|w|KQkq|-1|0')}
function ser(s){return s.b.map(function(x){return x||'.'}).join('')+'|'+s.t+'|'+(s.c||'-')+'|'+s.ep+'|'+(s.h||0)}
function parse(f){var a=String(f||'').split('|');if(a[0].length!==64)return start();
return {b:a[0].split('').map(function(x){return x==='.'?'':x}),t:a[1]==='b'?'b':'w',c:a[2]==='-'?'':(a[2]||''),ep:+a[3]>=0?+a[3]:-1,h:+a[4]||0}}
function key(s){var f=ser(s);return f.slice(0,f.lastIndexOf('|'))}
function ev(b){
var s=0,i,p,u,v,r,c,w,cen,adv;
for(i=0;i<64;i++){p=b[i];if(!p)continue;u=p.toUpperCase();w=p===u;r=i>>3;c=i&7;v=V[u];
cen=(3.5-Math.abs(c-3.5))+(3.5-Math.abs(r-3.5));
if(u==='P'){adv=w?6-r:r-1;v+=adv*7+(c>=2&&c<=5?adv*3:0)}
else if(u==='N'||u==='B')v+=cen*7;
else if(u==='Q')v+=cen*2;
else if(u==='K')v+=((w?r===7:r===0)?14:0)-cen*3;
s+=w?v:-v}
return s;
}
function order(s,L){L.forEach(function(m){var t=s.b[m.t];m.o=(t?V[t.toUpperCase()]*10-V[s.b[m.f].toUpperCase()]/10:0)+(m.pr==='q'?8000:0)+(m.e?900:0)});return L.sort(function(a,b){return b.o-a.o})}
function qs(s,a,bt,d){
var sp=(s.t==='w'?1:-1)*ev(s.b);if(sp>=bt)return sp;if(sp>a)a=sp;if(d<=0)return a;
var L=order(s,pseudo(s).filter(function(m){return s.b[m.t]||m.e||m.pr}));
for(var i=0;i<L.length;i++){var n=apply(s,L[i]);if(inCheck(n,s.t))continue;var v=-qs(n,-bt,-a,d-1);if(v>a){a=v;if(a>=bt)break}}
return a;
}
function neg(s,d,a,bt){
if(d<=0)return qs(s,a,bt,4);
var L=legal(s);if(!L.length)return inCheck(s,s.t)?-100000-d:0;
if(s.h>=100)return 0;
order(s,L);
for(var i=0;i<L.length;i++){var v=-neg(apply(s,L[i]),d-1,-bt,-a);if(v>a){a=v;if(a>=bt)break}}
return a;
}
function best(s,depth,noise){
var L=order(s,legal(s)),bm=null,bv=-1e12;
for(var i=0;i<L.length;i++){var v=-neg(apply(s,L[i]),depth-1,-1e9,1e9)+(noise?Math.random()*noise:0);if(v>bv){bv=v;bm=L[i]}}
return bm;
}
/* RUST-CV: tìm nước đi bằng WebAssembly (rust/chess.rs); chưa tải được hoặc có quân lạ thì dùng JS (luật phá cách đã chạy trong Rust) */
var RS=null;
try{fetch(new URL('../../wasm/chess.wasm?v=3',document.currentScript.src)).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(a){return WebAssembly.instantiate(a,{})}).then(function(w){RS=w.instance.exports}).catch(function(){})}catch(e){}
function put(b){new Uint8Array(RS.memory.buffer,RS.board_ptr(),b.length).set(b.map(function(p){return p?p.charCodeAt(0):0}))}
function ready(){var F=window.__FREE;if(!RS||!RS.set_rules||(F&&!F.mask&&F.active&&F.active('cv')))return false;RS.set_rules(F&&F.mask?F.mask('cv'):0);return true}
function args(s){put(s.b);var c=s.c||'';return [s.t==='w'?1:0,(c.indexOf('K')>=0?1:0)|(c.indexOf('Q')>=0?2:0)|(c.indexOf('k')>=0?4:0)|(c.indexOf('q')>=0?8:0),s.ep>=0?s.ep:-1,s.h||0]}
function decode(v){var m={f:v&255,t:(v>>8)&255},p=(v>>16)&15,k=(v>>22)&3;if(p)m.pr='qrbn'[p-1];if(v&(1<<20))m.d=1;if(v&(1<<21))m.e=1;if(k)m.k=k;return m}
function legalFast(s){
if(ready()){var n=RS.legal_moves.apply(null,args(s));if(n>=0)return Array.from(new Uint32Array(RS.memory.buffer,RS.moves_ptr(),n),decode)}
return legal(s)}
function statusFast(s){
if(ready()){var v=RS.status.apply(null,args(s));if(v>=0)return ['','mate','stale','fifty','ins'][v]}
return status(s)}
function seed(){return (Math.random()*4294967296)>>>0}
function bestFast(s,depth,noise){
if(ready()){
put(s.b);var c=s.c||'',bits=(c.indexOf('K')>=0?1:0)|(c.indexOf('Q')>=0?2:0)|(c.indexOf('k')>=0?4:0)|(c.indexOf('q')>=0?8:0);
var v=RS.best_move(s.t==='w'?1:0,bits,s.ep>=0?s.ep:-1,s.h||0,depth,+noise||0,seed());
if(v===-1)return null;
if(v>=0){return decode(v)}
}
return best(s,depth,noise)}
window.__CVE={xq:xq,cl:cl,legal:legalFast,apply:apply,status:statusFast,inCheck:inCheck,start:start,ser:ser,parse:parse,key:key,best:bestFast,bestJS:best,pseudo:pseudo};
})();
