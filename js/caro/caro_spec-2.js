/* tách từ index.html, dòng 4113 */
(function(){
if(window.__CARO_SPEC)return;window.__CARO_SPEC=1;
var $=function(id){return document.getElementById(id)};
var wrap=$('wrap');if(!wrap||!$('opOn')||!$('olSpec'))return;
var OL=function(){return window.__OL};
wrap.appendChild($('olSpec'));
function empty(n){return new Array(n*n+1).join('.')}
function loc(R,p){for(var k in p)R[k]=p[k]}
var LOCK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="width:14px;height:14px"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
var oh=window.__olHook;
window.__olHook=function(R,role){
if(oh)oh(R,role);
var host=(R.host&&R.host.n)||'?',guest=R.guest?R.guest.n:'(chờ người chơi)';
var g=function(seat){return seat===R.start?'X':'O'};
var inGame=R.status==='play'||R.status==='done';
$('ogPl').textContent=host+(role==='X'?' (bạn)':'')+(inGame?' ['+g('X')+']':'')+'  vs  '+guest+(role==='O'?' (bạn)':'')+(inGame&&R.guest?' ['+g('O')+']':'');
if(R.status==='play'&&!R.left)$('ogSt').textContent=$('ogSt').textContent.replace(/\((X|O)\)/,'('+g(role)+')');
var sc=R.sc||{},extra='';
if(R.status==='done'&&!R.left)extra=' · Ván sau hai bên đổi quân';
else if(R.status==='lobby'&&!R.left)extra=' · Quân được chọn ngẫu nhiên khi bắt đầu';
$('ogSc').textContent='Tỉ số — '+host+': '+(sc.X||0)+' · '+guest+': '+(sc.O||0)+' · Hòa: '+(sc.D||0)+extra;
};
$('ogNew').onclick=function(){
var o=OL();if(!o)return;
var R=o.R;if(!R||o.wb())return;
var role=o.role,n=R.n,p;
if(R.left&&role==='X'&&R.left==='O'){
p={guest:null,left:'',status:'wait',gr:false,board:empty(n),winner:'',last:-1,start:'X',turn:'X',sc:{X:0,O:0,D:0},hbO:0};
}else if(R.left||R.status==='wait'||R.status==='play'){
return;
}else if(role==='X'){
if(!R.gr)return;
var ns=R.status==='done'?(R.start==='X'?'O':'X'):(Math.random()<.5?'X':'O');
p={board:empty(n),status:'play',winner:'',last:-1,start:ns,turn:ns,rid:(R.rid||1)+1,gr:false,td:(R.tl===0?0:Date.now()+(R.tl||30)*1000),dr:'',dn:null,how:''};
}else{
p={gr:!R.gr};
}
loc(R,p);o.render();o.write(p);
};
$('opList').insertAdjacentHTML('afterend','<div class="olhead"><span>Đang đấu</span></div><div id="opLive"></div>');
var live=$('opLive');
function hint(t){live.innerHTML='';var d=document.createElement('div');d.className='hintx';d.textContent=t;live.appendChild(d)}
function renderLive(v){
var now=Date.now();
var rows=Object.keys(v).map(function(k){return v[k]}).filter(function(r){
var __mu='';try{__mu=localStorage.getItem('skyhop_uid')||''}catch(e){}
if(r&&r.guest&&__mu&&((r.host&&r.host.u===__mu)||r.guest.u===__mu))return true;
return r&&r.guest&&!r.left&&now-Math.max(r.hbX||0,r.hbO||0,r.ts||0)<120000;
}).sort(function(a,b){return (b.ts||0)-(a.ts||0)});
live.innerHTML='';
if(!rows.length){hint('Chưa có phòng nào đang đấu.');return}
rows.forEach(function(r){
var b=document.createElement('button');b.type='button';b.className='btn alt olroom';b.setAttribute('data-spec',r.id);
var t=document.createElement('span');
t.textContent='#'+r.id+' · '+((r.host&&r.host.n)||'?')+' vs '+((r.guest&&r.guest.n)||'?');
var bd=document.createElement('span');bd.className='bd';
bd.innerHTML=(r.n===15?'15×15':'3×3')+' <small>'+(r.left?'Vào lại phòng':(r.status==='play'?'Đang đấu':'Chờ bắt đầu'))+'</small>'+(r.pwh?LOCK:'');
b.appendChild(t);b.appendChild(bd);live.appendChild(b);
});
}
function liveLoad(){
if(!$('olPick').classList.contains('on')||!$('opOn').classList.contains('on'))return;
var o=OL();if(!o)return;
o.api('GET',o.RP).then(function(v){renderLive(v||{})}).catch(function(){hint('Không tải được danh sách phòng đang đấu.')});
}
setInterval(liveLoad,3000);
new MutationObserver(function(){if($('opOn').classList.contains('on'))liveLoad();else hint('')})
.observe($('opOn'),{attributes:true,attributeFilter:['class']});
live.addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('[data-spec]');
if(b)startSpec(b.getAttribute('data-spec'));
});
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
async function startSpec(id){
var o=OL();if(!o)return;
try{
var r=await o.api('GET',o.RP+'/'+id);
if(!r){alert('Phòng không còn tồn tại.');return}
var __mu='';try{__mu=localStorage.getItem('skyhop_uid')||''}catch(e){}
if(__mu&&((r.host&&r.host.u===__mu)||(r.guest&&r.guest.u===__mu))){o.join(id);return}
if(r.pwh&&!(window.__isAdm&&window.__isAdm())){
var pw=prompt('Phòng có mật khẩu. Nhập mật khẩu để xem:');
if(pw===null)return;
if(await pwHash(id,pw.trim())!==r.pwh){alert('Sai mật khẩu.');return}
}
var x=document.querySelector('#olPick [data-op="close"]');if(x)x.click();
openSpec(id,r);
}catch(e){alert('Lỗi mở phòng: '+e.message)}
}
var S={id:'',tok:0,pt:0,R:null,n:3},cv=$('spCv'),cx=cv.getContext('2d'),size=300;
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
function fit(){
var w=$('olSpec').clientWidth||innerWidth;
size=Math.floor(Math.max(200,Math.min(520,window.__fitW($('olSpec'),w),innerHeight-380)));
var dpr=Math.min(window.__DPRCAP||2,window.devicePixelRatio||1);
cv.style.width=size+'px';cv.style.height=size+'px';
cv.width=Math.round(size*dpr);cv.height=Math.round(size*dpr);
cx.setTransform(dpr,0,0,dpr,0,0);
}
function openSpec(id,r){
S.id=id;S.R=r;S.n=r.n;
$('olSpec').classList.add('on');
fit();specRender();
var tok=++S.tok;sPoll(tok);
}
window.__spKick=function(){if($('olSpec').classList.contains('on'))closeSpec(false)};
function closeSpec(back){
S.tok++;clearTimeout(S.pt);
$('olSpec').classList.remove('on');
if(back){
var b=document.querySelector('#thinkBox button[data-n="'+S.n+'"]');
if(b){b.click();var on=document.querySelector('#olPick [data-op="on"]');if(on)on.click()}
}
}
function sPoll(tok){
if(tok!==S.tok)return;
var o=OL();
o.api('GET',o.RP+'/'+S.id).then(function(v){
if(tok!==S.tok)return;
if(v===null){closeSpec(false);alert('Phòng đã đóng.');return}
S.R=v;specRender();if(window.__spHook)window.__spHook(v,S.id);
}).catch(function(){}).then(function(){
if(tok===S.tok)S.pt=setTimeout(function(){sPoll(tok)},1000);
});
}
function draw(R){
var n=R.n,cs=size/n,b=R.board||empty(n),i;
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
var v=b.charAt(i);if(v==='.'||!v)continue;
v=(v===R.start)?'X':'O';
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
function card(name,tag,chip,cls,turn){
var d=document.createElement('div');d.className='spc'+(turn?' turn':'');
var b=document.createElement('b');b.textContent=name;
var t=document.createElement('span');t.className='tag';t.textContent=tag;
d.appendChild(b);d.appendChild(t);
if(chip){var c=document.createElement('span');c.className='ch'+(cls?' '+cls:'');c.textContent=chip;d.appendChild(c)}
return d;
}
function specRender(){
var R=S.R;if(!R)return;
var n=R.n,host=(R.host&&R.host.n)||'?',guest=R.guest?R.guest.n:'(trống)';
var sym=function(seat){return seat===R.start?'X':'O'};
var inGame=R.status==='play'||R.status==='done',playing=R.status==='play'&&!R.left;
var nameOf=function(seat){return seat==='X'?host:guest};
$('spT').textContent='Đang xem phòng '+R.id+' · '+(n===15?'Gomoku 15×15':'Classic 3×3');
var hc,hcls='',gc,gcls='';
if(playing){hc=gc='Đang đấu'}
else if(R.status==='done'){
var res=function(seat){return R.winner==='D'?'Hòa':(R.winner===seat?'Thắng':'Thua')};
hc=res('X')+(R.gr?' · Có thể bắt đầu':'');
gc=res('O')+' · '+(R.gr?'Sẵn sàng':'Chưa sẵn sàng');gcls=R.gr?'ok':'no';
}else if(R.status==='lobby'){
hc=R.gr?'Có thể bắt đầu':'Đợi khách sẵn sàng';hcls=R.gr?'ok':'no';
gc=R.gr?'Sẵn sàng':'Chưa sẵn sàng';gcls=R.gr?'ok':'no';
}else{hc='Đang chờ đối thủ';gc=''}
var cards=$('spCards');cards.innerHTML='';
cards.appendChild(card(host,'Chủ phòng'+(inGame?' · quân '+sym('X'):''),hc,hcls,playing&&R.turn==='X'));
cards.appendChild(card(guest,R.guest?('Khách'+(inGame?' · quân '+sym('O'):'')):'',gc,gcls,playing&&R.turn==='O'));
var t;
if(R.status==='wait')t='Phòng đang chờ đối thủ vào';
else if(R.left)t='Một người chơi đã thoát phòng';
else if(R.status==='lobby')t=R.gr?'Khách đã sẵn sàng — chờ chủ phòng bắt đầu':'Chưa bắt đầu — khách chưa sẵn sàng';
else if(R.status==='play')t='Đang đấu · Lượt của '+nameOf(R.turn)+' ('+sym(R.turn)+')';
else t=(R.winner==='D'?'Hòa!':nameOf(R.winner)+' thắng!')+' — chờ ván tiếp theo';
$('spSt').textContent=t;
var sc=R.sc||{};
$('spSc').textContent='Tỉ số — '+host+': '+(sc.X||0)+' · '+guest+': '+(sc.O||0)+' · Hòa: '+(sc.D||0);
var show=inGame||(R.board&&R.board.replace(/\./g,'').length>0);
cv.style.display=show?'block':'none';
if(show){if(size<=0)fit();draw(R)}
}
$('spBack').onclick=function(){closeSpec(true)};window.__SPEC={watch:startSpec,get id(){return S.id},get R(){return S.R},get on(){return $('olSpec').classList.contains('on')},open:function(id){var o=OL();if(!o)return;o.api('GET',o.RP+'/'+id).then(function(r){if(r)openSpec(id,r)}).catch(function(){})},close:closeSpec};
addEventListener('keydown',function(e){
if(e.code==='Escape'&&$('olSpec').classList.contains('on')){e.stopPropagation();closeSpec(true)}
},true);
addEventListener('resize',function(){if($('olSpec').classList.contains('on')){fit();specRender()}});
})();
