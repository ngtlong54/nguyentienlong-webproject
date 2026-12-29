/* tách từ index.html, dòng 3308 */
(function(){
if(window.__CARO)return;window.__CARO=1;
var $=function(id){return document.getElementById(id)};
var KS='skynohope_caro',KC='skynohope_caro_score';
var S={n:3,opp:'ai',diff:'hard',side:'X'},SC={};
try{var o=JSON.parse(localStorage.getItem(KS)||'{}');if(o.n===15)S.n=15;if(o.opp==='pvp')S.opp='pvp';if(o.diff==='easy')S.diff='easy';if(o.side==='O')S.side='O'}catch(e){}
try{SC=JSON.parse(localStorage.getItem(KC)||'{}')||{}}catch(e){SC={}}
function save(){try{localStorage.setItem(KS,JSON.stringify(S));localStorage.setItem(KC,JSON.stringify(SC))}catch(e){}}
var G={b:[],turn:'X',over:false,draw:false,hist:[],line:null,busy:false,tm:0};
var cv=$('crCv'),cx=cv.getContext('2d'),size=300,dpr=1;
var DIRS=[[0,1],[1,0],[1,1],[1,-1]];
var CX='#ece7da',CO='#c9a54e';
function W(){return S.n===3?3:5}
function isAI(){return (S.opp==='ai'&&G.turn!==S.side)||!!(G.auto&&window.__MODAUTO&&window.__MODAUTO.role())}/*MODAUTO-v1*/
function inb(r,c){return r>=0&&c>=0&&r<S.n&&c<S.n}
function newGame(){
clearTimeout(G.tm);
G.b=[];for(var i=0;i<S.n*S.n;i++)G.b.push(0);
G.turn='X';G.over=false;G.draw=false;G.hist=[];G.line=null;G.busy=false;
paint();
if(isAI())sched();
}
function winAt(i){
var n=S.n,r=(i/n)|0,c=i%n,p=G.b[i];
for(var k=0;k<4;k++){
var d=DIRS[k],cells=[i];
for(var s=1;s>=-1;s-=2){
var rr=r+d[0]*s,cc=c+d[1]*s;
while(inb(rr,cc)&&G.b[rr*n+cc]===p){cells.push(rr*n+cc);rr+=d[0]*s;cc+=d[1]*s}
}
if(cells.length>=W())return cells;
}
return null;
}
function tally(k){var m=SC[S.n]||(SC[S.n]={X:0,O:0,d:0});m[k]=(m[k]||0)+1;save()}
function place(i){
if(G.over||G.b[i])return;
var p=G.turn;G.b[i]=p;G.hist.push(i);window.__tsfx&&window.__tsfx(p==='X'?'placeX':'placeO');
var ln=winAt(i);
if(ln){G.over=true;G.line=ln;tally(p);window.__tsfx&&window.__tsfx(S.opp==='ai'&&p!==S.side?'lose':'win',.22)}
else if(G.hist.length===S.n*S.n){G.over=true;G.draw=true;tally('d');window.__tsfx&&window.__tsfx('draw',.22)}
else G.turn=p==='X'?'O':'X';
paint();
if(!G.over&&isAI())sched();
}
function sched(){
G.busy=true;status();
G.tm=setTimeout(function(){
G.busy=false;
if(G.over||!isAI()){status();return}
place(autoPick());
},380);
}
function w3(b){
var L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
for(var i=0;i<8;i++){var a=L[i][0],c=L[i][1],d=L[i][2];if(b[a]&&b[a]===b[c]&&b[a]===b[d])return b[a]}
return 0;
}
function mm(b,t,me,d){
var w=w3(b);if(w)return w===me?10-d:d-10;
var best=null;
for(var i=0;i<9;i++)if(!b[i]){
b[i]=t;var v=mm(b,t==='X'?'O':'X',me,d+1);b[i]=0;
if(best===null||(t===me?v>best:v<best))best=v;
}
return best===null?0:best;
}
function mv3(){
var b=G.b.slice(),me=G.turn,em=[];
for(var i=0;i<9;i++)if(!b[i])em.push(i);
if(S.diff==='easy'&&Math.random()<.5)return em[Math.floor(Math.random()*em.length)];
var bs=-99,bl=[];
for(var j=0;j<em.length;j++){
var i2=em[j];b[i2]=me;var v=mm(b,me==='X'?'O':'X',me,1);b[i2]=0;
if(v>bs){bs=v;bl=[i2]}else if(v===bs)bl.push(i2);
}
return bl[Math.floor(Math.random()*bl.length)];
}
function ls(r,c,p){
var n=S.n,tot=0;
for(var k=0;k<4;k++){
var d=DIRS[k],cnt=1,open=0;
for(var s=1;s>=-1;s-=2){
var rr=r+d[0]*s,cc=c+d[1]*s;
while(inb(rr,cc)&&G.b[rr*n+cc]===p){cnt++;rr+=d[0]*s;cc+=d[1]*s}
if(inb(rr,cc)&&!G.b[rr*n+cc])open++;
}
if(cnt>=5)return 1e6;
if(cnt===4)tot+=open===2?20000:open===1?2000:0;
else if(cnt===3)tot+=open===2?2000:open===1?200:0;
else if(cnt===2)tot+=open===2?200:open===1?20:0;
else if(open)tot+=2;
}
return tot;
}
/* AI Rust/WASM (rust/caro.rs); chưa tải được thì dùng bản JS bên dưới */
var RS=null;
try{fetch(new URL('../../wasm/caro.wasm?v=rust1',document.currentScript.src)).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(a){return WebAssembly.instantiate(a,{})}).then(function(w){RS=w.instance.exports}).catch(function(){})}catch(e){}
function mvRust(){
new Uint8Array(RS.memory.buffer,RS.board_ptr(),225).set(Array.from({length:225},function(_,i){return G.b[i]==='X'?1:G.b[i]==='O'?2:0}));
return RS.best_move(S.n,G.turn==='X'?1:2,S.diff==='hard'?1:0,(Math.random()*4294967296)>>>0);
}
function mvG(){
if(RS){var m=mvRust();if(m>=0)return m}
var n=S.n,me=G.turn,op=me==='X'?'O':'X';
if(!G.hist.length)return 7*n+7;
var seen={},cand=[];
for(var h=0;h<G.hist.length;h++){
var r0=(G.hist[h]/n)|0,c0=G.hist[h]%n;
for(var dr=-2;dr<=2;dr++)for(var dc=-2;dc<=2;dc++){
var r=r0+dr,c=c0+dc;
if(inb(r,c)&&!G.b[r*n+c]&&!seen[r*n+c]){seen[r*n+c]=1;cand.push(r*n+c)}
}
}
var hard=S.diff==='hard',best=-1,bi=cand[0];
for(var j=0;j<cand.length;j++){
var i=cand[j],rr=(i/n)|0,cc=i%n,a=ls(rr,cc,me),dfn=ls(rr,cc,op),v;
if(a>=1e6)v=1e9;
else v=a+dfn*(hard?1.1:.6)+Math.random()*(hard?3:300);
if(v>best){best=v;bi=i}
}
return bi;
}
function fit(){
var box=$('caroUI');
size=Math.floor(Math.max(220,Math.min(560,window.__fitW(box,box.clientWidth),innerHeight-330)));if(window.matchMedia('(orientation:landscape) and (max-height:620px),(orientation:landscape) and (min-width:900px) and (max-height:1100px)').matches)size=Math.floor(Math.min(680,innerWidth*.5,innerHeight-32));
dpr=Math.min(window.__DPRCAP||2,window.devicePixelRatio||1);
cv.style.width=size+'px';cv.style.height=size+'px';
cv.width=Math.round(size*dpr);cv.height=Math.round(size*dpr);
cx.setTransform(dpr,0,0,dpr,0,0);
}
function paint(){
var n=S.n,cs=size/n,i;
cx.clearRect(0,0,size,size);
cx.fillStyle='#161d2c';cx.fillRect(0,0,size,size);
if(G.line){cx.fillStyle='rgba(201,165,78,.38)';for(i=0;i<G.line.length;i++){var q=G.line[i];cx.fillRect((q%n)*cs,((q/n)|0)*cs,cs,cs)}}
cx.strokeStyle='#3a4560';cx.lineWidth=n===3?3:1;cx.beginPath();
for(i=0;i<=n;i++){cx.moveTo(i*cs,0);cx.lineTo(i*cs,size);cx.moveTo(0,i*cs);cx.lineTo(size,i*cs)}
cx.stroke();
var pad=cs*.24;cx.lineCap='round';cx.lineWidth=Math.max(2,cs*.1);
for(i=0;i<n*n;i++){
var v=G.b[i];if(!v)continue;
var x=(i%n)*cs,y=((i/n)|0)*cs;
if(v==='X'){
cx.strokeStyle=CX;cx.beginPath();
cx.moveTo(x+pad,y+pad);cx.lineTo(x+cs-pad,y+cs-pad);
cx.moveTo(x+cs-pad,y+pad);cx.lineTo(x+pad,y+cs-pad);cx.stroke();
}else{
cx.strokeStyle=CO;cx.beginPath();cx.arc(x+cs/2,y+cs/2,cs/2-pad,0,6.2832);cx.stroke();
}
}
if(G.hist.length&&!G.over){
var l=G.hist[G.hist.length-1];
cx.fillStyle='#7fb69e';cx.beginPath();cx.arc((l%n)*cs+cs*.5,((l/n)|0)*cs+cs*.12,Math.max(2,cs*.07),0,6.2832);cx.fill();
}
status();
}
function who(p){
if(S.opp==='pvp')return p;
return p+(p===S.side?' (bạn)':' (máy)');
}
function status(){
var t;
if(G.over)t=G.draw?'Hòa!':(who(G.hist.length?G.b[G.hist[G.hist.length-1]]:'X')+' thắng!');
else if(G.busy)t='Máy đang nghĩ…';
else t='Lượt: '+who(G.turn);
$('crStatus').textContent=t;
var m=SC[S.n]||{};
$('crScore').textContent='Điểm '+S.n+'×'+S.n+' — X: '+(m.X||0)+' · O: '+(m.O||0)+' · Hòa: '+(m.d||0);
var min=(S.opp==='ai'&&S.side==='O')?1:0;
$('crUndo').disabled=G.over||G.busy||G.hist.length<=min;
}
function undo(){
if(G.busy||G.over)return;
var min=(S.opp==='ai'&&S.side==='O')?1:0;
if(G.hist.length<=min)return;
var m;
do{var i=G.hist.pop();m=G.b[i];G.b[i]=0}
while(S.opp==='ai'&&m!==S.side&&G.hist.length>min);
G.turn=m;paint();
if(isAI())sched();
}
function sync(){
var on=function(sel,attr,val){var bs=document.querySelectorAll(sel+' button');for(var i=0;i<bs.length;i++)bs[i].classList.toggle('on',bs[i].getAttribute(attr)===String(val))};
on('#crMode','data-m',S.n);on('#crOpp','data-o',S.opp);on('#crDiff','data-d',S.diff);on('#crSide','data-s',S.side);
$('crDiff').style.display=$('crSide').style.display=S.opp==='ai'?'flex':'none';
}
function open(){
$('caroUI').classList.add('on');sync();fit();newGame();
}
function close(){clearTimeout(G.tm);G.busy=false;$('caroUI').classList.remove('on')}
$('caroUI').addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('button');if(!b)return;
if(b.dataset.m){S.n=+b.dataset.m}
else if(b.dataset.o){S.opp=b.dataset.o}
else if(b.dataset.d){S.diff=b.dataset.d}
else if(b.dataset.s){S.side=b.dataset.s}
else return;
save();sync();fit();newGame();
});
$('crNew').onclick=newGame;
$('crUndo').onclick=undo;
$('crBack').onclick=function(){
if(G.over)return close();
window.__askLeave(function(){if(!G.over){G.over=true;tally((S.opp==='ai'?S.side:G.turn)==='X'?'O':'X')}close()});
};
cv.addEventListener('pointerdown',function(e){
if(e.button!==undefined&&e.button!==0)return;
if(G.over||G.busy||isAI())return;
var r=cv.getBoundingClientRect(),n=S.n;
var x=Math.floor((e.clientX-r.left)*n/r.width),y=Math.floor((e.clientY-r.top)*n/r.height);
if(x<0||y<0||x>=n||y>=n)return;
place(y*n+x);
});
addEventListener('keydown',function(e){
if(e.code==='Escape'&&$('caroUI').classList.contains('on'))e.stopPropagation()
},true);
addEventListener('resize',function(){if($('caroUI').classList.contains('on')){fit();paint()}});
var anchor=$('gtDesc'),btn=document.createElement('button');
btn.className='btn alt';btn.id='crOpen';btn.type='button';
btn.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke-linecap="round" aria-hidden="true"><path d="M8.5 3v18M15.5 3v18M3 8.5h18M3 15.5h18" stroke="currentColor" stroke-width="1.6" opacity=".55"/><path d="M4.5 4.5l3 3M7.5 4.5l-3 3" stroke="#2563eb" stroke-width="2"/><circle cx="12" cy="12" r="2.2" stroke="#e11d48" stroke-width="2"/></svg><span>Cờ caro</span>';
btn.onclick=open;
if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(btn,anchor.nextSibling);
$('wrap').appendChild($('caroUI'));

/*MODAUTO-v1*/
function autoPick(){
var M=window.__MODAUTO,p=(G.auto&&M&&M.role())?M.rnd(M.get().lv):0;
if(p>0&&Math.random()<p){
var n=S.n,em=[],i;for(i=0;i<n*n;i++)if(!G.b[i])em.push(i);
if(n>3&&G.hist.length){var near=em.filter(function(q){var r=(q/n)|0,c=q%n;return G.hist.some(function(h){return Math.abs(((h/n)|0)-r)<=2&&Math.abs(h%n-c)<=2})});if(near.length)em=near}
if(em.length)return em[Math.floor(Math.random()*em.length)];
}
return S.n===3?mv3():mvG();
}
try{window.__MODAUTO&&window.__MODAUTO.mount({id:'crAutoBox',
host:function(){return $('caroUI')},
show:function(){var u=$('caroUI');return !!u&&u.offsetParent!==null},
isOn:function(){return !!G.auto},
toggle:function(on){G.auto=!!on;if(on&&!G.over&&!G.busy&&isAI())sched();else paint()}})}catch(e){}
})();
