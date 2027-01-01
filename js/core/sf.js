/* tách từ index.html, dòng 10591 */
(function(){
'use strict';
if(window.__SF)return;
var E=window.__CVE;
if(!E)return;
var $=function(id){return document.getElementById(id)};

/* ================= CẤU HÌNH ================= */
var JS_FILE='stockfish-19-lite-single.js',WASM_FILE='stockfish-19-lite-single.wasm';
/* Bản đa luồng: chỉ chạy khi trang đã cô lập (COOP/COEP do sw.js gắn). Lỗi thì quay về bản một luồng. */
var MT_URL=window.crossOriginIsolated&&typeof SharedArrayBuffer!=='undefined'&&document.currentScript?new URL('../../stockfish-19-lite.js',document.currentScript.src).href:'';
/* dùng nửa số nhân để máy không giật: điện thoại tối đa 2 luồng, máy tính tối đa 4 */
var THREADS=Math.max(1,Math.min(/Android|iPhone|iPad|Mobi/i.test(navigator.userAgent)?2:4,Math.floor((navigator.hardwareConcurrency||2)/2)));
/* Thứ tự thử tải engine: cùng thư mục với index.html -> GitHub raw -> jsDelivr */
var BASES=['','https://raw.githubusercontent.com/ngtlong54/nguyentienlong-webproject/main/','https://cdn.jsdelivr.net/gh/ngtlong54/nguyentienlong-webproject@main/'];
var DBURL='https://sky-nohope-default-rtdb.asia-southeast1.firebasedatabase.app',ROOMS='chess_rooms';
/* Muốn dùng ảnh texture riêng (giống chess.com)? điền link ảnh vào đây, ví dụ: {brilliant:'https://.../brilliant.png'} */
var TEX_URL={};
var LEVELS={max:{d:18,skill:20},strong:{d:14,skill:16},mid:{d:8,skill:9},weak:{d:4,skill:2}};

var CLS={
brilliant:{vn:'Thiên tài',sym:'!!',col:'#12a5a8'},
great:{vn:'Rất mạnh, khó tìm',sym:'!',col:'#1f72d0'},
best:{vn:'Tốt nhất',sym:'★',col:'#1e9e3e'},
excellent:{vn:'Rất tốt',sym:'👍',col:'#4fa82e'},
good:{vn:'Tốt',sym:'✓',col:'#5a9e52'},
book:{vn:'Theo lý thuyết',sym:'📖',col:'#8a5a2b'},
forced:{vn:'Bắt buộc',sym:'→',col:'#5f7485'},
tricky:{vn:'Lắt léo',sym:'!?',col:'#8648cf'},
inaccuracy:{vn:'Kém chính xác',sym:'?!',col:'#f2a900'},
mistake:{vn:'Sai lầm',sym:'?',col:'#f07c0a'},
miss:{vn:'Bỏ lỡ cơ hội',sym:'✕',col:'#e0362f'},
blunder:{vn:'Sai lầm nghiêm trọng',sym:'??',col:'#c4161c'}
};
/* huy hiệu kết thúc ván */
var END={mate:{col:'#111111'},resign:{col:'#111111'},win:{col:'#2e9e44'}};
var ORDER=['brilliant','great','best','excellent','good','book','forced','tricky','inaccuracy','mistake','miss','blunder'];
var CODE={brilliant:'B',great:'G',best:'S',excellent:'X',good:'O',book:'K',forced:'F',tricky:'T',inaccuracy:'I',mistake:'M',miss:'Z',blunder:'D'},DECODE={};
ORDER.forEach(function(k){DECODE[CODE[k]]=k});

/* ================= TIỆN ÍCH CỜ ================= */
var FILES='abcdefgh';
function sqName(i){return FILES.charAt(i&7)+(8-(i>>3))}
function sqIdx(n){return (8-(+n.charAt(1)))*8+FILES.indexOf(n.charAt(0))}
function toFen(s){
var rows=[],r,c,e,t,p;
for(r=0;r<8;r++){e=0;t='';for(c=0;c<8;c++){p=s.b[r*8+c];if(!p)e++;else{if(e){t+=e;e=0}t+=p}}if(e)t+=e;rows.push(t)}
var cs='',b=s.b,sc=s.c||'';
if(sc.indexOf('K')>=0&&b[60]==='K'&&b[63]==='R')cs+='K';
if(sc.indexOf('Q')>=0&&b[60]==='K'&&b[56]==='R')cs+='Q';
if(sc.indexOf('k')>=0&&b[4]==='k'&&b[7]==='r')cs+='k';
if(sc.indexOf('q')>=0&&b[4]==='k'&&b[0]==='r')cs+='q';
var ep=(s.ep>=0&&s.ep<64)?sqName(s.ep):'-';
return rows.join('/')+' '+s.t+' '+(cs||'-')+' '+ep+' '+(s.h||0)+' 1';
}
function fenKey(s){return toFen(s).split(' ').slice(0,4).join(' ')}
/*CUSTOMBOARD-v1*/
/* ================= BÀN CỜ CUSTOM: LUẬT NHẬN THẾ CỜ CỦA STOCKFISH 19 =================
   Trả về '' nếu Stockfish nhận thế cờ, ngược lại là lý do. Stockfish gặp thế cờ sai sẽ tự thoát
   (cả engine chết), nên thế cờ sai không bao giờ được gửi đi. */
function sfWhy(s){
var nm={w:'Trắng',b:'Đen'},n={w:{K:0,Q:0,R:0,B:0,N:0,P:0},b:{K:0,Q:0,R:0,B:0,N:0,P:0}},i,p,u,c,x,ex,cc;
if(!s||!s.b||s.b.length!==64)return 'Bàn cờ không đủ 64 ô';
for(i=0;i<64;i++){p=s.b[i];if(!p)continue;
if('PNBRQKpnbrqk'.indexOf(p)<0)return 'Có quân lạ ('+p+') mà Stockfish không biết';
c=p<'a'?'w':'b';u=p.toUpperCase();n[c][u]++;
if(u==='P'&&(i<8||i>55))return 'Có tốt nằm ở hàng 1 hoặc hàng 8'}
if(n.w.K!==1||n.b.K!==1)return 'Mỗi bên phải có đúng 1 vua (hiện Trắng '+n.w.K+', Đen '+n.b.K+')';
for(cc in nm){x=n[cc];ex=Math.max(0,x.Q-1)+Math.max(0,x.R-2)+Math.max(0,x.B-2)+Math.max(0,x.N-2);
if(x.P>8)return nm[cc]+' có '+x.P+' tốt (tối đa 8)';
if(x.P+ex>8)return nm[cc]+': '+x.P+' tốt + '+ex+' quân thừa so với bộ gốc (1 hậu, 2 xe, 2 tượng, 2 mã) = '+(x.P+ex)+' > 8. Stockfish coi quân thừa là do tốt phong cấp mà ra, hãy bỏ bớt '+(x.P+ex-8)+' quân'}
var mv=s.t==='b'?'b':'w',ot=mv==='w'?'b':'w';
if(E.inCheck(s,ot))return 'Vua '+nm[ot]+' đang bị chiếu (hoặc hai vua đứng sát nhau) mà lại tới lượt '+nm[mv]+' đi';
try{if(E.pseudo(s).length>250)return 'Quá nhiều nước đi (>250), Stockfish có thể lỗi'}catch(e){}
return '';
}
function validPos(s){return !sfWhy(s)}
/* engine sập giữa chừng -> tự khởi động lại (tối đa 5 lần liên tiếp), không hỏng cả phiên */
function sfRevive(){EN.rc=(EN.rc||0)+1;if(EN.rc>5)return;setTimeout(function(){if(EN.st==='error'){EN.st='idle';EN.err='';EN.mode=-1;ui()}},1200)}
/* tự đánh: MAX trước, lỗi / chưa tải xong thì lùi về Lite */
function sfBest(s,mt){
var mx=window.__SFMAX?window.__SFMAX.best(s,mt):Promise.resolve(null);
return mx.then(function(u){
if(u)return u;
return analyze(s,{d:20,mt:mt,skill:20,mpv:1,prio:3,nocache:true}).then(function(r){return (r&&r.best&&!r.fb)?r.best:null},function(){return null});
},function(){return null});
}

/* ================= BÀN CỜ CUSTOM: THẾ MẪU · NẠP / LẤY FEN · BÁO STOCKFISH CÓ NHẬN KHÔNG ================= */
var CB_PRE=[
['5 Hậu vs 5 Mã (không tốt)','n1nnkn1n/8/8/8/8/8/8/Q1QQKQ1Q w - - 0 1'],
['5 Hậu + 4 tốt vs 5 Mã + 4 tốt','n1nnkn1n/1pp2pp1/8/8/8/8/1PP2PP1/Q1QQKQ1Q w - - 0 1'],
['Hậu vs Vua (tập chiếu hết)','4k3/8/8/8/8/8/8/3QK3 w - - 0 1'],
['Thế cờ chuẩn','rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1']
];
var cbHold=0;
function cbParse(txt){
txt=String(txt||'').trim().replace(/\s+/g,' ');
if(!txt)return {err:'Chưa nhập FEN'};
var f=txt.split(' '),rows=f[0].split('/'),b=[],r,c,ch,n,cnt;
if(rows.length!==8)return {err:'FEN phải có đúng 8 hàng, cách nhau bằng dấu /'};
for(r=0;r<8;r++){cnt=0;
for(c=0;c<rows[r].length;c++){ch=rows[r].charAt(c);
if(/[1-8]/.test(ch)){for(n=0;n<+ch;n++)b.push('');cnt+=+ch}
else if('PNBRQKpnbrqk'.indexOf(ch)>=0){b.push(ch);cnt++}
else return {err:'Ký tự lạ "'+ch+'" ở hàng '+(r+1)+' (chỉ dùng PNBRQK, pnbrqk và số 1-8)'}}
if(cnt!==8)return {err:'Hàng '+(r+1)+' của FEN không đủ 8 ô'}}
var t=(f[1]||'w').toLowerCase()==='b'?'b':'w',cs=f[2]||'-',e=f[3],s={b:b,t:t,c:'',ep:-1,h:parseInt(f[4],10)||0},q;
['K','Q','k','q'].forEach(function(x){if(cs.indexOf(x)>=0)s.c+=x});
if(!(b[60]==='K'&&b[63]==='R'))s.c=s.c.replace('K','');
if(!(b[60]==='K'&&b[56]==='R'))s.c=s.c.replace('Q','');
if(!(b[4]==='k'&&b[7]==='r'))s.c=s.c.replace('k','');
if(!(b[4]==='k'&&b[0]==='r'))s.c=s.c.replace('q','');
if(e&&/^[a-h][36]$/.test(e)){q=sqIdx(e);
if(t==='w'&&e.charAt(1)==='6'&&b[q+8]==='p'&&!b[q]&&!b[q-8])s.ep=q;
if(t==='b'&&e.charAt(1)==='3'&&b[q-8]==='P'&&!b[q]&&!b[q+8])s.ep=q}
return {s:s};
}
function cbMsg(t,bad){var st=$('cbSt');if(!st)return;st.className=bad?'bad':'ok';st.textContent=t;cbHold=Date.now()+5000}
function cbLoad(txt){
var i=I(),o=cbParse(txt),xq=false;
if(o.err){cbMsg('⚠ '+o.err,1);return}
try{xq=i.XV()}catch(e){}
if(xq){cbMsg('⚠ Chỉ dùng được với cờ vua chuẩn (không phải cờ tướng / cờ lai).',1);return}
if(!i.admSet){cbMsg('⚠ Thiếu hàm nạp thế cờ: hãy áp đủ patch (chessui.js).',1);return}
var s=o.s,note='',oth=s.t==='w'?'b':'w',tries=0;
if(E.inCheck(s,oth)&&!E.inCheck(s,s.t)){s.t=oth;note=' Đã tự đổi lượt vì vua '+(oth==='w'?'Trắng':'Đen')+' đang bị chiếu.'}
(function go(){
var ok=false;
try{ok=i.admSet(function(ns){ns.b=s.b.slice();ns.t=s.t;ns.c=s.c;ns.ep=s.ep;ns.h=s.h})}catch(e){}
if(ok){
try{window.__SF.reset()}catch(e){}
var w=sfWhy(s);
cbMsg((w?'⚠ Đã nạp nhưng Stockfish không nhận: '+w:'✅ Đã nạp. Stockfish nhận thế cờ này.')+note,!!w);
try{window.__cvRedraw&&window.__cvRedraw()}catch(e){}
return}
if(tries++<40)setTimeout(go,60);
else cbMsg('⚠ Không nạp được: cần đăng nhập admin, đang trong ván và bot không đang nghĩ.',1);
})();
}
function cbSync(){
var st=$('cbSt');if(!st||Date.now()<cbHold)return;
var i=I(),V=null,xq=false,fx=$('cbFix'),why,msg,fix=false,o2;
try{xq=i.XV();V=i.view()}catch(e){}
if(xq){st.className='';st.textContent='Chỉ dùng được với cờ vua chuẩn.';if(fx)fx.style.display='none';return}
if(!V||!V.s){st.className='';st.textContent='';if(fx)fx.style.display='none';return}
why=sfWhy(V.s);
if(why){
msg='⚠ Stockfish KHÔNG nhận thế cờ hiện tại: '+why+'. Bot, chấm nước đi và tự đánh sẽ dùng bot nội bộ tới khi sửa xong.';
o2=V.s.t==='w'?'b':'w';
if(E.inCheck(V.s,o2)&&!E.inCheck(V.s,V.s.t)&&!sfWhy({b:V.s.b,t:o2,c:V.s.c,ep:-1,h:V.s.h}))fix=true;
}else if(EN.st==='error')msg='⚠ Thế cờ hợp lệ nhưng engine Stockfish Lite đang lỗi: '+EN.err+((EN.rc||0)<=5?' (đang tự khởi động lại)':'');
else msg='✅ Stockfish nhận thế cờ này: chấm nước đi, bot và tự đánh đều chạy được.';
st.className=(why||EN.st==='error')?'bad':'ok';st.textContent=msg;if(fx)fx.style.display=fix?'':'none';
}
function cbInit(adm){
var css=document.createElement('style');
css.textContent='#cbBox input[type=text]{flex:1 1 200px;min-width:0;padding:6px 8px;border-radius:8px;border:1px solid var(--line);background:var(--panel);color:var(--ink);font:12px/1.3 ui-monospace,Consolas,monospace}#cbBox select{max-width:100%;padding:6px 8px;border-radius:8px;border:1px solid var(--line);background:var(--panel);color:var(--ink);font-size:13px}#cbSt{margin:6px 0 0;font-size:12px;line-height:1.4}#cbSt.ok{color:#5fb878}#cbSt.bad{color:#e0883a}';
document.head.appendChild(css);
var box=el('div','','<b>♟ Bàn cờ custom (Stockfish)</b>'+
'<div class="axrow"><select id="cbPre">'+CB_PRE.map(function(p,k){return '<option value="'+k+'">'+p[0]+'</option>'}).join('')+'</select></div>'+
'<div class="axacts"><button type="button" id="cbPreGo">Nạp thế mẫu</button></div>'+
'<div class="axrow"><input type="text" id="cbFen" placeholder="Dán FEN vào đây rồi bấm Nạp FEN" spellcheck="false" autocomplete="off"></div>'+
'<div class="axacts"><button type="button" id="cbLoad">Nạp FEN</button><button type="button" id="cbGet">Lấy FEN hiện tại</button><button type="button" id="cbFix" style="display:none">🔧 Đổi lượt cho hợp lệ</button></div>'+
'<div id="cbSt"></div>');
box.id='cbBox';adm.appendChild(box);
['keydown','keyup','keypress'].forEach(function(ev){$('cbFen').addEventListener(ev,function(e){e.stopPropagation()})});
box.addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('button');if(!b)return;
var V=null,p;
try{V=I().view()}catch(x){}
if(b.id==='cbPreGo'){p=CB_PRE[+$('cbPre').value];if(p){$('cbFen').value=p[1];cbLoad(p[1])}}
else if(b.id==='cbLoad')cbLoad($('cbFen').value);
else if(b.id==='cbGet'){if(V&&V.s)$('cbFen').value=toFen(V.s)}
else if(b.id==='cbFix'){if(V&&V.s&&I().admEdit)I().admEdit(function(ns){ns.t=ns.t==='w'?'b':'w'});cbHold=0}
});
cbSync();
}

function validPosLegacy(s){
if(!s||!s.b||s.b.length!==64)return false;
var K=0,k=0,i,p;
for(i=0;i<64;i++){p=s.b[i];if(!p)continue;
if('PNBRQKpnbrqk'.indexOf(p)<0)return false;
if(p==='K')K++;else if(p==='k')k++;
if((p==='P'||p==='p')&&(i<8||i>55))return false}
if(K!==1||k!==1)return false;
if(E.inCheck(s,s.t==='w'?'b':'w'))return false;
return true;
}
function uciToMove(s,u){
if(!u||u.length<4)return null;
var f=sqIdx(u.substr(0,2)),t=sqIdx(u.substr(2,2)),pr=u.length>4?u.charAt(4).toLowerCase():'';
if(!(f>=0&&f<64&&t>=0&&t<64))return null;
var L=E.legal(s);
for(var i=0;i<L.length;i++){var m=L[i];if(m.f===f&&m.t===t&&((m.pr||'')===pr))return m}
return null;
}
function moveToUci(m){return sqName(m.f)+sqName(m.t)+(m.pr||'')}
function san(s,m){
var p=s.b[m.f],u=p.toUpperCase(),ns=E.apply(s,m),suf='';
if(E.inCheck(ns,ns.t))suf=E.legal(ns).length?'+':'#';
if(u==='K'&&m.k)return (m.k===1?'O-O':'O-O-O')+suf;
var cap=!!s.b[m.t]||!!m.e,o='';
if(u==='P'){
if(cap)o+=FILES.charAt(m.f&7)+'x';
o+=sqName(m.t);
if(m.pr)o+='='+m.pr.toUpperCase();
return o+suf;
}
o=u;
var oth=E.legal(s).filter(function(x){return x.t===m.t&&x.f!==m.f&&s.b[x.f]===p});
if(oth.length){
var sf=oth.some(function(x){return (x.f&7)===(m.f&7)}),sr=oth.some(function(x){return (x.f>>3)===(m.f>>3)});
if(!sf)o+=FILES.charAt(m.f&7);else if(!sr)o+=(8-(m.f>>3));else o+=sqName(m.f);
}
return o+(cap?'x':'')+sqName(m.t)+suf;
}
var MV={p:1,n:3,b:3,r:5,q:9};
function mat(s,col){var t=0,i,p;for(i=0;i<64;i++){p=s.b[i];if(!p)continue;var v=MV[p.toLowerCase()]||0;t+=((p<'a'?'w':'b')===col)?v:-v}return t}
function wp(cp){cp=Math.max(-1500,Math.min(1500,cp));return 50+50*(2/(1+Math.exp(-0.00368208*cp))-1)}
function cpOf(l){if(!l)return 0;if(l.mate!=null)return (l.mate>0?1:-1)*(10000-Math.min(999,Math.abs(l.mate))*10);return l.cp||0}
function evTxt(cpW,mateW){
if(mateW!=null)return (mateW>0?'+':'-')+'M'+Math.abs(mateW);
var v=cpW/100;return (v>0?'+':'')+v.toFixed(1);
}

/* ================= SÁCH KHAI CUỘC (nhỏ) ================= */
var LINES=[
'e2e4','d2d4','c2c4','g1f3','b1c3','g2g3','f2f4','b2b3',
'e2e4 e7e5 g1f3 b8c6','e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7 f1e1 b7b5 a4b3 d7d6 c2c3 e8g8',
'e2e4 e7e5 g1f3 b8c6 f1b5 g8f6 e1g1 f6e4 d2d4 e4d6 b5c6 d7c6 d4e5 d6f5 d1d8 e8d8',
'e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d3','e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 d2d4 e5d4 e1g1 f6e4',
'e2e4 e7e5 g1f3 b8c6 d2d4 e5d4 f3d4 g8f6 d4c6 b7c6 e4e5 d8e7',
'e2e4 e7e5 g1f3 b8c6 b1c3 g8f6 f1b5 f8b4 e1g1 e8g8 d2d3 d7d6',
'e2e4 e7e5 g1f3 g8f6 f3e5 d7d6 e5f3 f6e4 d2d4 d6d5',
'e2e4 e7e5 b1c3 g8f6 f1c4 f6e4 c3e4 d7d5 c4d3 d5e4 d3e4',
'e2e4 e7e5 f2f4 e5f4 g1f3 g7g5 h2h4 g5g4 f3e5',
'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 a7a6',
'e2e4 c7c5 g1f3 b8c6 d2d4 c5d4 f3d4 g8f6 b1c3 e7e5 d4b5 d7d6',
'e2e4 c7c5 g1f3 e7e6 d2d4 c5d4 f3d4 a7a6','e2e4 c7c5 b1c3 b8c6 g2g3 g7g6 f1g2 f8g7',
'e2e4 e7e6 d2d4 d7d5 b1c3 g8f6 c1g5 f8e7 e4e5 f6d7','e2e4 e7e6 d2d4 d7d5 e4e5 c7c5 c2c3 b8c6 g1f3 d8b6',
'e2e4 c7c6 d2d4 d7d5 b1c3 d5e4 c3e4 c8f5 e4g3 f5g6','e2e4 c7c6 d2d4 d7d5 e4e5 c8f5 g1f3 e7e6 f1e2 c6c5',
'e2e4 d7d5 e4d5 d8d5 b1c3 d5a5 d2d4 g8f6','e2e4 d7d6 d2d4 g8f6 b1c3 g7g6 f2f4 f8g7 g1f3','e2e4 g7g6 d2d4 f8g7 b1c3 d7d6',
'd2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 f8e7 e2e3 e8g8 g1f3','d2d4 d7d5 c2c4 d5c4 g1f3 g8f6 e2e3 e7e6 f1c4 c7c5',
'd2d4 d7d5 c2c4 c7c6 g1f3 g8f6 b1c3 e7e6 e2e3 b8d7','d2d4 d7d5 g1f3 g8f6 c1f4 e7e6 e2e3 f8d6 f4g3',
'd2d4 g8f6 c2c4 e7e6 b1c3 f8b4 e2e3 e8g8 f1d3 d7d5','d2d4 g8f6 c2c4 g7g6 b1c3 f8g7 e2e4 d7d6 g1f3 e8g8 f1e2',
'd2d4 g8f6 c2c4 g7g6 b1c3 d7d5 c4d5 f6d5 e2e4 d5c3 b2c3 f8g7','d2d4 g8f6 c2c4 e7e6 g1f3 b7b6 g2g3 c8b7 f1g2 f8e7',
'c2c4 e7e5 b1c3 g8f6 g1f3 b8c6 g2g3 d7d5 c4d5 f6d5','c2c4 c7c5 g1f3 g8f6 b1c3 b8c6 g2g3 g7g6 f1g2 f8g7',
'g1f3 d7d5 g2g3 g8f6 f1g2 e7e6 e1g1 f8e7 d2d4 e8g8','g1f3 g8f6 c2c4 g7g6 b1c3 f8g7 e2e4 d7d6 d2d4 e8g8'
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
if((i===1||i===3)&&(mat(s,col)-d0)>-2)return false}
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

/* ================= STOCKFISH (Web Worker) ================= */
var CFG={rate:true,hint:false,auto:false,lvl:'max',mt:1000};
try{var o=JSON.parse(localStorage.getItem('sf_cfg')||'{}');
if(o.rate===false)CFG.rate=false;if(o.hint)CFG.hint=true;if(LEVELS[o.lvl])CFG.lvl=o.lvl;if(+o.mt>=100&&+o.mt<=30000)CFG.mt=+o.mt}catch(e){}
function saveCfg(){try{localStorage.setItem('sf_cfg',JSON.stringify({rate:CFG.rate,hint:CFG.hint,lvl:CFG.lvl,mt:CFG.mt}))}catch(e){}}

var EN={st:'idle',w:null,err:'',q:[],cur:null,opt:{},cache:{},pend:{},seq:0,hb:0};
function esend(t){try{EN.w.postMessage(t)}catch(e){}}
function eopt(n,v){if(EN.opt[n]===v)return;EN.opt[n]=v;esend('setoption name '+n+' value '+v)}
function eflag(s,msg){EN.st='error';EN.err=msg;clearInterval(EN.ri);clearTimeout(EN.hb);
try{if(EN.w)EN.w.terminate()}catch(e){}EN.w=null;
var c=EN.cur;EN.cur=null;if(c)c.res(null);
EN.q.splice(0).forEach(function(j){j.res(null)});
EN.pend={};ui()}

function loadEngine(){
if(EN.st!=='idle')return;
EN.st='loading';ui();
(async function(){
var last='';
for(var b=0;b<BASES.length;b++){
try{
var base=BASES[b];
var jr=await fetch(base+JS_FILE);
if(!jr.ok)throw new Error('JS '+jr.status);
var jt=await jr.text();
if(jt.length<2000||/^\s*</.test(jt)||/git-lfs/.test(jt.slice(0,200)))throw new Error('file JS không hợp lệ');
var wr=await fetch(base+WASM_FILE);
if(!wr.ok)throw new Error('WASM '+wr.status);
var wb=await wr.arrayBuffer(),mg=new Uint8Array(wb.slice(0,4));
if(!(mg[0]===0&&mg[1]===0x61&&mg[2]===0x73&&mg[3]===0x6d))throw new Error('file WASM không hợp lệ');
EN.jt=jt;EN.wb=wb;EN.base=base;EN.mode=-1;
nextMode();return;
}catch(e){last=String(e&&e.message||e)}
}
eflag(0,last||'không tải được');
})();
}
function killWorker(){
clearInterval(EN.ri);clearTimeout(EN.hb);
if(EN.w){try{EN.w.onmessage=null;EN.w.onerror=null;EN.w.terminate()}catch(e){}}
EN.w=null;
}
function nextMode(why){
if(why)console.warn('[SF] mode lỗi:',why);
killWorker();
var modes=['hash','inline'];
if(MT_URL&&THREADS>1)modes.unshift('mt');
if(EN.base==='')modes.push('direct');
EN.mode++;
if(EN.mode>=modes.length){eflag(0,'engine không phản hồi (đã thử '+modes.join('/')+(why?'; '+why:'')+')');return}
startWorker(modes[EN.mode]);
}
function b64(buf){var u=new Uint8Array(buf),s='',i,n=0x8000;for(i=0;i<u.length;i+=n)s+=String.fromCharCode.apply(null,u.subarray(i,i+n));return btoa(s)}
function startWorker(mode){
var w;EN.gotUci=0;
try{
EN.cur_mode=mode;
if(mode==='mt'){
w=new Worker(MT_URL);
}else if(mode==='direct'){
w=new Worker(JS_FILE+'#'+WASM_FILE);
}else{
var wurl=URL.createObjectURL(new Blob([EN.wb],{type:'application/wasm'}));
var shim='var __SFW='+JSON.stringify(wurl)+';(function(){var own=String(self.location.href).split("#")[0];'+
'function hit(u){u=String(u);var p=u.split("#")[0].split("?")[0];return /\\.wasm$/i.test(p)||p===own}'+
'var f=self.fetch;if(f)self.fetch=function(u,o){try{var s=(typeof u==="string")?u:((u&&u.url)||String(u));if(hit(s))u=__SFW}catch(e){}return f.call(self,u,o)};'+
'var X=self.XMLHttpRequest;if(X){var op=X.prototype.open;X.prototype.open=function(m,u){var a=Array.prototype.slice.call(arguments);try{if(hit(u))a[1]=__SFW}catch(e){}return op.apply(this,a)}}})();\n';
if(mode==='inline'){
shim+='(function(){var b=atob("'+b64(EN.wb)+'"),u=new Uint8Array(b.length),i;for(i=0;i<b.length;i++)u[i]=b.charCodeAt(i);'+
'self.Module={wasmBinary:u,instantiateWasm:function(im,cb){WebAssembly.instantiate(u,im).then(function(r){cb(r.instance,r.module)}).catch(function(e){self.postMessage("info string wasm error "+e)});return {}}}})();\n';
}
var ju=URL.createObjectURL(new Blob([shim,EN.jt],{type:'text/javascript'}));
w=new Worker(mode==='hash'?ju+'#'+encodeURIComponent(wurl):ju);
}
}catch(e){nextMode('không tạo được Worker ('+mode+'): '+e.message);return}
EN.w=w;
var seen=0;
w.onmessage=function(e){if(EN.w!==w)return;var d=e.data,s=typeof d==='string'?d:String((d&&d.data)||d||'');if(seen++<6)console.log('[SF:'+mode+']',s);onLine(s)};
w.onerror=function(e){if(EN.w!==w)return;if(e&&e.preventDefault)e.preventDefault();if(mode==='mt'&&EN.st!=='loading')MT_URL='';if(EN.st==='loading')nextMode(mode+': '+(e&&e.message?e.message:'Worker lỗi'));else{eflag(0,'Worker lỗi '+(e&&e.message?e.message:''));sfRevive()}};
EN.hb=setTimeout(function(){if(EN.st==='loading'&&EN.w===w)nextMode(mode+': hết thời gian chờ')},20000);
esend('uci');
EN.ri=setInterval(function(){if(EN.st!=='loading'||EN.w!==w||EN.gotUci){clearInterval(EN.ri);return}esend('uci')},2500);
}
function onLine(l){
l=l.trim();if(!l)return;
if(l.indexOf('CRITICAL ERROR')>=0){console.warn('[SF]',l);EN.why=l.replace(/^.*Reason:\s*/,'');return}
if(l==='uciok'){if(EN.st!=='loading'||EN.gotUci)return;EN.gotUci=1;if(EN.cur_mode==='mt')esend('setoption name Threads value '+THREADS);esend('setoption name Hash value 32');esend('isready');return}
if(l==='readyok'){if(EN.st==='loading'){EN.st='ready';clearTimeout(EN.hb);ui()}pump();return}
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
if(l.indexOf('bestmove')===0){EN.rc=0;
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
esend('position fen '+j.fen);
esend('go depth '+j.d+(j.mt?' movetime '+j.mt:''));
j.tm=setTimeout(function(){esend('stop')},(j.mt||3000)+8000);
}
/* trả về Promise<{lines,best,cp,mate}|null> */
var KING='K',VALS={P:100,N:320,B:330,R:500,Q:900,X:900,C:450,H:400,E:200,D:200,S:100};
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
if(window.__FREE&&window.__FREE.chess(s,o,res,fallbackRes||null))return;
if(!validPos(s)||EN.st==='error'){var fbk=fallbackRes(s);if(fbk)fbk.fb=1;res(fbk);return}
var term=E.legal(s).length===0;
if(term){res({lines:[],best:null,cp:E.inCheck(s,s.t)?-10000:0,mate:null,terminal:true});return}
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

/* ================= TEXTURE HUY HIỆU (kiểu chess.com) ================= */
var GL={
brilliant:'<text x="16" y="21.4" text-anchor="middle" font-family="Verdana,Arial,sans-serif" font-weight="900" font-size="15" fill="#fff">!!</text>',
great:'<text x="16" y="22.8" text-anchor="middle" font-family="Verdana,Arial,sans-serif" font-weight="900" font-size="19" fill="#fff">!</text>',
best:'<path d="M16 6.5l2.8 6 6.5 .8-4.8 4.5 1.3 6.5-5.8-3.3-5.8  3.3 1.3-6.5 -4.8 -4.5  6.5 -.8z" fill="#fff"/>',
excellent:'<rect x="8" y="14.5" width="4.2" height="10" rx="1" fill="#fff"/><path d="M13.8 24.5v-10l3.4-6.3c1.7-.5 3.1.9 2.7 2.6l-.8 3.4h4.6c1.2 0 2.1 1.1 1.8 2.3l-1.6 6.5c-.2.9-1 1.5-1.9 1.5z" fill="#fff"/>',
good:'<path d="M9.5 16.5l4.5 4.5 8.5-9.5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
book:'<path d="M16 11c-2-2-5-2.500-8.500-1.500v13c3.500-1 6.500-.5 8.500 1.500 2-2 5-2.500 8.500-1.500v-13c-3.500-1-6.500-.5-8.500 1.500z" fill="#fff"/><path d="M16 11v13" stroke="#8a5a2b" stroke-width="1.500"/>',
forced:'<path d="M8 16h15M17 9.500l6.500 6.500-6.500 6.500" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
tricky:'<text x="16" y="21.0" text-anchor="middle" font-family="Verdana,Arial,sans-serif" font-weight="900" font-size="14" fill="#fff">!?</text>',
inaccuracy:'<text x="16" y="21.0" text-anchor="middle" font-family="Verdana,Arial,sans-serif" font-weight="900" font-size="14" fill="#fff">?!</text>',
mistake:'<text x="16" y="22.8" text-anchor="middle" font-family="Verdana,Arial,sans-serif" font-weight="900" font-size="19" fill="#fff">?</text>',
miss:'<path d="M10.5 10.5l11 11M21.5 10.5l-11 11" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
blunder:'<text x="16" y="21.0" text-anchor="middle" font-family="Verdana,Arial,sans-serif" font-weight="900" font-size="14" fill="#fff">??</text>',
mate:'<text x="16" y="23" text-anchor="middle" font-family="Verdana,Arial,sans-serif" font-weight="900" font-size="20" fill="#fff">#</text>',
resign:'<path d="M10.5 25V7.5" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M11.5 8c4-2 7 2.5 12 .5v9c-5 2-8-2.5-12-.5z" fill="#fff"/>',
win:'<path d="M7.5 11l5 4 3.5-7 3.5 7 5-4-2 11h-13z" fill="#fff"/><rect x="9.5" y="23" width="13" height="2.6" rx="1" fill="#fff"/>'
};
var URIS={};
function badgeUri(c){
if(TEX_URL[c])return TEX_URL[c];
if(URIS[c])return URIS[c];
var svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="64" height="64"><circle cx="16" cy="17.2" r="14" fill="rgba(0,0,0,.32)"/><circle cx="16" cy="16" r="14" fill="'+(CLS[c]||END[c]).col+'" stroke="#fff" stroke-width="1.5"/>'+GL[c]+'</svg>';
return URIS[c]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
}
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
function gameId(V){
var i=I(),M=i.M();
if(M==='off'){var G=i.G();if(G!==GAME.g){GAME.g=G;return 'off#'+(++GAME.gen)}return GAME.id}
var R=i.R();return M+':'+i.rid()+':'+(R?R.rid:'');
}
function resetGame(id){var b0=$('sfBar');if(b0){b0.style.display='none';$('sfBarW').style.width='50%'}GAME.id=id;LOG=[];CUR={key:'',cpW:0,mateW:null,best:null,bestSan:'',stm:'w',terminal:false};PREV={s:null,key:''};AUTO.key='';ui()}
function derive(V){
var last=V.last;if(!last||last[0]<0||last[1]<0)return null;
var i=I(),M=i.M(),before=null;
if(M==='off'){var G=i.G();if(G&&G.stack&&G.stack.length)before=G.stack[G.stack.length-1].s}
else{var R=i.R();if(R&&R.pf)before=E.parse(R.pf)}
if(!before&&PREV.s&&PREV.key!==fenKey(V.s))before=PREV.s;
if(!before||!before.b)return null;
var L=E.legal(before).filter(function(x){return x.f===last[0]&&x.t===last[1]}),m=null;
if(L.length>1){var pc=(V.s.b[last[1]]||'').toLowerCase();m=L.filter(function(x){return x.pr===pc})[0]}else m=L[0];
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
ui();try{window.__cvRedraw&&window.__cvRedraw()}catch(e){}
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
var l=V.last;if(!l||o.u.substr(0,4)!==sqName(l[0])+sqName(l[1]))return null;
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
var i=I();if(i.XV())return;
var id=gameId(V);
if(id!==GAME.id)resetGame(id);
var k=fenKey(V.s);
if(k!==CUR.key&&k!==PREV.key){
var prevKey=PREV.key;
var ix=-1;for(var n=0;n<LOG.length;n++)if(LOG[n].key===k)ix=n;
if(ix>=0){LOG.length=ix+1;PREV={s:V.s,key:k};ui()}
else if(k===startKey){LOG=[];PREV={s:V.s,key:k};CUR={key:k,cpW:0,mateW:null,best:null,bestSan:'',stm:'w',terminal:false};ui()}
else if(CFG.rate){
var d=derive(V),gid=GAME.id;
var pl=LOG.length?LOG[LOG.length-1].loss:0;
PREV={s:V.s,key:k};
if(d)rateShared(d,V,gid,pl);
else analyze(V.s).then(function(A){if(A&&gid===GAME.id&&fenKey(I().view().s)===k){setCur(V.s,A);ui();try{window.__cvRedraw&&window.__cvRedraw()}catch(e){}}});
}else PREV={s:V.s,key:k};
}
if(shMerge(k))ui();
prepare(V);
var R=i.R();var sf=R&&R.sfr?R.sfr:'';
if(sf!==tick.sf){tick.sf=sf;ui()}
autoTick(V);
if(CFG.hint&&isAdm()&&!CUR.best&&CUR.key!==k&&!tick.hq){
tick.hq=1;analyze(V.s,{prio:1}).then(function(A){tick.hq=0;if(A&&fenKey(I().view().s)===k){setCur(V.s,A);try{window.__cvRedraw&&window.__cvRedraw()}catch(e){}}});
}
}

/* ================= TỰ ĐỘNG ĐÁNH (ADMIN MODE) ================= */
var AUTO={key:'',busy:0,cool:0};
function isAdm(){try{return !!(window.__isAdm&&window.__isAdm())}catch(e){return false}}
function autoTick(V){
if(!CFG.auto){return}
if(!isAdm()){CFG.auto=false;syncAdm();return}
if(!V.mover||AUTO.busy||Date.now()<AUTO.cool)return;
var i=I();
if(i.AON()||i.XV())return;
var s=V.s;if(!validPos(s))return;
var key=fenKey(s)+'|'+plyNow();
if(AUTO.key===key)return;
AUTO.key=key;AUTO.busy=1;
sfBest(s,CFG.mt).then(function(mv){
var res=mv?{best:mv}:null;
AUTO.busy=0;
if(!res||!res.best){AUTO.cool=Date.now()+2500;AUTO.key='';syncAdm();return}
setTimeout(function(){
var V2=i.view();
if(!CFG.auto||!isAdm()||!V2||!V2.mover||fenKey(V2.s)!==fenKey(s)){AUTO.key='';return}
var m=null,Lg=i.LG(V2),f=sqIdx(res.best.substr(0,2)),t=sqIdx(res.best.substr(2,2)),pr=res.best.length>4?res.best.charAt(4):'';
for(var n=0;n<Lg.length;n++){var x=Lg[n];if(x.f===f&&x.t===t&&(x.pr||'')===pr){m=x;break}}
if(!m){AUTO.cool=Date.now()+2500;AUTO.key='';return}
i.doMove(m);
setTimeout(function(){var V3=i.view();if(V3&&V3.s&&fenKey(V3.s)===fenKey(s))AUTO.key=''},1800);
},350);
});
}

/* ================= VẼ TRÊN BÀN CỜ ================= */
function geo(sq,V,size){var cs=size/8,r=sq>>3,c=sq&7;if(V.flip){r=7-r;c=7-c}return [(c+.5)*cs,(r+.5)*cs,cs]}
function arrow(x,a,b,col,V,size){
var A1=geo(a,V,size),B1=geo(b,V,size),cs=A1[2],dx=B1[0]-A1[0],dy=B1[1]-A1[1],d=Math.sqrt(dx*dx+dy*dy);
if(d<1)return;
var ux=dx/d,uy=dy/d,w=cs*.16,hl=cs*.36,hw=cs*.34,sx=A1[0]+ux*cs*.3,sy=A1[1]+uy*cs*.3,ex=B1[0]-ux*cs*.1,ey=B1[1]-uy*cs*.1,bx=ex-ux*hl,by=ey-uy*hl;
x.fillStyle=col;x.beginPath();
x.moveTo(sx-uy*w/2,sy+ux*w/2);x.lineTo(bx-uy*w/2,by+ux*w/2);x.lineTo(bx-uy*hw,by+ux*hw);x.lineTo(ex,ey);
x.lineTo(bx+uy*hw,by-ux*hw);x.lineTo(bx+uy*w/2,by-ux*w/2);x.lineTo(sx+uy*w/2,sy-ux*w/2);x.closePath();x.fill();
}
window.__sfPaint=function(x,V,size){
try{
var i=I();if(!i||i.XV()||!V||!V.s)return;
tick(V);
if(CFG.hint&&isAdm()&&V.mover&&CUR.best&&CUR.key===fenKey(V.s)){
x.save();x.globalAlpha=.75;arrow(x,sqIdx(CUR.best.substr(0,2)),sqIdx(CUR.best.substr(2,2)),'#2ea043',V,size);x.restore();
}
if(!V.last||V.last[1]<0)return;
var r=ratingFor(V);if(!r)return;
var g=geo(V.last[1],V,size),cs=g[2],rad=cs*.25,px=g[0]+cs*.5-rad*.55,py=g[1]-cs*.5+rad*.55;
x.save();x.globalAlpha=.45;x.fillStyle=CLS[r.cls].col;x.fillRect(g[0]-cs*.5,g[1]-cs*.5,cs,cs);x.restore();
var im=badgeImg(r.cls);
if(im.complete&&im.naturalWidth)x.drawImage(im,px-rad,py-rad,rad*2,rad*2);
}catch(e){}
};

/* ================= GIAO DIỆN ================= */
var BOX=null;
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!==undefined)e.innerHTML=h;return e}
function icon(c,sz){return '<img class="sfic" alt="" width="'+(sz||18)+'" height="'+(sz||18)+'" src="'+badgeUri(c)+'" title="'+CLS[c].vn+'">'}
function setHTML(e,h){if(e._h!==h){e._h=h;e.innerHTML=h}}
function setText(e,v){if(e.textContent!==v)e.textContent=v}
function accOf(col){if(window.__CAPS2)return window.__CAPS2(LOG,col);var a=LOG.filter(function(x){return x.color===col});if(!a.length)return null;var t=0;a.forEach(function(x){t+=x.acc});return t/a.length}
function engStatus(){
if(EN.st==='loading')return '⏳ Đang tải engine…';
if(EN.st==='error')return '⚠ Không tải được Stockfish ('+EN.err+'). Đặt 2 file '+JS_FILE+' + '+WASM_FILE+' cùng thư mục với index.html.';
if(EN.st==='ready')return (EN.cur||EN.q.length)?'🔍 Đang phân tích…':'✅ Stockfish Lite sẵn sàng';
return CFG.rate?'Chờ nước đi đầu tiên…':'Đã tắt chấm điểm';
}
function ui(){
if(!BOX)return;
var cvui=$('cvUI'),i=I();
var on=cvui&&cvui.classList.contains('on')&&i&&!i.XV();
BOX.style.display=on?'':'none';
if(!on)return;
var V=null;try{V=i.view()}catch(e){}
var pub=V&&V.s?pubOf(V):null;
$('sfTog').checked=CFG.rate;
setText($('sfSt'),engStatus());
var cp=CUR.key&&V&&V.s&&CUR.key===fenKey(V.s)?CUR:null;
var bar=$('sfBar');
if(cp){
var pct=wp(cp.cpW);if(cp.mateW!=null)pct=cp.mateW>0?100:0;
$('sfBarW').style.width=pct.toFixed(1)+'%';
setText($('sfEv'),cp.terminal?'Kết thúc':evTxt(cp.cpW,cp.mateW));
$('sfEv').style.color=cp.cpW>=0?'#111':'#fff';
bar.style.display='';
}else if(pub){
$('sfBarW').style.width=wp(pub.cpW).toFixed(1)+'%';setText($('sfEv'),evTxt(pub.cpW,null));bar.style.display='';
}else if(LOG.length){/*giữ điểm của nước chấm gần nhất*/
var lc=LOG[LOG.length-1].cpW;
$('sfBarW').style.width=wp(lc).toFixed(1)+'%';setText($('sfEv'),evTxt(lc,null));bar.style.display='';
}
var last=LOG.length?LOG[LOG.length-1]:null,shown=null;
if(V&&V.s){var k=fenKey(V.s);for(var n=LOG.length-1;n>=0;n--)if(LOG[n].key===k){shown=LOG[n];break}}
if(!shown)shown=pub;
var lm=$('sfLast');
if(shown){
var nm=shown.san,pre=(shown.color==='w'?'Trắng':'Đen')+' · '+nm;
var extra='';
if(shown.cls!=='best'&&shown.cls!=='brilliant'&&shown.cls!=='great'&&shown.cls!=='book'&&shown.cls!=='forced'&&shown.bestUci){
var bs=shown.bestSan;
extra=' · Nước tốt nhất: <b>'+(bs||shown.bestUci)+'</b>';
}
setHTML(lm,icon(shown.cls,22)+' <span><b style="color:'+CLS[shown.cls].col+'">'+CLS[shown.cls].vn+'</b> — '+pre+extra+(shown.pub?' <i style="opacity:.6">(Stockfish công khai)</i>':'')+'</span>');
lm.style.display='flex';
}else lm.style.display='none';
var ml=$('sfMoves');var __mS=LOG.map(function(x){return x.key+'.'+x.cls}).join('|'),__mK=(ml._sig===__mS),__mN=ml.scrollHeight-ml.scrollTop-ml.clientHeight<40,__mT=ml.scrollTop,__mF=(ml._sig===undefined);if(!__mK){ml.innerHTML='';ml._sig=__mS}
if(LOG.length){
var row=null;
if(!__mK)LOG.forEach(function(e2){
if(e2.color==='w'||!row){row=el('div','sfrow');row.appendChild(el('span','sfn',Math.ceil(e2.ply/2)+(e2.color==='b'?'…':'.')));ml.appendChild(row)}
row.appendChild(el('span','sfm',icon(e2.cls,15)+'<span style="color:'+CLS[e2.cls].col+'">'+e2.san+'</span>'));
});
ml.style.display='';
if(!__mK)ml.scrollTop=(__mN||__mF)?ml.scrollHeight:__mT;
var aw=accOf('w'),ab=accOf('b');
setHTML($('sfAcc'),window.__capsHTML('Trắng',aw,'Đen',ab));
$('sfAcc').style.display='';
var cnt={w:{},b:{}};LOG.forEach(function(e3){cnt[e3.color][e3.cls]=(cnt[e3.color][e3.cls]||0)+1});
var lg='<table class="sflg">';
ORDER.forEach(function(c){var a=cnt.w[c]||0,b=cnt.b[c]||0,n='<td style="width:34px;text-align:center;font-weight:800">';lg+='<tr'+(a||b?'':' style="opacity:.35"')+'><td style="width:auto;text-align:left;font-weight:600">'+CLS[c].vn+'</td>'+n+a+'</td><td style="width:28px;text-align:center">'+icon(c,18)+'</td>'+n+b+'</td></tr>'});
lg+='</table>';setHTML($('sfLgBody'),lg);$('sfLg').style.display='';
}else{ml.style.display='none';$('sfAcc').style.display='none';$('sfLg').style.display='none'}
window.__gradeSlots('sf',CFG.rate,LOG.length,'Trắng','Đen');
}
function syncAdm(){
var a=$('sfAuto');if(!a)return;
a.checked=!!CFG.auto;if(document.activeElement!==$('sfMt'))$('sfMt').value=String(CFG.mt);$('sfHint').checked=!!CFG.hint;
var i=I(),st='';
if(CFG.auto){
if(i&&i.AON())st='⚠ Đang bật "luật admin cho quân của tôi" nên Stockfish tạm dừng (chỉ đánh được luật cờ vua chuẩn).';
else if(window.__SFMAX&&window.__SFMAX.status())st=window.__SFMAX.status();
else if(AUTO.busy)st='🤔 Stockfish MAX đang nghĩ…';
else st='🤖 Tự đánh đang BẬT: tới lượt phe của bạn, Stockfish MAX sẽ đi thay.';
}else st='Bật để Stockfish MAX tự đi nước cho phe của bạn (offline & online).';
$('sfAdmSt').textContent=st;
}
function initUI(){
var host=$('cvSc');if(!host||!$('cvUI'))return false;
var css=document.createElement('style');
css.textContent='#sfBox{margin:8px auto;max-width:440px;padding:8px 10px;border-radius:12px;background:var(--soft);color:var(--ink);font-size:13px;text-align:left}'+
'#sfBox .sfh{display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:800}'+
'#sfBox .sfh label{display:flex;align-items:center;gap:5px;font-weight:700;font-size:12px;cursor:pointer}'+
'#sfSt{font-size:12px;opacity:.85;margin:3px 0}'+
'#sfBar{position:relative;height:16px;border-radius:8px;background:#403d39;overflow:hidden;margin:6px 0}'+
'#sfBarW{height:100%;background:#f1f1f1;width:50%;transition:width .35s}'+
'#sfEv{position:absolute;left:0;right:0;top:0;text-align:center;font-size:11px;line-height:16px;font-weight:900;mix-blend-mode:normal;text-shadow:0 0 3px rgba(128,128,128,.8)}'+
'#sfLast{display:none;align-items:center;gap:8px;margin:6px 0;padding:6px 8px;border-radius:10px;background:var(--panel)}'+
'#sfMoves{max-height:120px;overflow-y:auto;margin:6px 0;padding:4px 6px;border-radius:10px;background:var(--panel)}'+
'.sfrow{display:flex;align-items:center;gap:4px;padding:1px 0;font-variant-numeric:tabular-nums}'+
'.sfn{width:30px;opacity:.6;flex:none;text-align:right}'+
'.sfm{display:flex;align-items:center;gap:4px;flex:1;min-width:0;font-weight:700}'+
'.sfic{vertical-align:middle;flex:none}'+
'#sfAcc{font-size:12px;font-weight:700;margin:4px 0}'+
'#sfLg summary{cursor:pointer;font-weight:700;font-size:12px}'+
'.sflg{width:100%;border-collapse:collapse;margin-top:4px;font-size:12px}.sflg td{padding:2px 4px}.sflg td:first-child,.sflg td:last-child{width:34px;text-align:center;font-weight:800}';
document.head.appendChild(css);
BOX=el('div','',
'<div class="sfh"><span>🐟 Stockfish Lite chấm nước đi</span><label><input type="checkbox" id="sfTog"> Bật</label></div>'+
'<div id="sfSt"></div><div id="sfBar" style="display:none"><div id="sfBarW"></div><span id="sfEv"></span></div>'+
'<div id="sfLast"></div><div id="sfMoves"></div><div id="sfAcc"></div>'+
'<details id="sfLg" style="display:none"><summary>Thống kê đánh giá (Trắng | Đen)</summary><div id="sfLgBody"></div></details>');
BOX.id='sfBox';
host.parentNode.insertBefore(BOX,host.nextSibling);
$('sfTog').addEventListener('change',function(){
CFG.rate=this.checked;saveCfg();
if(CFG.rate){PREV={s:null,key:''};CUR.key='';try{window.__cvRedraw&&window.__cvRedraw()}catch(e){}}
ui();
});
/* khu vực admin */
var adm=$('cvAdm');
if(adm){
var sec=el('div','','<b>🔥 Stockfish MAX</b>'+
'<label><input type="checkbox" id="sfAuto"> Tự động đánh bằng Stockfish MAX (phe của tôi)</label>'+
'<div class="axrow">Thời gian nghĩ mỗi nước: <input type="number" id="sfMt" min="100" max="30000" step="100" value="1000" inputmode="numeric"> ms</div>'+
'<label><input type="checkbox" id="sfHint"> Hiện mũi tên gợi ý nước tốt nhất (chỉ admin thấy)</label>'+
'<div id="sfAdmSt" style="margin:4px 0 0;font-size:12px;opacity:.8"></div>');
adm.appendChild(sec);
cbInit(adm);
['keydown','keyup','keypress'].forEach(function(ev){$('sfMt').addEventListener(ev,function(e){e.stopPropagation()})});
$('sfAuto').addEventListener('change',function(){
if(this.checked&&!isAdm()){this.checked=false;return}
CFG.auto=this.checked;AUTO.key='';AUTO.cool=0;syncAdm();
try{window.__cvRedraw&&window.__cvRedraw()}catch(e){}
});
$('sfMt').addEventListener('change',function(){var v=parseInt(this.value,10);CFG.mt=isNaN(v)?1000:Math.max(100,Math.min(30000,v));saveCfg();syncAdm()});
$('sfHint').addEventListener('change',function(){CFG.hint=this.checked;saveCfg();try{window.__cvRedraw&&window.__cvRedraw()}catch(e){}});
syncAdm();
}
setInterval(function(){ui();syncAdm();cbSync()},1000);
return true;
}

window.__SF={endImg:badgeImg,reset:function(){resetGame(GAME.id)},cfg:CFG,analyze:analyze,ui:ui,setTexture:function(c,u){if(CLS[c]){TEX_URL[c]=u;delete IMG[c]}},
_t:{sfWhy:sfWhy,toFen:toFen,fenKey:fenKey,validPos:validPos,uciToMove:uciToMove,moveToUci:moveToUci,san:san,wp:wp,classify:classify,isBook:isBook,sacrifice:sacrifice,badgeUri:badgeUri,CLS:CLS}};
if(typeof document!=='undefined'&&document.getElementById)initUI();
})();
