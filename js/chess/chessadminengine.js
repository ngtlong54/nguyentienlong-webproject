/* tách từ index.html, dòng 5357 */
(function(){
var E=window.__CVE;if(!E||window.__CVA)return;
var DN=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
var D8=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
var DR=[[-1,0],[1,0],[0,-1],[0,1]],DX=[[-1,-1],[-1,1],[1,-1],[1,1]];
function ok(r,c){return r>=0&&r<8&&c>=0&&c<8}
function cl(p){return !p?'':(p<'a'?'w':'b')}
function gen(s,co,cfg){
var b=s.b,out=[],op=co==='w'?'b':'w',rg=(cfg.range|0),sq,p,ty,r,c,t,i,rr,cc,n,mx;
function land(t){var q=b[t];if(!q)return 1;if(cl(q)===op)return 2;return cfg.own?3:0}
function pawnAdd(f,t,rw,dbl){
if(rw===(co==='w'?0:7)){['q','r','b','n'].forEach(function(x){out.push({f:f,t:t,pr:x})})}
else out.push(dbl?{f:f,t:t,d:1}:{f:f,t:t});
}
function slide(sq,r,c,D,mx){
for(var j=0;j<D.length;j++){var d=D[j];
for(var n=1;n<=mx;n++){var rr=r+d[0]*n,cc=c+d[1]*n;if(!ok(rr,cc))break;var t=rr*8+cc;
if(land(t))out.push({f:sq,t:t});
if(b[t]&&!cfg.jump)break}}
}
function leap(sq,r,c){
for(var i=0;i<8;i++){var rr=r+DN[i][0],cc=c+DN[i][1];if(ok(rr,cc)&&land(rr*8+cc))out.push({f:sq,t:rr*8+cc})}
}
for(sq=0;sq<64;sq++){
p=b[sq];if(!p||cl(p)!==co)continue;
ty=(cfg.as&&cfg.as!=='own')?cfg.as:p.toUpperCase();r=sq>>3;c=sq&7;
if(ty==='F'){for(t=0;t<64;t++)if(t!==sq&&land(t))out.push({f:sq,t:t})}
else if(ty==='P'){
var dir=co==='w'?-1:1,st=co==='w'?6:1;mx=rg||(r===st?2:1);
for(n=1;n<=mx;n++){rr=r+dir*n;if(!ok(rr,c))break;t=rr*8+c;
if(b[t]){if(cfg.jump)continue;break}
pawnAdd(sq,t,rr,n===2&&!rg&&r===st)}
for(i=-1;i<=1;i+=2){cc=c+i;rr=r+dir;if(!ok(rr,cc))continue;t=rr*8+cc;if(b[t]&&land(t)>=2)pawnAdd(sq,t,rr,0)}
}
else if(ty==='N')leap(sq,r,c);
else if(ty==='A'){slide(sq,r,c,D8,rg||7);leap(sq,r,c)}
else if(ty==='K')slide(sq,r,c,D8,rg||1);
else if(ty==='Q')slide(sq,r,c,D8,rg||7);
else if(ty==='R')slide(sq,r,c,DR,rg||7);
else if(ty==='B')slide(sq,r,c,DX,rg||7);
else if(E.xq&&E.xq(b,sq,ty,co,r,c,out)){}
}
return out;
}
function moves(s,co,cfg){
var s2={b:s.b,t:co,c:s.c,ep:s.ep,h:s.h},nat=(!cfg.as||cfg.as==='own')&&!cfg.range&&!cfg.jump,out;
if(nat){
out=E.pseudo(s2);
if(cfg.own)gen(s2,co,cfg).forEach(function(m){if(cl(s.b[m.t])===co)out.push(m)});
}else out=gen(s2,co,cfg);
if(!cfg.chk)out=out.filter(function(m){return !E.inCheck(E.apply(s2,m),co)});
return out;
}
function apply(s,m,cfg){
var p=s.b[m.f],co=cl(p),cap=s.b[m.t];
var ns=E.apply({b:s.b,t:co,c:s.c,ep:s.ep,h:s.h},m);
if(cap&&cap.toLowerCase()==='k')ns.t=cl(cap);
else if(cfg&&cfg.again)ns.t=co;
return ns;
}
window.__CVA={gen:gen,moves:moves,apply:apply};
})();
