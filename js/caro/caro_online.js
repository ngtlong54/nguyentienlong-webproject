/* tách từ index.html, dòng 3648 */
(function(){
if(window.__CARO_ONLINE)return;window.__CARO_ONLINE=1;
var DB='https://sky-nohope-default-rtdb.asia-southeast1.firebasedatabase.app',RP='caro_rooms';
var $=function(id){return document.getElementById(id)};
var menu=$('menu'),wrap=$('wrap');
if(!menu||!wrap)return;
wrap.appendChild($('olPick'));wrap.appendChild($('olUI'));
function api(m,p,b){
return fetch(DB+'/'+p+'.json',{method:m,body:b===undefined?undefined:JSON.stringify(b),cache:'no-store'})
.then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json()});
}
function uid(){
var u='';try{u=localStorage.getItem('skyhop_uid')||''}catch(e){}
if(!u){u='p'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);try{localStorage.setItem('skyhop_uid',u)}catch(e){}}
return u;
}
function pname(){
var n='';try{n=localStorage.getItem('skyhop_name')||''}catch(e){}
return (n||('Khách'+uid().slice(-3))).slice(0,14);
}
async function pwHash(id,pw){
if(!pw)return '';
var s='caro|'+id+'|'+pw;
try{
var b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));
return Array.prototype.map.call(new Uint8Array(b),function(x){return ('0'+x.toString(16)).slice(-2)}).join('');
}catch(e){
var h=5381;for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;
return 'h'+(h>>>0).toString(16);
}
}
var LOCK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
var cur={n:3},lt=null;
var STEPS=['opMode','opOff','opOn'];
function step(s){
STEPS.forEach(function(k){$(k).classList.toggle('on',k===s)});
clearInterval(lt);lt=null;
if(s==='opOn'){loadList();lt=setInterval(loadList,3000)}
}
function openPick(n){
cur.n=n;
$('opT').textContent='Cờ caro '+(n===3?'Classic 3×3':'Gomoku 15×15');
step('opMode');$('olPick').classList.add('on');
}
function closePick(){clearInterval(lt);lt=null;$('olPick').classList.remove('on')}
menu.addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('#thinkBox button[data-n]');
if(!b)return;
e.stopPropagation();e.preventDefault();
openPick(+b.getAttribute('data-n')===15?15:3);
},true);
function offline(opp){
closePick();
var o=$('crOpen');if(!o)return;
o.click();
var m=document.querySelector('#crMode button[data-m="'+cur.n+'"]');
if(m&&!m.classList.contains('on'))m.click();
var p=document.querySelector('#crOpp button[data-o="'+opp+'"]');
if(p&&!p.classList.contains('on'))p.click();
}
function loadList(){
api('GET',RP).then(function(v){v=v||{};renderList(v);cleanup(v)}).catch(function(e){
var L=$('opList');L.innerHTML='';
var d=document.createElement('div');d.className='hintx';
d.textContent=(e instanceof TypeError?'Không tải được danh sách phòng. Kiểm tra mạng rồi bấm Làm mới.':'Không tải được danh sách phòng ('+e.message+'). Hãy kiểm tra Rules Firebase cho nhánh caro_rooms.');
L.appendChild(d);
});
}
function renderList(v){
var now=Date.now(),L=$('opList');
var rows=Object.keys(v).map(function(k){return v[k]}).filter(function(r){
return r&&r.status==='wait'&&!r.guest&&!r.left&&now-(r.hbX||r.ts||0)<60000;
}).sort(function(a,b){return (b.ts||0)-(a.ts||0)});
L.innerHTML='';
if(!rows.length){
var d=document.createElement('div');d.className='hintx';d.textContent='Chưa có phòng nào đang chờ. Hãy tạo phòng mới!';L.appendChild(d);return;
}
rows.forEach(function(r){
var b=document.createElement('button');b.type='button';b.className='btn alt olroom';b.setAttribute('data-room',r.id);
var t=document.createElement('span');t.textContent='#'+r.id+' · '+((r.host&&r.host.n)||'?');
var bd=document.createElement('span');bd.className='bd';
bd.innerHTML=(r.n===15?'15×15':'3×3')+(r.pwh?LOCK:'');
b.appendChild(t);b.appendChild(bd);L.appendChild(b);
});
}
function cleanup(v){
var now=Date.now(),n=0;
Object.keys(v).forEach(function(k){
var r=v[k];if(n>=5)return;
var last=r?Math.max(r.hbX||0,r.hbO||0,r.ts||0):0;
if(!r||now-last>10*60000){n++;api('DELETE',RP+'/'+k).catch(function(){})}
});
}
async function createRoom(){
var pw=$('opPw').value.trim(),id=null,t;
try{
for(t=0;t<6;t++){
var c=String(100000+Math.floor(Math.random()*900000));
var ex=await api('GET',RP+'/'+c);
if(!ex){id=c;break}
}
if(!id){alert('Không tạo được phòng, hãy thử lại.');return}
var now=Date.now(),n=cur.n;
var room={id:id,n:n,host:{u:uid(),n:pname()},pwh:await pwHash(id,pw),
board:new Array(n*n+1).join('.'),turn:'X',start:'X',status:'wait',winner:'',last:-1,rid:1,
sc:{X:0,O:0,D:0},hbX:now,hbO:0,ts:now,left:'',tl:30,td:0,dr:''};
await api('PUT',RP+'/'+id,room);
$('opPw').value='';
enterRoom(id,'X');
}catch(e){alert('Lỗi tạo phòng: '+e.message)}
}
async function joinRoom(id){
id=String(id||'').trim();
if(!/^\d{6}$/.test(id)){alert('ID phòng gồm đúng 6 chữ số.');return}
try{
var r=await api('GET',RP+'/'+id);
if(!r){alert('Không tìm thấy phòng '+id+'.');return}
var me=uid();
if(r.host&&r.host.u===me){if(r.left==='X')await api('PATCH',RP+'/'+id,{left:'',hbX:Date.now()});enterRoom(id,'X');return}
if(r.guest&&r.guest.u===me){if(r.left==='O')await api('PATCH',RP+'/'+id,{left:'',hbO:Date.now()});enterRoom(id,'O');return}
if(r.status!=='wait'||r.guest||r.left){alert('Phòng đã đủ người hoặc đã kết thúc.');return}
if(r.pwh){
var pw=prompt('Phòng có mật khẩu. Nhập mật khẩu:');
if(pw===null)return;
if(await pwHash(id,pw.trim())!==r.pwh){alert('Sai mật khẩu.');return}
}
await api('PATCH',RP+'/'+id,{guest:{u:me,n:pname()},status:'lobby',gr:false,hbO:Date.now()});
var c=await api('GET',RP+'/'+id);
if(!c||!c.guest||c.guest.u!==me){alert('Phòng vừa có người khác vào trước.');return}
enterRoom(id,'O');
}catch(e){alert('Lỗi vào phòng: '+e.message)}
}
$('olPick').addEventListener('click',function(e){
var rm=e.target.closest&&e.target.closest('[data-room]');
if(rm){joinRoom(rm.getAttribute('data-room'));return}
var b=e.target.closest&&e.target.closest('[data-op]');if(!b)return;
switch(b.getAttribute('data-op')){
case 'off':step('opOff');break;
case 'on':step('opOn');break;
case 'bot':offline('ai');break;
case 'pvp':offline('pvp');break;
case 'back':step('opMode');break;
case 'close':closePick();break;
case 'create':createRoom();break;
case 'join':joinRoom($('opId').value);break;
case 'refresh':loadList();break;
}
});
var R=null,role='X',rid='',ptok=0,pt=0,hbt=0,wbusy=0,cv=$('ogCv'),cx=cv.getContext('2d'),size=300;
var DIRS=[[0,1],[1,0],[1,1],[1,-1]];
function winLine(b,n,i){
var r=(i/n)|0,c=i%n,p=b.charAt(i),need=n===3?3:5;
if(p==='.'||!p)return null;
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
function fit(){
var w=$('olUI').clientWidth||innerWidth;
size=Math.floor(Math.max(220,Math.min(560,window.__fitW($('olUI'),w),innerHeight-300)));
var dpr=Math.min(window.__DPRCAP||2,window.devicePixelRatio||1);
cv.style.width=size+'px';cv.style.height=size+'px';
cv.width=Math.round(size*dpr);cv.height=Math.round(size*dpr);
cx.setTransform(dpr,0,0,dpr,0,0);
}
function enterRoom(id,rl){
closePick();
rid=id;role=rl;R=null;wbusy=0;
$('olUI').classList.add('on');
$('ogT').textContent='Phòng '+id;
$('ogPl').textContent='';$('ogSt').textContent='Đang kết nối…';$('ogSc').textContent='';
$('ogNew').disabled=true;
fit();
var tok=++ptok;poll(tok);
clearInterval(hbt);
hbt=setInterval(function(){
var p={};p[role==='X'?'hbX':'hbO']=Date.now();
api('PATCH',RP+'/'+rid,p).catch(function(){});
},15000);
}
function stopRoom(){ptok++;clearTimeout(pt);clearInterval(hbt);hbt=0}
function hideRoom(){stopRoom();R=null;$('olUI').classList.remove('on')}
window.__olKick=function(){if($('olUI').classList.contains('on'))hideRoom();if($('opOn').classList.contains('on'))closePick()};
function poll(tok){
if(tok!==ptok)return;
api('GET',RP+'/'+rid).then(function(v){
if(tok!==ptok)return;
if(v===null){stopRoom();alert('Phòng đã đóng.');hideRoom();return}
if(!wbusy){R=v;render()}
}).catch(function(){}).then(function(){
if(tok===ptok)pt=setTimeout(function(){poll(tok)},900);
});
}
function draw(){
var n=R.n,cs=size/n,b=R.board,i;
cx.clearRect(0,0,size,size);
cx.fillStyle='#161d2c';cx.fillRect(0,0,size,size);
if((R.winner==='X'||R.winner==='O')&&R.last>=0){
var ln=winLine(b,n,R.last);
if(ln){cx.fillStyle='rgba(201,165,78,.38)';ln.forEach(function(q){cx.fillRect((q%n)*cs,((q/n)|0)*cs,cs,cs)})}
}
cx.strokeStyle='#3a4560';cx.lineWidth=n===3?3:1;cx.beginPath();
for(i=0;i<=n;i++){cx.moveTo(i*cs,0);cx.lineTo(i*cs,size);cx.moveTo(0,i*cs);cx.lineTo(size,i*cs)}
cx.stroke();
var pad=cs*.24;cx.lineCap='round';cx.lineWidth=Math.max(2,cs*.1);
for(i=0;i<n*n;i++){
var v=b.charAt(i);if(v==='.')continue;v=(v===R.start)?'X':'O';
var x=(i%n)*cs,y=((i/n)|0)*cs;
if(v==='X'){
cx.strokeStyle='#ece7da';cx.beginPath();
cx.moveTo(x+pad,y+pad);cx.lineTo(x+cs-pad,y+cs-pad);
cx.moveTo(x+cs-pad,y+pad);cx.lineTo(x+pad,y+cs-pad);cx.stroke();
}else{
cx.strokeStyle='#c9a54e';cx.beginPath();cx.arc(x+cs/2,y+cs/2,cs/2-pad,0,6.2832);cx.stroke();
}
}
if(R.last>=0&&R.status==='play'){
var l=R.last;
cx.fillStyle='#7fb69e';cx.beginPath();cx.arc((l%n)*cs+cs*.5,((l/n)|0)*cs+cs*.12,Math.max(2,cs*.07),0,6.2832);cx.fill();
}
}
function render(){
if(!R)return;
var host=(R.host&&R.host.n)||'?',guest=R.guest?R.guest.n:'(chờ người chơi)';
$('ogPl').textContent='X: '+host+(role==='X'?' (bạn)':'')+'   ·   O: '+guest+(role==='O'?' (bạn)':'');
var t,opp=role==='X'?R.hbO:R.hbX,stale=R.status==='play'&&opp&&Date.now()-opp>45000;
if(R.status==='wait')t='Chờ đối thủ… ID phòng: '+R.id+(R.pwh?' (có mật khẩu)':'');
else if(R.left&&R.left!==role)t=R.winner===role?'Đối thủ đã thoát — bạn thắng!':'Đối thủ đã thoát phòng.';
else if(R.status==='done')t=R.winner==='D'?'Hòa!':(R.winner===role?'Bạn thắng!':'Bạn thua!');
else t=(R.turn===role?'Đến lượt bạn ('+role+')':'Đợi đối thủ…')+(stale?' · đối thủ có vẻ mất kết nối':'');
$('ogSt').textContent=t;
var s=R.sc||{};
$('ogSc').textContent='Tỉ số — X: '+(s.X||0)+' · O: '+(s.O||0)+' · Hòa: '+(s.D||0);
$('ogNew').disabled=!(R.status==='done'&&!R.left);if(window.__olHook)window.__olHook(R,role);
draw();
}
function write(p){
wbusy++;
api('PATCH',RP+'/'+rid,p).catch(function(e){alert('Lỗi gửi nước đi: '+e.message)}).then(function(){wbusy=Math.max(0,wbusy-1)});
}
function myMove(i){
if(!R||R.status!=='play'||R.turn!==role||wbusy)return;
if(R.board.charAt(i)!=='.')return;
var n=R.n,nb=R.board.slice(0,i)+role+R.board.slice(i+1);
var p={board:nb,last:i,turn:role==='X'?'O':'X',td:(R.tl===0?0:Date.now()+(R.tl||30)*1000),dr:''};
var sc={X:(R.sc&&R.sc.X)||0,O:(R.sc&&R.sc.O)||0,D:(R.sc&&R.sc.D)||0};
if(winLine(nb,n,i)){p.status='done';p.winner=role;sc[role]++;p.sc=sc}
else if(nb.indexOf('.')<0){p.status='done';p.winner='D';sc.D++;p.sc=sc}
for(var k in p)R[k]=p[k];
render();write(p);
}
cv.addEventListener('pointerdown',function(e){
if(e.button!==undefined&&e.button!==0)return;
if(!R)return;
var r=cv.getBoundingClientRect(),n=R.n;
var x=Math.floor((e.clientX-r.left)*n/r.width),y=Math.floor((e.clientY-r.top)*n/r.height);
if(x<0||y<0||x>=n||y>=n)return;
myMove(y*n+x);
});
$('ogNew').onclick=function(){
if(!R||R.status!=='done'||R.left)return;
var ns=R.start==='X'?'O':'X',n=R.n;
var p={board:new Array(n*n+1).join('.'),status:'play',winner:'',last:-1,start:ns,turn:ns,rid:(R.rid||1)+1};
for(var k in p)R[k]=p[k];
render();write(p);
};
async function leave(ok){
if(ok!==true&&R&&R.status==='play'&&!R.left)return window.__askLeave(function(){leave(true)});
var snap=R,id=rid,rl=role;
hideRoom();
try{
if(snap){
if(snap.status==='wait'||snap.left)await api('DELETE',RP+'/'+id);
else{
var p={left:rl};
if(snap.status==='play'){p.status='done';p.winner=rl==='X'?'O':'X'}
await api('PATCH',RP+'/'+id,p);
}
}
}catch(e){}
}
$('ogBack').onclick=leave;window.__OL={join:joinRoom,api:api,RP:RP,render:render,hide:hideRoom,write:write,get R(){return R},get role(){return role},get rid(){return rid},wb:function(){return wbusy},enter:enterRoom};
addEventListener('keydown',function(e){
if(e.code!=='Escape')return;
if($('olUI').classList.contains('on')&&!($('olHist')&&$('olHist').classList.contains('on')))e.stopPropagation();
else if($('olPick').classList.contains('on')){
e.stopPropagation();
if($('opMode').classList.contains('on'))closePick();else step('opMode');
}
},true);
addEventListener('resize',function(){if($('olUI').classList.contains('on')){fit();if(R)draw()}});
})();
