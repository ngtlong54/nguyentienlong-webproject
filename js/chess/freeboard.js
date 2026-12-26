/* FREEBOARD-v1: xếp bàn cờ tự do (kéo thả) · Fairy-Stockfish cho thế cờ lạ · admin phá luật */
(function(){
'use strict';
if(window.__FREE)return;
var $=function(id){return document.getElementById(id)};
function SFI(){return window.__SFI}
function isAdm(){try{return !!(window.__isAdm&&window.__isAdm())}catch(e){return false}}
/* MODBOARD-v1: Mod có công cụ xếp bàn như admin, chỉ trong ván offline đấu với bot */
function modBot(){try{return !!(window.__isMod&&window.__isMod()&&(!window.__modCan||window.__modCan('board')))&&mode()==='off'&&SFI().G().opp==='ai'}catch(e){return false}}
function canRules(){return isAdm()||modBot()}
function mode(){try{return SFI().M()}catch(e){return ''}}
function kind(){try{return SFI().vk()}catch(e){return 'cv'}}

/* ================= PHÁ LUẬT (chỉ admin, chỉ ván offline) ================= */
var RULES={};
var RL={
cv:[['K','Vua: đi tới 2 ô'],['Q','Hậu: đi thêm như Mã'],['R','Xe: xuyên qua quân'],['B','Tượng: xuyên qua quân'],['N','Mã: nhảy thêm kiểu 3-1'],['P','Tốt: đi / ăn 1 ô mọi hướng']],
xq:[['T','Tướng: ra khỏi cung, đi cả chéo'],['D','Sĩ: ra khỏi cung'],['E','Tượng: qua sông, không bị cản mắt'],['H','Mã: không bị cản chân'],['X','Xe: xuyên qua quân'],['C','Pháo: ăn không cần ngòi, xuyên quân'],['S','Chốt: đi ngang và lùi mọi lúc']]
};
function active(k){
if(mode()!=='off'||kind()!==k||!canRules())return false;
return RL[k].some(function(r){return RULES[r[0]]});
}
var ORT=[[-1,0],[1,0],[0,-1],[0,1]],DIA=[[-1,-1],[-1,1],[1,-1],[1,1]],ALL=ORT.concat(DIA);
var KN=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
var LONG=[[-3,-1],[-3,1],[-1,-3],[-1,3],[1,-3],[1,3],[3,-1],[3,1]];
/* bitmask luật đang phá, gửi cho engine Rust */
function mask(k){return active(k)?RL[k].reduce(function(m,r,i){return m|(RULES[r[0]]?1<<i:0)},0):0}
/* các ô đi THÊM của quân ở ô sq khi luật bị phá */
function extra(k,b,sq){
var p=b[sq],u=p.toUpperCase(),w=p<'a',W=k==='cv'?8:9,H=k==='cv'?8:10,r=Math.floor(sq/W),c=sq%W,out=[];
if(!RULES[u])return out;
function add(y,x){if(y<0||y>=H||x<0||x>=W)return false;var t=y*W+x,q=b[t];if(!q||(q<'a')!==w)out.push(t);return true}
function steps(D,n){D.forEach(function(d){for(var i=1;i<=n;i++){var y=r+d[0]*i,x=c+d[1]*i;if(!add(y,x))break;if(b[y*W+x])break}})}
function through(D){D.forEach(function(d){for(var i=1;i<12;i++)if(!add(r+d[0]*i,c+d[1]*i))break})}
function jump(L){L.forEach(function(d){add(r+d[0],c+d[1])})}
if(k==='cv'){
if(u==='K')steps(ALL,2);
else if(u==='Q')jump(KN);
else if(u==='R')through(ORT);
else if(u==='B')through(DIA);
else if(u==='N')jump(LONG);
else if(u==='P')jump(ALL);
}else{
if(u==='T')jump(ALL);
else if(u==='D')jump(DIA);
else if(u==='E')DIA.forEach(function(d){add(r+2*d[0],c+2*d[1])});
else if(u==='H')jump(KN);
else if(u==='X'||u==='C')through(ORT);
else if(u==='S')jump(ORT);
}
return out;
}
/* engine gọi: thêm nước đi vào danh sách */
function addMoves(k,s,out){
if(!active(k))return out;
var seen={},i,p,f,promo;
out.forEach(function(m){seen[m.f+'-'+m.t]=1});
for(f=0;f<s.b.length;f++){
p=s.b[f];if(!p||((p<'a')?'w':'b')!==s.t)continue;
extra(k,s.b,f).forEach(function(t){
if(seen[f+'-'+t])return;seen[f+'-'+t]=1;
promo=k==='cv'&&((p==='P'&&t<8)||(p==='p'&&t>=56));
if(promo)for(i=0;i<4;i++)out.push({f:f,t:t,pr:'qrbn'.charAt(i)});
else out.push({f:f,t:t});
});
}
return out;
}
function attacks(k,b,sq,by){
if(!active(k))return false;
for(var f=0;f<b.length;f++){var p=b[f];if(p&&((p<'a')?'w':'b')===by&&extra(k,b,f).indexOf(sq)>=0)return true}
return false;
}

/* ================= CHỌN ENGINE ================= */
/* Stockfish 19 tự thoát khi gặp thế cờ ngoài giới hạn -> chỉ gửi khi chắc chắn hợp lệ */
function sf19ok(s){
var n={},x={w:0,b:0},i,p,c,u,E=window.__CVE;
if(!s||!s.b||s.b.length!==64)return false;
for(i=0;i<64;i++){p=s.b[i];if(!p)continue;
if('PNBRQKpnbrqk'.indexOf(p)<0)return false;
if((p==='P'||p==='p')&&(i<8||i>55))return false;
n[p]=(n[p]||0)+1}
if(n.K!==1||n.k!==1)return false;
for(c in x){var g=function(q){return n[c==='w'?q:q.toLowerCase()]||0};
u=g('P')+Math.max(0,g('Q')-1)+Math.max(0,g('R')-2)+Math.max(0,g('B')-2)+Math.max(0,g('N')-2);
if(g('P')>8||u>8)return false}
if(E.inCheck(s,s.t==='w'?'b':'w'))return false;
return E.pseudo(s).length<=250;
}
/* Fairy-Stockfish dễ tính hơn: nhận quá nhiều / quá ít quân, nhiều vua... nhưng không biết quân cờ tướng trên bàn cờ vua */
function fairyChess(s){
if(!s||!s.b||s.b.length!==64)return false;
return s.b.every(function(p){return !p||'PNBRQKpnbrqk'.indexOf(p)>=0})&&window.__CVE.pseudo(s).length<=500;
}
function fairyXq(s){
var T=0,t=0,i,p,r,c;
if(!s||!s.b||s.b.length!==90)return false;
for(i=0;i<90;i++){p=s.b[i];if(!p)continue;
if('TDEHXCStdehxcs'.indexOf(p)<0)return false;
if(p==='T'||p==='t'){r=Math.floor(i/9);c=i%9;
if(c<3||c>5||(p==='T'?r<7:r>2))return false;
if(p==='T')T++;else t++}}
return T===1&&t===1&&!window.__XQE.inCheck(s,s.t==='w'?'b':'w');
}
function chessFen(s){
var rows=[],r,c,e,t,p;
for(r=0;r<8;r++){e=0;t='';for(c=0;c<8;c++){p=s.b[r*8+c];if(!p)e++;else{if(e){t+=e;e=0}t+=p}}if(e)t+=e;rows.push(t)}
return rows.join('/')+' '+s.t+' - - 0 1';
}
/* gọi từ analyze() của Stockfish. true = đã xử lý ở đây */
function chess(s,o,res,fallback){
var broken=active('cv');
if(!broken&&sf19ok(s))return false;
function fb(){var r=fallback(s);if(r)r.fb=1;res(r)}
var E=window.__CVE;
if(!broken&&fairyChess(s)&&window.__XF&&window.__XF.raw){
if(!E.legal(s).length){res({lines:[],best:null,cp:E.inCheck(s,s.t)?-10000:0,mate:null,terminal:true});return true}
window.__XF.raw(chessFen(s),'chess',o).then(function(r){if(r&&r.best)res(r);else fb()},fb);
}else fb();
return true;
}

/* ================= FEN ================= */
var XQ2F={T:'K',D:'A',E:'B',H:'N',X:'R',C:'C',S:'P'},F2XQ={K:'T',A:'D',B:'E',E:'E',N:'H',H:'H',R:'X',C:'C',P:'S'};
function toFen(k,s){
var W=k==='cv'?8:9,H=s.b.length/W,rows=[],r,c,e,t,p,u;
for(r=0;r<H;r++){e=0;t='';for(c=0;c<W;c++){p=s.b[r*W+c];if(!p)e++;else{if(e){t+=e;e=0}
if(k==='xq'){u=XQ2F[p.toUpperCase()]||'?';p=p<'a'?u:u.toLowerCase()}t+=p}}if(e)t+=e;rows.push(t)}
return rows.join('/')+' '+s.t;
}
function fromFen(k,txt){
var f=String(txt||'').trim().split(/\s+/),rows=(f[0]||'').split('/'),W=k==='cv'?8:9,H=k==='cv'?8:10,b=[],r,i,ch,n,u;
if(rows.length!==H)return {err:'FEN phải có '+H+' hàng, cách nhau bằng /'};
for(r=0;r<H;r++){n=b.length;
for(i=0;i<rows[r].length;i++){ch=rows[r].charAt(i);
if(/[1-9]/.test(ch)){for(u=0;u<+ch;u++)b.push('');continue}
if(k==='cv'){if('PNBRQKpnbrqkTDEHXCStdehxcs'.indexOf(ch)<0)return {err:'Ký tự lạ: '+ch}}
else{u=F2XQ[ch.toUpperCase()];if(!u)return {err:'Ký tự lạ: '+ch};ch=ch<'a'?u:u.toLowerCase()}
b.push(ch)}
if(b.length-n!==W)return {err:'Hàng '+(r+1)+' không đủ '+W+' ô'}}
return {b:b,t:/^b$/i.test(f[1]||'')?'b':'w'};
}

/* ================= GIAO DIỆN XẾP BÀN ================= */
var editing=false,tool=null,drag=null,shown='';
function available(){var m=mode(),k=kind();return k!=='mx'&&(m==='off'||((m==='on'||m==='spec')&&isAdm()))}
function change(fn){
var tries=0;(function go(){
var ok=false;try{ok=SFI().freeSet(fn)}catch(e){console.warn('[FREE]',e)}
if(!ok&&tries++<30)setTimeout(go,60);else setTimeout(status,0);
})();
}
function status(){
var el=$('fbSt');if(!el||!editing)return;
var V;try{V=SFI().view()}catch(e){return}
var s=V.s,k=kind(),t='';
if(k==='cv')t=active('cv')?'Đang phá luật: dùng bot nội bộ.':sf19ok(s)?'Stockfish nhận thế cờ này.':fairyChess(s)?'Thế cờ lạ: sẽ dùng Fairy-Stockfish.':'Thế cờ này chỉ bot nội bộ chơi được.';
else t=active('xq')?'Đang phá luật: dùng bot nội bộ.':fairyXq(s)?'Fairy-Stockfish nhận thế cờ này.':'Thế cờ này chỉ bot nội bộ chơi được (mỗi bên cần đúng 1 tướng trong cung, không bị chiếu sai lượt).';
el.textContent=t+' Đến lượt: '+(k==='cv'?(s.t==='w'?'Trắng':'Đen'):(s.t==='w'?'Đỏ':'Đen'))+'.';
}
function img(p){return '<img draggable="false" alt="'+p+'" src="'+window.__cvPURI(p)+'">'}
function palette(){
var list=kind()==='cv'?'KQRBNP':'TDEHXCS';
$('fbPal').innerHTML=[list,list.toLowerCase()].map(function(l){
return '<div class="fbrow">'+l.split('').map(function(p){return '<button type="button" data-p="'+p+'">'+img(p)+'</button>'}).join('')+'</div>'}).join('')+
'<div class="fbrow"><button type="button" data-p="-" class="fbx">Tẩy</button><button type="button" data-p="" class="fbx">Kéo quân</button></div>';
mark();
}
function mark(){var bs=$('fbPal').querySelectorAll('button');for(var i=0;i<bs.length;i++)bs[i].classList.toggle('on',bs[i].getAttribute('data-p')===(tool||''))}
function rulesUI(){
var box=$('fbRules');
if(!canRules()||mode()!=='off'){box.innerHTML='';return}
var L=RL[kind()]||[];
box.innerHTML='<b>Phá luật (cả hai bên, ván offline)</b>'+L.map(function(r){return '<label><input type="checkbox" data-r="'+r[0]+'"'+(RULES[r[0]]?' checked':'')+'> '+r[1]+'</label>'}).join('')+
'<div class="fbrow"><button type="button" class="fbx" data-a="allon">Phá tất cả</button><button type="button" class="fbx" data-a="alloff">Trả về đúng luật</button></div>';
}
function redraw(){try{window.__cvRedraw()}catch(e){}}
function setEditing(v){
editing=v;tool=null;endDrag();
$('fbBox').classList.toggle('on',v);
$('fbToggle').textContent=v?'▶ Xong, chơi tiếp':'✏️ Xếp bàn cờ';
$('cvCv').style.touchAction=v?'none':'';
if(v){palette();rulesUI()}
try{SFI().freeEdit(v)}catch(e){}
status();
}
function sqAt(e){
var cv=$('cvCv'),rc=cv.getBoundingClientRect(),d=window.__cvDim,c=Math.floor((e.clientX-rc.left)*d.c/rc.width),r=Math.floor((e.clientY-rc.top)*d.r/rc.height);
if(c<0||r<0||c>=d.c||r>=d.r)return -1;
if(SFI().view().flip){r=d.r-1-r;c=d.c-1-c}
return r*d.c+c;
}
function startDrag(p,from,e){
var g=document.createElement('img');g.id='fbGhost';g.src=window.__cvPURI(p);document.body.appendChild(g);
drag={p:p,from:from,g:g,x:e.clientX,y:e.clientY};moveGhost(e);
}
function moveGhost(e){if(drag){drag.g.style.left=e.clientX+'px';drag.g.style.top=e.clientY+'px'}}
function endDrag(){if(drag){drag.g.remove();drag=null}}
function onDown(e){
if(!editing||!e.target)return;
var onBoard=e.target===$('cvCv'),pb=e.target.closest&&e.target.closest('#fbPal button[data-p]');
if(onBoard){
e.preventDefault();e.stopPropagation();
var sq=sqAt(e);if(sq<0)return;
if(tool){var t=tool==='-'?'':tool;change(function(ns){ns.b[sq]=t});return}
var p=SFI().view().s.b[sq];if(p)startDrag(p,sq,e);
}else if(pb){
var v=pb.getAttribute('data-p');
if(v&&v!=='-'){e.preventDefault();startDrag(v,-1,e)}
}
}
function onUp(e){
if(!drag)return;
var d=drag,to=sqAt(e),moved=Math.abs(e.clientX-d.x)+Math.abs(e.clientY-d.y)>6;endDrag();
if(d.from<0&&!moved){return}                 /* chạm vào khay = chọn quân (xử lý ở click) */
if(to===d.from)return;
if(d.from<0&&to<0)return;
change(function(ns){if(d.from>=0)ns.b[d.from]='';if(to>=0)ns.b[to]=d.p});
}
function swallow(e){if(editing&&e.target===$('cvCv')){e.preventDefault();e.stopPropagation()}}
function build(){
var at=$('cvPromo'),cv=$('cvCv');
if(!at||!cv||!window.__SFI||!window.__cvPURI){setTimeout(build,150);return}
var st=document.createElement('style');
st.textContent='#cbBox{display:none!important}#fbBar{display:none;margin:8px 0;text-align:left}#fbBar.on{display:block}'+
'#fbBox{display:none;margin-top:8px;padding:10px;border:1px dashed var(--acc);border-radius:12px;background:var(--soft);color:var(--ink);font-size:13px}#fbBox.on{display:block}'+
'.fbrow{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.fbrow button{min-width:42px;height:42px;padding:2px;border-radius:10px;border:1px solid var(--line);background:var(--panel);color:var(--ink);cursor:pointer;touch-action:none}'+
'.fbrow button img{width:36px;height:36px;pointer-events:none}.fbrow button.on{outline:3px solid var(--acc)}.fbrow button.fbx{padding:0 10px;font-weight:700}'+
'#fbBox label{display:flex;gap:8px;align-items:center;margin:4px 0}#fbFen{flex:1 1 200px;min-width:0;padding:6px 8px;border-radius:8px;border:1px solid var(--line);background:var(--panel);color:var(--ink);font:12px ui-monospace,monospace}'+
'#fbGhost{position:fixed;width:52px;height:52px;transform:translate(-50%,-50%);pointer-events:none;z-index:99999}';
document.head.appendChild(st);
var bar=document.createElement('div');bar.id='fbBar';
bar.innerHTML='<button type="button" class="btn alt" id="fbToggle">✏️ Xếp bàn cờ</button><div id="fbBox"><div>Kéo quân từ khay vào bàn, kéo quân trên bàn sang ô khác, kéo ra ngoài để xóa. Hoặc chạm chọn quân rồi chạm ô.</div>'+
'<div id="fbPal"></div><div class="fbrow"><button type="button" class="fbx" data-a="turn">Đổi lượt</button><button type="button" class="fbx" data-a="clear">Xóa hết</button><button type="button" class="fbx" data-a="reset">Bàn ban đầu</button></div>'+
'<div class="fbrow"><input type="text" id="fbFen" placeholder="FEN" spellcheck="false" autocomplete="off"><button type="button" class="fbx" data-a="get">Lấy FEN</button><button type="button" class="fbx" data-a="load">Nạp FEN</button></div>'+
'<div id="fbRules"></div><div id="fbSt"></div></div>';
at.parentNode.insertBefore(bar,at.nextSibling);
['keydown','keyup','keypress'].forEach(function(ev){$('fbFen').addEventListener(ev,function(e){e.stopPropagation()})});
bar.addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('button');if(!b)return;
if(b.id==='fbToggle'){setEditing(!editing);return}
if(b.hasAttribute('data-p')){tool=b.getAttribute('data-p')||null;mark();return}
var a=b.getAttribute('data-a'),k=kind();
if(a==='turn')change(function(ns){ns.t=ns.t==='w'?'b':'w'});
else if(a==='clear')change(function(ns){for(var i=0;i<ns.b.length;i++)ns.b[i]=''});
else if(a==='reset')change(function(ns){var s0=(k==='cv'?window.__CVE:window.__XQE).start();ns.b=s0.b.slice();ns.t=s0.t;ns.c=s0.c});
else if(a==='get')$('fbFen').value=toFen(k,SFI().view().s);
else if(a==='load'){var o=fromFen(k,$('fbFen').value);if(o.err){$('fbSt').textContent=o.err;return}
change(function(ns){ns.b=o.b.slice();ns.t=o.t;ns.c=''})}
else if(a==='allon'||a==='alloff'){(RL[k]||[]).forEach(function(r){RULES[r[0]]=a==='allon'});rulesUI();redraw();status()}
});
bar.addEventListener('change',function(e){var r=e.target.getAttribute&&e.target.getAttribute('data-r');if(r&&canRules()){RULES[r]=e.target.checked;redraw();status()}});
document.addEventListener('pointerdown',onDown,true);
document.addEventListener('pointermove',moveGhost,true);
document.addEventListener('pointerup',onUp,true);
document.addEventListener('pointercancel',endDrag,true);
['mousedown','contextmenu'].forEach(function(ev){document.addEventListener(ev,swallow,true)});
setInterval(function(){
var ok=available(),key=ok?mode()+kind()+isAdm()+modBot():'';
if(!canRules())Object.keys(RULES).forEach(function(r){delete RULES[r]});
if(key!==shown){shown=key;if(editing)setEditing(false)}
/* ván mới / thoát bàn: thoát chế độ xếp */
if(editing&&mode()==='off'){try{if(!SFI().G().editing)setEditing(false)}catch(e){}}
bar.classList.toggle('on',ok&&$('cvUI').classList.contains('on'));
},300);
}
window.__FREE={mask:mask,addMoves:addMoves,attacks:attacks,active:active,sf19ok:sf19ok,fairyXq:fairyXq,fairyChess:fairyChess,chess:chess,toFen:toFen,fromFen:fromFen,rules:RULES};
build();
})();
