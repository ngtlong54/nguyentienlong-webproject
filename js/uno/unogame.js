/* tách từ index.html, dòng 8060 */
/*UNOLAG_V1*/
/* tách từ index.html, dòng 7997 */



(function(){
if(window.__UNO)return;
var $=function(id){return document.getElementById(id)};
var wrap=$('wrap'),tb=$('thinkBox');

/*ENGINE*/
var COLS='rygb';
function deck(){var d=[],c,i,k;
for(c=0;c<4;c++){k=COLS.charAt(c);d.push(k+'0');
for(i=1;i<=9;i++){d.push(k+i);d.push(k+i)}
['s','r','d'].forEach(function(v){d.push(k+v);d.push(k+v)})}
for(i=0;i<4;i++){d.push('kw');d.push('kf')}
return d}
function shuf(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function NG(n){
var dk=shuf(deck()),h=[],i,top;
for(i=0;i<n;i++)h.push(dk.splice(0,7));
for(;;){top=dk.shift();if(/^[rygb][0-9]$/.test(top))break;dk.push(top);shuf(dk)}
var t=Math.floor(Math.random()*n);
return {n:n,dk:dk,ds:[],h:h,top:top,col:top.charAt(0),t:t,dr:1,dw:'',win:-1,rk:'',lg:t+'|n',mc:0,uw:-1,uk:0,tl:30,zp:'',pn:0,cd:5,ut:5,fw:-1}}
function out(S,s){return String(S.rk||'').indexOf(String(s))>=0}
function adv(S,s,k){k=k||1;var g=0;while(k>0&&g++<32){s=(((s+S.dr)%S.n)+S.n)%S.n;if(!out(S,s))k--}return s}
function finish(S,s){S.rk=String(S.rk||'')+s;if(S.n-S.rk.length<=1){for(var i=0;i<S.n;i++)if(!out(S,i))S.rk+=i;S.win=+S.rk.charAt(0)}}
function can(S,c){var v=c.charAt(1);if((S.pn|0)>0)return v==='d'||v==='f';return c.charAt(0)==='k'||c.charAt(0)===S.col||c.charAt(1)===S.top.charAt(1)}
function drawN(S,s,k){var got=[];if(S.uw===s)S.uw=-1;
var lk=window.__unoLuck&&window.__unoLuck(S,s);
while(k-->0){
if(!S.dk.length){S.dk=shuf(S.ds.length<20?S.ds.concat(deck()):S.ds);S.ds=[]}
var ix=0;
if(lk){var a1=-1,a2=-1,z,c;
for(z=0;z<S.dk.length;z++){c=S.dk[z];if(/[sdrwf]/.test(c.charAt(1))){if(a2<0)a2=z;if(a1<0&&can(S,c))a1=z;if(a1>=0)break}}
ix=a1>=0?a1:(a2>=0?a2:0)}
got.push(S.dk.splice(ix,1)[0])}
S.h[s]=S.h[s].concat(got);return got}
function playable(S,s){return S.h[s].filter(function(c){return (!S.dw||c===S.dw)&&can(S,c)})}
function doPlay(S,s,card,color,uno,X){X=X||{};
if(S.fw>=0)return 'Đang chờ hô UNO';
if(X.mu&&X.mu.length>1)return doMulti(S,s,X.mu,color,uno,X);
if(S.win>=0||(s!==S.t&&!X.any))return 'Chưa tới lượt của bạn';
if(out(S,s))return 'Bạn đã về đích rồi';
var i=S.h[s].indexOf(card);if(i<0)return 'Bạn không có lá này';
if(S.dw&&card!==S.dw&&!X.free&&!X.sl)return 'Chỉ được đánh lá vừa bốc';
if(!X.free&&!X.sl&&!can(S,card))return (S.pn|0)>0?'Đang bị phạt +'+S.pn+': chỉ đánh được lá +':'Lá này không đánh được';
if(card.charAt(0)==='k'&&!/^[rygb]$/.test(color||''))return 'Hãy chọn màu';
S.h[s].splice(i,1);S.ds.push(S.top);S.top=card;
S.col=card.charAt(0)==='k'?color:card.charAt(0);S.dw='';
var fwp=false;
if(!S.h[s].length){
 if((X.mn|0)>0){fwp=true;S.fw=s}/* ver.52: đánh nhiều lá & hết bài -> phải hô UNO mới thắng */
 else{finish(S,s);S.uw=-1;if(S.win>=0){S.lg=s+'|w|'+card;S.mc++;return ''}}}
var pen=false,mn=(X.mn|0)+1;S.uw=S.h[s].length===1?s:-1;S.uk=S.mc+1;
var v=card.charAt(1),nx=adv(S,s),two=(S.n-String(S.rk||'').length===2&&!out(S,s));
if(v==='d'||v==='f'){S.pn=(S.pn|0)+(v==='d'?2:4);S.t=nx}
else{S.pn=0;
if(v==='s')S.t=adv(S,s,1+mn);
else if(v==='r'){if(mn%2)S.dr=-S.dr;S.t=two?s:adv(S,s)}
else S.t=nx}
if(X.again&&!out(S,s))S.t=s;
S.lg=s+'|p|'+card+'|'+S.col+(pen?'|u':'|')+(mn>1?'|'+mn:'')+(fwp?'|f':'');S.mc++;return ''}
function doMulti(S,s,cards,color,uno,X){X=X||{};
if(S.win>=0||(s!==S.t&&!X.any))return 'Chưa tới lượt của bạn';
if(out(S,s))return 'Bạn đã về đích rồi';
if(cards.length<2)return 'Chọn ít nhất 2 lá';
var v=cards[0].charAt(1),i,j;
if(!/^[0-9sr]$/.test(v))return 'Không thể đánh nhiều lá +/đen';
for(i=0;i<cards.length;i++)if(cards[i].charAt(0)==='k'||cards[i].charAt(1)!==v)return 'Chỉ đánh nhiều lá cùng số / ký hiệu';
var tmp=S.h[s].slice();
for(i=0;i<cards.length;i++){j=tmp.indexOf(cards[i]);if(j<0)return 'Bạn không có lá này';tmp.splice(j,1)}
if(!X.free){
if((S.pn|0)>0)return 'Đang bị phạt +'+S.pn+': chỉ đánh được lá +';
if(S.dw)return 'Chỉ được đánh lá vừa bốc';
if(!cards.some(function(c){return can(S,c)}))return 'Không có lá nào đánh được'}
var cols=[];cards.forEach(function(c){if(cols.indexOf(c.charAt(0))<0)cols.push(c.charAt(0))});
var fi=cards.length-1;
if(cols.length>1){
if(cols.indexOf(color)<0)return 'Hãy chọn màu';
for(i=0;i<cards.length;i++)if(cards[i].charAt(0)===color)fi=i}
var fin=cards[fi],ex=cards.slice();ex.splice(fi,1);
ex.forEach(function(c){var k=S.h[s].indexOf(c);S.h[s].splice(k,1);S.ds.push(c)});
var X2={};for(var q in X)X2[q]=X[q];X2.mu=null;X2.sl=true;X2.mn=ex.length;
return doPlay(S,s,fin,fin.charAt(0),uno,X2)}
function doDraw(S,s){
if(S.fw>=0)return 'Đang chờ hô UNO';
if(S.win>=0||s!==S.t)return 'Chưa tới lượt của bạn';
if(S.dw)return 'Bạn đã bốc rồi';
if((S.pn|0)>0){var g0=drawN(S,s,S.pn);S.pn=0;S.t=adv(S,s);S.lg=s+'|P|'+g0.length;S.mc++;return ''}
var g=drawN(S,s,1);
if(!g.length){S.t=adv(S,s);S.lg=s+'|x';S.mc++;return ''}
if(can(S,g[0])){S.dw=g[0];S.lg=s+'|d'}
else{S.t=adv(S,s);S.lg=s+'|a'}
S.mc++;return ''}
function doPass(S,s){
if(S.fw>=0)return 'Đang chờ hô UNO';
if(S.win>=0||s!==S.t||!S.dw)return 'Không thể bỏ lượt lúc này';
S.dw='';S.t=adv(S,s);S.lg=s+'|x';S.mc++;return ''}
/* RUST-UNO: chọn lá cho bot bằng WebAssembly (rust/uno.rs); chưa tải được thì dùng JS bên dưới */
var RS=null;
try{fetch(new URL('../../wasm/uno.wasm?v=1',document.currentScript.src)).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(a){return WebAssembly.instantiate(a,{})}).then(function(w){RS=w.instance.exports}).catch(function(){})}catch(e){}
function rustPick(S,s,pl){
var h=S.h[s];if(!RS||h.length>160||pl.length>160)return null;
var u=new Uint8Array(RS.memory.buffer,RS.cards_ptr(),640);
h.concat(pl).forEach(function(c,i){u[i*2]=c.charCodeAt(0);u[i*2+1]=c.charCodeAt(1)});
var v=RS.bot_move(h.length,pl.length,S.col.charCodeAt(0),S.h[adv(S,s)].length,.6,(Math.random()*4294967296)>>>0);
return v<0?null:{c:pl[v&255],col:'rygb'.charAt(v>>8)}}
function botMove(S,s){
var pl=playable(S,s);if(!pl.length)return null;
var rr0=window.__unoRnd&&window.__unoRnd(s,pl);if(rr0)return rr0;/*MODAUTO-v1*/
var rm=rustPick(S,s,pl);if(rm)return rm;
var cnt={r:0,y:0,g:0,b:0},i,bc='',bm=0,nextN=S.h[adv(S,s)].length;
S.h[s].forEach(function(c){if(c.charAt(0)!=='k')cnt[c.charAt(0)]++});
for(i=0;i<4;i++){var k=COLS.charAt(i);if(cnt[k]>bm){bm=cnt[k];bc=k}}
if(!bc)bc=COLS.charAt(Math.floor(Math.random()*4));
var norm=pl.filter(function(c){return c.charAt(0)!=='k'}),pick;
if(norm.length){
var bs=-1e9;
norm.forEach(function(c){
var sc=Math.random()*.6;
if('sdr'.indexOf(c.charAt(1))>=0)sc+=nextN<=2?6:1.5;
if(c.charAt(0)===S.col)sc+=1;
sc+=cnt[c.charAt(0)]*.3;
if(/\d/.test(c.charAt(1)))sc+=Number(c.charAt(1))*.05;
if(sc>bs){bs=sc;pick=c}})
}else{
var hw=pl.indexOf('kw')>=0,hf=pl.indexOf('kf')>=0;
pick=(hw&&!(hf&&nextN<=2))?'kw':'kf'}
return {c:pick,col:bc}}
function botStep(S,s){
if(S.fw>=0)return;
var m=botMove(S,s);
if(!m){doDraw(S,s);if(S.win>=0||S.t!==s||!S.dw)return;m=botMove(S,s);if(!m){doPass(S,s);return}}
doPlay(S,s,m.c,m.col,true)}
function s2a(s){return (typeof s==='string'&&s.match(/../g))||[]}
function a2s(a){return a.join('')}
function fromRoom(R){
var n=R.n||2,h=[],i;
for(i=0;i<n;i++)h.push(s2a(R['h'+i]));
return {n:n,dk:s2a(R.dk),ds:s2a(R.ds),h:h,top:R.top||'r0',col:R.col||'r',t:R.t|0,dr:R.dr===-1?-1:1,dw:R.dw||'',win:(R.win==null?-1:R.win),rk:String(R.rk||''),lg:R.lg||'',mc:R.mc|0,uw:(R.uw==null?-1:R.uw|0),uk:R.uk|0,tl:(R.tl==null?30:R.tl|0),zp:R.zp||'',pn:R.pn|0,cd:(R.cd==null?5:R.cd|0),ut:(R.ut==null?5:R.ut|0),fw:(R.fw==null?-1:R.fw|0)}}
function toPatch(S,R){
var p={dk:a2s(S.dk),ds:a2s(S.ds),top:S.top,col:S.col,t:S.t,dr:S.dr,dw:S.dw,win:S.win,rk:S.rk||'',lg:S.lg,mc:S.mc,uw:(S.win<0&&S.uw>=0&&S.h[S.uw]&&S.h[S.uw].length===1)?S.uw:-1,uk:S.uk|0,zp:S.zp||'',pn:(S.pn|0)>0?(S.pn|0):null,fw:(S.win<0&&S.fw>=0)?S.fw:null},i;
for(i=0;i<S.n;i++)p['h'+i]=a2s(S.h[i]);
if(S.win>=0){
var sc=String((R&&R.sc)||'0,0,0,0').split(',').map(Number);
while(sc.length<Math.max(4,S.n))sc.push(0);
sc[S.win]=(sc[S.win]||0)+1;p.sc=sc.join(',');p.status='done'}
else p.status='play';
return p}
/*ENDENGINE*/

if(!wrap)return;
window.__UNO={eng:{NG:NG,doPlay:doPlay,doDraw:doDraw,doPass:doPass,botStep:botStep,fromRoom:fromRoom,toPatch:toPatch,playable:playable}};
var DB='https://sky-nohope-default-rtdb.asia-southeast1.firebasedatabase.app',RP='uno_rooms';
function api(m,p,b){return fetch(DB+'/'+p+'.json',{method:m,body:b===undefined?undefined:JSON.stringify(b),cache:'no-store'}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json()})}
function uid(){var u='';try{u=localStorage.getItem('skyhop_uid')||''}catch(e){}
if(!u){u='p'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);try{localStorage.setItem('skyhop_uid',u)}catch(e){}}return u}
function pname(){var n='';try{n=localStorage.getItem('skyhop_name')||''}catch(e){}return (n||('Khách'+uid().slice(-3))).slice(0,14)}
async function pwHash(id,pw){if(!pw)return '';var s='uno|'+id+'|'+pw;
try{var b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return Array.prototype.map.call(new Uint8Array(b),function(x){return ('0'+x.toString(16)).slice(-2)}).join('')}
catch(e){var h=5381;for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return 'h'+(h>>>0).toString(16)}}
function sfx(k){try{if(window.__tsfx)window.__tsfx(k)}catch(e){}}
function h(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}

/* ---------- giao diện ---------- */
var CN={r:'Đỏ',y:'Vàng',g:'Xanh lá',b:'Xanh dương'},HEX={r:'#e53935',y:'#f9a825',g:'#43a047',b:'#1e88e5'};
var VN={s:'Cấm lượt',r:'Đảo chiều',d:'+2',w:'Đổi màu',f:'+4 Đổi màu'},SYM={s:'⊘',r:'⇄',d:'+2',w:'✦',f:'+4'};
function cardName(c){var v=c.charAt(1);return c.charAt(0)==='k'?VN[v]:(CN[c.charAt(0)]+' '+(VN[v]||v))}
function cardEl(c){var d=h('div','uc k-'+c.charAt(0)),s=SYM[c.charAt(1)]||c.charAt(1);
d.appendChild(h('i','tl',s));d.appendChild(h('b','',s));d.appendChild(h('i','br',s));return d}
function backEl(){var d=h('div','uc back');d.appendChild(h('b','','UNO'));return d}
function lgText(lg,names){
var p=String(lg||'').split('|'),n=names[+p[0]]||'?',a=p[1];
if(a==='n')return 'Ván mới — '+n+' đi trước';
if(a==='p')return n+' đánh '+cardName(p[2])+(p[2].charAt(0)==='k'?' → '+CN[p[3]]:'')+(p[4]==='u'?' · quên hô UNO, phạt 2 lá':'')+(+p[5]>1?' ('+p[5]+' lá cùng '+(isNaN(p[2].charAt(1))?'ký hiệu':'số')+')':'')+(p[6]==='f'?' · hết bài — phải hô UNO!':'');
if(a==='P')return n+' bốc phạt cộng dồn '+p[2]+' lá';
if(a==='d')return n+' bốc 1 lá';
if(a==='a')return n+' bốc 1 lá và bỏ lượt';
if(a==='x')return n+' bỏ lượt';
if(a==='w')return n+' hết bài!';
if(a==='b')return n+' mất kết nối — bot đánh thay';
if(a==='q')return n+' đã thoát — bot đánh thay';
if(a==='U')return n+' hô UNO kịp lúc!';
if(a==='F')return n+' không hô UNO kịp khi hết bài → phạt 5 lá';
if(a==='c')return (names[+p[2]]||'?')+' bắt '+n+' quên hô UNO → bốc 2 lá';
if(a==='T')return n+' hết giờ — tự bốc bài';
if(a==='A')return n+' (admin) '+({g:'cho thêm bài',z:'dùng tia sét ⚡',t:'đổi lá trên cùng',s:'đổi lượt',r:'đảo chiều',c:'đổi màu',k:'bỏ lượt',n:'bắt bốc bài',l:'đổi thời gian lượt',m:'tráo bài',x:'chia lại bài'}[p[2]]||'can thiệp');
return ''}
var CFG={nb:2,mx:4},SC={win:0,lose:0};
try{var o=JSON.parse(localStorage.getItem('skynohope_uno')||'{}');if(o.nb>=1&&o.nb<=9)CFG.nb=o.nb|0;if(o.mx>=2&&o.mx<=10)CFG.mx=o.mx|0}catch(e){}
try{var o2=JSON.parse(localStorage.getItem('skynohope_uno_score')||'null');if(o2&&o2.win>=0&&o2.lose>=0)SC=o2}catch(e){}
function saveCfg(){try{localStorage.setItem('skynohope_uno',JSON.stringify(CFG));localStorage.setItem('skynohope_uno_score',JSON.stringify(SC))}catch(e){}}

var wp=document.createElement('div');wp.innerHTML="<div id=\"unPick\" class=\"olov\" role=\"dialog\" aria-label=\"UNO\">\n<div class=\"olbox\">\n<h2>UNO</h2>\n<div class=\"opstep on\" id=\"unMode\">\n<button type=\"button\" class=\"btn big-btn\" data-op=\"off\">Chơi với Bot<small>Đấu với 1–9 máy ngay trên thiết bị</small></button>\n<button type=\"button\" class=\"btn big-btn\" data-op=\"on\">Chơi Online<small>2–4 người, tạo phòng hoặc vào phòng</small></button>\n<button type=\"button\" class=\"btn alt\" data-op=\"close\">← Quay lại</button>\n</div>\n<div class=\"opstep\" id=\"unOff\">\n<div class=\"cr-seg\" id=\"unBots\"><button type=\"button\" data-b=\"1\">1 Bot</button><button type=\"button\" data-b=\"2\">2 Bot</button><button type=\"button\" data-b=\"3\">3 Bot</button><button type=\"button\" data-b=\"4\">4 Bot</button><button type=\"button\" data-b=\"5\">5 Bot</button><button type=\"button\" data-b=\"6\">6 Bot</button><button type=\"button\" data-b=\"7\">7 Bot</button><button type=\"button\" data-b=\"8\">8 Bot</button><button type=\"button\" data-b=\"9\">9 Bot</button></div>\n<button type=\"button\" class=\"btn big-btn\" data-op=\"start\">Bắt đầu</button>\n<p class=\"unh\" id=\"unScore\"></p>\n<button type=\"button\" class=\"btn alt\" data-op=\"back\">← Quay lại</button>\n</div>\n<div class=\"opstep\" id=\"unOn\">\n<div class=\"olsec\"><b>Tạo phòng mới</b>\n<div class=\"cr-seg\" id=\"unMx\"><button type=\"button\" data-m=\"2\">2 người</button><button type=\"button\" data-m=\"3\">3 người</button><button type=\"button\" data-m=\"4\">4 người</button><button type=\"button\" data-m=\"5\">5 người</button><button type=\"button\" data-m=\"6\">6 người</button><button type=\"button\" data-m=\"7\">7 người</button><button type=\"button\" data-m=\"8\">8 người</button><button type=\"button\" data-m=\"9\">9 người</button><button type=\"button\" data-m=\"10\">10 người</button></div>\n<input class=\"in\" id=\"unPw\" maxlength=\"20\" autocomplete=\"off\" placeholder=\"Mật khẩu (để trống = không cần)\">\n<button type=\"button\" class=\"btn good\" data-op=\"create\">Tạo phòng</button></div>\n<div class=\"olsec\"><b>Vào phòng bằng ID</b>\n<input class=\"in\" id=\"unId\" maxlength=\"6\" inputmode=\"numeric\" autocomplete=\"off\" placeholder=\"ID phòng (6 chữ số)\">\n<button type=\"button\" class=\"btn\" data-op=\"join\">Vào phòng</button></div>\n<div class=\"olhead\"><span>Phòng đang chờ</span><button type=\"button\" data-op=\"refresh\">Làm mới</button></div>\n<div id=\"unList\"></div>\n<button type=\"button\" class=\"btn alt\" data-op=\"back\">← Quay lại</button>\n</div>\n</div>\n</div>\n<div id=\"unUI\" class=\"olov\" role=\"dialog\" aria-label=\"Bàn UNO\">\n<div class=\"olbox\">\n<h2 id=\"unT\">UNO</h2>\n<div id=\"unLobby\" style=\"display:none\">\n<div class=\"unh\">Mã phòng</div><div class=\"uno-id\" id=\"unRid\"></div>\n<div id=\"unPls\"></div>\n<div class=\"unh\" id=\"unLh\"></div>\n<div class=\"olacts\"><button type=\"button\" id=\"unAddBot\" class=\"alt\">+ Bot</button><button type=\"button\" id=\"unGo\">Bắt đầu</button></div>\n</div>\n<div id=\"unGame\">\n<div id=\"unOpp\" class=\"uno-opp\"></div>\n<div id=\"unSt\"></div>\n<div id=\"unMsg\"></div>\n<div id=\"unTbl\"></div>\n<div id=\"unCol\"><b>Chọn màu</b><div class=\"cp\"></div><button type=\"button\" class=\"btn alt\" id=\"unColX\">Hủy</button></div>\n<div id=\"unHand\"></div>\n<div class=\"olacts\"><button type=\"button\" id=\"unUno\" class=\"alt\">UNO!</button><button type=\"button\" id=\"unPass\" class=\"alt\">Bỏ lượt</button></div>\n<div id=\"unLog\"></div>\n</div>\n<div class=\"olacts\"><button type=\"button\" id=\"unNew\">Ván mới</button><button type=\"button\" id=\"unExit\" class=\"alt\">Thoát</button></div>\n</div>\n</div>";
while(wp.firstChild)wrap.appendChild(wp.firstChild);
var st=document.createElement('style');st.id='unoCss';st.textContent="#unPick{z-index:37}#unUI{z-index:38}\n#unUI .olbox{max-width:520px}\n#unUI h2{margin:4px 0 6px}\n.uno-opp{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:4px 0}\n.uno-o{padding:6px 10px;border-radius:12px;background:var(--soft);font-size:13px;font-weight:800;border:2px solid transparent}\n.uno-o.on{border-color:var(--acc);background:var(--me)}\n.uno-o small{display:inline;margin-left:4px;font-size:12px}\n#unSt{margin:8px 0 2px;font-weight:800;font-size:17px;min-height:24px}\n#unMsg{min-height:18px;font-size:13px;font-weight:700;color:var(--mut)}\n#unTbl{display:flex;align-items:center;justify-content:center;gap:18px;margin:10px 0}\n#unTbl .uno-inf{font-size:12px;font-weight:700;color:var(--mut);text-align:center;min-width:64px}\n.uc{position:relative;flex:none;width:54px;height:80px;border-radius:9px;border:3px solid #fff;color:#fff;font-weight:900;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 8px rgba(0,0,0,.35);user-select:none;-webkit-user-select:none;transition:transform .12s,box-shadow .12s}\n.uc b{font-size:24px;text-shadow:0 2px 0 rgba(0,0,0,.28);transform:rotate(-8deg)}\n.uc i{position:absolute;font-style:normal;font-size:11px}\n.uc i.tl{top:2px;left:4px}.uc i.br{bottom:2px;right:4px;transform:rotate(180deg)}\n.uc.k-r{background:#e53935}.uc.k-y{background:#f9a825}.uc.k-g{background:#43a047}.uc.k-b{background:#1e88e5}\n.uc.k-k{background:conic-gradient(#e53935 0 25%,#f9a825 0 50%,#43a047 0 75%,#1e88e5 0)}\n.uc.back{background:#1d1d1f}.uc.back b{color:#e53935;font-size:15px;transform:rotate(-18deg);text-shadow:none}\n.uc.big{width:64px;height:96px}.uc.big b{font-size:30px}\n#unHand{display:flex;gap:6px;overflow-x:auto;padding:16px 6px 10px;margin:0 -4px;touch-action:pan-x pan-y;-webkit-overflow-scrolling:touch}\n#unHand .uc.ok{transform:translateY(-10px);box-shadow:0 0 0 3px rgba(255,255,255,.95),0 8px 16px rgba(0,0,0,.45);cursor:pointer}\n#unHand .uc.no{filter:brightness(.5)}\n#unTbl .uc.ok{box-shadow:0 0 0 4px var(--acc);cursor:pointer}\n#unCol{display:none;margin:6px 0;text-align:center}\n#unCol.on{display:block}\n#unCol .cp{display:flex;gap:10px;justify-content:center;margin:8px 0}\n#unCol .cp button{width:56px;height:56px;border-radius:50%;border:3px solid #fff;cursor:pointer;box-shadow:0 3px 8px rgba(0,0,0,.35)}\n#unUno.on{background:#e53935;color:#fff}\n#unUno.hot{animation:unpulse .9s ease-in-out infinite}\n@keyframes unpulse{50%{transform:scale(1.07)}}\n#unLog{margin-top:10px;font-size:13px;color:var(--mut);font-weight:700;min-height:18px}\n.uno-pl{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 12px;margin:6px 0;border-radius:12px;background:var(--soft);font-weight:800;font-size:14px;text-align:left}\n.uno-pl button{padding:4px 10px;border:0;border-radius:8px;background:var(--panel);color:var(--ink);font-weight:800;cursor:pointer}\n.uno-id{font-size:26px;font-weight:900;letter-spacing:4px;margin:6px 0}\n.unh{font-size:13px;color:var(--mut);margin:10px 0;text-align:center}";document.head.appendChild(st);
['unPw','unId'].forEach(function(id){['keydown','keyup','keypress'].forEach(function(ev){$(id).addEventListener(ev,function(e){e.stopPropagation()})})});

var M='',G=null,R=null,rid='',ptok=0,pt=0,hbt=0,wbusy=0,botT=0,UNOF=false,pend=null,mySeat=-1,lastMc=-1,msgT=0,lt=null,doneSnd='',SPEC=false,RSIG='';
window.__UNOR={get M(){return M},get R(){return R},get rid(){return rid},get spec(){return SPEC},join:function(id){joinRoom(id)},watch:function(id){watchRoom(id)},close:function(){stopRoom();M='';R=null;hideUI()}};
function msg(t){var e=$('unMsg');e.textContent=t||'';clearTimeout(msgT);if(t)msgT=setTimeout(function(){e.textContent=''},2600)}
function seatsOf(r){var a=[],i;for(i=0;i<10;i++){var p=r['p'+i];if(p&&p.u)a.push(i)}return a}
function seatOfMe(r){for(var i=0;i<10;i++){var p=r['p'+i];if(p&&p.u===uid())return i}return -1}
function isBotSeat(r,i){var p=r['p'+i];return !!(p&&p.u==='bot')||String(r.bt||'').indexOf(String(i))>=0}
function view(){
if(M==='off'&&G)return {S:G.S,me:0,names:G.names};
if(M==='on'&&R&&R.status!=='wait'){
var S=fromRoom(R),names=[],i;
for(i=0;i<S.n;i++){var p=R['p'+i];names.push((p?p.n:'?')+((p&&p.u!=='bot'&&isBotSeat(R,i))?' (bot)':''))}
return {S:S,me:seatOfMe(R),names:names}}
return null}

function showUI(){$('unUI').classList.add('on')}
function hideUI(){$('unUI').classList.remove('on');FXKILL();ADMKILL()}
function step(s){['unMode','unOff','unOn'].forEach(function(k){$(k).classList.toggle('on',k===s)});clearInterval(lt);lt=null;
if(s==='unOn'){loadList();lt=setInterval(loadList,3000)}
if(s==='unOff'){segs();$('unScore').textContent='Thành tích vs Bot: thắng '+SC.win+' · thua '+SC.lose}}
function openPick(){$('unPick').classList.add('on');step('unMode')}
function closePick(){clearInterval(lt);lt=null;$('unPick').classList.remove('on')}
function segs(){
[['unBots','data-b',CFG.nb],['unMx','data-m',CFG.mx]].forEach(function(a){
var bs=$(a[0]).querySelectorAll('button');for(var i=0;i<bs.length;i++)bs[i].classList.toggle('on',+bs[i].getAttribute(a[1])===a[2])})}


/* ===== UNO FX: bàn 4 cạnh + xáo/chia/đánh/bốc bài ===== */
(function(){var s=document.createElement('style');s.id='unoFxCss';s.textContent=`
#unUI .olbox{max-width:600px}
#unOpp{display:none}
#unTbl{display:grid;grid-template-columns:84px 1fr 84px;grid-template-rows:auto minmax(130px,auto) auto;grid-template-areas:". t ." "l c r" ". b .";gap:6px;align-items:center;justify-items:center;margin:8px 0;padding:12px 6px;border-radius:24px;background:radial-gradient(ellipse at center,#23895a 0,#16603f 62%,#0f4a31 100%);box-shadow:inset 0 0 0 3px rgba(255,255,255,.14),inset 0 10px 34px rgba(0,0,0,.4);min-height:300px}
.uno-seat{display:flex;flex-direction:column;align-items:center;gap:5px;color:#fff;font-weight:800;font-size:12px;min-width:0;width:100%}
.uno-seat.s-t,.uno-seat.s-b{width:auto;max-width:100%}
.uno-seat.s-t{grid-area:t}.uno-seat.s-l{grid-area:l}.uno-seat.s-r{grid-area:r}.uno-seat.s-b{grid-area:b}
.uno-nm{padding:3px 10px;border-radius:999px;background:rgba(0,0,0,.38);max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.uno-seat.on .uno-nm{background:var(--acc);color:var(--acc-ink)}
.uno-nm.u1{background:#e53935;color:#fff}
@keyframes unoturn{50%{box-shadow:0 0 0 6px rgba(255,255,255,.3)}}
.uno-fan{display:flex;justify-content:center;align-items:center}
.s-l .uno-fan,.s-r .uno-fan{flex-direction:column}
.uno-fan .uc{width:34px;height:50px;border-width:2px;border-radius:6px;box-shadow:0 2px 5px rgba(0,0,0,.45)}
.uno-fan .uc b{font-size:9px}
.uno-cen{grid-area:c;display:flex;flex-direction:column;align-items:center;gap:8px}
.uno-row{display:flex;align-items:center;justify-content:center;gap:18px}
.uno-col{display:flex;flex-direction:column;align-items:center}
.uno-pile{position:relative;width:64px;height:96px;flex:none}
.uno-pile>.uc{position:absolute;box-sizing:border-box}
.uno-pile.ok{cursor:pointer}
.uno-pile.ok>.uc:last-child{box-shadow:0 0 0 4px var(--acc),0 3px 8px rgba(0,0,0,.35)}
.uno-gh{position:absolute;inset:0;border-radius:9px;background:rgba(255,255,255,.14);border:3px solid rgba(255,255,255,.3);box-sizing:border-box}
.uno-lbl,.uno-inf2{font-size:11.5px;font-weight:700;color:#fff;opacity:.9;margin-top:4px;text-align:center}
.uno-inf2{margin:0;display:flex;align-items:center;gap:6px;font-size:13px}
.uno-dot{width:14px;height:14px;border-radius:50%;border:2px solid #fff;display:inline-block}
.uno-fly{position:fixed;left:0;top:0;z-index:70;pointer-events:none;will-change:transform;transform-origin:50% 50%}
.uno-fly .uc{position:absolute;left:0;top:0;width:100%;height:100%;box-sizing:border-box}
@media (max-width:480px){
#unTbl{grid-template-columns:58px 1fr 58px;padding:10px 3px}
.uno-nm{font-size:10.5px;padding:3px 6px}
.uno-fan .uc{width:28px;height:42px}
.uno-row{gap:12px}
}
`;document.head.appendChild(s)})();

var FXR=null,DEAL=null,HIDE={hand:{},disc:0},PV=null,LASTDEAL='',FXTOK=0,FLY=[],FANS=[],FC=[],DISCTOP=null;
function rcOf(cx,cy,w,hh){return {left:cx-w/2,top:cy-hh/2,width:w,height:hh}}
function rotOf(mc){return ((mc*37)%17)-8}
function deckRect(){var e=$('unDeck');return e?e.getBoundingClientRect():rcOf(innerWidth/2,innerHeight/2,64,96)}
function discRect(){var e=$('unDisc');return e?e.getBoundingClientRect():rcOf(innerWidth/2,innerHeight/2,64,96)}
function seatRect(sd,me){
if(sd===me){var hr=$('unHand').getBoundingClientRect();return rcOf(hr.left+hr.width/2,hr.top+Math.min(hr.height,100)/2,54,80)}
var f=FANS[sd],r;
if(!f){r=$('unTbl').getBoundingClientRect();return rcOf(r.left+r.width/2,r.top+r.height/2,34,50)}
r=f.getBoundingClientRect();return rcOf(r.left+r.width/2,r.top+r.height/2,34,50)}
function handElRect(c){
var hd=$('unHand'),k,els=hd.children;
for(k=0;k<els.length;k++)if(els[k]._c===c&&els[k].style.visibility==='hidden')return els[k].getBoundingClientRect();
var hr=hd.getBoundingClientRect();return rcOf(hr.left+hr.width/2,hr.top+40,54,80)}
function FXKILL(keep){
VSIG='';FXTOK++;FLY.forEach(function(e){try{e.remove()}catch(x){}});FLY=[];
DEAL=null;HIDE={hand:{},disc:0};FXR=null;
if(!keep){PV=null;LASTDEAL=''}}
function applyHold(){
var dl=DEAL&&!DEAL.done?DEAL:null,hd=$('unHand'),els=hd?hd.children:[],k,c,left={};
for(c in HIDE.hand)left[c]=HIDE.hand[c];
for(k=0;k<els.length;k++){var e=els[k],hide=false;
if(dl&&dl.me!==undefined&&k>=dl.d[dl.me])hide=true;
else if(left[e._c]>0){left[e._c]--;hide=true}
e.style.visibility=hide?'hidden':''}
FC.forEach(function(o){o.e.style.visibility=(dl&&o.k>=dl.d[o.s])?'hidden':''});
if(DISCTOP)DISCTOP.style.visibility=(dl||HIDE.disc>0)?'hidden':''}
function pop(){var t=DISCTOP;if(t&&t.animate&&t._tr)t.animate([{transform:t._tr+' scale(1.15)'},{transform:t._tr+' scale(1)'}],{duration:200,easing:'ease-out'})}
function fly(o){
var tok=FXTOK;
function go(){
if(tok!==FXTOK)return;
var W=64,H=96,f=typeof o.from==='function'?o.from():o.from,t=typeof o.to==='function'?o.to():o.to;
var el=h('div','uno-fly'),bk=null,fr=null,dur=o.dur||420,rot=o.rot||0;
el.style.width=W+'px';el.style.height=H+'px';
if(o.card&&!o.flip){fr=cardEl(o.card);el.appendChild(fr)}
else{bk=backEl();el.appendChild(bk);if(o.card){fr=cardEl(o.card);el.appendChild(fr)}}
var sx=f.left+f.width/2-W/2,sy=f.top+f.height/2-H/2,ex=t.left+t.width/2-W/2,ey=t.top+t.height/2-H/2,s0=f.width/W,s1=t.width/W;
function T(x,y,s,r){return 'translate('+x+'px,'+y+'px) scale('+s+') rotate('+r+'deg)'}
el.style.transform=T(sx,sy,s0,0);
document.body.appendChild(el);FLY.push(el);
var a=el.animate([{transform:T(sx,sy,s0,0)},{transform:T((sx+ex)/2,(sy+ey)/2-26,Math.max(s0,s1)*1.12,rot/2),offset:.5},{transform:T(ex,ey,s1,rot)}],{duration:dur,easing:'cubic-bezier(.25,.7,.25,1)',fill:'both'});
if(fr&&bk){
fr.style.transform='scaleX(0)';
bk.animate([{transform:'scaleX(1)'},{transform:'scaleX(0)'}],{duration:dur*.25,delay:dur*.3,fill:'both'});
fr.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:dur*.25,delay:dur*.55,fill:'both'})}
a.onfinish=function(){var i=FLY.indexOf(el);if(i>=0)FLY.splice(i,1);try{el.remove()}catch(x){}if(tok===FXTOK&&o.done)o.done()}}
if(o.delay)setTimeout(go,o.delay);else go()}
function shuffleFx(){
var tok=FXTOK,N=8,W=64,H=96,els=[],i,d=deckRect(),cx=d.left+d.width/2-W/2,cy=d.top+d.height/2-H/2;
for(i=0;i<N;i++){var el=h('div','uno-fly');el.style.width=W+'px';el.style.height=H+'px';el.appendChild(backEl());
el.style.transform='translate('+cx+'px,'+cy+'px)';document.body.appendChild(el);FLY.push(el);els.push(el)}
var R1=240,ST=20,RET=220,ROUND=R1+ST*N+RET+40,rounds=1,D=ROUND*rounds;
els.forEach(function(el,i){
var sd=i%2?1:-1,ox=sd*56,oy=-6-(i>>1)*.8,rr=sd*10,kf=[];
function K(o,x,y,r){return {offset:o/D,transform:'translate('+(cx+x)+'px,'+(cy+y)+'px) rotate('+r+'deg)',easing:'ease-in-out'}}
kf.push(K(0,0,-i*.6,0));
for(var r=0;r<rounds;r++){var b=r*ROUND;
kf.push(K(b+R1,ox,oy,rr));kf.push(K(b+R1+i*ST,ox,oy,rr));kf.push(K(b+R1+i*ST+RET,0,-i*.6,0));kf.push(K(b+ROUND,0,-i*.6,0))}
kf[kf.length-1].offset=1;
el.animate(kf,{duration:D,fill:'both'})});
setTimeout(function(){els.forEach(function(e){var k=FLY.indexOf(e);if(k>=0)FLY.splice(k,1);try{e.remove()}catch(x){}})},D+30);
return D}
function startDeal(S,me,dk){
var n=S.n,order=[],r,k,idx=0,deck;
for(r=0;r<n;r++)order.push((me+r)%n);
DEAL={dk:dk,done:false,me:me,n:n,d:S.h.map(function(){return 0})};
var tok=FXTOK,cnt=S.h[0].length,total=cnt*n,T0=shuffleFx()+80,STG=28;
for(k=0;k<cnt;k++)order.forEach(function(sd){
(function(sd,ix){
fly({from:deckRect,to:function(){return seatRect(sd,me)},delay:T0+ix*STG,dur:380,rot:Math.random()*30-15,
done:function(){if(!DEAL)return;DEAL.d[sd]++;if(ix%3===0)sfx('click');applyHold();if(ix===total-1)finishDeal(S)}})
})(sd,idx++)});
setTimeout(function(){if(tok!==FXTOK||!DEAL||DEAL.done)return;FXKILL(1);render()},T0+total*STG+3500)}
function finishDeal(S){
DEAL.done=true;HIDE.disc++;applyHold();
fly({from:deckRect,to:discRect,card:S.top,flip:true,dur:520,rot:rotOf(S.mc),done:function(){HIDE.disc--;applyHold();pop()}})}
function ARENA(S,V,myTurn){if(S.win>=0&&S.n>3){if(RKSHOW(S,V))return}else{var __t=$('unTbl');__t.classList.remove('rk');__t.removeAttribute('data-rk');clearTimeout(RKT.t)}
var tbl=$('unTbl'),n=S.n,me=V.me<0?0:V.me,names=V.names,i,k;
tbl.innerHTML='';FANS=[];FC=[];var many=n>4,top=null;tbl.classList.toggle('many',many);if(many){top=h('div','uno-many');tbl.appendChild(top)}
var map=n===2?['b','t']:n===3?['b','l','r']:['b','l','t','r'];
for(i=0;i<n;i++){
var a=many?(i===me?'b':'t'):map[(i-me+n)%n],c=S.h[i].length,on=S.t===i&&S.win<0,u1=c===1&&S.win<0;
var seat=h('div','uno-seat s-'+a+(on?' on':''));
var nm=seatInfo(i,S,V);
if(a==='b'){seat.appendChild(nm)}
else{
var fan=h('div','uno-fan'),vis=Math.min(c,many?5:14),ov=a==='t'?(c<=7?-16:c<=11?-22:-26):(c<=7?-34:c<=10?-38:-43);
for(k=0;k<vis;k++){var bc=AXSHOWN()?cardEl(S.h[i][k]||'r0'):backEl();
if(k>0){if(a==='t')bc.style.marginLeft=ov+'px';else bc.style.marginTop=ov+'px'}
if(isAdm()){(function(si,card){bc.style.cursor=AX.tool==='zap'?'crosshair':'';bc.onclick=function(){admFan(si,card)}})(i,S.h[i][k]);}
FC.push({e:bc,s:i,k:k});fan.appendChild(bc)}
FANS[i]=fan;
if(a==='t'){seat.appendChild(nm);seat.appendChild(fan)}else{seat.appendChild(fan);seat.appendChild(nm)}}
if(many&&a!=='b'){seat.style.order=(i-me+n)%n;top.appendChild(seat)}else tbl.appendChild(seat)}
var cen=h('div','uno-cen'),row=h('div','uno-row');
var dkw=h('div','uno-col'),dk=h('div','uno-pile'+((myTurn&&!S.dw)?' ok':''));dk.id='unDeck';
for(k=2;k>=0;k--){var b=backEl();b.classList.add('big');b.style.left=(k*2)+'px';b.style.top=(k*2)+'px';dk.appendChild(b)}
if(myTurn&&!S.dw)dk.onclick=function(){act('draw')};
dkw.appendChild(dk);dkw.appendChild(h('div','uno-lbl','Bốc ('+S.dk.length+')'));
var dc=h('div','uno-pile');dc.id='unDisc';
var g1=h('div','uno-gh'),g2=h('div','uno-gh');
g1.style.transform='rotate('+(rotOf(S.mc+5)*2)+'deg)';g2.style.transform='rotate('+(rotOf(S.mc+11)*2)+'deg)';
dc.appendChild(g1);dc.appendChild(g2);
var tp=cardEl(S.top);tp.classList.add('big');tp._tr='rotate('+rotOf(S.mc)+'deg)';tp.style.transform=tp._tr;
tp.style.boxShadow='0 0 0 5px '+HEX[S.col]+',0 4px 12px rgba(0,0,0,.4)';dc.appendChild(tp);DISCTOP=tp;if(isAdm()){dc.style.cursor=AX.tool==='zap'?'crosshair':'';dc.onclick=function(){if(AX.tool==='zap')admZap('t',0,S.top)}}
row.appendChild(dkw);row.appendChild(dc);cen.appendChild(row);
var inf=h('div','uno-inf2'),dot=h('span','uno-dot');dot.style.background=HEX[S.col];
inf.appendChild(dot);inf.appendChild(document.createTextNode(CN[S.col]+' '+(S.dr===1?'↻':'↺')));
cen.appendChild(inf);tbl.appendChild(cen)}
function FX(S,V){
var key=M==='on'?'on'+rid:'off'+((G&&G.gid)||''),me=V.me<0?0:V.me,n=S.n,i,k;
var reduce=!!(window.__ULTRA||(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches));
var lens=S.h.map(function(a){return a.length}),hand=V.me>=0?S.h[V.me].slice():[];
var pv=PV;if(pv&&pv.key!==key){FXKILL();pv=null}
PV={key:key,mc:S.mc,len:lens,hand:hand};
var dk=key+'|'+S.mc;ZAPFX(S,V,key,me);
if(/\|n$/.test(S.lg)&&LASTDEAL!==dk){
if(DEAL||FLY.length){var keep=PV;FXKILL();PV=keep}
LASTDEAL=dk;if(!reduce)startDeal(S,me,dk);applyHold();return}
if(DEAL&&!DEAL.done){applyHold();return}
if(!pv||reduce||S.mc<=pv.mc||S.win===-2){applyHold();return}
var p=String(S.lg).split('|'),who=+p[0],played=(p[1]==='p'||p[1]==='w'),base=played?260:0;
if(played){
var fromF=(who===V.me&&FXR)?FXR:function(){return seatRect(who,me)};FXR=null;
HIDE.disc++;
fly({from:fromF,to:discRect,card:S.top,flip:who!==V.me,dur:460,rot:rotOf(S.mc),done:function(){HIDE.disc--;applyHold();pop()}})}
for(i=0;i<n;i++){
var d=lens[i]-(pv.len[i]||0)+((played&&i===who)?1:0);
if(d<=0)continue;
if(i===V.me){
var left={},nw=[];
pv.hand.forEach(function(c){left[c]=(left[c]||0)+1});
hand.forEach(function(c){if(left[c]>0)left[c]--;else nw.push(c)});
nw.slice(0,8).forEach(function(c,kk){
HIDE.hand[c]=(HIDE.hand[c]||0)+1;
fly({from:deckRect,to:function(){return handElRect(c)},card:c,flip:true,dur:440,delay:base+kk*140,
done:function(){HIDE.hand[c]--;applyHold()}})})}
else{
(function(sd){for(k=0;k<Math.min(d,4);k++)fly({from:deckRect,to:function(){return seatRect(sd,me)},dur:380,delay:base+k*150,rot:Math.random()*24-12})})(i)}}
applyHold()}


/* ===== UNO GAME: hẹn giờ · nút UNO chung · chat · admin + tia sét ===== */
(function(){var s=document.createElement('style');s.id='unoGameCss';s.textContent=`
#unTm{display:none;position:relative;height:22px;border-radius:11px;background:rgba(128,128,128,.28);overflow:hidden;margin:6px 0;font-weight:800;font-size:12px;text-align:center}
#unTm i{position:absolute;left:0;top:0;bottom:0;width:100%;background:var(--acc2);transition:width .25s linear}
#unTm.low i{background:#e53935}
#unTm span{position:relative;line-height:22px;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.7)}
#unCall{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:60;display:none;flex-direction:column;align-items:center;justify-content:center;width:150px;height:150px;border-radius:50%;border:6px solid #fff;background:#e53935;color:#fff;font-weight:900;cursor:pointer;box-shadow:0 8px 30px rgba(0,0,0,.55);animation:uncall .7s ease-in-out infinite;padding:0}
#unCall b{font-size:40px;line-height:1}
#unCall small{font-size:11px!important;max-width:120px;text-align:center;margin-top:4px;opacity:1!important}
@keyframes uncall{50%{transform:translate(-50%,-50%) scale(1.1)}}
#unChat{margin:12px 0 0;text-align:left}
#unCl{height:150px;overflow-y:auto;padding:8px;border-radius:12px;background:var(--soft);font-size:13px;word-break:break-word}
.unbub{position:fixed;z-index:75;max-width:210px;padding:6px 11px;border-radius:14px;background:#fff;color:#111;font-size:13px;font-weight:700;line-height:1.35;box-shadow:0 3px 12px rgba(0,0,0,.4);pointer-events:none;transform:translate(-50%,-100%);animation:unbin .18s ease-out}
.unbub img{display:block;max-width:90px;max-height:90px;border-radius:8px}
@keyframes unbin{from{opacity:0;transform:translate(-50%,-80%) scale(.6)}}
#unAdmBar{margin:10px 0;text-align:left}
#unAdm{display:none;margin-top:8px;padding:10px;border:1px dashed var(--acc);border-radius:12px;background:var(--soft);font-size:13px;color:var(--ink)}
#unAdm.on{display:block}
#unAdm b{display:block;margin:10px 0 4px}
#unAdm label{display:flex;align-items:center;gap:8px;margin:5px 0;font-weight:700}
#unAdm select,#unAdm input[type=number]{padding:6px 8px;border-radius:8px;border:1px solid var(--line);background:var(--panel);color:var(--ink);font-size:14px}
#unAdm input[type=number]{width:64px}
#unAdm input[type=checkbox]{width:18px;height:18px}
.uxrow{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:5px 0;font-weight:700}
.uxacts{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
.uxacts button{flex:1 1 auto;padding:9px 10px;border-radius:10px;border:0;background:var(--panel);color:var(--ink);font-weight:700;font-size:13px;cursor:pointer}
.uxacts button.on{outline:3px solid var(--acc);background:var(--me)}
.uxpal{display:flex;flex-wrap:wrap;gap:4px;margin:6px 0}
.uxpal button{width:32px;height:44px;border-radius:6px;border:2px solid #fff;color:#fff;font-weight:900;font-size:14px;cursor:pointer;padding:0;text-shadow:0 1px 0 rgba(0,0,0,.35)}
.uxpal button.on{outline:3px solid var(--acc);transform:translateY(-3px)}
#uxHint{margin:6px 0 0;font-size:12px;color:var(--mut)}
#uxErr{color:#e53935;font-size:12px;margin-top:4px}
`;document.head.appendChild(s)})();

var CP='uno_chat',AX={on:false,any:false,free:false,again:false,show:false,tool:null,card:'r1'},ZR=null,UCP='',ZS={},HU={k:'',t:0},TT={k:'',at:0,busy:0},UC={sig:'',busy:0,last:0},UCS={},ADT=[],ACX=null,ZCV=null;
function isAdm(){try{return !!(window.__isAdm&&window.__isAdm())}catch(e){return false}}
function AXSHOWN(){return isAdm()&&AX.show}
function fmt(ts){var d=new Date(ts||0);return ('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)}
function ucKey(S){return (M==='on'?rid:'off'+((G&&G.gid)||''))+'|'+(S.uk|0)}

/* ---------- UNO chung ---------- */
function resolveUno(S,presser){
var w=S.uw;if(w<0||S.win>=0)return;
if(presser===w){S.lg=w+'|U'}else{drawN(S,w,2);S.lg=w+'|c|'+presser}
S.uw=-1;S.mc++}
/* ver.52: kết thúc pha 'hết bài chờ hô UNO'. ok=true: thắng/về đích. ok=false: phạt 5 lá */
function resolveFin(S,ok){
var w=(S.fw==null?-1:S.fw|0);if(w<0||S.win>=0)return;
S.fw=-1;
if(ok){finish(S,w);S.uw=-1;
 if(S.win>=0){S.lg=w+'|w|'+S.top}
 else{if(S.t===w)S.t=adv(S,w);S.lg=w+'|U'}}
else{drawN(S,w,5);S.lg=w+'|F'}
S.mc++}
function autoMove(S,s){doDraw(S,s);if(S.win<0&&S.t===s&&S.dw)doPass(S,s);S.lg=s+'|T'}
var UCD={k:'',at:0};
function UCALL(S,V){
var b=$('unCall');if(!b)return;
var fw=(S.fw==null?-1:S.fw|0),isF=fw>=0;
var open=(S.uw>=0||isF)&&S.win<0&&V.me>=0&&!(DEAL&&!DEAL.done)&&UCP!==ucKey(S)&&!unBlk();
var cdS=(S.cd==null?5:S.cd|0),utS=(S.ut==null?5:S.ut|0),left=0,wl=0,el=0;
if(open){var k=ucKey(S);if(UCD.k!==k){UCD.k=k;UCD.at=Date.now()}
el=Date.now()-UCD.at;
left=Math.max(0,cdS*1000-el);
if(isF)wl=Math.max(0,utS*1000-Math.max(0,el-cdS*1000))}
b.style.display=open?'flex':'none';
if(!open)return;
var big=b.querySelector('b'),sm=b.querySelector('small');
function wait(){b.style.background='#555';b.style.animation='none';b.style.cursor='default';b.setAttribute('data-wait','1')}
function go(){b.style.background='';b.style.animation='';b.style.cursor='';b.removeAttribute('data-wait')}
var who=isF?fw:S.uw,mine=(who===V.me),nm=mine?'Bạn':V.names[who];
if(left>0){big.textContent=Math.ceil(left/1000);
if(isF)sm.textContent=mine?'Bạn hết bài — chuẩn bị bấm UNO để thắng!':(nm+' hết bài — chờ '+nm+' hô UNO!');
else sm.textContent=mine?'Bạn còn 1 lá — chuẩn bị bấm UNO!':(nm+' còn 1 lá — chuẩn bị bắt!');
wait()}
else if(isF){
if(mine){big.textContent='UNO!';sm.textContent='Bấm UNO trong '+Math.ceil(wl/1000)+'s kẻo bị phạt 5 lá!';go()}
else{big.textContent=Math.ceil(wl/1000);sm.textContent=nm+' phải hô UNO — không kịp sẽ bị phạt 5 lá';wait()}}
else{big.textContent='UNO!';
sm.textContent=mine?'Bạn còn 1 lá — bấm trước người khác!':(nm+' còn 1 lá — bấm để bắt!');
go()}}
function pressUno(force){var __cb=$('unCall');if(force!==true&&__cb&&__cb.getAttribute('data-wait'))return;
var V=view();if(!V||V.me<0)return;var S=V.S;var fw=(S.fw==null?-1:S.fw|0);
if(fw>=0){if(V.me!==fw||S.win>=0)return}else if(S.uw<0||S.win>=0)return;
if(unBlk()){msg('Admin đã chặn hô UNO');return}
var key=ucKey(S);if(UCP===key)return;UCP=key;sfx('click');
if(M==='off'){var S2=clone(S);if(fw>=0)resolveFin(S2,true);else resolveUno(S2,0);G.S=S2;clearTimeout(G.uT);G.uT=0;clearTimeout(G.fT);G.fT=0;offAfter();return}
api('PUT',RP+'/'+rid+'/uc/'+V.me,{m:S.mc,t:{'.sv':'timestamp'}}).catch(function(e){UCP='';msg('Lỗi: '+e.message)});
render()}
function offUno(){
if(!G)return;var S=G.S;
if(S.fw>=0&&S.win<0){
 if(G.fK===S.uk)return;G.fK=S.uk;clearTimeout(G.fT);var fuk=S.uk;
 G.fT=setTimeout(function(){G.fT=0;if(!G||M!=='off')return;var S2=G.S;if(!(S2.fw>=0)||S2.uk!==fuk)return;resolveFin(S2,false);offAfter()},CDW()+UTW()+300);
 return}
if(S.uw<0||S.win>=0){clearTimeout(G.uT);G.uT=0;G.uK=-1;return}
if(G.uK===S.uk)return;G.uK=S.uk;clearTimeout(G.uT);if(isAdm()&&AX.bun)return;
var who=-1,delay=0,nb=S.n-1;
if(S.uw>0){if(Math.random()<.85){who=S.uw;delay=CDW()+1300+Math.random()*1500}}
else if(nb>0&&Math.random()<.3){who=1+Math.floor(Math.random()*nb);delay=CDW()+2600+Math.random()*2200}
if(who<0)return;
var uk=S.uk;
G.uT=setTimeout(function(){G.uT=0;if(!G||M!=='off')return;var S2=G.S;if(S2.uw<0||S2.uk!==uk)return;resolveUno(S2,who);offAfter()},delay)}
function schedUnoHost(){
var uw=R.uw==null?-1:R.uw|0,uk=R.uk|0;if(uw<0)return;if(xbOn())return;
var key=rid+'|'+uk;if(HU.k===key)return;HU.k=key;clearTimeout(HU.t);
var bots=[],i,who=-1,delay=0;
for(i=0;i<(R.n||0);i++)if(isBotSeat(R,i)&&i!==uw)bots.push(i);
if(isBotSeat(R,uw)){if(Math.random()<.85){who=uw;delay=CDW()+1300+Math.random()*1500}}
else if(bots.length&&Math.random()<.25){who=bots[Math.floor(Math.random()*bots.length)];delay=CDW()+2800+Math.random()*2200}
if(who<0)return;
HU.t=setTimeout(function(){
if(!R||M!=='on'||R.status!=='play'||(R.uw|0)!==uw||(R.uk|0)!==uk||wbusy||!R.host||R.host.u!==uid())return;
var S=fromRoom(R);resolveUno(S,who);var p=toPatch(S,R);p.uc=null;write(p);render()},delay)}
var HF={k:'',at:0};
function hostFin(fw){
var uc=R.uc||{},e=uc[fw],ok=!!(e&&typeof e.t==='number'&&(e.m|0)>=(R.uk|0));
var key=rid+'|'+(R.uk|0);if(HF.k!==key){HF.k=key;HF.at=Date.now()}
var tot=((R.cd==null?5:R.cd|0)+(R.ut==null?5:R.ut|0))*1000+1500;
if(!ok&&Date.now()-HF.at<tot)return true;
var S=fromRoom(R);resolveFin(S,ok);var p=toPatch(S,R);p.uc=null;write(p);render();return true}
function hostUno(){
if(!R||!R.host||R.host.u!==uid()||wbusy)return false;
var fw0=R.fw==null?-1:R.fw|0;if(fw0>=0)return hostFin(fw0);
var uw=R.uw==null?-1:R.uw|0;
if(uw<0){if(R.uc){write(mk('uc',null));return true}return false}
var best=-1,bt=1e18,uc=R.uc||{},k;
for(k in uc){var e=uc[k];if(!e||typeof e.t!=='number')continue;if((e.m|0)<(R.uk|0))continue;var sd=+k;if(!(sd>=0&&sd<(R.n||0)))continue;if(xbOn()&&!xbAdm(sd))continue;if(e.t<bt){bt=e.t;best=sd}}
if(best>=0){var S=fromRoom(R);resolveUno(S,best);var p=toPatch(S,R);p.uc=null;write(p);render();return true}
schedUnoHost();return false}

/* ---------- hẹn giờ lượt ---------- */
function enforce(S,V){
var now=Date.now();
if(M==='off'){if(S.t!==0||!G||G.S.win>=0)return;var S2=clone(S);autoMove(S2,0);G.S=S2;TT.at=now;offAfter();return}
if(M!=='on'||!R||!R.host||R.host.u!==uid()||wbusy||TT.busy||isBotSeat(R,S.t))return;
TT.busy=1;TT.at=now;
api('GET',RP+'/'+rid).then(function(v){
if(!v||M!=='on'||(v.mc|0)!==(R.mc|0)||v.status!=='play')return;
var S2=fromRoom(v);if(S2.win>=0)return;
autoMove(S2,S2.t);write(toPatch(S2,v));render()
}).catch(function(){}).then(function(){TT.busy=0})}
(function(){
var bar=document.createElement('div');bar.id='unTm';bar.appendChild(document.createElement('i'));bar.appendChild(document.createElement('span'));
$('unTbl').parentNode.insertBefore(bar,$('unTbl'));
var cb=document.createElement('button');cb.type='button';cb.id='unCall';cb.innerHTML='<b>UNO!</b><small></small>';
cb.onclick=function(e){e.stopPropagation();pressUno()};$('unUI').appendChild(cb);
setInterval(function(){
if(!$('unUI').classList.contains('on')){return}
var V=view();
$('unChat').style.display=(M==='on'&&R)?'':'none';
if(!V){bar.style.display='none';return}
var S=V.S,now=Date.now(),key=S.mc+'|'+S.t+'|'+S.win+'|'+(S.dw?1:0)+'|'+S.tl;
if(TT.k!==key||(DEAL&&!DEAL.done)){TT.k=key;TT.at=now}
var tl=S.tl|0;
if(!(tl>0&&S.win<0&&(M==='on'||S.t===0))){bar.style.display='none';return}
var rem=tl*1000-(now-TT.at);
bar.style.display='block';
bar.firstChild.style.transform='scaleX('+Math.max(0,Math.min(1,rem/(tl*1000)))+')';
var tx='⏱ '+Math.max(0,Math.ceil(rem/1000))+'s · '+(S.t===V.me?'lượt bạn':(V.names[S.t]||'?'));if(bar.lastChild.textContent!==tx)bar.lastChild.textContent=tx;
bar.classList.toggle('low',rem<8000);
if(rem<=0&&!(DEAL&&!DEAL.done)&&!(S.fw>=0))enforce(S,V)},250)})();

/* ---------- chat ---------- */
function fbq(path,q,m,b){return fetch(DB+'/'+path+'.json'+(q?'?'+q:''),{method:m||'GET',body:b===undefined?undefined:JSON.stringify(b),cache:'no-store'}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json()})}
function umsg(m,mine){var d=document.createElement('div');d.className='tdm'+(mine?' me':'');var b=document.createElement('b');b.textContent=m.n||'?';
var i=document.createElement('i');i.textContent=fmt(m.ts);d.appendChild(b);d.appendChild(window.__chatFx?window.__chatFx.body(m.t):document.createTextNode(': '+(m.t||'')));d.appendChild(i);return d}
function bubble(rc,m){
var x=window.__chatFx?window.__chatFx.parse(m.t):{k:'t',v:String(m.t||'')};
var b=document.createElement('div');b.className='unbub';
if(x.k==='i'){var im=document.createElement('img');im.src=x.v;b.appendChild(im)}
else if(x.k==='e'){var sp=document.createElement('span');sp.style.fontSize=x.v.length>3?'16px':'30px';sp.textContent=x.v;b.appendChild(sp)}
else b.textContent=x.v.length>60?x.v.slice(0,57)+'…':x.v;
b.style.left=Math.min(innerWidth-110,Math.max(110,rc.left+rc.width/2))+'px';b.style.top=(rc.top-6)+'px';
document.body.appendChild(b);setTimeout(function(){b.remove()},2400)}
function chatBubbles(v,id){
var first=!UCS[id],seen=UCS[id]||(UCS[id]={});
Object.keys(v).forEach(function(k){
if(seen[k])return;seen[k]=1;if(first)return;
var m=v[k],V=view();if(!m||!R||!V)return;
var seat=-1,i;for(i=0;i<10;i++){var p=R['p'+i];if(p&&p.u===m.u)seat=i}
if(seat<0)return;
bubble(seatRect(seat,V.me<0?0:V.me),m)})}
async function chatPoll(){
if(M!=='on'||!rid||!$('unUI').classList.contains('on')||UC.busy)return;UC.busy=1;var id=rid;
try{var v=await fbq(CP+'/'+id,'orderBy='+encodeURIComponent('"$key"')+'&limitToLast=80');if(id!==rid)return;
v=v||{};var ks=Object.keys(v).sort(),sig=ks.join('|');
chatBubbles(v,id);
if(sig!==UC.sig){UC.sig=sig;var box=$('unCl'),me=uid();box.innerHTML='';
if(!ks.length)box.innerHTML='<div class="tdhint">Chưa có tin nhắn.</div>';
ks.forEach(function(k){box.appendChild(umsg(v[k],v[k].u===me))});box.scrollTop=box.scrollHeight}
}catch(e){if(!UC.sig){UC.sig='err';$('unCl').innerHTML='<div class="tdhint">Không tải được chat ('+e.message+'). Cần thêm Rules Firebase cho nhánh uno_chat.</div>'}}
finally{UC.busy=0}}
async function sendChat(raw){
var t=(typeof raw==='string'?raw:$('unCi').value.trim());
if(!t||M!=='on'||!R||Date.now()-UC.last<700)return;UC.last=Date.now();if(typeof raw!=='string')$('unCi').value='';
try{await fbq(CP+'/'+rid,'','POST',{u:uid(),n:pname(),t:(window.__chatFx?window.__chatFx.cut(t):t.slice(0,300)),ts:Date.now()});UC.sig='';chatPoll()}
catch(e){alert('Không gửi được tin nhắn: '+e.message)}}
(function(){
var cx=document.createElement('div');cx.id='unChat';cx.className='tdchat';cx.style.display='none';
cx.innerHTML='<div class="tdch"><span>💬 Chat phòng</span></div><div id="unCl"></div><div class="tdci"><input id="unCi" class="in" maxlength="300" placeholder="Nhắn tin…" autocomplete="off"><button type="button" id="unCs">Gửi</button></div>';
var row=$('unNew').parentNode;row.parentNode.insertBefore(cx,row);
['keydown','keyup','keypress'].forEach(function(ev){$('unCi').addEventListener(ev,function(e){e.stopPropagation()})});
$('unCi').addEventListener('keydown',function(e){if(e.key==='Enter')sendChat()});
$('unCs').onclick=function(){sendChat()};
if(window.__chatFx)window.__chatFx.mount('unCi','unCs',sendChat);
setInterval(chatPoll,1500)})();

/* ---------- tia sét ---------- */
function zapCanvas(){
if(!ZCV){ZCV=document.createElement('canvas');ZCV.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;z-index:80;pointer-events:none';document.body.appendChild(ZCV)}
ZCV.width=innerWidth;ZCV.height=innerHeight;return ZCV}
function boltPts(x0,y0,x1,y1){
var pts=[[x0,y0],[x1,y1]],off=Math.hypot(x1-x0,y1-y0)*.2,d,i;
for(d=0;d<6;d++){var np=[];for(i=0;i<pts.length-1;i++){var a=pts[i],b=pts[i+1];np.push(a,[(a[0]+b[0])/2+(Math.random()-.5)*off,(a[1]+b[1])/2+(Math.random()-.5)*off*.35])}np.push(pts[pts.length-1]);pts=np;off*=.58}
return pts}
function strokePts(g,pts,w,col,a){g.beginPath();pts.forEach(function(p,i){if(i)g.lineTo(p[0],p[1]);else g.moveTo(p[0],p[1])});g.lineWidth=w;g.strokeStyle=col.replace('A',a);g.stroke()}
function thunder(){
try{ACX=ACX||new (window.AudioContext||window.webkitAudioContext)();if(ACX.state==='suspended')ACX.resume();
var t=ACX.currentTime,len=Math.floor(ACX.sampleRate*1.6),buf=ACX.createBuffer(1,len,ACX.sampleRate),d=buf.getChannelData(0),i;
for(i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.2);
var src=ACX.createBufferSource();src.buffer=buf;
var lp=ACX.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(5000,t);lp.frequency.exponentialRampToValueAtTime(220,t+1.2);
var g=ACX.createGain();g.gain.setValueAtTime(.9,t);g.gain.exponentialRampToValueAtTime(.001,t+1.5);
src.connect(lp);lp.connect(g);g.connect(ACX.destination);src.start(t)}catch(e){}}
function zapBolt(x,y,hit){
var cv=zapCanvas(),g=cv.getContext('2d'),W=cv.width,H=cv.height,t0=performance.now(),hitDone=0,parts=[],sx=x+(Math.random()-.5)*220,path,br,lastGen=0,i;
function gen(){path=boltPts(sx,-20,x,y);br=[];for(var k=0;k<3;k++){var a=path[Math.floor(path.length*(.2+Math.random()*.5))];br.push(boltPts(a[0],a[1],a[0]+(Math.random()-.5)*260,a[1]+90+Math.random()*140))}}
gen();
var fl=document.createElement('div');fl.style.cssText='position:fixed;inset:0;background:#dfe9ff;z-index:79;pointer-events:none;opacity:0';document.body.appendChild(fl);
function frame(now){
var t=now-t0;g.clearRect(0,0,W,H);
if(t>=120&&!hitDone){hitDone=1;if(hit)hit();for(i=0;i<22;i++){var an=Math.random()*Math.PI*2,sp=1.5+Math.random()*5;parts.push({x:x,y:y,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp-2,l:1})}}
var a=t<260?1:Math.max(0,1-(t-260)/220);
if(a>0){if(now-lastGen>55){lastGen=now;gen()}
strokePts(g,path,12,'rgba(130,160,255,A)',a*.28);strokePts(g,path,5,'rgba(190,215,255,A)',a*.6);strokePts(g,path,2,'rgba(255,255,255,A)',a);
br.forEach(function(b){strokePts(g,b,6,'rgba(150,175,255,A)',a*.3);strokePts(g,b,1.6,'rgba(255,255,255,A)',a*.85)})}
fl.style.opacity=String(a>0?(Math.random()*.5+.08):0);
parts.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=.22;p.l-=.022;if(p.l>0){g.fillStyle='rgba(255,'+Math.floor(150+p.l*100)+',60,'+p.l+')';g.fillRect(p.x,p.y,3,3)}});
if(t<900)requestAnimationFrame(frame);else{g.clearRect(0,0,W,H);fl.remove()}}
requestAnimationFrame(frame)}
function burn(card,rc){
var W=64,H=96,el=h('div','uno-fly');el.style.width=W+'px';el.style.height=H+'px';
el.appendChild(/^[rygbk][0-9sdrwf]$/.test(card||'')?cardEl(card):backEl());
var x=rc.left+rc.width/2-W/2,y=rc.top+rc.height/2-H/2,sc=rc.width/W;
function T(dy,s,r){return 'translate('+x+'px,'+(y+dy)+'px) scale('+s+') rotate('+r+'deg)'}
el.style.transform=T(0,sc,0);document.body.appendChild(el);
var a=el.animate([{transform:T(0,sc,0),filter:'brightness(5)',opacity:1},{transform:T(0,sc*1.05,3),filter:'brightness(.25) sepia(1) saturate(4) hue-rotate(-20deg)',opacity:1,offset:.3},{transform:T(-22,sc*.7,10),filter:'brightness(0)',opacity:0}],{duration:950,fill:'forwards',easing:'ease-out'});
a.onfinish=function(){try{el.remove()}catch(e){}}}
function shake(){var t=$('unTbl');if(t&&t.animate)t.animate([{transform:'translate(0,0)'},{transform:'translate(-6px,2px)'},{transform:'translate(6px,-2px)'},{transform:'translate(-3px,1px)'},{transform:'none'}],{duration:340})}
function playZap(kind,seat,card,V,me){
var rc,hr;
if(kind==='h'){
if(seat===V.me){if(ZR){rc=ZR}else{hr=$('unHand').getBoundingClientRect();rc=rcOf(hr.left+hr.width/2,hr.top+40,54,80)}}
else rc=seatRect(seat,me)}
else rc=discRect();
ZR=null;
var cx=rc.left+rc.width/2,cy=rc.top+rc.height/2;
var lp=String(V.S.zp||'').split('|');
if(lp[4]==='L'){leviShow(rc,lp[5],parseInt(lp[6],36)||0,parseInt(lp[7],36)||0,function(){burn(card,rc);shake()});return}
thunder();
zapBolt(cx,cy,function(){burn(card,rc);shake()})}
function ZAPFX(S,V,key,me){
var z=S.zp||'';
if(ZS[key]===undefined){ZS[key]=z;return}
if(z===ZS[key])return;
ZS[key]=z;if(!z)return;
if(window.__ULTRA||(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches))return;
var p=z.split('|');if(p.length<4)return;
playZap(p[1],+p[2],p[3],V,me)}


var UP_DB=DB+'/chess_levi_av/',UPC={};
function okImg(u){return typeof u==='string'&&/^(data:image\/|https:\/\/)/.test(u)&&u.length<=130000}
function lsGet(k){try{return localStorage.getItem(k)||''}catch(e){return ''}}
function letterAv(n){var c=(String(n||'?').trim().charAt(0)||'?').toUpperCase(),x=0,i;for(i=0;i<String(n).length;i++)x=(x*31+String(n).charCodeAt(i))|0;
return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="hsl('+(Math.abs(x)%360)+',45%,42%)"/><text x="32" y="44" text-anchor="middle" font-size="34" font-weight="700" fill="#fff" font-family="Arial">'+c.replace(/[<>&]/g,'?')+'</text></svg>')}
function lvC(){return window.__lv?window.__lv.C():null}
function myImg(){var c=lvC();if(isAdm()&&c&&okImg(c.img))return c.img;var p=lsGet('skynohope_pav');return okImg(p)?p:''}
function peerImg(u){var c=UPC[u]||(UPC[u]={img:'',t:0});
if(Date.now()-c.t>20000){c.t=Date.now();fetch(UP_DB+encodeURIComponent(u)+'.json',{cache:'no-store'}).then(function(r){return r.json()}).then(function(v){var i=v&&okImg(v.img)?v.img:'';if(i!==c.img){c.img=i;if($('unUI').classList.contains('on'))render()}}).catch(function(){})}
return c.img}
var upPub='';
function pubAv(){var i=myImg();if(!i)return;var k=i.length+i.slice(-30);if(k===upPub)return;upPub=k;
fetch(UP_DB+encodeURIComponent(uid())+'.json',{method:'PUT',cache:'no-store',body:JSON.stringify({img:i,v:Date.now()})}).then(function(r){if(!r.ok)upPub=''}).catch(function(){upPub=''})}
var upFile=document.createElement('input');upFile.type='file';upFile.accept='image/*';upFile.style.display='none';document.body.appendChild(upFile);
upFile.onchange=function(){var f=this.files&&this.files[0];this.value='';if(!f)return;var fr=new FileReader();
fr.onload=function(){var im=new Image();im.onload=function(){var c=document.createElement('canvas');c.width=c.height=128;var m=Math.min(im.width,im.height);
c.getContext('2d').drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,128,128);
try{localStorage.setItem('skynohope_pav',c.toDataURL('image/jpeg',.82))}catch(e){msg('Không lưu được ảnh');return}
upPub='';if(M==='on')pubAv();render()};im.onerror=function(){msg('Ảnh không hợp lệ')};im.src=fr.result};fr.readAsDataURL(f)};
function seatInfo(seat,S,V){
var mine=seat===V.me,name=V.names[seat]||'?',p=M==='on'&&R?R['p'+seat]:null,bot=M==='off'?seat>0:!!(p&&p.u==='bot'),img;
if(mine)img=myImg()||letterAv(pname());
else if(bot)img=letterAv('Bot');
else img=(p&&peerImg(p.u))||letterAv(name);
var c=S.h[seat].length,u1=c===1&&S.win<0;
var box=h('div','up-info'+(u1?' u1':'')),av=document.createElement('img');box.setAttribute('data-seat',seat);av.className='up-av'+(mine?' mine':'');av.alt='';av.src=img;
if(mine){av.title='Bấm để đổi avatar';av.onclick=function(){if(isAdm()&&lvC()&&okImg(lvC().img)){msg('Admin dùng ảnh LEVI MODE, đổi trong bảng admin');return}upFile.click()}}
var tx=h('div','up-tx');tx.appendChild(h('div','up-name',(mine?'Bạn':name)+(bot?' 🤖':'')+(p&&R.host&&p.u===R.host.u?' 👑':'')));
var wins=M==='on'&&R?(+String(R.sc||'').split(',')[seat]||0):null;
tx.appendChild(h('div','up-meta','🃏 '+c+(wins===null?'':' · 🏆 '+wins)+(u1?' · UNO!':'')+(String(S.rk||'').indexOf(String(seat))>=0?' · Hạng '+(S.rk.indexOf(String(seat))+1):'')));
box.appendChild(av);box.appendChild(tx);
if(isAdm()&&!mine){var z=h('button','up-zap','⚡ Xóa bài');z.type='button';z.onclick=function(e){e.stopPropagation();openPickZap(seat)};box.appendChild(z)}
try{if(window.__pdnAttach&&p&&p.u&&!mine)window.__pdnAttach(box,{key:'uno',seat:seat,u:p.u,name:name})}catch(e){}
return box}

/* ---- bảng xóa bài trực tiếp ---- */
var pz=document.createElement('div');pz.id='upPick';
pz.innerHTML='<div class="up-box"><b id="upTitle"></b><div id="upCards"></div><div class="up-btns"><button type="button" id="upAll">⚡ Sét hết bài</button><button type="button" id="upClose">Đóng</button></div></div>';
document.body.appendChild(pz);
var pzSeat=-1,pzSig='';
function openPickZap(s){pzSeat=s;pzSig='';pz.classList.add('on');drawPick()}
function closePickZap(){pzSeat=-1;pz.classList.remove('on')}
function drawPick(){
if(pzSeat<0)return;var V=view();if(!isAdm()||!V||!V.S.h[pzSeat]||!$('unUI').classList.contains('on')){closePickZap();return}
var hd=V.S.h[pzSeat],sig=pzSeat+'|'+hd.join('');if(sig===pzSig)return;pzSig=sig;
$('upTitle').textContent='Bài của '+V.names[pzSeat]+' ('+hd.length+') — chạm lá để đánh sét';
var b=$('upCards');b.innerHTML='';hd.forEach(function(c){var e=cardEl(c);e.onclick=function(){admZap('h',pzSeat,c)};b.appendChild(e)})}
setInterval(drawPick,300);
$('upClose').onclick=closePickZap;
$('upAll').onclick=function(){var s=pzSeat;closePickZap();zapSeatAll(s)};
pz.onclick=function(e){if(e.target===pz)closePickZap()};

/* ---- Levi mode cho UNO ---- */
function levyTag(){var c=lvC();if(!(c&&c.on&&isAdm()))return '';window.__lv.publish();return '|L|'+uid()+'|'+(c.v||0).toString(36)+'|'+(c.sv||0).toString(36)}
function leviShow(rc,u,v,sv,hit){
var mine=u===uid(),W=innerWidth,H=innerHeight,cx=rc.left+rc.width/2,cy=rc.top+rc.height/2;
var cv=document.createElement('canvas');cv.width=W;cv.height=H;cv.style.cssText='position:fixed;inset:0;z-index:90;pointer-events:none';document.body.appendChild(cv);
var g=cv.getContext('2d'),S=Math.min(120,W*.26),ax=W/2,ay=Math.max(S/2+8,H*.14),av=new Image(),ey=40,es=24,t0=performance.now(),done=0,rain=[],i;
for(i=0;i<110;i++)rain.push([Math.random()*W,Math.random()*H,9+Math.random()*9]);
var c=lvC();if($('lvPrev'))av.src=$('lvPrev').src;if(mine&&c){if(c.img)av.src=c.img;ey=c.ey;es=c.es}
if(window.__lv){window.__lv.rec(u,v,sv,function(a){if(a&&okImg(a.img)){av.src=a.img;if(a.ey!=null)ey=a.ey;if(a.es!=null)es=a.es}},function(play){setTimeout(play,150)})}else thunder();
function bolt(x0,y0,a){var p=boltPts(x0,y0,cx,cy);strokePts(g,p,11,'rgba(120,160,255,A)',a*.35);strokePts(g,p,4,'rgba(190,220,255,A)',a*.8);strokePts(g,p,1.6,'rgba(255,255,255,A)',a)}
function frame(now){
var t=now-t0,fade=t<1100?1:Math.max(0,1-(t-1100)/400);
g.clearRect(0,0,W,H);g.fillStyle='rgba(4,8,22,'+(.55*fade)+')';g.fillRect(0,0,W,H);
g.strokeStyle='rgba(170,200,255,'+(.45*fade)+')';g.lineWidth=1;g.beginPath();rain.forEach(function(r){r[0]-=r[2]*.25;r[1]+=r[2];if(r[1]>H){r[1]=-20;r[0]=Math.random()*(W+100)}g.moveTo(r[0],r[1]);g.lineTo(r[0]-4,r[1]+16)});g.stroke();
g.globalAlpha=fade;g.fillStyle='#223';g.fillRect(ax-S/2,ay-S/2,S,S);if(av.complete&&av.naturalWidth)g.drawImage(av,ax-S/2,ay-S/2,S,S);else{g.font=(S*.6)+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText('⚡',ax,ay)}
g.strokeStyle='#9cf';g.lineWidth=3;g.strokeRect(ax-S/2,ay-S/2,S,S);g.globalAlpha=1;
if(t>250&&t<800){[-1,1].forEach(function(d){var ex=ax+d*S*es/200,eyy=ay-S/2+S*ey/100;g.lineCap='round';[[12,'rgba(255,40,40,.35)'],[5,'#f33'],[2,'#fff']].forEach(function(q){g.lineWidth=q[0];g.strokeStyle=q[1];g.beginPath();g.moveTo(ex,eyy);g.lineTo(cx,cy);g.stroke()})})}
if(t>380&&t<1000){bolt(cx-W*.3,-20,1);bolt(cx+W*.25,-20,.8);bolt(cx+(Math.random()-.5)*80,-20,1);if(Math.random()<.35){g.fillStyle='rgba(225,235,255,.35)';g.fillRect(0,0,W,H)}}
if(t>420&&!done){done=1;if(hit)hit()}
if(t<1500)requestAnimationFrame(frame);else cv.remove()}
requestAnimationFrame(frame)}

/* ---- đặt khung Levi vào bảng admin UNO, bố cục ---- */
setInterval(function(){
var on=$('unUI').classList.contains('on'),adm=isAdm(),box=$('lvBox'),bar=$('unAdmBar'),chess=$('cvAdm');
if(bar){bar.classList.toggle('isadm',adm);$('unUI').classList.toggle('adm',adm&&bar.style.display!=='none')}
if(box&&chess){if(on&&adm){if(box.parentNode!==$('unAdmBody'))$('unAdmBody').appendChild(box)}else if(box.parentNode!==chess)chess.appendChild(box)}
if(on&&M==='on'&&R)pubAv();
if(!on)closePickZap()},300);
(function(){var s=document.createElement('style');s.id='unoPlusCss';s.textContent=`
#unUI .olbox{width:100%;max-width:640px;box-sizing:border-box}
#unUI{overflow-x:hidden;overflow-y:auto}
#unTbl{grid-template-columns:minmax(0,1fr) minmax(130px,1.5fr) minmax(0,1fr);width:100%;box-sizing:border-box;min-height:0}
.up-info{display:flex;flex-direction:column;align-items:center;gap:2px;max-width:100%;min-width:0;padding:4px 6px;border-radius:12px;background:rgba(0,0,0,.4)}
.uno-seat.on .up-info{background:var(--acc);color:var(--acc-ink)}
.up-info.u1{box-shadow:0 0 0 3px #e53935}
.up-av{width:clamp(34px,10vw,52px);height:clamp(34px,10vw,52px);border-radius:50%;object-fit:cover;border:2px solid #fff;background:#222}
.up-av.mine{cursor:pointer}
.up-tx{text-align:center;max-width:100%}
.up-name{font-size:clamp(11px,3vw,13px);font-weight:800;overflow-wrap:anywhere;line-height:1.2}
.up-meta{font-size:clamp(10.5px,2.8vw,12px);font-weight:700}
.up-zap{border:0;border-radius:8px;padding:5px 8px;font-size:11px;font-weight:800;background:#2563eb;color:#fff;cursor:pointer}
.uno-seat.s-b .up-info{flex-direction:row;gap:8px}
.uno-seat .uno-fan{max-width:100%}
.s-t .uno-fan{overflow:hidden}
#unHand{flex-wrap:wrap;justify-content:center;overflow:visible;row-gap:14px;margin:0}
#unHand .uc{width:clamp(40px,11.5vw,54px);height:clamp(60px,17vw,80px)}
#unSt,#unLog{overflow-wrap:anywhere}
#upPick{display:none;position:fixed;inset:0;z-index:77;background:rgba(0,0,0,.65);align-items:center;justify-content:center;padding:12px}
#upPick.on{display:flex}
.up-box{background:var(--panel);color:var(--ink);border-radius:16px;padding:14px;width:min(520px,100%);max-height:86vh;overflow:auto;text-align:center}
#upCards{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:12px 0}
#upCards .uc{cursor:pointer}
.up-btns{display:flex;gap:8px;justify-content:center}
.up-btns button{padding:10px 14px;border:0;border-radius:10px;font-weight:800;cursor:pointer}
#unAdm #lvAuto,#unAdm label:has(#lvAuto),#unAdm #lvGo,#unAdm #lvStorm,#unAdm label:has(#lvKeep),#unAdm #lvBox>div:nth-of-type(1){display:none}
@media (max-height:520px) and (orientation:landscape){
#unUI h2{font-size:15px;margin:0}#unSt{margin:2px 0;font-size:13px;min-height:0}#unMsg{min-height:0}#unTm{margin:2px 0}
#unTbl{margin:2px 0;padding:6px;gap:3px}
.uno-fan{display:none}
.uno-seat .up-info{flex-direction:row;gap:6px}
.up-av{width:28px;height:28px}
.uno-pile{zoom:.7}
#unHand{padding:12px 2px 4px;row-gap:12px}
#unHand .uc{width:36px;height:52px}#unHand .uc b{font-size:17px}
}
@media (min-width:700px){
#unUI.adm .olbox{max-width:none;display:grid;grid-template-columns:minmax(0,600px) minmax(260px,360px);justify-content:center;column-gap:16px;align-items:start;align-content:start}
#unUI.adm .olbox>*{grid-column:1;min-width:0}
#unUI.adm .olbox>#unAdmBar{grid-column:2;grid-row:1 / span 40;position:sticky;top:8px;margin:0}
#unUI.adm #unAdmBtn{display:none}
#unUI.adm #unAdm{display:block;margin:0;max-height:calc(100dvh - 24px);overflow-y:auto}
}
@media (min-width:700px) and (max-width:899px){
html #cvUI .olbox:has(#cvAdmBar.on){max-width:none;width:100%;display:grid;grid-template-columns:minmax(0,1fr) minmax(260px,320px);column-gap:14px;align-items:start;align-content:start}
html #cvUI .olbox:has(#cvAdmBar.on)>*{grid-column:1;min-width:0}
html #cvUI .olbox:has(#cvAdmBar.on)>#cvAdmBar{grid-column:2;grid-row:1 / span 40;position:sticky;top:8px;margin:0}
html #cvAdmBar.on #cvAdmBtn{display:none}
html #cvAdmBar.on #cvAdm{display:block;margin-top:0;max-height:calc(100dvh - 24px);overflow-y:auto}
}`;document.head.appendChild(s)})();

/* ---------- admin ---------- */
function admEdit(fn,zp,lg,tries){
if(!isAdm())return;
if(M==='on'&&wbusy){if((tries|0)<25)ADT.push(setTimeout(function(){admEdit(fn,zp,lg,(tries|0)+1)},120));return}
var V=view();if(!V)return;
var S=clone(V.S),r=fn(S,V);if(r===false)return;
if(zp)S.zp=zp;
S.mc++;
S.lg=(typeof r==='string')?r:((V.me>=0?V.me:0)+'|A|'+(lg||''));
if(S.uw>=0&&(S.win>=0||!S.h[S.uw]||S.h[S.uw].length!==1))S.uw=-1;
if(M==='off'){G.S=S;offAfter()}else{write(toPatch(S,R));render()}}
function admZap(kind,seat,card){
var zp=(Date.now().toString(36).slice(-6)+'|'+kind+'|'+seat+'|'+(card||'')+levyTag()).slice(0,80);
admEdit(function(S){
if(kind==='h'){var i=S.h[seat]?S.h[seat].indexOf(card):-1;if(i<0)return false;S.h[seat].splice(i,1)}
else if(kind==='t'){if(S.ds.length)S.top=S.ds.pop();else S.top=S.dk.length?S.dk.shift():'r0'}
else if(kind==='p'){S.ds=[]}
return true},zp,'z')}
function admFan(seat,card){if(AX.tool==='zap')admZap('h',seat,card)}
function zapSeatAll(seat){var V=view();if(!V||!V.S.h[seat])return;V.S.h[seat].slice(0,14).forEach(function(c,i){ADT.push(setTimeout(function(){admZap('h',seat,c)},i*520))})}
function admRain(n){
for(var i=0;i<n;i++)ADT.push(setTimeout(function(){
var V=view();if(!V)return;var S=V.S,pool=[],s;
for(s=0;s<S.n;s++){if(s===V.me)continue;S.h[s].forEach(function(c){pool.push([s,c])})}
if(!pool.length||Math.random()<.12){admZap('t',0,S.top);return}
var p=pool[Math.floor(Math.random()*pool.length)];admZap('h',p[0],p[1])},i*900))}
function ADMKILL(){
ADT.forEach(clearTimeout);ADT=[];clearTimeout(HU.t);HU.k='';
if(G&&G.uT){clearTimeout(G.uT);G.uT=0}
var b=$('unCall');if(b)b.style.display='none';
UCP='';TT.k='';UC.sig='';AX.tool=null}
function pSel(id){var e=$(id);return e?(+e.value||0):0}
function admAct(a){
var V=view(),S=V&&V.S;
if(a==='zapTool'){AX.tool=AX.tool==='zap'?null:'zap';return}
if(!S)return;
var p=pSel('uxP'),q=pSel('uxQ');
if(a==='zapTop')admZap('t',0,S.top);
else if(a==='zapPile')admZap('p',0,S.top);
else if(a==='zapAll')zapSeatAll(p);
else if(a==='rain')admRain(6);
else if(a==='zapSel')admZap('h',p,AX.card);
else if(a==='give')admEdit(function(S){if(!S.h[p]||out(S,p))return false;S.h[p].push(AX.card)},'','g');
else if(a==='settop')admEdit(function(S){S.ds.push(S.top);S.top=AX.card;if(AX.card.charAt(0)!=='k')S.col=AX.card.charAt(0);S.dw=''},'','t');
else if(a==='drawn'){var n=Math.max(1,Math.min(500,parseInt($('uxN').value,10)||2));admEdit(function(S){if(out(S,p))return false;drawN(S,p,n)},'','n')}
else if(a==='turn')admEdit(function(S){if(out(S,p))return false;S.t=p;S.dw=''},'','s');
else if(a==='rev')admEdit(function(S){S.dr=-S.dr},'','r');
else if(a==='skip')admEdit(function(S){S.dw='';S.t=adv(S,S.t)},'','k');
else if(a==='win')admEdit(function(S){if(S.win>=0||out(S,p))return false;finish(S,p);var a=[],i;for(i=0;i<S.n;i++)if(!out(S,i))a.push(i);a.sort(function(x,y){return S.h[x].length-S.h[y].length});S.rk+=a.join('');S.win=+S.rk.charAt(0);S.uw=-1;return p+'|w|'+S.top},'','w');
else if(a==='tl'){var v=Math.max(0,Math.min(300,parseInt($('uxT').value,10)||0));if(M==='on')unSetTl(v);else admEdit(function(S){S.tl=v},'','l')}
else if(a==='shufdk')admEdit(function(S){S.dk=shuf(S.dk)},'','m');
else if(a==='swap'){if(p===q){msg('Chọn 2 người khác nhau');return}admEdit(function(S){if(out(S,p)||out(S,q))return false;var t=S.h[p];S.h[p]=S.h[q];S.h[q]=t},'','m')}
else if(a==='rot')admEdit(function(S){var nh=[],i;for(i=0;i<S.n;i++)nh[out(S,i)?i:adv(S,i)]=S.h[i];S.h=nh},'','m');
else if(a==='redeal')admEdit(function(S){var N=NG(S.n);S.dk=N.dk;S.ds=N.ds;S.h=N.h;S.top=N.top;S.col=N.col;S.t=N.t;S.dr=1;S.dw='';S.win=-1;S.rk='';S.uw=-1;S.pn=0;return N.lg},'','x')}
function admHtml(){
var pal='';
'rygb'.split('').forEach(function(c){['0','1','2','3','4','5','6','7','8','9','s','r','d'].forEach(function(v){pal+='<button type="button" data-card="'+c+v+'" style="background:'+HEX[c]+'">'+(SYM[v]||v)+'</button>'})});
['kw','kf'].forEach(function(c){pal+='<button type="button" data-card="'+c+'" style="background:conic-gradient(#e53935 0 25%,#f9a825 0 50%,#43a047 0 75%,#1e88e5 0)">'+SYM[c.charAt(1)]+'</button>'});
return ['<div id="unAdmLogin"><b>Đăng nhập admin</b><input class="in" id="uxEm" type="email" autocomplete="off" placeholder="Email admin (bỏ trống = mặc định)"><input class="in" id="uxPw" type="password" autocomplete="current-password" placeholder="Mật khẩu admin"><button type="button" class="btn good" data-x="login">Đăng nhập</button><div id="uxErr"></div></div>',
'<div id="unAdmBody">',
'<label><input type="checkbox" id="uxOn"> Bật luật admin cho lượt đánh của tôi</label>',
'<label><input type="checkbox" data-k="any"> Đánh bất kể lượt</label>',
'<label><input type="checkbox" data-k="free"> Đánh lá nào cũng được (bỏ qua luật màu/số)</label>',
'<label><input type="checkbox" data-k="again"> Đánh liên tiếp (không mất lượt)</label>',
'<label><input type="checkbox" data-k="show"> Xem bài của mọi người</label>',
'<b>👥 Chọn người chơi</b><div class="uxrow"><select id="uxP"></select><span>và</span><select id="uxQ"></select></div>',
'<b>⚡ Tia sét</b><div class="uxacts"><button type="button" data-act="zapTool">⚡ Chọn tia sét rồi chạm vào lá bài</button><button type="button" data-act="zapTop">Đánh lá vừa đánh</button><button type="button" data-act="zapPile">Đánh cả chồng đã đánh</button><button type="button" data-act="zapAll">Sét hết bài người đã chọn</button><button type="button" data-act="rain">⛈ Mưa sét ×6 (trừ bạn)</button></div>',
'<b>🃏 Lá bài (chọn lá rồi bấm hành động)</b><div class="uxpal">'+pal+'</div>',
'<div class="uxacts"><button type="button" data-act="give">Cho người chọn lá này</button><button type="button" data-act="settop">Đặt làm lá trên cùng</button><button type="button" data-act="zapSel">Sét lá này khỏi tay người chọn</button></div>',
'<div class="uxrow">Bốc <input type="number" id="uxN" min="1" max="500" value="2"> lá cho người chọn <button type="button" data-act="drawn" class="uxb">Bốc</button></div>',
'<b>⚙ Luật &amp; lượt</b><div class="uxacts"><button type="button" data-act="turn">Đặt lượt cho người chọn</button><button type="button" data-act="rev">Đảo chiều</button><button type="button" data-act="skip">Bỏ lượt hiện tại</button><button type="button" data-act="win">Cho người chọn thắng</button></div>',
'<div class="uxrow">Đổi màu: <span class="uxpal" id="uxCol">'+'rygb'.split('').map(function(c){return '<button type="button" data-col="'+c+'" style="background:'+HEX[c]+'"></button>'}).join('')+'</span></div>',
'<div class="uxrow">Thời gian mỗi lượt: <input type="number" id="uxT" min="0" max="300" value="30"> giây (0 = tắt) <button type="button" data-act="tl" class="uxb">Đặt</button></div>',
'<b>🔀 Tráo bài</b><div class="uxacts"><button type="button" data-act="swap">Đổi bài 2 người đã chọn</button><button type="button" data-act="rot">Xoay vòng bài mọi người</button><button type="button" data-act="shufdk">Tráo chồng bốc</button><button type="button" data-act="redeal">Chia lại toàn bộ bài</button></div>',
'<div id="uxHint"></div>',
'<div class="uxacts"><button type="button" data-x="out">Đăng xuất admin</button></div>',
'</div>'].join('')}
var AXSIG='';
function admSync(){
var bar=$('unAdmBar');if(!bar)return;
var show=$('unUI').classList.contains('on')&&(M==='off'||(M==='on'&&R));
bar.style.display=show?'':'none';if(!show)return;
var adm=isAdm();
$('unAdmLogin').style.display=adm?'none':'';$('unAdmBody').style.display=adm?'':'none';
$('unAdmBtn').textContent=adm?'🛠 Admin mode':'⚙ Admin';
if(!adm){AX.on=false;AX.tool=null;AX.show=false;return}
$('uxOn').checked=AX.on;
var cs=$('unAdm').querySelectorAll('input[data-k]'),i;for(i=0;i<cs.length;i++)cs[i].checked=!!AX[cs[i].getAttribute('data-k')];
var V=view();
if(V){var sig=V.names.join('|')+'|'+V.me;
if(sig!==AXSIG){AXSIG=sig;var o=V.names.map(function(n,k){return '<option value="'+k+'">'+(k===V.me?'Bạn':n).replace(/</g,'&lt;')+'</option>'}).join('');
var p0=$('uxP').value,q0=$('uxQ').value;$('uxP').innerHTML=o;$('uxQ').innerHTML=o;
$('uxP').value=p0||'0';$('uxQ').value=q0||(V.names.length>1?'1':'0');
if(document.activeElement!==$('uxT'))$('uxT').value=String(V.S.tl|0)}}
var bs=$('unAdm').querySelectorAll('.uxpal button[data-card]');for(i=0;i<bs.length;i++)bs[i].classList.toggle('on',bs[i].getAttribute('data-card')===AX.card);
var zt=$('unAdm').querySelector('[data-act=zapTool]');if(zt)zt.classList.toggle('on',AX.tool==='zap');
$('uxHint').textContent=AX.tool==='zap'?'⚡ Đang cầm tia sét: chạm vào lá bài của bạn, lá bài của người khác (bật "Xem bài của mọi người" để chọn đúng lá) hoặc chồng bài đã đánh ở giữa bàn. Bấm lại nút để bỏ.':'Chọn lá bài rồi dùng các nút bên trên. "Bật luật admin" áp dụng cho lượt đánh của bạn.'}
(function(){
var bar=document.createElement('div');bar.id='unAdmBar';
bar.innerHTML='<button type="button" class="btn alt" id="unAdmBtn">⚙ Admin</button><div id="unAdm">'+admHtml()+'</div>';
var row=$('unNew').parentNode;row.parentNode.insertBefore(bar,$('unChat'));
['keydown','keyup','keypress'].forEach(function(ev){bar.addEventListener(ev,function(e){e.stopPropagation()})});
function login(){
var er=$('uxErr');er.textContent='Đang đăng nhập…';
Promise.resolve(window.__admLogin?window.__admLogin($('uxPw').value,($('uxEm').value||'').trim()||undefined):Promise.reject(new Error('Không có đăng nhập admin'))).then(function(){er.textContent='';$('uxPw').value='';admSync();render()}).catch(function(e){
var m=String(e&&e.message||e);er.textContent=/EMAIL_NOT_FOUND/.test(m)?'Email admin không tồn tại.':/INVALID_PASSWORD|INVALID_LOGIN_CREDENTIALS/.test(m)?'Sai mật khẩu.':/TOO_MANY/.test(m)?'Thử sai quá nhiều, đợi vài phút.':/Failed to fetch|Network/i.test(m)?'Lỗi mạng.':'Lỗi: '+m})}
$('uxPw').addEventListener('keydown',function(e){if(e.key==='Enter')login()});
bar.addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('button');if(!b)return;
if(b.id==='unAdmBtn'){$('unAdm').classList.toggle('on');return}
var x=b.getAttribute('data-x');
if(x==='login'){login();return}
if(x==='out'){if(window.__admOut)window.__admOut();AX.on=AX.show=false;AX.tool=null;admSync();render();return}
if(!isAdm())return;
sfx('click');
var cd=b.getAttribute('data-card'),col=b.getAttribute('data-col'),a=b.getAttribute('data-act');
if(cd){AX.card=cd;admSync();return}
if(col){admEdit(function(S){S.col=col},'','c');return}
if(a){admAct(a);admSync()}});
bar.addEventListener('change',function(e){
var i=e.target,k=i.getAttribute&&i.getAttribute('data-k');
if(i.id==='uxOn')AX.on=i.checked;else if(k)AX[k]=i.checked;
admSync();render()});
setInterval(admSync,500)})();


function unCanTl(){return M==='on'&&!!R&&((R.host&&R.host.u===uid())||isAdm())}
function unSetTl(v){
if(!unCanTl())return;
if(wbusy){msg('Đang đồng bộ, thử lại sau giây lát');return}
write({tl:Math.max(0,Math.min(300,v|0))});render()}
(function(){
var d=document.createElement('div');d.className='tdtm';d.id='unTlBox';d.style.display='none';
d.innerHTML='<label>Thời gian/lượt: <select id="unTlSel"></select></label>';
$('unLobby').parentNode.insertBefore(d,$('unLobby'));
var sel=$('unTlSel'),L=[0,15,20,30,45,60,90,120,180,300];
sel.onchange=function(){unSetTl(+sel.value)};
setInterval(function(){
var on=M==='on'&&!!R;d.style.display=on?'flex':'none';if(!on)return;
var v=R.tl==null?30:(R.tl|0),list=L.indexOf(v)<0?L.concat(v):L,sig=list.join();
if(sel.getAttribute('data-l')!==sig){sel.setAttribute('data-l',sig);sel.innerHTML=list.map(function(x){return '<option value="'+x+'">'+(x?x+'s':'Không giới hạn')+'</option>'}).join('')}
if(document.activeElement!==sel)sel.value=String(v);
sel.disabled=!unCanTl()},500)})();


try{var __ua=JSON.parse(localStorage.getItem('skUnoAdm')||'{}');AX.aun=!!__ua.aun;AX.bun=!!__ua.bun}catch(e){AX.aun=false;AX.bun=false}
function unaSave(){try{localStorage.setItem('skUnoAdm',JSON.stringify({aun:!!AX.aun,bun:!!AX.bun}))}catch(e){}}
function xbAdm(sd){try{var p=R&&R['p'+sd];return !!(p&&((R.ad&&R.ad[p.u])||(R.sp&&R.sp[p.u]&&R.sp[p.u].a)))}catch(e){return false}}
function xbOn(){try{if(!R||!R.xb)return false;for(var i=0;i<(R.n||0);i++)if(xbAdm(i))return true}catch(e){}return false}
function unBlk(){return M==='on'&&xbOn()&&!isAdm()}
(function(){
var hint=$('uxHint');
if(hint)hint.insertAdjacentHTML('beforebegin',
'<b>🃏 UNO admin</b>'+
'<label><input type="checkbox" data-k="aun"> Tự động UNO (hô ngay khi bạn còn 1 lá)</label>'+
'<label><input type="checkbox" data-k="bun"> Chặn người khác hô / bắt UNO (chỉ admin hô được)</label>');
var adm=$('unAdm');
if(adm)adm.addEventListener('change',function(e){
 var t=e.target,k=t.getAttribute&&t.getAttribute('data-k');
 if(k!=='aun'&&k!=='bun')return;
 AX[k]=t.checked;unaSave();xbN=0;
 if(k==='bun'&&!t.checked&&M==='on'&&R&&R.xb&&isAdm())write({xb:0})});
var xbT=0,xbN=0;
/* đồng bộ cờ chặn lên phòng online (người khác cần đọc được) */
setInterval(function(){try{
 if(M!=='on'||!R||R.status==='wait'||wbusy||!isAdm()||!AX.bun||R.xb)return;
 if(xbN>=3||Date.now()-xbT<2500)return;
 xbT=Date.now();xbN++;write({xb:1})}catch(e){}},1000);
/* tự động UNO của admin */
setInterval(function(){try{
 if(!isAdm()||!AX.aun||!$('unUI').classList.contains('on'))return;
 var V=view();if(!V||V.me<0)return;var S=V.S;
 if((S.uw!==V.me&&S.fw!==V.me)||S.win>=0||(DEAL&&!DEAL.done))return;
 if(M==='on'&&(!R||R.status!=='play'))return;
 pressUno(true)}catch(e){}},200);
})();


var RKT={k:'',at:0,t:0};
(function(){
var s=document.createElement('style');
s.textContent=
'#unTbl.rk{display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:8px;padding:10px 8px;min-height:300px;max-height:min(62vh,480px)}'+
'#unTbl .rk-h{flex:0 0 auto;text-align:center;font-weight:900;font-size:15px;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.45)}'+
'#unTbl .rk-l{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;gap:6px;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;padding:2px 2px 4px}'+
'#unTbl .rk-r{flex:0 0 auto;display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:14px;color:#fff;background:rgba(0,0,0,.34);width:100%;box-sizing:border-box}'+
'#unTbl .rk-n{flex:0 0 36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:900;background:rgba(255,255,255,.18)}'+
'#unTbl .rk-r .up-info{flex:1 1 auto;flex-direction:row;justify-content:flex-start;gap:8px;min-width:0;padding:0;background:transparent;box-shadow:none}'+
'#unTbl .rk-r .up-tx{text-align:left;min-width:0}'+
'#unTbl .rk-r .up-meta,#unTbl .rk-r .up-zap{display:none}'+
'#unTbl .rk-c{flex:0 0 auto;text-align:right;font-size:12px;font-weight:800;line-height:1.35}'+
'#unTbl .rk-gold{background:linear-gradient(90deg,#fde047,#f59e0b);color:#422006;padding:10px;box-shadow:inset 0 0 0 2px #fff7c2}'+
'#unTbl .rk-gold .rk-n{background:rgba(255,255,255,.55);font-size:26px}'+
'#unTbl .rk-gold .up-av{width:44px;height:44px;border-color:#fff}'+
'#unTbl .rk-silver{background:linear-gradient(90deg,#f3f4f6,#9ca3af);color:#1f2937}'+
'#unTbl .rk-silver .rk-n,#unTbl .rk-bronze .rk-n{background:rgba(255,255,255,.5)}'+
'#unTbl .rk-bronze{background:linear-gradient(90deg,#f6c08a,#b9692b);color:#2a1405}'+
'#unTbl .rk-other .rk-n{font-size:15px}'+
'#unTbl .rk-r.me{outline:3px solid #fff;outline-offset:-1px}';
document.head.appendChild(s)})();
function rkOrder(S){
 var r=String(S.rk||'').split('').map(Number).filter(function(x,i,a){return x>=0&&x<S.n&&a.indexOf(x)===i}),rest=[],i;
 for(i=0;i<S.n;i++)if(r.indexOf(i)<0)rest.push(i);
 rest.sort(function(a,b){return S.h[a].length-S.h[b].length});
 return r.concat(rest)}
/* true = đang hiển thị bảng xếp hạng; false = chờ animation lá cuối rồi vẽ lại */
function RKSHOW(S,V){
 var tbl=$('unTbl'),k=(M==='on'?rid:'off'+((G&&G.gid)||''))+'|'+S.mc;
 if(RKT.k!==k){RKT.k=k;RKT.at=Date.now()}
 var wait=1800-(Date.now()-RKT.at);
 if(wait>0){clearTimeout(RKT.t);RKT.t=setTimeout(function(){try{render()}catch(e){}},wait+30);return false}
 var ord=rkOrder(S),i;
 var av=S.h.map(function(_,j){var p=(M==='on'&&R)?R['p'+j]:null;return p&&UPC[p.u]&&UPC[p.u].img?UPC[p.u].img.length:0}).join(',');
 var sig=k+'|'+ord.join('')+'|'+S.h.map(function(a){return a.length}).join(',')+'|'+V.names.join('~')+'|'+((M==='on'&&R)?String(R.sc||''):'')+'|'+av+'|'+(myImg()||'').length;
 if(tbl.classList.contains('rk')&&tbl.getAttribute('data-rk')===sig)return true;
 var keep=0,old=tbl.querySelector('.rk-l');if(old)keep=old.scrollTop;
 FANS=[];FC=[];
 tbl.innerHTML='';tbl.classList.remove('many');tbl.classList.add('rk');tbl.setAttribute('data-rk',sig);
 tbl.appendChild(h('div','rk-h','🏆 Bảng xếp hạng · '+S.n+' người chơi'));
 var ls=h('div','rk-l'),ic=['🥇','🥈','🥉'],cl=['rk-gold','rk-silver','rk-bronze'];
 ord.forEach(function(seat,idx){
  var row=h('div','rk-r '+(cl[idx]||'rk-other')+(seat===V.me?' me':''));
  row.appendChild(h('div','rk-n',idx<3?ic[idx]:String(idx+1)));
  row.appendChild(seatInfo(seat,S,V));
  var c=S.h[seat].length,wn=(M==='on'&&R)?(+String(R.sc||'').split(',')[seat]||0):null;
  var rt=h('div','rk-c');
  rt.appendChild(h('div','',idx===0?'👑 Thắng':(c?'🃏 '+c+' lá':'✔ Hết bài')));
  if(wn!==null)rt.appendChild(h('div','','🏆 '+wn));
  row.appendChild(rt);ls.appendChild(row)});
 tbl.appendChild(ls);
 if(keep)ls.scrollTop=keep;
 return true}


window.__unoLuck=function(S,s){try{if(!isAdm()||!AX.luck)return false;var V=view();return !!V&&V.me===s}catch(e){return false}};
function CDW(){var c=(M==='on'&&R)?R.cd:(G&&G.S?G.S.cd:5);return (c==null?5:(c|0))*1000}
function UTW(){var c=(M==='on'&&R)?R.ut:(G&&G.S?G.S.ut:5);return (c==null?5:(c|0))*1000}
var pendM=null;
function multiGroup(S,card,me){
if(me<0||S.win>=0||(S.pn|0)>0||S.dw)return null;
var v=card.charAt(1);if(card.charAt(0)==='k'||!/^[0-9sr]$/.test(v))return null;
var g=S.h[me].filter(function(c){return c.charAt(0)!=='k'&&c.charAt(1)===v});
if(g.length<2||!g.some(function(c){return can(S,c)}))return null;
return {v:v,g:g,pc:0,c:card,sel:null}}
/*UNO_MULTI_SEL_V1*/
function MULTI(S,V,myTurn){
var el=$('unMulti');if(!el)return;
function off(){pendM=null;el.className='';el.textContent=''}
if(!pendM||!myTurn||S.win>=0||(S.pn|0)>0||S.dw||V.me<0){off();return}
var g=S.h[V.me].filter(function(c){return c.charAt(0)!=='k'&&c.charAt(1)===pendM.v});
if(g.length<2){off();return}
if(!pendM.sel){var k0=g.indexOf(pendM.c);pendM.sel=k0>=0?[k0]:[]}
pendM.g=g;pendM.sel=pendM.sel.filter(function(i){return i<g.length});
var sel=pendM.sel,cs=sel.map(function(i){return g[i]});
var isNum=!isNaN(pendM.v),SYM={s:'⊘',r:'⇄'};
function redo(){MULTI(S,V,myTurn)}
function cancel(){var b=h('button','alt','Hủy');b.type='button';b.onclick=function(){pendM=null;render()};return b}
var cols=[];cs.forEach(function(c){if(cols.indexOf(c.charAt(0))<0)cols.push(c.charAt(0))});
el.textContent='';el.className='on';
if(pendM.pc&&cols.length>1&&cs.length>1){
el.appendChild(h('div','um-t','Chọn màu cho lá trên cùng (người kế tiếp phải đánh màu này):'));
cols.forEach(function(k){var b=h('button','cc');b.type='button';b.style.background=HEX[k];b.title=CN[k];
b.onclick=function(){var gg=cs.slice();pendM=null;act('play',gg[0],k,gg)};el.appendChild(b)});
var bk=h('button','alt','← Chọn lại');bk.type='button';bk.onclick=function(){pendM.pc=0;redo()};el.appendChild(bk);
el.appendChild(cancel());return}
pendM.pc=0;
el.appendChild(h('div','um-t','Chọn các lá cùng '+(isNum?'số':'ký hiệu')+' muốn đánh cùng lúc ('+cs.length+'/'+g.length+')'));
g.forEach(function(c,i){var on=sel.indexOf(i)>=0;
var b=h('button','pk'+(on?' on':''),(on?'✓ ':'')+(isNum?pendM.v:(SYM[pendM.v]||pendM.v)));
b.type='button';b.style.background=HEX[c.charAt(0)];b.title=CN[c.charAt(0)];
b.onclick=function(){var k=sel.indexOf(i);if(k>=0)sel.splice(k,1);else sel.push(i);redo()};el.appendChild(b)});
el.appendChild(h('br'));
var all=h('button','alt','Chọn tất cả');all.type='button';
all.onclick=function(){pendM.sel=g.map(function(c,i){return i});redo()};el.appendChild(all);
var ok=cs.length>0&&cs.some(function(c){return can(S,c)});
var go=h('button','',cs.length?'Đánh '+cs.length+' lá':'Chọn lá để đánh');go.type='button';
if(!ok){go.disabled=true;go.style.opacity='.5'}
go.onclick=function(){
if(!ok)return;
if(cs.length===1){var c1=cs[0];pendM=null;act('play',c1);return}
if(cols.length>1){pendM.pc=1;redo()}else{var gg=cs.slice();pendM=null;act('play',gg[0],cols[0],gg)}};
el.appendChild(go);
el.appendChild(cancel())}

(function(){
var st=document.createElement('style');
st.textContent='#unMulti{display:none;margin:6px 0;padding:8px;border-radius:12px;background:var(--soft);text-align:center}#unMulti.on{display:block}'+
'#unMulti .um-t{font-weight:800;font-size:13px;margin-bottom:6px}'+
'#unMulti button{margin:3px;padding:8px 12px;border-radius:10px;border:0;font-weight:800;cursor:pointer;background:var(--acc);color:var(--acc-ink)}'+
'#unMulti button.alt{background:var(--panel);color:var(--ink);border:1px solid var(--line)}'+
'#unMulti button.cc{width:44px;height:44px;padding:0;border-radius:50%;border:3px solid #fff}'+
'#unMulti button.pk{min-width:52px;height:60px;border-radius:12px;border:3px solid transparent;color:#fff;font-size:22px;text-shadow:0 0 3px #000,0 0 3px #000;opacity:.65}#unMulti button.pk.on{border-color:#fff;opacity:1;transform:translateY(-4px);box-shadow:0 4px 10px rgba(0,0,0,.4)}'+
'#upSneak,#upDeck{display:none;position:fixed;inset:0;z-index:77;background:rgba(0,0,0,.65);align-items:center;justify-content:center;padding:12px}'+
'#upSneak.on,#upDeck.on{display:flex}'+
'.usc{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:12px 0}.usw{text-align:center;font-size:11px}.usc .uc{cursor:pointer}'+
'#udA{flex-wrap:wrap;margin-bottom:8px}#udA button{font-size:12px}';
document.head.appendChild(st);
var mu=document.createElement('div');mu.id='unMulti';$('unHand').parentNode.insertBefore(mu,$('unHand'));
var wp2=document.createElement('div');
wp2.innerHTML='<div id="upSneak"><div class="up-box"><b id="usT"></b><div id="usC" class="usc"></div><div class="up-btns"><button type="button" id="usX">Đóng</button></div></div></div>'+
'<div id="upDeck"><div class="up-box"><b id="udT"></b><div id="udC" class="usc"></div><div id="udA" class="up-btns"></div><div class="up-btns"><button type="button" id="udX">Đóng</button></div></div></div>';
while(wp2.firstChild)document.body.appendChild(wp2.firstChild);
var hint=$('uxHint');
if(hint)hint.insertAdjacentHTML('beforebegin',
'<b>🍀 Công cụ admin mở rộng</b>'+
'<label><input type="checkbox" data-k="luck"> May mắn: luôn bốc được lá kĩ năng</label>'+
'<label><input type="checkbox" data-k="ap"> Tự động đánh (nhìn bài đối thủ, chỉ admin)</label>'+
'<div class="uxacts"><button type="button" data-pa="sneak">🕵 Lén đổi 1 lá của người đã chọn → lá đang chọn (không hiệu ứng)</button><button type="button" data-pa="deck">🔮 Xem / sửa chồng bài sắp bốc</button></div>');
$('unAdm').addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('button[data-pa]');if(!b||!isAdm())return;
var a=b.getAttribute('data-pa');if(a==='sneak')openSneak();else if(a==='deck')openDeck()});

/* ---- lén đổi lá ---- */
var snSeat=-1,snSig='';
function openSneak(){snSeat=pSel('uxP');snSig='';$('upSneak').classList.add('on');drawSneak()}
function closeSneak(){snSeat=-1;$('upSneak').classList.remove('on')}
function drawSneak(){
if(snSeat<0)return;var V=view();
if(!isAdm()||!V||!V.S.h[snSeat]||!$('unUI').classList.contains('on')){closeSneak();return}
var hd=V.S.h[snSeat],sig=snSeat+'|'+hd.join('')+'|'+AX.card;if(sig===snSig)return;snSig=sig;
$('usT').textContent='Lén đổi bài của '+(snSeat===V.me?'bạn':V.names[snSeat])+' → thành: '+cardName(AX.card)+' (chọn lá ở bảng admin). Chạm lá cần đổi:';
var b=$('usC');b.textContent='';
hd.forEach(function(c,i){var e=cardEl(c);e.onclick=function(){sneakDo(snSeat,i)};b.appendChild(e)})}
function sneakDo(seat,i){admEdit(function(S){var hh=S.h[seat];if(!hh||i>=hh.length)return false;hh[i]=AX.card;return seat+'|h'},'','');snSig=''}
$('usX').onclick=closeSneak;$('upSneak').onclick=function(e){if(e.target===this)closeSneak()};

/* ---- xem / sửa chồng bài sắp bốc ---- */
var dkSel=-1,dkSig='';
function openDeck(){dkSel=-1;dkSig='';$('upDeck').classList.add('on');drawDeck()}
function closeDeck(){$('upDeck').classList.remove('on')}
function deckDo(kind){
admEdit(function(S,V){var d=S.dk,me=(V&&V.me>=0?V.me:0)+'|h';
if(kind==='ins'){d.unshift(AX.card);dkSel=-1;return me}
if(kind==='shuf'){S.dk=shuf(d);dkSel=-1;return me}
if(dkSel<0||dkSel>=d.length)return false;
if(kind==='rep')d[dkSel]=AX.card;
else if(kind==='top'){var c=d.splice(dkSel,1)[0];d.unshift(c);dkSel=0}
else if(kind==='del'){d.splice(dkSel,1);dkSel=-1}
return me},'','');dkSig=''}
var ab=$('udA');
[['rep','Thay bằng lá đang chọn'],['top','Đưa lên đầu'],['del','Xóa lá'],['ins','Chèn lá đang chọn lên đầu'],['shuf','Tráo chồng']].forEach(function(a){
var b=h('button','',a[1]);b.type='button';b.onclick=function(){deckDo(a[0])};ab.appendChild(b)});
function drawDeck(){
if(!$('upDeck').classList.contains('on'))return;var V=view();
if(!isAdm()||!V||!$('unUI').classList.contains('on')){closeDeck();return}
var d=V.S.dk,sig=d.slice(0,16).join('')+'|'+d.length+'|'+dkSel+'|'+AX.card;if(sig===dkSig)return;dkSig=sig;
$('udT').textContent='Chồng bài còn '+d.length+' lá — lá số 1 sẽ được bốc tiếp. Chạm lá để chọn; lá thay thế = lá đang chọn trong bảng admin ('+cardName(AX.card)+').';
var b=$('udC');b.textContent='';
d.slice(0,16).forEach(function(c,i){var w=h('div','usw'),e=cardEl(c);if(i===dkSel)e.style.outline='4px solid #ffd23f';
e.onclick=function(){dkSel=(dkSel===i?-1:i);dkSig='';drawDeck()};w.appendChild(e);w.appendChild(h('small','',String(i+1)));b.appendChild(w)})}
$('udX').onclick=closeDeck;$('upDeck').onclick=function(e){if(e.target===this)closeDeck()};
setInterval(function(){try{drawSneak();drawDeck()}catch(e){}},300);

/* ---- tự động đánh (nhìn thấy bài đối thủ) ---- */
var APK='';
function apCands(S,me){
var hand=S.h[me],o=[],seen={};
hand.forEach(function(c){if(seen[c])return;seen[c]=1;
if(!((!S.dw||c===S.dw)&&can(S,c)))return;
if(c.charAt(0)==='k')'rygb'.split('').forEach(function(k){o.push({c:c,col:k,mu:null})});
else o.push({c:c,col:'',mu:null})});
if(!(S.pn|0)&&!S.dw){
var gr={};hand.forEach(function(c){var v=c.charAt(1);if(c.charAt(0)!=='k'&&/[0-9sr]/.test(v))(gr[v]=gr[v]||[]).push(c)});
Object.keys(gr).forEach(function(v){var g=gr[v];
if(g.length<2||!g.some(function(c){return can(S,c)}))return;
var cs={};g.forEach(function(c){cs[c.charAt(0)]=1});
Object.keys(cs).forEach(function(k){o.push({c:g[0],col:k,mu:g})})})}
return o}
function apScore(S,me,cd){
var S2=clone(S),err=doPlay(S2,me,cd.c,cd.col,false,cd.mu?{mu:cd.mu}:{});
if(err)return -1e9;
if(S2.win>=0||!S2.h[me].length)return 1e6;
var sc=-S2.h[me].length*10+(cd.mu?cd.mu.length*4:0),nx=S2.t;
if(nx!==me&&!out(S2,nx)){
var pc=playable(S2,nx).length,nl=S2.h[nx].length;
if(pc===0)sc+=26+(nl<=2?20:0)+(S2.pn|0)*3;else sc-=pc*2+(nl<=2?15:0);
if('dsr'.indexOf(cd.c.charAt(1))>=0&&nl<=2)sc+=8}
if(cd.c.charAt(0)==='k')sc-=(cd.c.charAt(1)==='f'?4:6);
var mine=0;S2.h[me].forEach(function(c){if(c.charAt(0)===S2.col)mine++});
return sc+mine*1.5+Math.random()*.4}
function apStep(){
if(!isAdm()||!AX.ap)return;
var V=view();if(!V||V.me<0)return;var S=V.S;
if(S.win>=0||S.t!==V.me||out(S,V.me)||(DEAL&&!DEAL.done))return;
if(M==='on'&&(wbusy||!R||R.status!=='play'))return;
var key=(M==='on'?rid:'o'+(G&&G.gid))+'|'+S.mc+'|'+S.t;
if(APK===key)return;APK=key;
setTimeout(function(){
var V2=view();if(!V2||!isAdm()||!AX.ap||V2.S.mc!==S.mc||V2.S.t!==V2.me){APK='';return}
var S3=V2.S,best=null,bs=-1e8;
apCands(S3,V2.me).forEach(function(c){var s=apScore(S3,V2.me,c);if(s>bs){bs=s;best=c}});
if(!best){act(S3.dw?'pass':'draw');return}
act('play',best.c,best.col||undefined,best.mu||undefined)},700+Math.random()*400)}
setInterval(apStep,350);setInterval(function(){APK=''},4000);

/* ---- đếm ngược UNO: vẽ lại nút theo thời gian + ô chọn cho chủ phòng ---- */
setInterval(function(){try{var V=view();if(V&&$('unUI').classList.contains('on'))UCALL(V.S,V)}catch(e){}},200);
var tb2=$('unTlBox');
if(tb2){
tb2.insertAdjacentHTML('beforeend','<label style="margin-left:10px">Đếm ngược UNO: <select id="unCdSel"></select></label>'+
'<label style="margin-left:10px">Thời gian hô UNO: <select id="unUtSel"></select></label>');
var cs=$('unCdSel'),L=[0,1,2,3,4,5,7,10];
cs.onchange=function(){if(!unCanTl())return;if(wbusy){msg('Đang đồng bộ, thử lại sau giây lát');return}write({cd:Math.max(0,Math.min(30,+cs.value))});render()};
setInterval(function(){
if(M!=='on'||!R)return;
var v=R.cd==null?5:(R.cd|0),list=L.indexOf(v)<0?L.concat(v):L,sig=list.join();
if(cs.getAttribute('data-l')!==sig){cs.setAttribute('data-l',sig);cs.innerHTML=list.map(function(x){return '<option value="'+x+'">'+(x?x+'s':'Tắt')+'</option>'}).join('')}
if(document.activeElement!==cs)cs.value=String(v);
cs.disabled=!unCanTl()},500);
/* ver.52: Thời gian hô UNO (giây) — chủ phòng / admin chỉnh */
var us=$('unUtSel'),L2=[2,3,4,5,7,10,15];
us.onchange=function(){if(!unCanTl())return;if(wbusy){msg('Đang đồng bộ, thử lại sau giây lát');return}write({ut:Math.max(1,Math.min(30,+us.value||5))});render()};
setInterval(function(){
if(M!=='on'||!R)return;
var v2=R.ut==null?5:(R.ut|0),list2=L2.indexOf(v2)<0?L2.concat(v2):L2,sig2=list2.join();
if(us.getAttribute('data-l')!==sig2){us.setAttribute('data-l',sig2);us.innerHTML=list2.map(function(x){return '<option value="'+x+'">'+x+'s</option>'}).join('')}
if(document.activeElement!==us)us.value=String(v2);
us.disabled=!unCanTl()},500)}
})();

function rankText(S,names,me){var L=['🥇 Nhất','🥈 Nhì','🥉 Ba','Hạng 4','Hạng 5','Hạng 6','Hạng 7','Hạng 8','Hạng 9','Hạng 10'];return String(S.rk||S.win).split('').map(function(x,i){return L[i]+': '+(+x===me?'Bạn':names[+x])}).join(' · ')}
var VSIG='';
function viewSig(S,V){
/* admin và bảng xếp hạng (đổi theo thời gian) luôn vẽ lại */
if(isAdm()||(S.win>=0&&S.n>3))return Math.random();
var on=M==='on'&&R,i,p,seats=[];
if(on)for(i=0;i<S.n;i++){p=R['p'+i];seats.push(p?[p,p.u!=='bot'?(peerImg(p.u)||'').length:0]:0)}
return JSON.stringify([M,rid,G&&G.gid,S,V.me,V.names,SPEC,pend,pendM&&[pendM.c,pendM.sel],myImg()||'',seats,on&&[R.host,R.sc]])}
function render(){
if(!$('unUI').classList.contains('on'))return;
var online=M==='on';
if(online&&(!R||R.status==='wait')){renderLobby();return}
$('unLobby').style.display='none';$('unGame').style.display='';
var V=view();if(!V){$('unSt').textContent='Đang kết nối…';return}
var S=V.S,me=V.me,names=V.names,myTurn=S.win<0&&S.t===me,i;
$('unT').textContent=online?'UNO · Phòng #'+rid:'UNO · Bot';
$('unOpp').innerHTML='';
var stt;
if(online&&SPEC&&S.win<0)stt='👁 Đang xem · lượt '+names[S.t];
else if(S.win===-2)stt='Chủ phòng đã thoát — ván kết thúc';
else if(S.win>=0)stt=rankText(S,names,me);
else if(myTurn)stt='Đến lượt bạn'+(S.dw?' · đánh lá vừa bốc hoặc bỏ lượt':'');
else stt='Đến lượt '+names[S.t];
if(S.win<0&&S.rk)stt=rankText(S,names,me)+' — '+stt;
if(S.win<0&&(S.pn|0)>0)stt+=' · Cộng dồn +'+S.pn+(myTurn?' — đánh lá + để cộng tiếp hoặc bốc phạt':'');$('unSt').textContent=stt;
$('unSt').classList.toggle('mine',myTurn);
var hand=$('unHand'),sig=viewSig(S,V);
if(sig!==VSIG){VSIG=sig;
var sx=hand.scrollLeft;
ARENA(S,V,myTurn);
hand.innerHTML='';
if(me>=0){
var hh=S.h[me].slice().sort(function(a,b){var ka=COLS.indexOf(a.charAt(0)),kb=COLS.indexOf(b.charAt(0));if(ka<0)ka=9;if(kb<0)kb=9;return ka-kb||(a.charAt(1)<b.charAt(1)?-1:a.charAt(1)>b.charAt(1)?1:0)});
hh.forEach(function(card){
var axo=isAdm()&&AX.on,okc=(myTurn||(axo&&AX.any&&S.win<0))&&((axo&&AX.free)||((!S.dw||card===S.dw)&&can(S,card)));
var e=cardEl(card);e._c=card;if(myTurn||(axo&&AX.any))e.classList.add(okc?'ok':'no');
e.onclick=function(){
if(DEAL&&!DEAL.done)return;
if(isAdm()&&AX.tool==='zap'){ZR=this.getBoundingClientRect();admZap('h',me,card);return}
if((!myTurn&&!(isAdm()&&AX.on&&AX.any))||S.win>=0)return;FXR=this.getBoundingClientRect();
var mg=multiGroup(S,card,me);if(mg){pendM=mg;pend=null;render();return}if(!okc){msg((S.pn|0)>0?'Đang bị phạt +'+S.pn+': đánh lá + để cộng tiếp hoặc bốc phạt':(S.dw&&card!==S.dw?'Chỉ được đánh lá vừa bốc':'Lá này không đánh được'));return}
if(card.charAt(0)==='k'){pend=card;render();return}
act('play',card)};
hand.appendChild(e)});hand.style.setProperty('--n',hh.length);hand.scrollLeft=sx}else hand.innerHTML='';
try{MULTI(S,V,myTurn)}catch(e){}var col=$('unCol');col.classList.toggle('on',!!pend);
var cp=col.querySelector('.cp');cp.innerHTML='';
if(pend)COLS.split('').forEach(function(k){var b=h('button');b.style.background=HEX[k];b.title=CN[k];b.onclick=function(){var cd=pend;pend=null;act('play',cd,k)};cp.appendChild(b)});
}
$('unUno').style.display='none';UCALL(S,V);
$('unPass').style.display=(myTurn&&S.dw)?'':'none';
var canNew=S.win!==-2&&S.win>=0&&(!online||(R&&R.host&&R.host.u===uid()));
$('unNew').style.display=canNew?'':'none';
$('unLog').textContent=lgText(S.lg,names);
FX(S,V);
if(online&&S.mc!==lastMc){if(lastMc>=0&&S.win<0)sfx('placeX');lastMc=S.mc}
if(S.win>=0&&doneSnd!==rid+'|'+S.mc){doneSnd=rid+'|'+S.mc;if(online)sfx(S.win===me?'win':'lose')}
}
function renderLobby(){
$('unGame').style.display='none';$('unLobby').style.display='';
$('unT').textContent='UNO · Phòng chờ';
if(!R){$('unRid').textContent='…';$('unPls').innerHTML='';$('unLh').textContent='Đang kết nối…';$('unGo').style.display=$('unAddBot').style.display='none';$('unNew').style.display='none';return}
$('unRid').textContent=rid;
var isHost=R.host&&R.host.u===uid(),ps=$('unPls'),i,cnt=0,mx=R.mx||2;
ps.innerHTML='';
for(i=0;i<10;i++){var p=R['p'+i];if(!p||!p.u)continue;cnt++;
var row=h('div','uno-pl'),nm=h('span','',p.n+(p.u==='bot'?' 🤖':'')+(R.host&&p.u===R.host.u?' · chủ phòng':'')+(p.u===uid()?' (bạn)':''));
row.appendChild(nm);
if(isHost&&p.u==='bot'){(function(s){var b=h('button','','✕');b.onclick=function(){write(mk('p'+s,null));render()};row.appendChild(b)})(i)}
ps.appendChild(row)}
$('unLh').textContent='Người chơi '+cnt+'/'+mx+(isHost?(cnt<2?' · cần ít nhất 2 người (có thể thêm Bot)':''):' · chờ chủ phòng bắt đầu');
$('unGo').style.display=$('unAddBot').style.display=isHost?'':'none';
$('unGo').disabled=cnt<2;$('unAddBot').disabled=cnt>=mx;
$('unNew').style.display='none'}
function mk(k,v){var o={};o[k]=v;return o}
function clone(S){return JSON.parse(JSON.stringify(S))}
function act(a,card,color,mu){
if(DEAL&&!DEAL.done)return;
if(M==='on'&&wbusy)return;
var V=view();var AXA=isAdm()&&AX.on&&AX.any&&a==='play';if(!V||V.S.win>=0||(V.S.t!==V.me&&!AXA)||V.me<0)return;
var S=clone(V.S),err;
if(a==='play'){var XO=(isAdm()&&AX.on)?Object.assign({},AX):{};if(mu&&mu.length>1)XO.mu=mu;err=doPlay(S,V.me,card,color,UNOF,XO)}
else if(a==='draw')err=doDraw(S,V.me);
else err=doPass(S,V.me);
if(err){msg(err);return}
UNOF=false;sfx(a==='play'?'placeO':'click');
if(M==='off'){G.S=S;offAfter()}
else{write(toPatch(S,R));render()}}
$('unUno').onclick=function(){};
$('unPass').onclick=function(){act('pass')};
$('unColX').onclick=function(){pend=null;render()};
$('unNew').onclick=function(){sfx('click');if(M==='off')offStart(CFG.nb);else if(M==='on')startGame(true)};
$('unExit').onclick=function(){sfx('click');
if(M==='off'){if(!G||G.done)return closeGame();window.__askLeave(function(){if(G&&!G.done){G.done=1;SC.lose++;saveCfg()}closeGame()})}
else if(R&&R.status==='play'&&mySeat>=0)window.__askLeave(leaveRoom);else leaveRoom()};

/* ---------- offline ---------- */
function offStart(nb){
clearTimeout(G&&G.tm);
var names=['Bạn'],i;for(i=1;i<=nb;i++)names.push('Bot '+i);
G={S:NG(nb+1),names:names,tm:0,done:0,gid:Date.now()+Math.random()};M='off';pend=null;UNOF=false;
closePick();showUI();render();offBot()}
/*MODAUTO-v1*/
function uAuto(){return !!(G&&M==='off'&&G.auto&&window.__MODAUTO&&window.__MODAUTO.role())}
window.__unoRnd=function(s,pl){
if(s!==0||!uAuto())return null;
var A=window.__MODAUTO;if(Math.random()>=A.rnd(A.get().lv))return null;
return {c:pl[Math.floor(Math.random()*pl.length)],col:'rygb'.charAt(Math.floor(Math.random()*4))}};
try{window.__MODAUTO&&window.__MODAUTO.mount({id:'unAutoBox',
host:function(){return $('unUI')},
show:function(){var u=$('unUI');return M==='off'&&!!G&&!!u&&u.classList.contains('on')},
isOn:function(){return !!(G&&G.auto)},
toggle:function(on){if(!G)return;G.auto=!!on;if(on)offBot()}})}catch(e){}
function offBot(){
if(!G)return;clearTimeout(G.tm);var S=G.S;if(S.win>=0||(S.t===0&&!uAuto())||S.fw>=0)return;
G.tm=setTimeout(function tk(){if(!G||M!=='off')return;if(DEAL&&!DEAL.done){G.tm=setTimeout(tk,300);return}botStep(G.S,G.S.t);offAfter()},500)}
function offAfter(){
render();var S=G.S;offUno();
if(S.win>=0){if(!G.done){G.done=1;if(S.win===0){SC.win++;sfx('win')}else{SC.lose++;sfx('lose')}saveCfg();render()}return}
offBot()}
function closeGame(){if(G)clearTimeout(G.tm);G=null;M='';pend=null;hideUI()}

/* ---------- online ---------- */
function write(p){
wbusy=1;for(var k in p)R[k]=p[k];
return api('PATCH',RP+'/'+rid,p).catch(function(e){msg('Lỗi ghi dữ liệu: '+e.message+(/40[13]/.test(String(e.message))?' — Rules Firebase chưa cho ghi, hãy dán lại database.json vào Rules rồi Publish':''))}).then(function(){wbusy=0})}
function fresh(r){var m=r.ts||0;for(var i=0;i<10;i++)m=Math.max(m,r['hb'+i]||0);return Date.now()-m}
async function createRoom(){
var pw=$('unPw').value.trim(),id=null;
try{
for(var t=0;t<6;t++){var c=String(100000+Math.floor(Math.random()*900000));if(!(await api('GET',RP+'/'+c))){id=c;break}}
if(!id){alert('Không tạo được phòng, hãy thử lại.');return}
var now=Date.now(),me={u:uid(),n:pname()};
await api('PUT',RP+'/'+id,{id:id,host:me,p0:me,pwh:await pwHash(id,pw),status:'wait',mx:CFG.mx,sc:'0,0,0,0',mc:0,ts:now,hb0:now});
$('unPw').value='';enterRoom(id)
}catch(e){alert('Lỗi tạo phòng: '+e.message+'. Kiểm tra Rules Firebase cho nhánh '+RP+'.')}}
async function joinRoom(id){
id=String(id||'').trim();if(!/^\d{6}$/.test(id)){alert('ID phòng gồm đúng 6 chữ số.');return}
try{
var r=await api('GET',RP+'/'+id);if(!r){alert('Không tìm thấy phòng '+id+'.');return}
if(seatOfMe(r)>=0){enterRoom(id);return}
if(r.status!=='wait'){watchRoom(id);return}
var seat=-1,i;for(i=0;i<(r.mx||2);i++)if(!r['p'+i]){seat=i;break}
if(seat<0){alert('Phòng đã đầy.');return}
if(r.pwh){var pw=prompt('Phòng có mật khẩu. Nhập mật khẩu:');if(pw===null)return;if(await pwHash(id,pw.trim())!==r.pwh){alert('Sai mật khẩu.');return}}
var pt2={};pt2['p'+seat]={u:uid(),n:pname()};pt2['hb'+seat]=Date.now();
await api('PATCH',RP+'/'+id,pt2);
var c2=await api('GET',RP+'/'+id);if(!c2||seatOfMe(c2)<0){alert('Phòng vừa có người khác vào trước.');return}
enterRoom(id)
}catch(e){alert('Lỗi vào phòng: '+e.message)}}
function loadList(){
api('GET',RP).then(function(v){
v=v||{};var L=$('unList'),rows=Object.keys(v).map(function(k){return v[k]}).filter(Boolean).sort(function(a,b){return (b.ts||0)-(a.ts||0)});
var w=rows.filter(function(r){return r.status==='wait'&&seatsOf(r).length<(r.mx||2)&&fresh(r)<60000});
L.innerHTML='';
if(!w.length){L.appendChild(h('div','unh','Chưa có phòng nào đang chờ. Hãy tạo phòng mới!'))}
else w.forEach(function(r){var b=h('button','btn alt olroom'),t=h('span','','#'+r.id+' · '+((r.host&&r.host.n)||'?')),bd=h('span','bd',seatsOf(r).length+'/'+(r.mx||2)+(r.pwh?' 🔒':''));
b.setAttribute('data-room',r.id);b.appendChild(t);b.appendChild(bd);L.appendChild(b)});
var n=0;Object.keys(v).forEach(function(k){var r=v[k];if(n>=5)return;if(!r||fresh(r)>10*60000){n++;api('DELETE',RP+'/'+k).catch(function(){})}})
}).catch(function(e){$('unList').innerHTML='<div class="unh">'+(e instanceof TypeError?'Không tải được danh sách phòng. Kiểm tra mạng rồi bấm Làm mới.':'Không tải được danh sách phòng ('+e.message+'). Cần thêm Rules Firebase cho nhánh '+RP+'.')+'</div>'})}
async function watchRoom(id){
try{var r=await api('GET',RP+'/'+id);if(!r){alert('Phòng không còn tồn tại.');return}
if(r.pwh&&seatOfMe(r)<0&&!(window.__isAdm&&window.__isAdm())){var pw=prompt('Phòng có mật khẩu. Nhập mật khẩu để xem:');if(pw===null)return;if(await pwHash(id,pw.trim())!==r.pwh){alert('Sai mật khẩu.');return}}
enterRoom(id);SPEC=seatOfMe(r)<0}catch(e){alert('Lỗi mở phòng: '+e.message)}}
function enterRoom(id){
SPEC=false;RSIG='';closePick();M='on';rid=id;R=null;wbusy=0;pend=null;UNOF=false;lastMc=-1;mySeat=-1;
showUI();render();
var tok=++ptok;clearInterval(hbt);
hbt=setInterval(function(){if(!R||mySeat<0||R.status==='done')return;api('PATCH',RP+'/'+rid,mk('hb'+mySeat,Date.now())).catch(function(){})},12000);
poll(tok)}
function stopRoom(){ptok++;clearTimeout(pt);clearInterval(hbt);clearTimeout(botT);botT=0}
function poll(tok){
if(tok!==ptok)return;
api('GET',RP+'/'+rid).then(function(v){
if(tok!==ptok)return;
if(!v){gone('Phòng đã đóng.');return}
if(!wbusy&&!(R&&R.status!=='wait'&&v.status!=='wait'&&(v.mc|0)<(R.mc|0)))onRoom(v)
}).catch(function(){}).then(function(){if(tok===ptok)pt=setTimeout(function(){poll(tok)},800)})}
function gone(t){stopRoom();M='';R=null;hideUI();alert(t)}
function onRoom(v){
R=v;mySeat=seatOfMe(R);
if(R.kk&&R.kk[uid()]){api('DELETE',RP+'/'+rid+'/kk/'+uid()).catch(function(){});gone('Bạn đã bị mời ra khỏi phòng.');return}
if(mySeat<0&&!SPEC){SPEC=true;msg('Bạn đang ở chế độ xem.')}else if(mySeat>=0)SPEC=false;
if(R.status==='play'&&String(R.bt||'').indexOf(String(mySeat))>=0)write(mk('bt',String(R.bt).split(String(mySeat)).join('')));
var __o={},__k;for(__k in v){if(__k==='ts'||/^hb\d+$/.test(__k))continue;__o[__k]=v[__k]}var __s=JSON.stringify(__o);if(__s!==RSIG){RSIG=__s;render()}hostTick()}
function hostTick(){
if(!R||!R.host||R.host.u!==uid()||wbusy)return;
var now=Date.now(),i,p;
if(R.status==='wait'){
for(i=0;i<10;i++){p=R['p'+i];if(p&&p.u&&p.u!=='bot'&&p.u!==uid()&&now-(R['hb'+i]||R.ts||now)>45000){write(mk('p'+i,null));render();return}}
}else if(R.status==='play'&&R.win<0){
if(hostUno())return;
for(i=0;i<(R.n||0);i++){p=R['p'+i];
if(p&&p.u&&p.u!=='bot'&&i!==mySeat&&!isBotSeat(R,i)&&now-(R['hb'+i]||R.ts||now)>60000){var o={};o.bt=String(R.bt||'')+i;o.lg=i+'|b';write(o);render();return}}
if(isBotSeat(R,R.t))schedBot()}}
function schedBot(){
if(botT)return;var mc=R.mc;
botT=setTimeout(function(){botT=0;
if(DEAL&&!DEAL.done){schedBot();return}
if(!R||M!=='on'||R.status!=='play'||R.mc!==mc||wbusy||!R.host||R.host.u!==uid()||!isBotSeat(R,R.t))return;
var S=fromRoom(R);botStep(S,S.t);write(toPatch(S,R));render()},500+Math.random()*300)}
function startGame(rematch){
if(!R||R.host.u!==uid()||wbusy)return;
var seats=seatsOf(R),n=rematch?(R.n||2):seats.length,i;
if(!rematch&&seats.length<2)return;
var S=NG(n),p;S.mc=(R.mc|0)+1;p=toPatch(S,{sc:R.sc});p.uc=null;
if(!rematch){
var now=Date.now();
seats.forEach(function(s,k){p['p'+k]=R['p'+s];p['hb'+k]=(R['p'+s].u==='bot')?null:(R['hb'+s]||now)});
for(i=seats.length;i<10;i++){p['p'+i]=null;p['hb'+i]=null}}
p.n=n;p.bt='';
for(i=n;i<10;i++)p['h'+i]=null;
sfx('click');write(p);render()}
function leaveRoom(){
var r=R,id=rid,me=mySeat;
stopRoom();M='';R=null;hideUI();
if(!r)return;
var host=r.host&&r.host.u===uid();
try{
if(r.status==='wait'){
if(host)api('DELETE',RP+'/'+id).catch(function(){});
else if(me>=0)api('PATCH',RP+'/'+id,mk('p'+me,null)).catch(function(){})}
else if(r.status==='play'&&me>=0){
if(host)api('PATCH',RP+'/'+id,{status:'done',win:-2,lg:me+'|q'}).catch(function(){});
else api('PATCH',RP+'/'+id,{bt:String(r.bt||'')+me,lg:me+'|q'}).catch(function(){})}
}catch(e){}}
$('unGo').onclick=function(){startGame(false)};
$('unAddBot').onclick=function(){
if(!R||R.host.u!==uid()||wbusy)return;
var i,k=0;for(i=0;i<10;i++)if(R['p'+i]&&R['p'+i].u==='bot')k++;
for(i=0;i<(R.mx||2);i++)if(!R['p'+i]){var o={};o['p'+i]={u:'bot',n:'Bot '+(k+1)};sfx('click');write(o);render();return}}

/* ---------- menu chọn chế độ ---------- */
$('unPick').addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('button');if(!b)return;sfx('click');
if(b.hasAttribute('data-b')){CFG.nb=+b.getAttribute('data-b');saveCfg();segs();return}
if(b.hasAttribute('data-m')){CFG.mx=+b.getAttribute('data-m');saveCfg();segs();return}
if(b.hasAttribute('data-room')){joinRoom(b.getAttribute('data-room'));return}
switch(b.getAttribute('data-op')){
case 'off':step('unOff');break;case 'on':step('unOn');break;
case 'back':step('unMode');break;case 'close':closePick();break;
case 'start':offStart(CFG.nb);break;
case 'create':createRoom();break;case 'join':joinRoom($('unId').value);break;case 'refresh':loadList();break}});
if(tb){var mb=document.createElement('button');mb.type='button';mb.className='btn big-btn';mb.setAttribute('data-uno','1');
mb.innerHTML='UNO<small>Đánh hết bài trên tay để thắng</small>';tb.appendChild(mb);
mb.addEventListener('click',function(e){e.stopPropagation();openPick()})}
addEventListener('keydown',function(e){
if(e.code!=='Escape')return;
if($('unUI').classList.contains('on')){e.stopPropagation();if(pend){pend=null;render()}}
else if($('unPick').classList.contains('on')){e.stopPropagation();if($('unMode').classList.contains('on'))closePick();else step('unMode')}
},true);
})();
