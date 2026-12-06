/* tách từ index.html, dòng 7332 */
(function(){
if(window.__pSkin)return;
var $=function(id){return document.getElementById(id)};
var wrap=$('wrap'),pick=$('cvPick'),cvui=$('cvUI'),pmode=$('cvMode'),cvSc=$('cvSc');
if(!wrap||!pick||!cvui||!pmode)return;
var DB='https://sky-nohope-default-rtdb.asia-southeast1.firebasedatabase.app',NODE='chess_skins',HOSTS=["github.com", "githubusercontent.com", "github.io"],MAXD=45000,SIZE=128,POLL=30000,LS='skynohope_pskin';
var CHESS=[['k','Vua','\u265A'],['q','Hậu','\u265B'],['r','Xe','\u265C'],['b','Tượng','\u265D'],['n','Mã','\u265E'],['p','Tốt','\u265F']];
var XQ=[['t','Tướng','帥'],['d','Sĩ','仕'],['e','Tượng','相'],['h','Mã','傌'],['x','Xe','俥'],['c','Pháo','炮'],['s','Chốt','兵']];
/*PATCH:xq-chess+admin-skin-edit v1*/
function labelOf(k){var i;for(i=0;i<XQ.length;i++)if(XQ[i][0]===k)return XQ[i][1];for(i=0;i<CHESS.length;i++)if(CHESS[i][0]===k)return CHESS[i][1]+' (cờ vua)';return k}
function isXqKey(k){return 'tdehxcs'.indexOf(k)>=0}
var CHESS_X=CHESS.map(function(p){return [p[0],p[1]+' (cờ vua)',p[2]]});

/* ---------- tiện ích ---------- */
function el(t,a){var e=document.createElement(t),i,k,c;if(a)for(k in a){if(k==='style')e.style.cssText=a[k];else e[k]=a[k]}
for(i=2;i<arguments.length;i++){c=arguments[i];if(c==null)continue;e.appendChild(typeof c==='string'?document.createTextNode(c):c)}return e}
function btn(t,fn,cls){return el('button',{type:'button',textContent:t,onclick:fn,className:cls||''})}
var SVGNS='http://www.w3.org/2000/svg',IC_PAL='M12 3a9 9 0 100 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.4A3.6 3.6 0 0021 10.8C21 6.5 17 3 12 3z',IC_DIR='M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z';
function ico(d){var s=document.createElementNS(SVGNS,'svg'),p=document.createElementNS(SVGNS,'path');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('width','1.1em');s.setAttribute('height','1.1em');s.setAttribute('aria-hidden','true');s.style.cssText='vertical-align:-.18em;margin-right:.4em;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round';p.setAttribute('d',d);s.appendChild(p);return s}
function ib(t,fn,cls,d){var b=btn('',fn,cls);b.appendChild(ico(d));b.appendChild(document.createTextNode(t));return b}
function uidNow(){try{return localStorage.getItem('skyhop_uid')||''}catch(e){return ''}}
var _u='',_ut=0;function ME(){var n=Date.now();if(n-_ut>1000){_u=uidNow();_ut=n}return _u}
function uname(){var n='';try{n=localStorage.getItem('skyhop_name')||''}catch(e){}return (n||('Khách'+uidNow().slice(-3))).slice(0,14)}
function isAdm(){try{return !!(window.__isAdm&&window.__isAdm())}catch(e){return false}}
var rq=0;function redraw(){if(rq)return;rq=1;requestAnimationFrame(function(){rq=0;try{window.__cvRedraw&&window.__cvRedraw()}catch(e){}})}

/* ---------- kiểm tra / chuẩn hoá link ảnh ---------- */
function okUrl(u){if(typeof u!=='string'||u.length>400)return false;var a;try{a=new URL(u)}catch(e){return false}
if(a.protocol!=='https:')return false;var h=a.hostname.toLowerCase();
return HOSTS.some(function(x){return h===x||h.slice(-(x.length+1))==='.'+x})}
var DATA_RE=/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+\/]+=*$/;
function okData(d){return typeof d==='string'&&d.length<=MAXD&&DATA_RE.test(d)}
function okRec(r){return !!r&&typeof r==='object'&&(r.u?okUrl(r.u):okData(r.d))}
function src(r){return r.u||r.d}
function normUrl(raw){var a;try{a=new URL(String(raw||'').trim())}catch(e){return ''}
if(a.protocol!=='https:')return '';var h=a.hostname.toLowerCase(),m,out;
if(h==='github.com'||h==='www.github.com'){m=a.pathname.match(/^\/([^\/]+)\/([^\/]+)\/(?:blob|raw)\/(.+)$/);
if(m){out='https://raw.githubusercontent.com/'+m[1]+'/'+m[2]+'/'+m[3];return okUrl(out)?out:''}}
out=a.origin+a.pathname+a.search;return okUrl(out)?out:''}
function testLoad(u){return new Promise(function(res,rej){var im=new Image(),t=setTimeout(function(){im.onload=im.onerror=null;rej(new Error('timeout'))},10000);
im.referrerPolicy='no-referrer';im.onload=function(){clearTimeout(t);im.naturalWidth?res():rej(new Error('empty'))};
im.onerror=function(){clearTimeout(t);rej(new Error('load'))};im.src=u})}

/* ---------- cấu hình trên máy ---------- */
var CFG={show:1,p:{}};
try{var o=JSON.parse(localStorage.getItem(LS)||'null');if(o&&typeof o==='object'){CFG.show=o.show===0?0:1;
if(o.p&&typeof o.p==='object')for(var k0 in o.p)if(/^[a-z]$/.test(k0)&&okRec(o.p[k0]))CFG.p[k0]=o.p[k0]}}catch(e){}
function save(){try{localStorage.setItem(LS,JSON.stringify(CFG))}catch(e){}}

/* ---------- Firebase ---------- */
async function fb(m,path,body,adm,qs){
var q=[];if(qs)q.push(qs);
if(adm){var t=await window.__admTok();if(!t)throw new Error('chưa đăng nhập admin hoặc hết phiên');q.push('auth='+encodeURIComponent(t))}
var u=DB+'/'+NODE+(path?'/'+path:'')+'.json'+(q.length?'?'+q.join('&'):'');
var r=await fetch(u,{method:m,body:body===undefined?undefined:JSON.stringify(body),cache:'no-store'});
if(!r.ok)throw new Error('HTTP '+r.status);
return r.json()}

/* ---------- cache ảnh + texture người khác ---------- */
var IC={};
function getImg(s){var c=IC[s];if(!c){c=IC[s]={im:new Image(),ok:0};c.im.referrerPolicy='no-referrer';
c.im.onload=function(){c.ok=1;redraw()};c.im.src=s}return c.ok?c.im:null}
var RC={};
function sig(c){return (c.ban?'B':'')+Object.keys(c.p).sort().map(function(k){return k+c.p[k].t}).join(',')}
function isBanned(){var c=RC[ME()];return !!(c&&c.ban)}
var banToast=0;
function fetchUser(u,force){
if(!u)return;var c=RC[u]||(RC[u]={p:{},ban:false,n:'',t:0,busy:0,ok:0});
if(c.busy||(!force&&Date.now()-c.t<POLL))return;
c.busy=1;c.t=Date.now();var started=c.t,before=sig(c);
fb('GET',u).then(function(v){
v=(v&&typeof v==='object')?v:{};var np={},k;
if(v.p&&typeof v.p==='object')for(k in v.p)if(/^[a-z]$/.test(k)&&okRec(v.p[k]))np[k]=v.p[k];
c.p=np;c.ban=v.ban===true;c.n=typeof v.n==='string'?v.n.slice(0,30):'';c.ok=1;
if(u===ME())reconcile(c,started);
if(sig(c)!==before)redraw()
}).catch(function(){}).then(function(){c.busy=0})}

/* Đồng bộ texture CỦA MÌNH với server: phát hiện admin đã gỡ, đẩy lại cái chưa lên được */
var DELT={};
function reconcile(c,started){
var k,r,gone=[];
if(c.ban){if(!banToast){banToast=1;toast('⛔ Admin đã cấm bạn đổi texture quân cờ')}return}
banToast=0;
for(k in CFG.p){if(c.p[k])continue;r=CFG.p[k];
if(!r.pub)publish(k);
else if(r.pub<started-1500){delete CFG.p[k];gone.push(labelOf(k))}}
var ado=[];
for(k in c.p){
if(DELT[k]&&Date.now()-DELT[k]<30000)continue;
var sv=c.p[k],lc=CFG.p[k];
if(!lc||(lc.pub&&(+sv.t||0)>(+lc.t||0))){
var nr={t:sv.t,pub:Date.now()};if(sv.u)nr.u=sv.u;else nr.d=sv.d;
CFG.p[k]=nr;ado.push(labelOf(k))}}
if(ado.length){save();redraw();refreshRows();toast('Admin đã cập nhật texture quân: '+ado.join(', '))}
if(gone.length){save();toast('Admin đã gỡ texture quân: '+gone.join(', '));redraw();refreshRows()}}

function publish(k){
var r=CFG.p[k];if(!r||isBanned())return Promise.resolve();
var body={t:r.t},t=r.t;if(r.u)body.u=r.u;else body.d=r.d;
return fb('PUT',ME()+'/p/'+k,body).then(function(){var q=CFG.p[k];if(q&&q.t===t){q.pub=Date.now();save()}})
.catch(function(e){status('Đã áp dụng trên máy bạn nhưng chưa lưu lên server ('+e.message+'). Kiểm tra Rules Firebase cho nhánh '+NODE+'.',1)})}

/* ---------- ai sở hữu quân màu này? ---------- */
function ownerOf(col,c){
var M=c.M,R=c.R,G=c.G,seat,pl;
if(M==='off'){if(!G)return '';if(G.opp==='ai')return col===G.side?ME():'';return col==='w'?ME():''}
if((M==='on'||M==='spec')&&R){seat=col==='w'?R.wh:(R.wh==='X'?'O':'X');pl=seat==='X'?R.host:R.guest;return (pl&&pl.u)||''}
return ''}

/* ---------- vẽ (được glyph() trong game gọi) ---------- */
var lastCtx=null;
function paint(x,im,w,px,py,cs,xq){
var s=cs*.96,cy=py+cs*.02,iw=im.naturalWidth,ih=im.naturalHeight,r,dw,dh,lw;
x.save();
if(xq){x.beginPath();x.arc(px,cy,s/2,0,6.2832);x.clip();x.fillStyle='#f1dcb0';x.fillRect(px-s/2,cy-s/2,s,s);r=Math.max(s/iw,s/ih)}
else r=Math.min(s/iw,s/ih);
dw=iw*r;dh=ih*r;x.drawImage(im,px-dw/2,cy-dh/2,dw,dh);
x.restore();
x.save();
if(xq){lw=Math.max(2,cs*.07);x.strokeStyle=w?'#c0392b':'#1c1c1c';x.lineWidth=lw;x.beginPath();x.arc(px,cy,s/2-lw/2,0,6.2832);x.stroke()}
else{x.beginPath();x.arc(px+cs*.34,py+cs*.34,cs*.08,0,6.2832);x.fillStyle=w?'#fff':'#111';x.fill();x.lineWidth=Math.max(1,cs*.02);x.strokeStyle=w?'#444':'#ddd';x.stroke()}
x.restore()}
function drawSkin(x,p,px,py,cs,c){
if(window.__pskOff||!c)return false;
lastCtx=c;
var k=p.toLowerCase(),w=p!==k,u=ownerOf(w?'w':'b',c),r,rc,im;
if(!u)return false;
if(u===ME()){if(isBanned())return false;r=CFG.p[k]}
else{fetchUser(u);rc=RC[u];if(!CFG.show||!rc||rc.ban)return false;r=rc.p[k]}
if(!r)return false;
im=getImg(src(r));if(!im)return false;
paint(x,im,w,px,py,cs,!!(window.__cvDim&&window.__cvDim.xq)&&isXqKey(k));
return true}

/* ---------- giao diện ---------- */
var UI=el('div',{id:'pskUI',className:'olov',role:'dialog'});UI.setAttribute('aria-label','Texture quân cờ');
var BOX=el('div',{className:'olbox'});UI.appendChild(BOX);wrap.appendChild(UI);
['keydown','keyup','keypress'].forEach(function(ev){UI.addEventListener(ev,function(e){e.stopPropagation()})});
var TOAST=el('div',{id:'pskToast'});wrap.appendChild(TOAST);var tt=0;
function toast(t){TOAST.textContent=t;TOAST.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){TOAST.classList.remove('on')},5000)}
var fi=el('input',{type:'file',accept:'image/png,image/jpeg,image/webp,image/gif'});fi.style.display='none';wrap.appendChild(fi);
var fiTarget='',VAR='cv',PCS=CHESS,ROWS={},MSG=null;
function status(t,err){if(MSG){MSG.textContent=t;MSG.className='pskmsg '+(err?'err':'ok')}if(err)toast(t)}
function sfx(){try{if(window.__tsfx)window.__tsfx('click')}catch(e){}}

function fileToData(file,cover){
return new Promise(function(res,rej){
if(!/^image\/(png|jpeg|webp|gif)$/.test(file.type))return rej(new Error('Chỉ nhận ảnh PNG, JPG, WebP, GIF'));
if(file.size>10*1048576)return rej(new Error('Ảnh quá lớn (tối đa 10MB)'));
var fr=new FileReader();
fr.onerror=function(){rej(new Error('Không đọc được file'))};
fr.onload=function(){var im=new Image();
im.onerror=function(){rej(new Error('File ảnh bị lỗi'))};
im.onload=function(){
var iw=im.naturalWidth,ih=im.naturalHeight;if(!iw||!ih)return rej(new Error('File ảnh bị lỗi'));
var sizes=[SIZE,Math.round(SIZE*.75),Math.round(SIZE*.5)],qs=[.85,.7,.5],i,j,c,x,d,r,dw,dh;
for(i=0;i<sizes.length;i++){
c=document.createElement('canvas');c.width=c.height=sizes[i];x=c.getContext('2d');
r=cover?Math.max(sizes[i]/iw,sizes[i]/ih):Math.min(sizes[i]/iw,sizes[i]/ih);dw=iw*r;dh=ih*r;
x.imageSmoothingQuality='high';x.drawImage(im,(sizes[i]-dw)/2,(sizes[i]-dh)/2,dw,dh);
for(j=0;j<qs.length;j++){d=c.toDataURL('image/webp',qs[j]);
if(!/^data:image\/webp/.test(d)){d=c.toDataURL('image/png');if(okData(d))return res(d);break}
if(okData(d))return res(d)}}
rej(new Error('Không nén nhỏ được ảnh này, hãy chọn ảnh khác'))};
im.src=fr.result};
fr.readAsDataURL(file)})}

function applyRec(t,part){
if(isBanned()){status('Bạn đang bị admin cấm đổi texture.',1);return}
var keys=t==='*'?PCS.map(function(p){return p[0]}):[t],ts=Date.now();
keys.forEach(function(k){var r={t:ts};for(var f in part)r[f]=part[f];CFG.p[k]=r});
save();redraw();refreshRows();
status('Đã áp dụng cho '+(t==='*'?'cả bộ quân':'quân '+labelOf(t))+'. Đang lưu lên server…');
fb('PUT',ME()+'/n',uname()).catch(function(){});
Promise.all(keys.map(publish)).then(function(){if(keys.every(function(k){return CFG.p[k]&&CFG.p[k].pub}))status('Đã lưu — người cùng phòng sẽ thấy texture của bạn.')})}
function applyUrl(t,raw){
if(isBanned()){status('Bạn đang bị admin cấm đổi texture.',1);return}
var u=normUrl(raw);
if(!u){status('Link không hợp lệ. Chỉ nhận link https từ: '+HOSTS.join(', '),1);return}
status('Đang kiểm tra ảnh…');
testLoad(u).then(function(){applyRec(t,{u:u})},function(){status('Không tải được ảnh từ link này. Cần link trực tiếp tới file PNG/JPG/WebP/GIF (SVG không hỗ trợ).',1)})}
function pickFile(t){if(isBanned()){status('Bạn đang bị admin cấm đổi texture.',1);return}fiTarget=t;fi.click()}
fi.onchange=function(){var f=fi.files&&fi.files[0],t=fiTarget;fi.value='';fiTarget='';if(!f||!t)return;
status('Đang xử lý ảnh…');
fileToData(f,VAR==='xq'&&(t==='*'||isXqKey(t))).then(function(d){applyRec(t,{d:d})},function(e){status(e.message,1)})};
function removePiece(k){DELT[k]=Date.now();delete CFG.p[k];save();redraw();refreshRows();if(ROWS[k])ROWS[k].inp.value='';
fb('DELETE',ME()+'/p/'+k).catch(function(){});status('Đã trả quân '+labelOf(k)+' về mặc định.')}

function setPv(k){var row=ROWS[k];if(!row)return;row.pv.textContent='';var r=CFG.p[k],im;
if(r&&(r.u?okUrl(r.u):okData(r.d))){im=el('img',{alt:k,referrerPolicy:'no-referrer'});im.src=src(r);row.pv.appendChild(im);if(r.u&&!row.inp.value)row.inp.value=r.u}
else{var du=null;try{du=window.__cvPURI&&window.__cvPURI(k.toUpperCase())}catch(e){}if(du){im=el('img',{alt:k,referrerPolicy:'no-referrer'});im.src=du;row.pv.appendChild(im)}else row.pv.textContent=row.def}}
function refreshRows(){for(var k in ROWS)setPv(k)}

/* ----- khu vực admin ----- */
function admRun(fn,okMsg,u,after){
Promise.resolve().then(fn).then(function(){
if(RC[u])RC[u].t=0;fetchUser(u,true);redraw();status(okMsg);if(after)after()
}).catch(function(e){status('Lỗi: '+e.message+(/40[13]/.test(e.message)?' — Rules chưa cho email admin ghi nhánh '+NODE+' hoặc phiên admin hết hạn.':''),1)})}
function admEditor(u,reload){
var ALL=XQ.concat(CHESS_X),wrapE=el('div',{className:'pskp',style:'flex-direction:column;gap:6px'}),
sel=el('select',{className:'in',style:'flex:0 0 auto;width:auto'}),
inp=el('input',{className:'in',type:'text',placeholder:'Link ảnh GitHub…',maxLength:400,autocomplete:'off'}),
f=el('input',{type:'file',accept:'image/png,image/jpeg,image/webp,image/gif'});
f.style.display='none';
ALL.forEach(function(q){sel.appendChild(el('option',{value:q[0],textContent:q[1]}))});
function put(rec){var k=sel.value;
return fb('GET',u+'/p/'+k).catch(function(){return null}).then(function(old){
var b={t:Math.max(Date.now(),(old&&+old.t||0)+1)};if(rec.u)b.u=rec.u;else b.d=rec.d;
return fb('PUT',u+'/p/'+k,b,1)})}
function done(k){return 'Đã đặt texture quân '+labelOf(k)+' cho người này.'}
function byUrl(){if(!isAdm())return;var k=sel.value,url=normUrl(inp.value);
if(!url){status('Link không hợp lệ. Chỉ nhận link https từ: '+HOSTS.join(', '),1);return}
status('Đang kiểm tra ảnh…');
testLoad(url).then(function(){admRun(function(){return put({u:url})},done(k),u,reload);toast(done(k))},
function(){status('Không tải được ảnh từ link này (cần link trực tiếp tới file ảnh).',1)})}
function byFile(){var file=f.files&&f.files[0],k=sel.value;f.value='';if(!file||!isAdm())return;
status('Đang xử lý ảnh…');
fileToData(file,isXqKey(k)).then(function(d){admRun(function(){return put({d:d})},done(k),u,reload);toast(done(k))},function(e){status(e.message,1)})}
f.onchange=byFile;
inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();byUrl()}});
wrapE.appendChild(el('b',{textContent:'Đặt / thay texture cho người này',style:'font-size:13px'}));
wrapE.appendChild(el('div',{className:'pskrow'},sel,inp));
wrapE.appendChild(el('div',{className:'pskrow'},btn('Dùng link',byUrl,'go'),btn('Tải ảnh',function(){f.click()}),f));
return {node:wrapE,pick:function(k){sel.value=k;inp.focus();try{wrapE.scrollIntoView({block:'nearest'})}catch(e){}}}}
function userCard(u,name,cnt){
var box=el('div',{className:'pskuc'}),body=el('div'),shown=0;
var title=el('b',{textContent:(name||'?')+' · …'+u.slice(-6)+(cnt==null?'':' · '+cnt+' quân')});
function load(){body.textContent='Đang tải…';
fb('GET',u).then(function(v){render(v&&typeof v==='object'?v:{})},function(e){body.textContent='Lỗi: '+e.message})}
function render(v){
var p=(v.p&&typeof v.p==='object')?v.p:{},ks=Object.keys(p).filter(function(k){return /^[a-z]$/.test(k)}),g=el('div',{className:'pskg'}),acts=el('div',{className:'pskrow'}),ed=admEditor(u,load);
body.textContent='';
if(v.ban)body.appendChild(el('div',{className:'pskban',textContent:'⛔ Đang bị cấm đổi texture'}));
if(!ks.length)body.appendChild(el('div',{className:'pskhint',textContent:'Không có texture nào.'}));
ks.forEach(function(k){var r=p[k],c=el('div',{className:'pskt'}),im;
if(okRec(r)){im=el('img',{alt:k,referrerPolicy:'no-referrer'});im.src=src(r);c.appendChild(im)}else c.appendChild(el('div',{className:'pskhint',textContent:'(không hợp lệ)'}));
c.appendChild(el('div',{textContent:labelOf(k)}));
c.appendChild(btn('✎ Sửa',function(){ed.pick(k)}));
c.appendChild(btn('✕ Xoá',function(){admRun(function(){return fb('DELETE',u+'/p/'+k,undefined,1)},'Đã xoá texture quân '+labelOf(k)+'.',u,load)},'warn'));
g.appendChild(c)});
body.appendChild(g);body.appendChild(ed.node);
if(ks.length)acts.appendChild(btn('Xoá tất cả',function(){if(!confirm('Xoá toàn bộ texture của người này?'))return;admRun(function(){return fb('DELETE',u+'/p',undefined,1)},'Đã xoá toàn bộ texture.',u,load)},'warn'));
if(v.ban)acts.appendChild(btn('Bỏ cấm',function(){admRun(function(){return fb('DELETE',u+'/ban',undefined,1)},'Đã bỏ cấm.',u,load)}));
else acts.appendChild(btn('Xoá tất cả & cấm',function(){if(!confirm('Xoá toàn bộ texture và cấm người này đổi texture?'))return;
admRun(function(){return fb('DELETE',u+'/p',undefined,1).then(function(){return fb('PUT',u+'/ban',true,1)})},'Đã xoá và cấm.',u,load)},'warn'));
body.appendChild(acts)}
box.appendChild(el('div',{className:'pskuh'},title,btn('Xem / quản lý',function(){shown=!shown;body.style.display=shown?'':'none';if(shown)load()})));
body.style.display='none';box.appendChild(body);return box}
function loadUsers(box){
box.textContent='Đang tải…';
fb('GET','',undefined,1,'shallow=true').then(function(v){
var us=v&&typeof v==='object'?Object.keys(v):[];box.textContent='';
if(!us.length){box.textContent='Chưa có ai đặt texture.';return}
us.slice(0,80).forEach(function(u){var h=el('div');box.appendChild(h);
Promise.all([fb('GET',u+'/n').catch(function(){return ''}),fb('GET',u+'/p',undefined,0,'shallow=true').catch(function(){return null})]).then(function(a){
h.appendChild(userCard(u,typeof a[0]==='string'?a[0]:'',a[1]&&typeof a[1]==='object'?Object.keys(a[1]).length:0))})});
if(us.length>80)box.appendChild(el('div',{className:'pskhint',textContent:'Chỉ hiện 80 người đầu tiên.'}))
}).catch(function(e){box.textContent='Lỗi: '+e.message+(/40[13]/.test(e.message)?' — Rules chưa cho admin đọc nhánh '+NODE+'.':'')})}
function adminSection(){
var s=el('div',{className:'pskadm'}),rb=el('div'),lb=el('div'),c=lastCtx,R=c&&c.R,seen={};
s.appendChild(el('h3',{textContent:'Quản lý texture (admin)'}));
if(R&&(c.M==='on'||c.M==='spec')){
s.appendChild(el('div',{className:'pskhint',textContent:'Người chơi trong phòng hiện tại:'}));
[R.host,R.guest].forEach(function(pl){if(pl&&pl.u&&!seen[pl.u]){seen[pl.u]=1;rb.appendChild(userCard(pl.u,pl.n||'?'))}});s.appendChild(rb)}
s.appendChild(el('div',{className:'pskrow'},btn('Tải danh sách tất cả người dùng',function(){loadUsers(lb)})));
s.appendChild(lb);return s}

function build(){
var xq=!!(window.__cvDim&&window.__cvDim.xq),all;
VAR=xq?'xq':'cv';PCS=xq?XQ.concat(CHESS_X):CHESS;ROWS={};BOX.textContent='';
BOX.appendChild(el('h2',{textContent:'Texture quân '+(xq?'Cờ tướng':'Cờ vua')}));
BOX.appendChild(el('p',{className:'pskhint',textContent:'Ảnh chỉ thay quân ở phía của bạn; người cùng phòng và người xem cũng sẽ thấy. Dán link ảnh GitHub hoặc tải ảnh từ máy lên (tự thu nhỏ). Admin có thể gỡ texture vi phạm.'}));
MSG=el('div',{className:'pskmsg'});BOX.appendChild(MSG);
if(isBanned())status('⛔ Bạn đang bị admin cấm đổi texture.',1);
all=el('input',{className:'in',type:'text',placeholder:'Một link ảnh cho cả bộ quân…',maxLength:400,autocomplete:'off'});
all.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();applyUrl('*',all.value)}});
BOX.appendChild(el('div',{className:'pskp'},el('div',{className:'pskpi'},el('b',{textContent:'Dùng chung một ảnh cho tất cả quân'}),all,
el('div',{className:'pskrow'},btn('Dùng link',function(){applyUrl('*',all.value)},'go'),ib('Tải ảnh',function(){pickFile('*')},'',IC_DIR)))));
PCS.forEach(function(p){
var k=p[0],pv=el('div',{className:'pskpv'}),inp=el('input',{className:'in',type:'text',placeholder:'Link ảnh GitHub…',maxLength:400,autocomplete:'off'});
inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();applyUrl(k,inp.value)}});
ROWS[k]={pv:pv,inp:inp,def:p[2]};
BOX.appendChild(el('div',{className:'pskp'},pv,el('div',{className:'pskpi'},el('b',{textContent:p[1]}),inp,
el('div',{className:'pskrow'},btn('Dùng link',function(){applyUrl(k,inp.value)},'go'),ib('Tải ảnh',function(){pickFile(k)},'',IC_DIR),btn('↺ Mặc định',function(){removePiece(k)})))));
setPv(k)});
var cb=el('input',{type:'checkbox',checked:!!CFG.show});
cb.onchange=function(){CFG.show=cb.checked?1:0;save();redraw()};
BOX.appendChild(el('label',{className:'psklb'},cb,'Hiện texture của người chơi khác'));
BOX.appendChild(el('div',{className:'pskrow'},btn('↺ Trả cả bộ về mặc định',function(){
if(!confirm('Trả toàn bộ quân '+(xq?'Cờ tướng':'Cờ vua')+' về mặc định?'))return;
PCS.forEach(function(p){if(CFG.p[p[0]])removePiece(p[0])});status('Đã trả cả bộ về mặc định.')},'warn')));
if(isAdm())BOX.appendChild(adminSection());
BOX.appendChild(el('div',{className:'pskrow'},btn('← Quay lại',closePanel)))}
function openPanel(){build();UI.classList.add('on');UI.scrollTop=0;fetchUser(ME(),true)}
function closePanel(){UI.classList.remove('on');redraw()}
window.__pskEsc=function(){if(UI.classList.contains('on')){closePanel();return true}return false};

/* nút mở panel: ở menu chọn chế độ + trong ván */
var b1=ib('Texture quân cờ',function(){sfx();openPanel()},'btn alt',IC_PAL);b1.id='pskOpen1';
pmode.insertBefore(b1,pmode.lastElementChild);
if(cvSc&&cvSc.parentNode){var b2=ib('Texture quân cờ',function(){sfx();openPanel()},'alt',IC_PAL);b2.id='pskOpen2';
cvSc.parentNode.insertBefore(el('div',{className:'olacts'},b2),cvSc)}

window.__pSkin={draw:drawSkin,open:openPanel};
setTimeout(function(){fetchUser(ME(),true)},2500);
})();
