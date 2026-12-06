/* tách từ index.html, dòng 4736 */
(function(){
if(window.__TD_ROOM)return;window.__TD_ROOM=1;
var DB="https://sky-nohope-default-rtdb.asia-southeast1.firebasedatabase.app",KEY="AIzaSyA7DnOWgebkuOn19Ps9KLO80CzWqBY14E0",ADMIN=(function(P,k){var s='';for(var i=0;i<P.length;i++)for(var j=0;j<P[i].length;j++)s+=String.fromCharCode(P[i][j]^k);return s})([[0,5,12,8],[15,33],[18,10],[24,15,14,9],[14,17,4,79],[13,14],[2,0,13]],97);
var $=function(id){return document.getElementById(id)};
function O(){return window.__OL}
if(!$('olUI')||!$('ogSt')||!window.__OL)return;
var wrap=$('wrap')||document.body;
function loc(R,p){for(var k in p)R[k]=p[k]}
function uid(){var u='';try{u=localStorage.getItem('skyhop_uid')||''}catch(e){}return u}
function pad(n){return ('0'+n).slice(-2)}
function fmt(ts){var d=new Date(ts||0);return pad(d.getHours())+':'+pad(d.getMinutes())+' '+pad(d.getDate())+'/'+pad(d.getMonth()+1)}
var AD=null;
async function tok(){
if(!AD)return '';
if(Date.now()>AD.exp){
var r=await fetch('https://securetoken.googleapis.com/v1/token?key='+KEY,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(AD.rt)});
var j=await r.json();
if(!r.ok){AD=null;return ''}
AD={id:j.id_token,rt:j.refresh_token,exp:Date.now()+(+j.expires_in-60)*1000};
}
return AD.id;
}
async function fb(m,path,body,qs){
var u=DB+'/'+path+'.json',q=[];
if(qs)q.push(qs);
var t=await tok();if(t)q.push('auth='+encodeURIComponent(t));
if(q.length)u+='?'+q.join('&');
var noBody=(m==='GET'||m==='HEAD'||body===undefined||body===null);
var r=await fetch(u,{method:m,body:noBody?undefined:JSON.stringify(body),cache:'no-store'});
if(!r.ok)throw new Error('HTTP '+r.status);
return r.json();
}
async function adminLogin(em,pw){
var r=await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key='+KEY,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:em,password:pw,returnSecureToken:true})});
var j=await r.json();
if(!r.ok)throw new Error((j&&j.error&&j.error.message)||'Đăng nhập thất bại');
if(String(j.email||'').toLowerCase()!==String(ADMIN).toLowerCase())throw new Error('Không phải tài khoản admin');
AD={id:j.idToken,rt:j.refreshToken,exp:Date.now()+(+j.expiresIn-60)*1000};
}
$('ogSt').insertAdjacentHTML('afterend',
'<div class="tdtm"><span id="tdTmT"></span><label>Thời gian/nước: <select id="tdTl"></select></label></div>'+
'<div id="tdMsg" class="tdmsg"></div><div id="tdDr" class="tddr"></div>');
$('ogNew').parentNode.insertAdjacentHTML('afterend',
'<div class="olacts tdacts"><button type="button" id="tdDraw" class="alt">Xin hòa</button><button type="button" id="tdRes" class="alt">Đầu hàng</button><button type="button" id="tdHist" class="alt">Lịch sử</button></div>');
$('ogSc').insertAdjacentHTML('afterend',
'<div id="tdChat" class="tdchat" style="display:none"><div class="tdch"><span>💬 Chat phòng</span><button type="button" id="tdChH">Lịch sử chat</button></div>'+
'<div id="tdCl"></div><div class="tdci"><input id="tdCi" class="in" maxlength="300" placeholder="Nhắn tin…" autocomplete="off"><button type="button" id="tdCs">Gửi</button></div></div>');
wrap.insertAdjacentHTML('beforeend',
'<div id="olHist" class="olov" role="dialog" aria-label="Lịch sử phòng"><div class="olbox"><h2>Lịch sử phòng</h2>'+
'<div class="tdhr"><input id="tdHid" class="in" maxlength="6" inputmode="numeric" placeholder="ID phòng (bỏ trống = xem tất cả)" autocomplete="off">'+
'<button type="button" id="tdHg">Ván đấu</button><button type="button" id="tdHc">Chat</button><button type="button" id="tdHp">Công khai</button></div>'+
'<div id="tdHb"></div><button type="button" class="btn alt" id="tdHx">← Đóng</button></div></div>');
var opOn=$('opOn');
if(opOn&&opOn.lastElementChild){
opOn.lastElementChild.insertAdjacentHTML('beforebegin',
'<div class="olsec"><b>Lịch sử phòng</b><input class="in" id="tdLid" maxlength="6" inputmode="numeric" autocomplete="off" placeholder="ID phòng (6 chữ số)"><button type="button" class="btn" id="tdLg">Xem lịch sử</button></div>');
$('tdLg').onclick=function(){openHist($('tdLid').value.trim(),'g')};
}
var spb=$('spBack');
if(spb&&spb.parentNode){
var sh=document.createElement('button');sh.type='button';sh.className=spb.className;sh.textContent='Lịch sử';
sh.onclick=function(){var m=/(\d{6})/.exec($('spT')?$('spT').textContent:'');openHist(m?m[1]:'','g')};
spb.parentNode.insertBefore(sh,spb);
}
var TLS=[15,20,30,45,60,90,0],sel=$('tdTl');
function tlOf(R){return (R.tl===undefined||R.tl===null)?30:+R.tl}
function tlLabel(s){return s===0?'Không giới hạn':s+'s'}
function fillSel(v){
var have={},i;for(i=0;i<sel.options.length;i++)have[sel.options[i].value]=1;
if(!have[String(v)]||sel.options.length!==TLS.length&&!have[String(v)]){
var list=TLS.slice();if(list.indexOf(v)<0)list.push(v);
sel.innerHTML='';list.forEach(function(s){var o=document.createElement('option');o.value=s;o.textContent=tlLabel(s);sel.appendChild(o)});
}
if(document.activeElement!==sel)sel.value=String(v);
}
sel.onchange=function(){
var o=O(),R=o&&o.R;
var adm=!!(window.__isAdm&&window.__isAdm());
if(!R||(o.role!=='X'&&!adm)||o.wb()){if(R)fillSel(tlOf(R));return}
var p={tl:+sel.value};if(R.status==='play'&&!R.left)p.td=p.tl===0?0:Date.now()+p.tl*1000;loc(R,p);o.render();o.write(p);
};
function stones(R){return (R.board||'').replace(/\./g,'').length}
function finish(R,winner,how){
var o=O();if(!o||R.status!=='play')return;
var sc={X:(R.sc&&R.sc.X)||0,O:(R.sc&&R.sc.O)||0,D:(R.sc&&R.sc.D)||0};
sc[winner]++;
var p={status:'done',winner:winner,how:how,sc:sc,dr:''};
loc(R,p);o.render();o.write(p);
}
var lastTO=0;
setInterval(function(){
var o=O(),R=o&&o.R,tm=$('tdTmT');
if(!R||!$('olUI').classList.contains('on')){return}
if(R.status!=='play'||R.left){tm.textContent='';tm.className='';return}
var tl=tlOf(R);
if(tl===0){tm.textContent='⏱ Không giới hạn';tm.className='';return}
if(!R.td){
if(o.role==='X'&&!o.wb()){var p={td:Date.now()+tl*1000};loc(R,p);o.write(p)}
return;
}
var rem=Math.ceil((R.td-Date.now())/1000),mine=R.turn===o.role;
tm.textContent='⏱ '+Math.max(0,rem)+'s'+(mine?' · lượt bạn':' · lượt đối thủ');
tm.className=(mine&&rem<=5)?'warn':'';
if(rem<=0&&Date.now()-lastTO>3000&&!o.wb()){
var late=Date.now()-R.td;
if(mine||late>4000){lastTO=Date.now();finish(R,R.turn==='X'?'O':'X','timeout')}
}
},250);
var fl={t:'',until:0},prevDr=null;
function flash(t){fl.t=t;fl.until=Date.now()+4500;var m=$('tdMsg');if(m)m.textContent=t;setTimeout(function(){upd2()},4600)}
function upd2(){var o=O();if(o&&o.R)upd(o.R,o.role)}
$('tdRes').onclick=function(){
var o=O(),R=o&&o.R;if(!R||R.status!=='play'||R.left||o.wb())return;
if(!confirm('Đầu hàng ván này? Bạn sẽ bị xử thua.'))return;
finish(R,o.role==='X'?'O':'X','resign');
};
$('tdDraw').onclick=function(){
var o=O(),R=o&&o.R;if(!R||R.status!=='play'||R.left||R.dr||o.wb())return;
var p={dr:o.role};loc(R,p);o.render();o.write(p);
};
$('tdDr').addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('button[data-a]');if(!b)return;
var o=O(),R=o&&o.R;if(!R||R.status!=='play'||!R.dr||R.dr===o.role||o.wb())return;
if(b.getAttribute('data-a')==='ok')finish(R,'D','draw');
else{var p={dr:'',dn:stones(R)};loc(R,p);o.render();o.write(p)}
});
$('tdHist').onclick=function(){var o=O();openHist(o&&o.rid||'','g')};
var histOk={},histTry={};
function saveHist(R){
var k='g'+(R.ts||0).toString(36)+'_'+(R.rid||0),sk=R.id+k;
if(histOk[sk]||(histTry[sk]&&Date.now()-histTry[sk]<10000))return;
histTry[sk]=Date.now();
var rec={rid:R.rid||0,ts:Date.now(),n:R.n,start:R.start,board:R.board,last:R.last,winner:R.winner,
how:R.how||(R.left?'left':''),hn:(R.host&&R.host.n)||'?',gn:(R.guest&&R.guest.n)||'?',
hu:(R.host&&R.host.u)||'',gu:(R.guest&&R.guest.u)||''};
fb('PUT','caro_hist/'+R.id+'/'+k,rec).then(function(){histOk[sk]=1}).catch(function(){});
try{var ft=(R.ts||rec.ts).toString(36);while(ft.length<9)ft='0'+ft;
var fr={};for(var q in rec)fr[q]=rec[q];fr.rm=R.id;
fb('PUT','caro_feed/f'+ft+'_'+R.id+'_'+(R.rid||0),fr).catch(function(){})}catch(e){}
}
var HOW={timeout:'Lý do: hết giờ',resign:'Lý do: đầu hàng',draw:'Hai bên đã đồng ý hòa',left:'Lý do: đối thủ thoát phòng'};
function upd(R,role){
var play=R.status==='play'&&!R.left;
fillSel(tlOf(R));
sel.disabled=!(window.__isAdm&&window.__isAdm())&&role!=='X';
sel.title=role==='X'?'Chọn thời gian mỗi nước':'Chỉ chủ phòng hoặc admin đổi được';
$('tdRes').disabled=!play;
var canOffer=play&&!R.dr&&(R.dn==null||stones(R)-(+R.dn)>=2);
$('tdDraw').disabled=!canOffer;
$('tdDraw').textContent=(play&&R.dr===role)?'Đã xin hòa…':'Xin hòa';
var dr=$('tdDr');
if(play&&R.dr&&R.dr!==role){
dr.innerHTML='Đối thủ xin hòa. Bạn đồng ý?<br><button type="button" data-a="ok">Chấp nhận</button><button type="button" data-a="no" class="alt">Từ chối</button>';
dr.className='tddr on';
}else if(play&&R.dr===role){dr.textContent='Đã gửi lời xin hòa — chờ đối thủ trả lời…';dr.className='tddr on'}
else{dr.className='tddr';dr.textContent=''}
if(prevDr===role&&!R.dr&&play&&(R.dn!=null))flash('Đối thủ đã từ chối xin hòa.');
prevDr=play?R.dr:null;
var m=$('tdMsg');
if(Date.now()<fl.until)m.textContent=fl.t;
else m.textContent=(R.status==='done'&&R.how&&HOW[R.how])?HOW[R.how]:'';
if(R.status==='done'&&R.winner)saveHist(R);
}
var oh=window.__olHook;
window.__olHook=function(R,role){
if(oh)oh(R,role);
try{upd(R,role)}catch(e){}
};
var C={rid:'',sig:'',busy:0,last:0,err:0};
function msgEl(m,mine){
var d=document.createElement('div');d.className='tdm'+(mine?' me':'');
var b=document.createElement('b');b.textContent=m.n||'?';
var t=window.__chatFx?window.__chatFx.body(m.t):document.createTextNode(': '+(m.t||''));
var i=document.createElement('i');i.textContent=fmt(m.ts);
d.appendChild(b);d.appendChild(t);d.appendChild(i);return d;
}
function keysOf(v){return Object.keys(v||{}).sort()}
function tdAnchor(m){var o=O(),R=o&&o.R;if(!R)return null;if(!((R.host&&R.host.u===m.u)||(R.guest&&R.guest.u===m.u)))return null;var s=(R.host&&R.host.u===m.u)?'X':'O';return document.querySelector('#tdAv [data-seat="'+s+'"] .tdavi')}
async function chatPoll(){
var o=O(),vis=!!(o&&o.rid&&o.role&&$('olUI').classList.contains('on'));
$('tdChat').style.display=vis?'':'none';
if(!vis){C.rid='';return}
var rid=o.rid;
if(C.rid!==rid){C.rid=rid;C.sig='';C.err=0;$('tdCl').innerHTML=''}
if(C.busy)return;C.busy=1;
try{
var v=await fb('GET','caro_chat/'+rid,null,'orderBy='+encodeURIComponent('"$key"')+'&limitToLast=80');
if(C.rid!==rid)return;
v=v||{};var ks=keysOf(v),sig=ks.join('|');
C.err=0;
if(window.__chatFx)window.__chatFx.track('td'+rid,v,tdAnchor);
if(sig!==C.sig){
C.sig=sig;
var box=$('tdCl'),near=box.scrollHeight-box.scrollTop-box.clientHeight<40,me=uid();
box.innerHTML='';
if(!ks.length){var h=document.createElement('div');h.className='tdhint';h.textContent='Chưa có tin nhắn.';box.appendChild(h)}
ks.forEach(function(k){box.appendChild(msgEl(v[k],v[k].u===me))});
if(near||box.childNodes.length<3)box.scrollTop=box.scrollHeight;
}
}catch(e){
if(C.rid===rid&&!C.err){C.err=1;$('tdCl').innerHTML='<div class="tdhint">Không tải được chat ('+e.message+'). Kiểm tra mạng hoặc Rules Firebase của nhánh caro_chat.</div>'}
}finally{C.busy=0}
}
setInterval(chatPoll,1500);
async function sendChat(raw){
var o=O(),R=o&&o.R,inp=$('tdCi'),t=(typeof raw==='string'?raw:inp.value.trim());
if(!t||!C.rid||!R||Date.now()-C.last<700)return;
C.last=Date.now();if(typeof raw!=='string')inp.value='';
var nm=o.role==='X'?(R.host&&R.host.n):(R.guest&&R.guest.n);
try{
await fb('POST','caro_chat/'+C.rid,{u:uid(),n:nm||'?',t:(window.__chatFx?window.__chatFx.cut(t):t.slice(0,300)),ts:Date.now()});
C.sig='';C.busy=0;chatPoll();
}catch(e){alert('Không gửi được tin nhắn: '+e.message)}
}
$('tdCs').onclick=function(){sendChat()};
if(window.__chatFx){
window.__chatFx.mount('tdCi','tdCs',sendChat);
window.__chatFx.strip(function(){var o=O();return o&&o.R?{R:o.R,on:$('olUI').classList.contains('on'),me:uid()}:null});
}
$('tdCi').addEventListener('keydown',function(e){e.stopPropagation();if(e.key==='Enter'){e.preventDefault();sendChat()}});
['keyup','keypress'].forEach(function(ev){$('tdCi').addEventListener(ev,function(e){e.stopPropagation()})});
$('tdChH').onclick=function(){var o=O();openHist(o&&o.rid||'','c')};
var DIRS=[[0,1],[1,0],[1,1],[1,-1]];
function winLine(b,n,i){
var r=(i/n)|0,c=i%n,p=b.charAt(i),need=n===3?3:5;
if(!p||p==='.')return null;
for(var k=0;k<4;k++){
var d=DIRS[k],cells=[i];
for(var s=1;s>=-1;s-=2){
var rr=r+d[0]*s,cc=c+d[1]*s;
while(rr>=0&&cc>=0&&rr<n&&cc<n&&b.charAt(rr*n+cc)===p){cells.push(rr*n+cc);rr+=d[0]*s;cc+=d[1]*s}
}
if(cells.length>=need)return cells;
}
return null;
}
function drawBoard(c,r,css,dp){
var n=r.n,b=r.board||'',dpr=dp||Math.min(window.__DPRCAP||2,window.devicePixelRatio||1),x=c.getContext('2d'),cs=css/n,i;
c.style.width=css+'px';c.style.height=css+'px';
c.width=Math.round(css*dpr);c.height=Math.round(css*dpr);
x.setTransform(dpr,0,0,dpr,0,0);
x.fillStyle='#161d2c';x.fillRect(0,0,css,css);
if((r.winner==='X'||r.winner==='O')&&r.last>=0){
var ln=winLine(b,n,r.last);
if(ln){x.fillStyle='rgba(201,165,78,.38)';ln.forEach(function(q){x.fillRect((q%n)*cs,((q/n)|0)*cs,cs,cs)})}
}
x.strokeStyle='#3a4560';x.lineWidth=n===3?3:1;x.beginPath();
for(i=0;i<=n;i++){x.moveTo(i*cs,0);x.lineTo(i*cs,css);x.moveTo(0,i*cs);x.lineTo(css,i*cs)}
x.stroke();
var pd=cs*.24;x.lineCap='round';x.lineWidth=Math.max(2,cs*.1);
for(i=0;i<n*n;i++){
var v=b.charAt(i);if(v==='.'||!v)continue;
v=(v===r.start)?'X':'O';
var px=(i%n)*cs,py=((i/n)|0)*cs;
if(v==='X'){
x.strokeStyle='#ece7da';x.beginPath();
x.moveTo(px+pd,py+pd);x.lineTo(px+cs-pd,py+cs-pd);
x.moveTo(px+cs-pd,py+pd);x.lineTo(px+pd,py+cs-pd);x.stroke();
}else{
x.strokeStyle='#c9a54e';x.beginPath();x.arc(px+cs/2,py+cs/2,cs/2-pd,0,6.2832);x.stroke();
}
}
if(r.last>=0){
x.fillStyle='#7fb69e';x.beginPath();
x.arc((r.last%n)*cs+cs*.5,((r.last/n)|0)*cs+cs*.12,Math.max(2,cs*.07),0,6.2832);x.fill();
}
}
var H={id:'',mode:'g'},hb=$('tdHb');
function hint(t){hb.innerHTML='';var d=document.createElement('div');d.className='tdhint';d.textContent=t;hb.appendChild(d)}
function openHist(id,mode){
id=String(id||'').trim();
$('olHist').classList.add('on');
$('tdHid').value=id;
if(/^\d{6}$/.test(id)){H.id=id;H.mode=mode||'g';mode==='c'?loadChat(id):loadGames(id)}
else if(mode==='c')hint('Nhập ID phòng (6 chữ số) rồi bấm "Chat" để xem chat.');else loadFeed();
}
function closeHist(){$('olHist').classList.remove('on')}
$('tdHx').onclick=closeHist;
function getId(){var v=$('tdHid').value.trim();if(!/^\d{6}$/.test(v)){hint('ID phòng gồm đúng 6 chữ số.');return ''}return v}
$('tdHg').onclick=function(){if(!$('tdHid').value.trim()){loadFeed();return}var id=getId();if(id)loadGames(id)};
$('tdHp').onclick=function(){$('tdHid').value='';loadFeed()};
$('tdHc').onclick=function(){var id=getId();if(id)loadChat(id)};
addEventListener('keydown',function(e){
if(e.code==='Escape'&&$('olHist').classList.contains('on')){e.stopPropagation();closeHist()}
},true);
function resText(r){
var w=r.winner,nm=w==='X'?r.hn:r.gn,t,how='';
if(w==='D'){t='Hòa';how=r.how==='draw'?' (hai bên đồng ý)':' (hết nước đi)'}
else{
t=nm+' thắng';
how={timeout:' (đối thủ hết giờ)',resign:' (đối thủ đầu hàng)',left:' (đối thủ thoát phòng)'}[r.how]||'';
}
return t+how;
}
var F={lim:40};
async function loadFeed(more){
if(more)F.lim+=40;else{F.lim=40;hint('Đang tải…')}
var v;
try{v=await fb('GET','caro_feed',undefined,'orderBy='+encodeURIComponent('"$key"')+'&limitToLast='+F.lim)}
catch(e){hint('Không tải được lịch sử công khai ('+e.message+'). Cần thêm Rules Firebase cho nhánh caro_feed.');return}
var ks=Object.keys(v||{}).sort().reverse();
if(!ks.length){hint('Chưa có ván nào kết thúc được ghi vào lịch sử công khai.');return}
hb.innerHTML='';
var top=document.createElement('div');top.className='tdhint';
top.textContent='Lịch sử công khai · '+ks.length+' ván mới nhất (mới nhất ở trên)';hb.appendChild(top);
ks.forEach(function(k){
var r=v[k];if(!r||!r.board)return;
var sym=function(s){return s===r.start?'X':'O'};
var d=document.createElement('div');d.className='tdg';
var h=document.createElement('div');
var b=document.createElement('b');b.textContent='Phòng '+(r.rm||'?')+' · '+(r.n===15?'Gomoku 15×15':'Classic 3×3');
h.appendChild(b);
var i1=document.createElement('div');i1.textContent=r.hn+' ['+sym('X')+'] vs '+r.gn+' ['+sym('O')+'] · '+fmt(r.ts);
var i2=document.createElement('div');i2.style.fontWeight='800';i2.textContent='Kết quả: '+resText(r);
d.appendChild(h);d.appendChild(i1);d.appendChild(i2);
var cv=document.createElement('canvas');d.appendChild(cv);
var small=Math.min(260,Math.max(180,(wrap.clientWidth||360)-72)),cur=small;
drawBoard(cv,r,cur);
cv.title='Bấm để phóng to / thu nhỏ';
cv.onclick=function(){
var big=Math.min(520,Math.max(240,(wrap.clientWidth||360)-48));
cur=cur===small?big:small;drawBoard(cv,r,cur);cv.style.cursor=cur===small?'zoom-in':'zoom-out';
};
var dl=document.createElement('button');dl.type='button';dl.textContent='⬇ Tải ảnh bàn cờ';
dl.onclick=function(){
var c2=document.createElement('canvas');drawBoard(c2,r,720,1);
var a=document.createElement('a');a.href=c2.toDataURL('image/png');
a.download='caro_'+(r.rm||'phong')+'_'+(r.ts||0)+'.png';document.body.appendChild(a);a.click();a.remove();
};
d.appendChild(dl);
if(/^\d{6}$/.test(r.rm||'')){
var rb=document.createElement('button');rb.type='button';rb.textContent='Xem cả phòng '+r.rm;
rb.onclick=function(){$('tdHid').value=r.rm;H.id=r.rm;loadGames(r.rm)};
d.appendChild(rb);
}
hb.appendChild(d);
});
if(ks.length>=F.lim){
var mb=document.createElement('button');mb.type='button';mb.className='btn alt';mb.textContent='Tải thêm';
mb.onclick=function(){loadFeed(1)};hb.appendChild(mb);
}
}
async function loadGames(id){
hint('Đang tải…');
var v;
try{v=await fb('GET','caro_hist/'+id)}catch(e){hint('Không tải được lịch sử ('+e.message+'). Cần thêm Rules Firebase cho nhánh caro_hist.');return}
if(H.id!==id&&false)return;
var ks=Object.keys(v||{});
if(!ks.length){hint('Phòng '+id+' chưa có ván nào kết thúc.');return}
var rows=ks.map(function(k){return v[k]}).sort(function(a,b){return (a.ts||0)-(b.ts||0)});
hb.innerHTML='';
var top=document.createElement('div');top.className='tdhint';top.textContent='Phòng '+id+' · '+rows.length+' ván (mới nhất ở trên)';hb.appendChild(top);
rows.map(function(r,i){return {r:r,i:i+1}}).reverse().forEach(function(it){
var r=it.r,sym=function(s){return s===r.start?'X':'O'};
var d=document.createElement('div');d.className='tdg';
var h=document.createElement('div');
var b=document.createElement('b');b.textContent='Ván '+it.i+' · '+(r.n===15?'Gomoku 15×15':'Classic 3×3');
h.appendChild(b);
var i1=document.createElement('div');i1.textContent=r.hn+' ['+sym('X')+'] vs '+r.gn+' ['+sym('O')+'] · '+fmt(r.ts);
var i2=document.createElement('div');i2.style.fontWeight='800';i2.textContent='Kết quả: '+resText(r);
d.appendChild(h);d.appendChild(i1);d.appendChild(i2);
var cv=document.createElement('canvas');d.appendChild(cv);
var small=Math.min(260,Math.max(180,(wrap.clientWidth||360)-72)),cur=small;
drawBoard(cv,r,cur);
cv.title='Bấm để phóng to / thu nhỏ';
cv.onclick=function(){
var big=Math.min(520,Math.max(240,(wrap.clientWidth||360)-48));
cur=cur===small?big:small;drawBoard(cv,r,cur);cv.style.cursor=cur===small?'zoom-in':'zoom-out';
};
var dl=document.createElement('button');dl.type='button';dl.textContent='⬇ Tải ảnh bàn cờ';
dl.onclick=function(){
var c2=document.createElement('canvas');drawBoard(c2,r,720,1);
var a=document.createElement('a');a.href=c2.toDataURL('image/png');
a.download='caro_'+id+'_van'+it.i+'.png';document.body.appendChild(a);a.click();a.remove();
};
d.appendChild(dl);hb.appendChild(d);
});
}
async function isPlayer(id){
var o=O(),me=uid();
if(o&&o.rid===id&&o.role&&$('olUI').classList.contains('on'))return true;
try{var r=await fb('GET','caro_rooms/'+id);if(r&&((r.host&&r.host.u===me)||(r.guest&&r.guest.u===me)))return true}catch(e){}
try{var h=await fb('GET','caro_hist/'+id);if(h)for(var k in h)if(h[k]&&(h[k].hu===me||h[k].gu===me))return true}catch(e){}
return false;
}
async function loadChat(id){
hint('Đang tải…');
var v;
try{v=await fb('GET','caro_chat/'+id,null,'orderBy='+encodeURIComponent('"$key"')+'&limitToLast=500')}catch(e){hint('Không tải được chat ('+e.message+'). Kiểm tra mạng hoặc Rules Firebase của nhánh caro_chat.');return}
v=v||{};
var me=uid(),ok=!!AD;
if(!ok)ok=await isPlayer(id);
if(!ok)for(var k in v)if(v[k]&&v[k].u===me){ok=true;break}
if(!ok){denied(id);return}
var ks=keysOf(v);
if(!ks.length){hint('Phòng '+id+' chưa có tin nhắn.');return}
hb.innerHTML='';
var top=document.createElement('div');top.className='tdhint';
top.textContent='Chat phòng '+id+' · '+ks.length+' tin'+(AD?' (xem với quyền admin)':'');hb.appendChild(top);
var box=document.createElement('div');box.className='tdcl';
ks.forEach(function(k){box.appendChild(msgEl(v[k],v[k].u===me))});
hb.appendChild(box);box.scrollTop=box.scrollHeight;
}
function denied(id){
hb.innerHTML='';
var d=document.createElement('div');d.className='tdhint';
d.textContent='Lịch sử chat chỉ dành cho 2 người chơi của phòng này và admin.';hb.appendChild(d);
var f=document.createElement('div');f.className='tdadm';
f.innerHTML='<b>Đăng nhập admin</b><input class="in" id="tdAe" type="email" autocomplete="off" placeholder="Email admin"><input class="in" id="tdAp" type="password" autocomplete="current-password" placeholder="Mật khẩu admin"><div id="tdAx" class="tdhint" style="margin:4px 0"></div><button type="button" id="tdAb">Đăng nhập & xem chat</button>';
hb.appendChild(f);
['keydown','keyup','keypress'].forEach(function(ev){
[$('tdAe'),$('tdAp')].forEach(function(el){el.addEventListener(ev,function(e){e.stopPropagation()})});
});
$('tdAb').onclick=async function(){
$('tdAx').textContent='Đang đăng nhập…';
try{await adminLogin($('tdAe').value.trim()||ADMIN,$('tdAp').value);loadChat(id)}
catch(e){$('tdAx').textContent='Lỗi: '+(e&&e.message||e)}
};
}
})();
