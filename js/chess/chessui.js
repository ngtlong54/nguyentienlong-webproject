/* tách từ index.html, dòng 5595 */
(function(){
if(window.__CHESS)return;window.__CHESS=1;
var E=window.__CVE,$=function(id){return document.getElementById(id)};
var wrap=$('wrap'),menu=$('menu'),tb=$('thinkBox');
if(!E||!wrap||!menu)return;
wrap.appendChild($('cvPick'));wrap.appendChild($('cvUI'));
var DB='https://sky-nohope-default-rtdb.asia-southeast1.firebasedatabase.app',RP='chess_rooms',CP='chess_chat',HP='chess_hist';
function api(m,p,b,qs){return fetch(DB+'/'+p+'.json'+(qs?'?'+qs:''),{method:m,body:b===undefined?undefined:JSON.stringify(b),cache:'no-store'}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json()})}
function uid(){var u='';try{u=localStorage.getItem('skyhop_uid')||''}catch(e){}if(!u){u='p'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);try{localStorage.setItem('skyhop_uid',u)}catch(e){}}return u}
function pname(){var n='';try{n=localStorage.getItem('skyhop_name')||''}catch(e){}return (n||('Khách'+uid().slice(-3))).slice(0,14)}
async function pwHash(id,pw){if(!pw)return '';var s='chess|'+id+'|'+pw;
try{var b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return Array.prototype.map.call(new Uint8Array(b),function(x){return ('0'+x.toString(16)).slice(-2)}).join('')}
catch(e){var h=5381;for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return 'h'+(h>>>0).toString(16)}}
function sfx(k,d){try{if(window.__tsfx)window.__tsfx(k,d)}catch(e){}}
function loc(R,p){for(var k in p)R[k]=p[k]}
function pad(n){return ('0'+n).slice(-2)}
function fmt(ts){var d=new Date(ts||0);return pad(d.getHours())+':'+pad(d.getMinutes())+' '+pad(d.getDate())+'/'+pad(d.getMonth()+1)}
var LOCK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="width:14px;height:14px"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
var CN={w:'Trắng',b:'Đen'};
var HOW={mate:'chiếu hết',stale:'hết nước đi (pat)',fifty:'luật 50 nước',ins:'không đủ quân chiếu hết',rep:'lặp lại 3 lần',timeout:'hết giờ',resign:'đầu hàng',draw:'hai bên đồng ý hòa',left:'thoát phòng'};
var MX=false,CHE=E,XV=false,COLS=8,ROWS=8,SCS={};
window.__cvDim={c:8,r:8,xq:false};
/* MXBOARD-v65: loại bàn của Cờ Tướng × Cờ Vua */
var MXCFG={t:'xq',w:9,h:9};
try{var o3=JSON.parse(localStorage.getItem('skynohope_mx_board')||'null');if(o3){if(o3.t==='cv')MXCFG.t='cv';if(window.__MXE&&window.__MXE.dimOk(+o3.w,+o3.h)){MXCFG.w=+o3.w;MXCFG.h=+o3.h}}}catch(e){}
function mxCfg(){return MXCFG.t==='cv'?{w:MXCFG.w,h:MXCFG.h}:null}
function newState(d){return MX?E.start(d):E.start()}
function mxName(f){var d=window.__MXE.parse(f).d;return d?d.w+'×'+d.h:'9×10'}
/* đổi kích thước canvas theo ván đang hiện; trả về true nếu có đổi */
function mxDim(s){var d=s&&s.d,c=d?d.w:9,r=d?d.h:10;
if(c===COLS&&r===ROWS&&!!d===!!window.__cvDim.mxs)return false;
COLS=c;ROWS=r;window.__cvDim={c:c,r:r,xq:true,mxs:!!d};var g=$('axRg');if(g)g.max=r-1;$('cvUI').classList.toggle('mxs',!!d);return true}
function vk(){return MX?'mx':XV?'xq':'cv'}
function gm(){return MX?'mx':XV?'xq':''}
function gv(g){return g==='mx'?'mx':g==='xq'}
function gname(){return MX?'Cờ Tướng × Cờ Vua':XV?'Cờ tướng':'Cờ vua'}
function isK(p){return MX?(p==='K'||p==='t'):p.toLowerCase()===(XV?'t':'k')}
function setVar(x){
var mx=x==='mx';x=!!x;if(x===XV&&mx===MX)return;
SCS[vk()]=SC;XV=x;MX=mx;COLS=x?9:8;ROWS=x?10:8;
E=mx?window.__MXE:x?window.__XQE:CHE;A=mx?window.__MXA:x?window.__XQA:window.__CVA;
SC=SCS[vk()]||loadSc();
window.__cvDim={c:COLS,r:ROWS,xq:x};window.__cvGHS=null;
CN.w=mx?'Cờ Vua':x?'Đỏ':'Trắng';CN.b=mx?'Cờ Tướng':'Đen';HOW.mate=x?'chiếu bí':'chiếu hết';HOW.fifty=x?'60 nước không ăn quân':'luật 50 nước';HOW.ins='không đủ quân chiếu hết';
$('cvPick').querySelector('h2').textContent=gname();
$('cvPick').setAttribute('aria-label',gname());$('cvUI').setAttribute('aria-label','Bàn '+gname().toLowerCase());
$('cvSide').querySelector('[data-s="w"]').textContent='Cầm '+CN.w;
$('cvSide').querySelector('[data-s="b"]').textContent='Cầm '+CN.b;
AX.on=false;AX.tool=null;AX.as='own';AX.range=0;admVariant();
$('cvUI').classList.remove('mxs');
if(window.__mxBoxSync)window.__mxBoxSync();
}
function scKey(){return MX?'skynohope_mx_score':XV?'skynohope_xq_score':'skynohope_chess_score'}
function loadSc(){try{var o=JSON.parse(localStorage.getItem(scKey())||'null');if(o&&o.ai&&o.pvp)return o}catch(e){}return {ai:{win:0,lose:0,draw:0},pvp:{w:0,b:0,d:0}}}
if(tb){var mb=document.createElement('button');mb.type='button';mb.className='btn big-btn';mb.setAttribute('data-cv','1');
mb.innerHTML='Cờ vua<small>Chiếu hết vua đối phương để thắng</small>';tb.appendChild(mb);
mb.addEventListener('click',function(e){e.stopPropagation();setVar(false);openPick()});
var xb=document.createElement('button');xb.type='button';xb.className='btn big-btn';xb.setAttribute('data-xq','1');
xb.innerHTML='Cờ tướng<small>Chiếu bí tướng đối phương để thắng</small>';tb.appendChild(xb);
xb.addEventListener('click',function(e){e.stopPropagation();setVar(true);openPick()});
var yb=document.createElement('button');yb.type='button';yb.className='btn big-btn';yb.setAttribute('data-mx','1');
yb.innerHTML='Cờ Tướng × Cờ Vua<small>Quân cờ vua đấu quân cờ tướng</small>';tb.appendChild(yb);
yb.addEventListener('click',function(e){e.stopPropagation();setVar('mx');openPick()})}
var CFG={diff:'hard',side:'w'},SC={ai:{win:0,lose:0,draw:0},pvp:{w:0,b:0,d:0}};
try{var o=JSON.parse(localStorage.getItem('skynohope_chess')||'{}');if(o.diff==='easy'||/^sf[1-4]$/.test(o.diff))CFG.diff=o.diff;if(/^[wbr]$/.test(o.side))CFG.side=o.side}catch(e){}
try{var o2=JSON.parse(localStorage.getItem('skynohope_chess_score')||'null');if(o2&&o2.ai&&o2.pvp)SC=o2}catch(e){}
function saveCfg(){try{localStorage.setItem('skynohope_chess',JSON.stringify(CFG));localStorage.setItem(scKey(),JSON.stringify(SC))}catch(e){}}
function segs(){
[['cvDiff','data-d',CFG.diff],['cvDiff2','data-d',CFG.diff],['cvSide','data-s',CFG.side]].forEach(function(a){
var bs=$(a[0]).querySelectorAll('button');for(var i=0;i<bs.length;i++)bs[i].classList.toggle('on',bs[i].getAttribute(a[1])===a[2])});
}
var lt=null;
function step(s){['cvMode','cvOff','cvOn'].forEach(function(k){$(k).classList.toggle('on',k===s)});clearInterval(lt);lt=null;if(s==='cvOn'){loadList();lt=setInterval(loadList,3000)}if(s==='cvOff')segs()}
function openPick(st){$('cvPick').classList.add('on');step(st||'cvMode')}
function closePick(){clearInterval(lt);lt=null;$('cvPick').classList.remove('on')}
$('cvPick').addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('button');if(!b)return;sfx('click');
if(b.hasAttribute('data-d')){CFG.diff=b.getAttribute('data-d');saveCfg();segs();return}
if(b.hasAttribute('data-s')){CFG.side=b.getAttribute('data-s');saveCfg();segs();return}
if(b.hasAttribute('data-room')){joinRoom(b.getAttribute('data-room'));return}
if(b.hasAttribute('data-spec')){startSpec(b.getAttribute('data-spec'));return}
switch(b.getAttribute('data-op')){
case 'off':step('cvOff');break;case 'on':step('cvOn');break;
case 'back':step('cvMode');break;case 'close':closePick();break;
case 'bot':closePick();offStart('ai');break;case 'pvp':closePick();offStart('pvp');break;
case 'create':createRoom();break;case 'join':joinRoom($('cvId').value);break;case 'refresh':loadList();break;
}
});
/*CVVAR-v1*/
/* chọn bàn cờ vua / cờ tướng ngay trong hộp chọn chế độ */
(function(){
var pk=$('cvPick'),h2=pk&&pk.querySelector('h2');
if(!h2||$('cvVar'))return;
var seg=document.createElement('div');seg.className='cr-seg';seg.id='cvVar';seg.style.margin='2px 0 10px';
seg.innerHTML='<button type="button" data-var="cv">\u265E C\u1EDD vua<small>B\u00E0n 8\u00D78</small></button>'+
'<button type="button" data-var="xq">\u5C07 C\u1EDD t\u01B0\u1EDBng<small>B\u00E0n 9\u00D710</small></button>'+'<button type="button" data-var="mx">Tướng × Vua<small>Cờ lai</small></button>';
h2.insertAdjacentElement('afterend',seg);
function sync(){var bs=seg.querySelectorAll('button');for(var i=0;i<bs.length;i++)bs[i].classList.toggle('on',bs[i].getAttribute('data-var')===vk())}
seg.addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('button');if(!b)return;
e.stopPropagation();sfx('click');
setVar(gv(b.getAttribute('data-var')));sync();
if($('cvOn').classList.contains('on'))loadList();
if($('cvOff').classList.contains('on'))segs();
});
try{new MutationObserver(sync).observe(pk,{attributes:true,attributeFilter:['class']})}catch(e){}
sync();
})();
/* MXBOARD-v65: người tạo ván / chủ phòng chọn loại bàn và kích thước */
(function(){
var seg=$('cvVar'),X=window.__MXE;if(!seg||!X||$('cvMxB'))return;
var css='padding:8px;border-radius:10px;border:1px solid var(--line);background:var(--soft);color:var(--ink);font-weight:800;font-size:14px';
var box=document.createElement('div');box.id='cvMxB';box.style.margin='0 0 10px';
box.innerHTML='<div class="cr-seg"><button type="button" data-mxb="xq">Bàn cờ tướng<small>9×10 giao điểm</small></button><button type="button" data-mxb="cv">Bàn cờ vua<small>Ô vuông, chỉnh cỡ</small></button></div>'+
'<div id="cvMxSz" style="justify-content:center;gap:12px;flex-wrap:wrap;font-weight:700;font-size:13px"><label>Ngang <select id="cvMxW" style="'+css+'"></select></label><label>Dọc <select id="cvMxH" style="'+css+'"></select></label></div>'+
'<div style="font-size:12px;color:var(--mut);margin-top:4px">Người tạo ván / chủ phòng chọn bàn. Xe hai bên, Hậu và Tượng cờ vua đi tối đa 8 ô.</div>';
seg.insertAdjacentElement('afterend',box);
var st=document.createElement('style');st.textContent='#cvUI.mxs #cvEv{display:none!important}';document.head.appendChild(st);
function opt(id,v){var o=document.createElement('option');o.value=v;o.textContent=v;$(id).appendChild(o)}
X.COLS.forEach(function(v){opt('cvMxW',v)});for(var h=X.RMIN;h<=X.RMAX;h++)opt('cvMxH',h);
function save(){try{localStorage.setItem('skynohope_mx_board',JSON.stringify(MXCFG))}catch(e){}}
function sync(){box.style.display=MX?'':'none';
var bs=box.querySelectorAll('button[data-mxb]');for(var i=0;i<bs.length;i++)bs[i].classList.toggle('on',bs[i].getAttribute('data-mxb')===MXCFG.t);
$('cvMxSz').style.display=MXCFG.t==='cv'?'flex':'none';$('cvMxW').value=MXCFG.w;$('cvMxH').value=MXCFG.h}
box.addEventListener('click',function(e){e.stopPropagation();var b=e.target.closest&&e.target.closest('button[data-mxb]');if(!b)return;sfx('click');MXCFG.t=b.getAttribute('data-mxb');save();sync()});
box.addEventListener('change',function(){MXCFG.w=+$('cvMxW').value;MXCFG.h=+$('cvMxH').value;save()});
['keydown','keyup','keypress'].forEach(function(ev){box.addEventListener(ev,function(e){if(e.key!=='Escape')e.stopPropagation()})});
window.__mxBoxSync=sync;sync();
})();
['cvPw','cvId','cvCi'].forEach(function(id){['keydown','keyup','keypress'].forEach(function(ev){$(id).addEventListener(ev,function(e){e.stopPropagation();if(ev==='keydown'&&e.key==='Enter'&&id==='cvCi'){e.preventDefault();sendChat()}})})});
var M='',G=null,R=null,role='',rid='',ptok=0,pt=0,hbt=0,wbusy=0,sel=-1,promo=null,size=320,cv=$('cvCv'),cx=cv.getContext('2d');
function myCol(){return R?(R.wh===role?'w':'b'):''}
function view(){
if(M==='off'){var mv='';if(!G.over&&!G.busy)mv=G.opp==='pvp'?G.s.t:(G.s.t===G.side?G.side:'');
return {s:G.s,last:G.last,flip:G.opp==='ai'&&G.side==='b',mover:mv}}
var s=E.parse(R&&R.fen),l=R&&R.last?String(R.last).split('-').map(Number):null,mc=M==='on'?myCol():'';
return {s:s,last:l,flip:mc==='b',mover:(M==='on'&&R.status==='play'&&!R.left&&(s.t===mc||ANY())&&!wbusy)?mc:''};
}
var SOL={k:'\u265A',q:'\u265B',r:'\u265C',b:'\u265D',n:'\u265E',p:'\u265F'},OUT={k:'\u2654',q:'\u2655',r:'\u2656',b:'\u2657',n:'\u2658',p:'\u2659'};
var FONT='"Segoe UI Symbol","Noto Sans Symbols2","Noto Sans Symbols","DejaVu Sans","Apple Symbols",serif';
var PIMG={};
function PSVG(p){
var k=p.toLowerCase(),w=p!==k,H='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45" width="180" height="180">';
var XQ={t:['Tướng','Tướng'],d:['Sĩ','Sĩ'],e:['Tượng','Tượng'],h:['Mã','Mã'],x:['Xe','Xe'],c:['Pháo','Pháo'],s:['Chốt','Chốt']};
if(XQ[k]){
var col=w?'#c0392b':'#1c1c1c';
return H+'<defs><radialGradient id="d" cx=".4" cy=".32" r=".85"><stop offset="0" stop-color="#fbeccb"/><stop offset="1" stop-color="#deb97c"/></radialGradient></defs>'+
'<circle cx="22.5" cy="23" r="20" fill="#7a4d1c"/><circle cx="22.5" cy="21.5" r="19.2" fill="url(#d)" stroke="#5e3a12" stroke-width="1"/>'+
'<circle cx="22.5" cy="21.5" r="15.6" fill="none" stroke="'+col+'" stroke-width="1.4"/>'+
'<text x="22.5" y="22" text-anchor="middle" dominant-baseline="central" font-weight="bold" font-size="'+(function(t){return t.length>4?9.5:t.length>2?11.5:14})(XQ[k][w?0:1])+'" fill="'+col+'" font-family="Arial,Helvetica,sans-serif">'+XQ[k][w?0:1]+'</text></svg>';
}
var a=w?'#ffffff':'#7c7c7c',b=w?'#c6c6c6':'#161616',sk=w?'#2a2a2a':'#000',hi=w?'#a0a0a0':'#cfcfcf',s='',dt='';
var base='<path d="M10.5 38.8h24v-2.4c0-1.1-.8-1.8-1.8-1.8H12.3c-1 0-1.8.7-1.8 1.8z"/>';
if(k==='p'){
s='<circle cx="22.5" cy="12.8" r="5.4"/><path d="M15 34.6c0-6.2 2.6-9.6 6-12.2h3c3.4 2.6 6 6 6 12.2z"/><path d="M16.4 22.4h12.2c.9 0 1.5.6 1.5 1.5s-.6 1.5-1.5 1.5H16.4c-.9 0-1.5-.6-1.5-1.5s.6-1.5 1.5-1.5z"/>';
dt='<path d="M19 12c.6-1.6 2.2-2.6 3.8-2.5M18.6 31.5c.4-3 1.6-5.2 3.4-6.6"/>';
}else if(k==='r'){
s='<path d="M12 9.2h5.2v3.4h2.6V9.2h5.4v3.4h2.6V9.2H33v8.6l-3.4 3.2v9l2.6 3.6H12.8l2.6-3.6v-9L12 17.8z"/><path d="M11.4 34.6h22.2"/>';
dt='<path d="M15.4 21h14.2M17 13.2v3M22.5 13.2v3M28 13.2v3M17.8 24.5v6"/>';
}else if(k==='n'){
s='<path d="M11.6 34.6C11 25.6 13.4 18.6 20 15.2l-1.6.5c-1.8.8-3.2.8-4.7.2l-1.6-1.8 5.6-6.4c1.2-1.4 2.6-2.2 4.4-2.3l1.2-2.2 2.6 2.4c7.8 1.6 12.4 9.4 12.4 18.4v7.6z"/><path d="M16.2 14.6l1.4-4.6 3.1 2.4z"/>';
dt='<circle cx="21.4" cy="12.4" r="1.3" fill="'+hi+'" stroke="none"/><path d="M17.2 17.6c-1.6 1.2-2.6 2.6-3 4.4M26.4 10.4c3.8 2.2 6 6.6 6.2 12.4"/>';
}else if(k==='b'){
s='<circle cx="22.5" cy="5.2" r="2.5"/><path d="M22.5 7.4c-4.4 3-7.4 7-7.4 11.4 0 3.2 1.8 5.2 3.6 6.6h7.6c1.8-1.4 3.6-3.4 3.6-6.6 0-4.4-3-8.4-7.4-11.4z"/><path d="M16.4 25.6h12.2c.9 0 1.5.6 1.5 1.5s-.6 1.5-1.5 1.5H16.4c-.9 0-1.5-.6-1.5-1.5s.6-1.5 1.5-1.5z"/><path d="M18.4 28.6h8.2l2.8 6H15.6z"/>';
dt='<path d="M22.5 10.2l4 8M19.6 14c-.8 1.4-1.2 2.8-1.2 4.4"/>';
}else if(k==='q'){
s='<circle cx="8.6" cy="12" r="2.3"/><circle cx="15.2" cy="8.6" r="2.3"/><circle cx="22.5" cy="7.2" r="2.3"/><circle cx="29.8" cy="8.6" r="2.3"/><circle cx="36.4" cy="12" r="2.3"/><path d="M9.6 14l3.6 16h18.6l3.6-16-6.6 8.4-2.6-12.6-3.7 11.8-3.7-11.8-2.6 12.6z"/><path d="M13 30.6c-.8 1.2-1.4 2.4-1.6 4h22.2c-.2-1.6-.8-2.8-1.6-4z"/>';
dt='<path d="M14.6 26.4h15.8M17.2 15.6l1.2 6M27.8 15.6l-1.2 6"/>';
}else{
s='<path d="M21 2.6h3v2.8h2.8v3H24v3h-3v-3h-2.8v-3H21z"/><path d="M22.5 12.4c-7 0-11.6 4.8-10.6 11.6.4 2.6 1.8 4.6 3.6 6.4h14c1.8-1.8 3.2-3.8 3.6-6.4 1-6.8-3.6-11.6-10.6-11.6z"/><path d="M12.4 30.6c-.8 1.2-1.2 2.6-1.4 4h23c-.2-1.4-.6-2.8-1.4-4z"/>';
dt='<path d="M16 25h13M16.4 19c1.4-3 4-4.6 6.1-4.6"/>';
}
var needBase=(k!=='k'&&k!=='q');
return H+'<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient></defs>'+
'<g fill="url(#g)" stroke="'+sk+'" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">'+s+(needBase?base:'')+'</g>'+
'<g fill="none" stroke="'+hi+'" stroke-width="1.1" stroke-linecap="round" opacity=".8">'+dt+'</g></svg>';
}
function PURI(p){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(PSVG(p))}
window.__cvPURI=PURI;
function PIM(p){var m=PIMG[p];if(!m){m=PIMG[p]=new Image();m.onload=function(){try{draw()}catch(e){}};m.src=PURI(p)}return m}
'PRNBQKprnbqkTDEHXCStdehxcs'.split('').forEach(PIM);
function glyph(x,p,px,py,cs){
try{if(window.__pSkin&&window.__pSkin.draw(x,p,px,py,cs,{M:M,R:R,G:G}))return}catch(e){}
var im=PIM(p);
if(im.complete&&im.naturalWidth){var s=cs*.96;x.drawImage(im,px-s/2,py-s/2+cs*.02,s,s);return}
var k=p.toLowerCase(),w=p!==k;
x.font=Math.round(cs*.8)+'px '+FONT;x.textAlign='center';x.textBaseline='middle';
x.fillStyle=w?'#fbf6ea':'#1c1712';x.fillText((SOL[k]||k.toUpperCase())+'︎',px,py+cs*.04);
}
function paintXQ(x,sz,s,last,flip,sl,tg){
var cs=sz/9,ht=cs*10,h=cs/2,i;
function xy(sq){var r=Math.floor(sq/9),c=sq%9;if(flip){r=9-r;c=8-c}return [c*cs+h,r*cs+h]}
function ln(a,b,c,d){x.beginPath();x.moveTo(a*cs+h,b*cs+h);x.lineTo(c*cs+h,d*cs+h);x.stroke()}
function dot(sq,col,rad){var q=xy(sq);x.fillStyle=col;x.beginPath();x.arc(q[0],q[1],cs*rad,0,6.2832);x.fill()}
x.fillStyle='#e8c88a';x.fillRect(0,0,sz,ht);x.strokeStyle='#6b4218';x.lineWidth=Math.max(1,cs*.025);
for(i=0;i<10;i++)ln(0,i,8,i);
for(i=0;i<9;i++){if(i===0||i===8)ln(i,0,i,9);else{ln(i,0,i,4);ln(i,5,i,9)}}
ln(3,0,5,2);ln(5,0,3,2);ln(3,7,5,9);ln(5,7,3,9);
x.strokeRect(h*.7,h*.7,cs*8+h*.6,cs*9+h*.6);
x.fillStyle='#6b4218';x.font='bold '+Math.round(cs*.42)+'px serif';x.textAlign='center';x.textBaseline='middle';
x.fillText('SỞ HÀ',cs*2.5,cs*5);x.fillText('HÁN GIỚI',cs*6.5,cs*5);
if(last)last.forEach(function(sq){if(sq>=0)dot(sq,'rgba(40,140,255,.38)',.5)});
if(sl>=0)dot(sl,'rgba(40,170,60,.55)',.5);
if(E.inCheck(s,s.t)){var k=s.b.indexOf(s.t==='w'?(MX?'K':'T'):'t');if(k>=0)dot(k,'rgba(229,57,53,.8)',.56)}
for(i=0;i<90;i++)if(s.b[i]){var q=xy(i);
if('KQRBNPkqrbnp'.indexOf(s.b[i])>=0){x.fillStyle=s.b[i]<'a'?'rgba(192,57,43,.38)':'rgba(28,28,28,.28)';x.beginPath();x.arc(q[0],q[1],cs*.46,0,6.2832);x.fill()}
glyph(x,s.b[i],q[0],q[1],cs)}
if(tg)tg.forEach(function(t){var q=xy(t);
if(s.b[t]){x.strokeStyle='rgba(20,120,40,.85)';x.lineWidth=cs*.08;x.beginPath();x.arc(q[0],q[1],cs*.46,0,6.2832);x.stroke()}
else dot(t,'rgba(20,100,35,.55)',.14)});
}
/* MXBOARD-v65: bàn cờ vua cho Cờ Tướng × Cờ Vua */
function paintMXS(x,sz,s,last,flip,sl,tg){
var W=s.d.w,H=s.d.h,cs=sz/W,ht=cs*H,i,q;
function xy(sq){var r=Math.floor(sq/W),c=sq%W;if(flip){r=H-1-r;c=W-1-c}return [c*cs,r*cs]}
function fill(sq,col){var q=xy(sq);x.fillStyle=col;x.fillRect(q[0],q[1],cs,cs)}
for(i=0;i<W*H;i++)fill(i,((Math.floor(i/W)+i%W)%2)?'#739552':'#ebecd0');
if(last)last.forEach(function(sq){if(sq>=0)fill(sq,'rgba(255,235,60,.5)')});
if(sl>=0)fill(sl,'rgba(255,235,60,.7)');
/* cung 3x3 và sông */
var m=(W-9)/2,a=xy(m+3),b=xy(2*W+m+5),px=Math.min(a[0],b[0]),py=Math.min(a[1],b[1]);
x.strokeStyle='rgba(150,40,30,.75)';x.lineWidth=Math.max(1,cs*.05);x.strokeRect(px,py,cs*3,cs*3);
x.beginPath();x.moveTo(px+cs/2,py+cs/2);x.lineTo(px+cs*2.5,py+cs*2.5);x.moveTo(px+cs*2.5,py+cs/2);x.lineTo(px+cs/2,py+cs*2.5);x.stroke();
var ry=Math.ceil(H/2);if(flip)ry=H-ry;
x.strokeStyle='rgba(30,110,215,.9)';x.lineWidth=Math.max(2,cs*.1);x.beginPath();x.moveTo(0,ry*cs);x.lineTo(sz,ry*cs);x.stroke();
if(E.inCheck(s,s.t)){var k=s.b.indexOf(s.t==='w'?'K':'t');if(k>=0){q=xy(k);var g=x.createRadialGradient(q[0]+cs/2,q[1]+cs/2,2,q[0]+cs/2,q[1]+cs/2,cs*.7);g.addColorStop(0,'rgba(229,57,53,.95)');g.addColorStop(1,'rgba(229,57,53,0)');x.fillStyle=g;x.fillRect(q[0],q[1],cs,cs)}}
x.font='bold '+Math.max(7,Math.round(cs*.2))+'px sans-serif';x.textBaseline='alphabetic';
function dark(r,c){return (flip?H-1-r+W-1-c:r+c)%2}
for(i=0;i<H;i++){x.fillStyle=dark(i,0)?'#ebecd0':'#739552';x.textAlign='left';x.fillText(String(flip?i+1:H-i),1,i*cs+cs*.24)}
for(i=0;i<W;i++){x.fillStyle=dark(H-1,i)?'#ebecd0':'#739552';x.textAlign='right';x.fillText('abcdefghijklmno'.charAt(flip?W-1-i:i),(i+1)*cs-1,ht-2)}
for(i=0;i<W*H;i++)if(s.b[i]){q=xy(i);glyph(x,s.b[i],q[0]+cs/2,q[1]+cs/2,cs)}
if(tg)tg.forEach(function(t){q=xy(t);x.beginPath();
if(s.b[t]){x.lineWidth=cs*.08;x.strokeStyle='rgba(20,30,20,.55)';x.arc(q[0]+cs/2,q[1]+cs/2,cs*.45,0,6.2832);x.stroke()}
else{x.fillStyle='rgba(20,30,20,.35)';x.arc(q[0]+cs/2,q[1]+cs/2,cs*.15,0,6.2832);x.fill()}});
}
function paintBoard(x,sz,s,last,flip,sl,tg){
if(MX&&s.d){paintMXS(x,sz,s,last,flip,sl,tg);return}
if(XV){paintXQ(x,sz,s,last,flip,sl,tg);return}
var cs=sz/8,i,r,c,q;
function xy(sq){r=sq>>3;c=sq&7;if(flip){r=7-r;c=7-c}return [c*cs,r*cs]}
for(i=0;i<64;i++){q=xy(i);x.fillStyle=((r+c)%2)?'#739552':'#ebecd0';x.fillRect(q[0],q[1],cs,cs)}
if(last){last.forEach(function(sq){if(sq>=0){q=xy(sq);x.fillStyle='rgba(255,235,60,.5)';x.fillRect(q[0],q[1],cs,cs)}})}
if(sl>=0){q=xy(sl);x.fillStyle='rgba(255,235,60,.7)';x.fillRect(q[0],q[1],cs,cs)}
if(E.inCheck(s,s.t)){var k=s.b.indexOf(s.t==='w'?'K':'k');if(k>=0){q=xy(k);var g=x.createRadialGradient(q[0]+cs/2,q[1]+cs/2,2,q[0]+cs/2,q[1]+cs/2,cs*.7);g.addColorStop(0,'rgba(229,57,53,.95)');g.addColorStop(1,'rgba(229,57,53,0)');x.fillStyle=g;x.fillRect(q[0],q[1],cs,cs)}}
x.font='bold '+Math.max(8,Math.round(cs*.18))+'px sans-serif';x.textBaseline='alphabetic';
for(i=0;i<8;i++){
x.fillStyle=(i%2)?'#ebecd0':'#739552';x.textAlign='left';x.fillText(String(flip?i+1:8-i),2,i*cs+cs*.22);
x.fillStyle=(i%2)?'#739552':'#ebecd0';x.textAlign='right';x.fillText('abcdefgh'.charAt(flip?7-i:i),(i+1)*cs-2,sz-3);
}
for(i=0;i<64;i++)if(s.b[i]){q=xy(i);glyph(x,s.b[i],q[0]+cs/2,q[1]+cs/2,cs)}
if(tg)tg.forEach(function(t){q=xy(t);x.fillStyle='rgba(20,30,20,.35)';x.beginPath();
if(s.b[t]){x.lineWidth=cs*.08;x.strokeStyle='rgba(20,30,20,.45)';x.arc(q[0]+cs/2,q[1]+cs/2,cs*.44,0,6.2832);x.stroke()}
else{x.arc(q[0]+cs/2,q[1]+cs/2,cs*.15,0,6.2832);x.fill()}});
}
function fit(){
var w=$('cvUI').clientWidth||innerWidth;
size=Math.floor(Math.max(220,Math.min(520,window.__fitW($('cvUI'),w),(innerHeight-(M==='off'?312:382))*COLS/ROWS)));if(window.matchMedia('(orientation:landscape) and (max-height:620px),(orientation:landscape) and (min-width:900px) and (max-height:1100px)').matches)size=Math.floor(Math.min(680,innerWidth*.5,(innerHeight-32)*COLS/ROWS));var ht=Math.round(size*ROWS/COLS);
var dpr=Math.min(window.__DPRCAP||2,window.devicePixelRatio||1);
cv.style.width=size+'px';cv.style.height=ht+'px';cv.width=Math.round(size*dpr);cv.height=Math.round(ht*dpr);cx.setTransform(dpr,0,0,dpr,0,0);
}
/* huy hiệu trên ô vua khi hết ván: chiếu hết / đầu hàng (đen), thắng (xanh) */
function endPaint(V){
var SF=window.__SF,win='',how='';if(!SF||!SF.endImg)return;
if(M==='off'){if(G&&G.over&&G.win!=='d'){win=G.win;how=G.over}}
else if(R&&R.status==='done'&&(R.winner==='X'||R.winner==='O')){win=R.winner===R.wh?'w':'b';how=R.how}
if(win!=='w'&&win!=='b')return;
var cs=size/COLS,rad=cs*.25;
V.s.b.forEach(function(p,sq){
if(!p||!isK(p))return;
var k=E.cl(p)===win?'win':(how==='mate'||how==='resign'?how:'');if(!k)return;
var r=Math.floor(sq/COLS),c=sq%COLS;if(V.flip){r=ROWS-1-r;c=COLS-1-c}
var im=SF.endImg(k);/* góc trái trên, không đè huy hiệu chấm nước đi ở góc phải */
if(im.complete&&im.naturalWidth)cx.drawImage(im,c*cs,r*cs,rad*2,rad*2);
});
}
function draw(){
if(M!=='off'&&!R)return;
var V=view(),tg=null;
if(MX&&mxDim(V.s))fit();
if(sel>=0&&V.mover)tg=LG(V).filter(function(m){return m.f===sel}).map(function(m){return m.t});
cx.clearRect(0,0,size,size*ROWS/COLS);ghRec(V.s);ghPeek();paintBoard(cx,size,ghMix(V.s),V.last,V.flip,V.mover?sel:-1,tg);try{pmPaint(V)}catch(e){}try{pmTick(V)}catch(e){}try{window.__sfPaint&&window.__sfPaint(cx,V,size)}catch(e){}
try{endPaint(V)}catch(e){}
}
window.__cvRedraw=function(){try{draw()}catch(e){}};window.__SFI={vk:function(){return vk()},freeSet:function(fn){return freeSet(fn)},freeEdit:function(v){freeEdit(v)},admEdit:function(fn){return admEdit(fn)},admSet:function(fn){return admSetPos(fn)},view:function(){return view()},doMove:function(m){return doMove(m)},LG:function(V){return LG(V)},AON:function(){return AON()},XV:function(){return XV},M:function(){return M},R:function(){return R},G:function(){return G},rid:function(){return rid}};
function ghS(){return window.__cvGHS||(window.__cvGHS={h:[],g:{},n:0,k:''})}
function ghRec(s){var S=ghS(),k=s.b.join(',');if(k===S.k)return;
if(S.h.length)S.h[S.h.length-1].e=Date.now();
S.k=k;S.h.push({t:Date.now(),e:0,b:s.b.slice()});if(S.h.length>8)S.h.shift()}
function ghMix(s){var S=ghS(),ks=Object.keys(S.g);if(!ks.length)return s;
var b=s.b.slice();ks.forEach(function(k){var o=S.g[k];if(!b[o.sq])b[o.sq]=o.pc});
var n={};for(var p in s)n[p]=s[p];n.b=b;return n}
function ghPeek(){if(window.__cvInDraw)return;window.__cvInDraw=1;
try{if(window.__leviPeek&&R)window.__leviPeek(R)}catch(e){}window.__cvInDraw=0}
window.__cvGhost={
add:function(q,r){var V;try{V=view()}catch(e){return null}
if(!V||!V.s)return null;
var S=ghS(),rr=r,cc=q,i,now=Date.now();if(V.flip){rr=ROWS-1-rr;cc=COLS-1-cc}
var sq=rr*COLS+cc,pc=V.s.b[sq];
if(!pc){for(i=S.h.length-1;i>=0;i--){var h=S.h[i];if(h.e&&now-h.e>8000)break;if(h.b[sq]){pc=h.b[sq];break}}}
if(!pc)return null;
var key='g'+(++S.n),me=this;S.g[key]={sq:sq,pc:pc};
setTimeout(function(){me.rel(key)},9000);
if(!window.__cvInDraw){try{draw()}catch(e){}}
return key},
rel:function(key){var S=ghS();if(!S.g[key])return;delete S.g[key];
if(!window.__cvInDraw){try{draw()}catch(e){}}}
};
function thumb(c,fen,last,sz){if(MX)mxDim(E.parse(fen));var dpr=Math.min(window.__DPRCAP||2,window.devicePixelRatio||1),x=c.getContext('2d');
var th=Math.round(sz*ROWS/COLS);c.style.width=sz+'px';c.style.height=th+'px';c.width=Math.round(sz*dpr);c.height=Math.round(th*dpr);x.setTransform(dpr,0,0,dpr,0,0);
window.__pskOff=1;try{paintBoard(x,sz,E.parse(fen),last?String(last).split('-').map(Number):null,false,-1,null)}finally{window.__pskOff=0}}
cv.addEventListener('pointerdown',function(e){
if(e.button!==undefined&&e.button!==0)return;if(AR.mode)return;
var V=view();if(promo)return;
var rc=cv.getBoundingClientRect(),c=Math.floor((e.clientX-rc.left)*COLS/rc.width),r=Math.floor((e.clientY-rc.top)*ROWS/rc.height);
if(c<0||r<0||c>=COLS||r>=ROWS)return;if(V.flip){r=ROWS-1-r;c=COLS-1-c}
var sq=r*COLS+c;if(admTool(V,sq))return;if(!V.mover){pmClick(V,sq);return}
if(sel>=0){var L=LG(V).filter(function(m){return m.f===sel&&m.t===sq});
if(L.length){sel=-1;if(L.length>1)showPromo(L,V.mover);else doMove(L[0]);return}}
sel=(E.cl(V.s.b[sq])===V.mover&&sq!==sel)?sq:-1;
if(sel>=0)sfx('click');draw();
});


var PM={on:true,f:-1,t:-1,sel:-1,g:null,n:0,mc:0,rk:''};
try{if(localStorage.getItem('skynohope_pm')==='0')PM.on=false}catch(e){}
var AR={mode:false,list:[],key:'',st:-1,cur:-1,drag:false,rc:false,cc:0,ci:0,pend:-1};
var ARCOL=['rgba(32,160,64,.85)','rgba(220,50,47,.85)','rgba(40,120,230,.85)','rgba(235,195,25,.92)'];
var PMCOL='rgba(255,115,0,.88)';
function pmKey(V){return V&&V.s?V.s.b.join(','):''}
function pmCancel(){PM.f=-1;PM.t=-1;PM.sel=-1}
function pmReset(){pmCancel();AR.list=[];AR.pend=-1;AR.drag=false;AR.key=''}
/* màu của mình nếu đang được phép premove (đang chờ đối thủ đi), ngược lại '' */
function pmMe(){
if(!PM.on)return '';
if(M==='off'){if(!G||G.opp!=='ai'||G.over)return '';return G.s.t!==G.side?G.side:''}
if(M==='on'){if(!R||R.status!=='play'||R.left)return '';var mc=myCol();if(!mc)return '';return E.parse(R.fen).t!==mc?mc:''}
return '';
}
/* các ô đích có thể premove: nước đi hợp lệ nếu như đang đến lượt mình */
function pmTargets(s,me,from){
var n={},k,out=[];for(k in s)n[k]=s[k];n.t=me;
try{E.legal(n).forEach(function(m){if(m.f===from&&out.indexOf(m.t)<0)out.push(m.t)})}catch(e){}
return out;
}
function pmSqAt(e,V){
var rc=cv.getBoundingClientRect(),c=Math.floor((e.clientX-rc.left)*COLS/rc.width),r=Math.floor((e.clientY-rc.top)*ROWS/rc.height);
if(c<0||r<0||c>=COLS||r>=ROWS)return -1;
if(V&&V.flip){r=ROWS-1-r;c=COLS-1-c}
return r*COLS+c;
}
function pmClick(V,sq){
var me=pmMe();if(!me)return false;
var pc=V.s.b[sq],own=!!pc&&E.cl(pc)===me;
if(PM.sel>=0){
if(sq===PM.sel){PM.sel=-1;draw();return true}
if(pmTargets(V.s,me,PM.sel).indexOf(sq)>=0){
PM.f=PM.sel;PM.t=sq;PM.sel=-1;PM.g=G;PM.n=G&&G.stack?G.stack.length:0;PM.mc=R?(R.mc||0):0;PM.rk=R?(R.id+':'+R.rid):'';
sfx('click');pmSync();draw();return true}
if(own){PM.sel=sq;sfx('click');draw();return true}
PM.sel=-1;draw();return true;
}
if(own){PM.sel=sq;sfx('click');pmSync();draw();return true}
if(PM.f>=0){pmCancel();pmSync();draw();return true}
return false;
}
/* đến lượt mình -> thực hiện premove nếu còn hợp lệ */
function pmTick(V){
if(PM.f<0)return;
var stale=false;
if(M==='off'){if(!G||PM.g!==G||!G.stack||G.stack.length<PM.n||G.over)stale=true}
else if(M==='on'){if(!R||R.status!=='play'||(R.id+':'+R.rid)!==PM.rk||(R.mc||0)<PM.mc)stale=true}
else stale=true;
if(stale){pmCancel();pmSync();return}
if(V.mover&&!promo){
var f=PM.f,t=PM.t,L=LG(V).filter(function(m){return m.f===f&&m.t===t}),m=L.filter(function(x){return x.pr==='q'})[0]||L[0],key=pmKey(V);
pmCancel();pmSync();
if(m)setTimeout(function(){var V2=view();if(V2&&V2.mover&&pmKey(V2)===key&&!promo)doMove(m)},70);
}
}
/* ---------- vẽ ---------- */
function pmGeo(sq,V){
var cs,r,c;
if(XV){cs=size/COLS;r=Math.floor(sq/COLS);c=sq%COLS;if(V.flip){r=ROWS-1-r;c=COLS-1-c}}
else{cs=size/8;r=sq>>3;c=sq&7;if(V.flip){r=7-r;c=7-c}}
return [(c+.5)*cs,(r+.5)*cs,cs];
}
function pmRing(x,sq,V,col,wd){
var g=pmGeo(sq,V);x.strokeStyle=col;x.lineWidth=g[2]*(wd||.07);x.beginPath();
if(XV)x.arc(g[0],g[1],g[2]*.45,0,6.2832);else x.rect(g[0]-g[2]/2+g[2]*.05,g[1]-g[2]/2+g[2]*.05,g[2]*.9,g[2]*.9);
x.stroke();
}
function pmArrow(x,a,b,col,V){
var A1=pmGeo(a,V),B1=pmGeo(b,V),cs=A1[2],dx=B1[0]-A1[0],dy=B1[1]-A1[1],d=Math.sqrt(dx*dx+dy*dy);
if(d<1)return;
var ux=dx/d,uy=dy/d,w=cs*.15,hl=cs*.36,hw=cs*.33;
var sx=A1[0]+ux*cs*.3,sy=A1[1]+uy*cs*.3,ex=B1[0]-ux*cs*.1,ey=B1[1]-uy*cs*.1,bx=ex-ux*hl,by=ey-uy*hl;
x.fillStyle=col;x.beginPath();
x.moveTo(sx-uy*w/2,sy+ux*w/2);x.lineTo(bx-uy*w/2,by+ux*w/2);x.lineTo(bx-uy*hw,by+ux*hw);
x.lineTo(ex,ey);
x.lineTo(bx+uy*hw,by-ux*hw);x.lineTo(bx+uy*w/2,by-ux*w/2);x.lineTo(sx+uy*w/2,sy-ux*w/2);
x.closePath();x.fill();
}
function pmPaint(V){
var x=cx,s=V.s,me=pmMe(),k=pmKey(V);
if(AR.key!==k){AR.list=[];AR.pend=-1;AR.key=k}
x.save();
if(PM.f>=0){pmRing(x,PM.f,V,PMCOL);pmRing(x,PM.t,V,PMCOL);pmArrow(x,PM.f,PM.t,PMCOL,V)}
if(me&&PM.sel>=0){
pmRing(x,PM.sel,V,PMCOL,.09);
pmTargets(s,me,PM.sel).forEach(function(t){var g=pmGeo(t,V);x.beginPath();
if(s.b[t]){x.strokeStyle='rgba(255,115,0,.8)';x.lineWidth=g[2]*.08;x.arc(g[0],g[1],g[2]*.42,0,6.2832);x.stroke()}
else{x.fillStyle='rgba(255,115,0,.7)';x.arc(g[0],g[1],g[2]*.15,0,6.2832);x.fill()}});
}
AR.list.forEach(function(o){if(o.a===o.b)pmRing(x,o.a,V,ARCOL[o.c],.08);else pmArrow(x,o.a,o.b,ARCOL[o.c],V)});
if(AR.pend>=0){var g=pmGeo(AR.pend,V);pmRing(x,AR.pend,V,ARCOL[AR.ci],.08);x.fillStyle=ARCOL[AR.ci];x.beginPath();x.arc(g[0],g[1],g[2]*.1,0,6.2832);x.fill()}
if(AR.drag&&AR.cur>=0){x.globalAlpha=.6;if(AR.cur===AR.st)pmRing(x,AR.st,V,ARCOL[AR.cc],.08);else pmArrow(x,AR.st,AR.cur,ARCOL[AR.cc],V);x.globalAlpha=1}
x.restore();
}
/* ---------- mũi tên: chuột phải kéo (máy tính) / bật nút "Mũi tên" rồi kéo hoặc chạm 2 ô (điện thoại) ---------- */
function arToggle(a,b,ci){
for(var i=0;i<AR.list.length;i++){var o=AR.list[i];if(o.a===a&&o.b===b){if(o.c===ci)AR.list.splice(i,1);else o.c=ci;return}}
AR.list.push({a:a,b:b,c:ci});
}
cv.addEventListener('contextmenu',function(e){e.preventDefault()});
cv.addEventListener('pointerdown',function(e){
var right=e.button===2,tap=AR.mode&&(e.button===0||e.button===undefined);
if(!right&&!tap)return;
if(promo||(M!=='off'&&!R))return;
var V=view();if(!V||!V.s)return;
var sq=pmSqAt(e,V);if(sq<0)return;
e.preventDefault();
AR.drag=true;AR.st=sq;AR.cur=sq;AR.rc=right;
AR.cc=right?(e.shiftKey?1:e.ctrlKey?2:e.altKey?3:AR.ci):AR.ci;
try{cv.setPointerCapture(e.pointerId)}catch(x){}
draw();
});
cv.addEventListener('pointermove',function(e){
if(!AR.drag)return;
var sq=pmSqAt(e,view());if(sq!==AR.cur){AR.cur=sq;draw()}
});
function arEnd(e,cancel){
if(!AR.drag)return;AR.drag=false;
var V=view(),sq=(cancel||!V||!V.s)?-1:pmSqAt(e,V),st=AR.st;
if(sq>=0){
AR.key=pmKey(V);
if(sq!==st){AR.pend=-1;arToggle(st,sq,AR.cc)}
else if(AR.rc){AR.pend=-1;arToggle(st,st,AR.cc)}
else if(AR.pend<0)AR.pend=st;
else if(AR.pend===st){AR.pend=-1;arToggle(st,st,AR.cc)}
else{var p=AR.pend;AR.pend=-1;arToggle(p,st,AR.cc)}
}
pmSync();draw();
}
cv.addEventListener('pointerup',function(e){arEnd(e,false)});
cv.addEventListener('pointercancel',function(e){arEnd(e,true)});
/* ---------- thanh nút dưới bàn cờ ---------- */
function pmSync(){
var b1=$('cvPmBtn'),b2=$('cvArBtn'),b3=$('cvArCo'),b4=$('cvArClr'),h=$('cvToolHint');if(!b1)return;
var can=(M==='on')||(M==='off'&&!!G&&G.opp==='ai');
b1.style.display=can?'':'none';
b1.textContent='\u23E9 Premove: '+(PM.on?'Bật':'Tắt')+(PM.f>=0?' \u2713':'');
b1.classList.toggle('on',PM.on);b1.setAttribute('aria-pressed',PM.on?'true':'false');
b2.textContent='\u2197 Mũi tên: '+(AR.mode?'Bật':'Tắt');
b2.classList.toggle('on',AR.mode);b2.setAttribute('aria-pressed',AR.mode?'true':'false');
b3.firstChild.style.background=ARCOL[AR.ci];
b4.disabled=!(AR.list.length||PM.f>=0||PM.sel>=0||AR.pend>=0);
var coarse=false;try{coarse=!!(window.matchMedia&&matchMedia('(pointer:coarse)').matches)}catch(e){}
h.textContent=(coarse?'Mũi tên: bật nút \u201CMũi tên\u201D rồi kéo hoặc chạm ô đầu \u2192 ô cuối (chạm 2 lần cùng ô = khoanh tròn). ':'Mũi tên: bấm chuột phải rồi kéo từ ô này sang ô kia (Shift/Ctrl/Alt đổi màu). ')+(can?'Premove: khi đối thủ đang nghĩ, bấm quân của bạn rồi bấm ô đích; tới lượt sẽ tự đi.':'');
cv.style.touchAction=AR.mode?'none':'';
try{autoSync()}catch(e){}
}
$('cvPmBtn').onclick=function(){sfx('click');PM.on=!PM.on;if(!PM.on)pmCancel();try{localStorage.setItem('skynohope_pm',PM.on?'1':'0')}catch(e){}pmSync();draw()};
$('cvArBtn').onclick=function(){sfx('click');AR.mode=!AR.mode;AR.pend=-1;AR.drag=false;sel=-1;pmSync();draw()};
$('cvArCo').onclick=function(){sfx('click');AR.ci=(AR.ci+1)%ARCOL.length;pmSync();draw()};
$('cvArClr').onclick=function(){sfx('click');AR.list=[];AR.pend=-1;pmCancel();pmSync();draw()};
/* ADMAUTO-v1: bot tự đánh CHỈ ADMIN (cờ vua / cờ tướng / cờ lai · offline) */
function admOK(){/*MODAUTO-v1: Admin hoặc Mod*/try{return !!(window.__MODAUTO&&window.__MODAUTO.role())}catch(e){return false}}
var abox=document.createElement('div');abox.id='cvAutoBox';
abox.style.cssText='display:none;grid-column:1/-1;flex-basis:100%;text-align:center;margin-top:8px;padding:8px;border-radius:12px;border:1px solid rgba(128,128,128,.3)';
var abtn=document.createElement('button');abtn.type='button';abtn.id='cvAutoBtn';
var arow=document.createElement('div');arow.style.cssText='display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:8px;align-items:center;font-weight:700;font-size:13px';
var aeng=document.createElement('select'),alv=document.createElement('select'),anote=document.createElement('div');
var SELCSS='padding:8px;border-radius:10px;border:1px solid var(--line);background:var(--soft);color:var(--ink);font-weight:800;font-size:13px';
aeng.style.cssText=alv.style.cssText=SELCSS;aeng.setAttribute('aria-label','Engine tự đánh');alv.setAttribute('aria-label','Bậc Stockfish');
aeng.innerHTML='<option value="lite">Stockfish Lite</option><option value="max">Stockfish MAX</option>';
anote.style.cssText='font-size:12px;opacity:.8;margin-top:6px';
arow.appendChild(aeng);arow.appendChild(alv);abox.appendChild(abtn);abox.appendChild(arow);abox.appendChild(anote);
$('cvTools').appendChild(abox);
var aRole='';function aFill(){var M0=window.__MODAUTO,r=M0?M0.role():'';if(r===aRole&&alv.options.length)return;aRole=r;alv.innerHTML='';
(M0?M0.levels(r):[]).forEach(function(L){var o=document.createElement('option');o.value=L.v;o.textContent=L.n;alv.appendChild(o)})}
function autoSync(){
if(!abox)return;
var adm=admOK();
if(!adm&&G&&G.auto)G.auto=false;           /* mất quyền admin -> tắt tự đánh */
var on=!!(adm&&M==='off'&&G);abox.style.display=on?'':'none';if(!on)return;
aFill();
var C=window.__ADMAUTO?window.__ADMAUTO.get():{eng:'lite',lv:8};
var forceLite=!!(MX||XV||aRole!=='admin');                  /* Stockfish MAX chỉ có cho cờ vua chuẩn */
if(forceLite)C.eng='lite';
if(aeng.value!==C.eng)aeng.value=C.eng;if(alv.value!==String(C.lv))alv.value=C.lv;
aeng.disabled=forceLite;
var mo=aeng.querySelector('option[value="max"]');if(mo)mo.disabled=forceLite;
anote.textContent=MX?'Cờ lai: Stockfish (cả Lite và MAX) không hiểu luật cờ lai nên dùng bot nội bộ; 8 bậc = độ sâu + độ nhiễu.'
:XV?'Cờ tướng: dùng Fairy-Stockfish (không có bản MAX). Muốn dùng MAX hãy chơi cờ vua.'
:(C.eng==='max'?'MAX nặng ~99 MB, tải ở lần đầu. Nếu lỗi sẽ tự dùng Lite.':'Lite: nhẹ, chạy ngay.');
var a=!!G.auto;abtn.textContent='Bot tự đánh: '+(a?'Bật':'Tắt')+(aRole==='admin'?' (Admin)':' (Mod)');abtn.classList.toggle('on',a);abtn.setAttribute('aria-pressed',a?'true':'false')}
function aSave(){if(!window.__ADMAUTO)return;var c0={lv:+alv.value||8};if(aRole==='admin'&&!MX&&!XV)c0.eng=aeng.value;window.__ADMAUTO.set(c0);
try{window.__ADMWARM&&window.__ADMWARM()}catch(e){}}
aeng.onchange=function(){if(!admOK())return;sfx('click');aSave();autoSync()};
alv.onchange=function(){if(!admOK())return;sfx('click');aSave();autoSync()};
abtn.onclick=function(){if(!G||M!=='off'||!admOK())return;sfx('click');G.auto=!G.auto;
if(G.auto){G.autoUsed=true;sel=-1;hidePromo();pmCancel();try{window.__ADMWARM&&window.__ADMWARM()}catch(e){}if(!G.busy&&aiTurn())sched()}
render()};
['keydown','keyup','keypress'].forEach(function(ev){abox.addEventListener(ev,function(e){if(e.key!=='Escape')e.stopPropagation()})});
setInterval(function(){try{autoSync()}catch(e){}},800);

function showPromo(L,co){
promo=L;var p=$('cvPromo');p.innerHTML='';
['q','r','b','n'].forEach(function(k){var b=document.createElement('button');b.type='button';b.innerHTML='<img alt=\"\" style=\"width:44px;height:44px\" src=\"'+PURI(co==='w'?k.toUpperCase():k)+'\">';b.title='Phong cấp';
b.onclick=function(){var m=promo.filter(function(x){return x.pr===k})[0];promo=null;p.classList.remove('on');if(m)doMove(m)};p.appendChild(b)});
p.classList.add('on');draw();
}
function hidePromo(){promo=null;$('cvPromo').classList.remove('on')}
function doMove(m){var V=view();var cap=!!V.s.b[m.t]||m.e;sfx(cap?'placeX':'placeO');if(M==='off')offMove(m);else if(M==='on')onMove(m)}
function offStart(opp){
var side=CFG.side==='r'?(Math.random()<.5?'w':'b'):CFG.side;
clearTimeout(G&&G.tm);
G={s:newState(mxCfg()),stack:[],opp:opp,diff:CFG.diff,side:side,over:'',win:'',last:null,keys:{},busy:0,tm:0};
G.keys[E.key(G.s)]=1;M='off';sel=-1;hidePromo();showUI();
if(aiTurn())sched();
}
function aiTurn(){return !G.over&&!G.editing&&((G.auto&&admOK())||(G.opp==='ai'&&G.s.t!==G.side))}
function offMove(m){
G.stack.push({s:G.s,last:G.last,keys:JSON.stringify(G.keys)});
G.s=AA(G.s,m);G.last=[m.f,m.t];var k=E.key(G.s);G.keys[k]=(G.keys[k]||0)+1;
var st=E.status(G.s);if(!st&&G.keys[k]>=3)st='rep';
if(st){G.over=st;G.win=st==='mate'?(G.s.t==='w'?'b':'w'):'d';
if(G.autoUsed){sfx(G.win==='d'?'draw':'win',.22)}else if(G.opp==='ai'){var r=G.win==='d'?'draw':(G.win===G.side?'win':'lose');SC.ai[r]++;sfx(r==='draw'?'draw':r,.22)}
else{SC.pvp[G.win]++;sfx(G.win==='d'?'draw':'win',.22)}
saveCfg()}
render();if(aiTurn())sched();
}
function sched(){
G.busy=1;render();
G.tm=setTimeout(function(){
G.busy=0;if(M!=='off'||!aiTurn()){render();return}
/*ADMAUTO-v1*/
if(G.auto&&admOK()){
var AC=window.__ADMAUTO?window.__ADMAUTO.get():{lv:3.5},AL=window.__MODAUTO?window.__MODAUTO.params(AC.lv):null;
if(MX||!window.__ADMBOT||!AL){var m0=E.best(G.s,AL?AL.mx[0]:3,AL?AL.mx[1]:6);
if(m0){sfx(G.s.b[m0.t]||m0.e?'placeX':'placeO');offMove(m0)}else render();return}
var g1=G,s1=G.s;G.busy=1;render();
window.__ADMBOT(s1,XV).then(function(m){
if(G!==g1)return;G.busy=0;
if(G.s!==s1||M!=='off'||G.over||!aiTurn()){render();return}
if(m){window.__sfBotWarn&&window.__sfBotWarn(false)}else{m=E.best(G.s,3,6);window.__sfBotWarn&&window.__sfBotWarn(true)}
if(m){sfx(G.s.b[m.t]||m.e?'placeX':'placeO');offMove(m)}else render()});
return}
if(!MX&&/^sf[1-4]$/.test(G.diff)&&window.__SFBOT){var g0=G,s0=G.s;G.busy=1;render();
window.__SFBOT(s0,G.diff,XV).then(function(m){
if(G!==g0)return;G.busy=0;
if(G.s!==s0||M!=='off'||G.over||!aiTurn()){render();return}
if(m){window.__sfBotWarn&&window.__sfBotWarn(false)}else{m=E.best(G.s,G.weak?1:3,G.weak?160:6);window.__sfBotWarn&&window.__sfBotWarn(true)}
if(m){sfx(G.s.b[m.t]||m.e?'placeX':'placeO');offMove(m)}else render()});
return}
var m=E.best(G.s,G.diff!=='easy'?3:1,G.diff!=='easy'?6:160);
if(m){sfx(G.s.b[m.t]||m.e?'placeX':'placeO');offMove(m)}else render();
},G.auto?650:350);
}
function undo(){
if(G.busy||!G.stack.length)return;
do{var x=G.stack.pop();G.s=x.s;G.last=x.last;G.keys=JSON.parse(x.keys)}
while(G.opp==='ai'&&G.s.t!==G.side&&G.stack.length);
G.over='';G.win='';sel=-1;hidePromo();render();if(aiTurn())sched();
}
function emptyFen(src){var f=src||(R&&R.fen);return E.ser(newState(MX?(f?E.parse(f).d:mxCfg()):null))}
async function createRoom(){
var pw=$('cvPw').value.trim(),id=null;
try{
for(var t=0;t<6;t++){var c=String(100000+Math.floor(Math.random()*900000));if(!(await api('GET',RP+'/'+c))){id=c;break}}
if(!id){alert('Không tạo được phòng, hãy thử lại.');return}
var now=Date.now();
await api('PUT',RP+'/'+id,{gm:gm(),id:id,host:{u:uid(),n:pname()},pwh:await pwHash(id,pw),fen:E.ser(newState(mxCfg())),status:'wait',winner:'',last:'',rid:1,wh:'X',
sc:{X:0,O:0,D:0},hbX:now,hbO:0,ts:now,left:'',tl:1800,tX:1800000,tO:1800000,tt:0,td:0,dr:'',dn:-1,mc:0,how:'',gr:false});
$('cvPw').value='';enterRoom(id,'X');
}catch(e){alert('Lỗi tạo phòng: '+e.message+'. Kiểm tra Rules Firebase cho nhánh chess_rooms.')}
}
async function joinRoom(id){
id=String(id||'').trim();if(!/^\d{6}$/.test(id)){alert('ID phòng gồm đúng 6 chữ số.');return}
try{
var r=await api('GET',RP+'/'+id);if(!r){alert('Không tìm thấy phòng '+id+'.');return}
var me=uid();
if(r.host&&r.host.u===me){if(r.left==='X')await api('PATCH',RP+'/'+id,{left:'',hbX:Date.now()});setVar(gv(r.gm));enterRoom(id,'X');return}
if(r.guest&&r.guest.u===me){if(r.left==='O')await api('PATCH',RP+'/'+id,{left:'',hbO:Date.now()});setVar(gv(r.gm));enterRoom(id,'O');return}
if(r.status!=='wait'||r.guest||r.left){alert('Phòng đã đủ người hoặc đã kết thúc.');return}
if(r.pwh){var pw=prompt('Phòng có mật khẩu. Nhập mật khẩu:');if(pw===null)return;if(await pwHash(id,pw.trim())!==r.pwh){alert('Sai mật khẩu.');return}}
await api('PATCH',RP+'/'+id,{guest:{u:me,n:pname()},status:'lobby',gr:false,hbO:Date.now()});
var c=await api('GET',RP+'/'+id);if(!c||!c.guest||c.guest.u!==me){alert('Phòng vừa có người khác vào trước.');return}
setVar(gv(r.gm));enterRoom(id,'O');
}catch(e){alert('Lỗi vào phòng: '+e.message)}
}
function fresh(r){return Date.now()-Math.max(r.hbX||0,r.hbO||0,r.ts||0)}
function loadList(){
api('GET',RP).then(function(v){
v=v||{};var L=$('cvList'),LV=$('cvLive'),rows=Object.keys(v).map(function(k){return v[k]}).filter(Boolean).sort(function(a,b){return (b.ts||0)-(a.ts||0)});
function row(r,attr,txt,badge){var b=document.createElement('button');b.type='button';b.className='btn alt olroom';b.setAttribute(attr,r.id);
var t=document.createElement('span');t.textContent=txt;var bd=document.createElement('span');bd.className='bd';bd.innerHTML=badge+(r.pwh?LOCK:'');b.appendChild(t);b.appendChild(bd);return b}
function hint(el,t){el.innerHTML='';var d=document.createElement('div');d.className='hintx';d.textContent=t;el.appendChild(d)}
var mine=function(r){return (r.gm||'')===gm()};
var w=rows.filter(function(r){return mine(r)&&r.status==='wait'&&!r.guest&&!r.left&&Date.now()-(r.hbX||r.ts||0)<60000});
var lv=rows.filter(function(r){if(!mine(r)||!r.guest)return false;var m0=uid();if(m0&&((r.host&&r.host.u===m0)||r.guest.u===m0))return true;return !r.left&&fresh(r)<120000});
if(!w.length)hint(L,'Chưa có phòng nào đang chờ. Hãy tạo phòng mới!');else{L.innerHTML='';w.forEach(function(r){L.appendChild(row(r,'data-room','#'+r.id+' · '+((r.host&&r.host.n)||'?'),gname()+(MX?' · '+mxName(r.fen):'')))})}
if(!lv.length)hint(LV,'Chưa có phòng nào đang đấu.');else{LV.innerHTML='';lv.forEach(function(r){LV.appendChild(row(r,'data-spec','#'+r.id+' · '+((r.host&&r.host.n)||'?')+' vs '+((r.guest&&r.guest.n)||'?'),r.left?'Vào lại phòng':(r.status==='play'?'Đang đấu':'Chờ bắt đầu')))})}
var n=0;Object.keys(v).forEach(function(k){var r=v[k];if(n>=5)return;if(!r||fresh(r)>10*60000){n++;api('DELETE',RP+'/'+k).catch(function(){})}});
}).catch(function(e){$('cvList').innerHTML='<div class="hintx">'+(e instanceof TypeError?'Không tải được danh sách phòng. Kiểm tra mạng rồi bấm Làm mới.':'Không tải được danh sách phòng ('+e.message+'). Cần thêm Rules Firebase cho nhánh chess_rooms.')+'</div>'});
}
function enterRoom(id,rl){
closePick();M='on';rid=id;role=rl;R=null;wbusy=0;sel=-1;hidePromo();prevS=null;
$('cvCl').innerHTML='';C.sig='';showUI();$('cvSt').textContent='Đang kết nối…';
var tok=++ptok;poll(tok);clearInterval(hbt);
hbt=setInterval(function(){var p={};p[role==='X'?'hbX':'hbO']=Date.now();api('PATCH',RP+'/'+rid,p).catch(function(){})},15000);
}
async function startSpec(id){
try{var r=await api('GET',RP+'/'+id);if(!r){alert('Phòng không còn tồn tại.');return}
if(uid()&&((r.host&&r.host.u===uid())||(r.guest&&r.guest.u===uid()))){joinRoom(id);return}
if(r.pwh&&!(window.__isAdm&&window.__isAdm())){var pw=prompt('Phòng có mật khẩu. Nhập mật khẩu để xem:');if(pw===null)return;if(await pwHash(id,pw.trim())!==r.pwh){alert('Sai mật khẩu.');return}}
setVar(gv(r.gm));closePick();M='spec';rid=id;role='';R=r;sel=-1;hidePromo();showUI();var tok=++ptok;poll(tok);
}catch(e){alert('Lỗi mở phòng: '+e.message)}
}
function stopRoom(){ptok++;clearTimeout(pt);clearInterval(hbt);hbt=0}
function poll(tok){
if(tok!==ptok)return;
api('GET',RP+'/'+rid).then(function(v){
if(tok!==ptok)return;
if(v===null){var sp=M==='spec';closeUI();alert('Phòng đã đóng.');if(sp)openPick('cvOn');return}
if(!wbusy&&!(window.__admHold&&Date.now()<window.__admHold)){R=v;track();render();if(window.__cvRoomHook)window.__cvRoomHook(R,M,role,rid)}
}).catch(function(){}).then(function(){if(tok===ptok)pt=setTimeout(function(){poll(tok)},900)});
}
function write(p){wbusy++;api('PATCH',RP+'/'+rid,p).catch(function(e){alert('Lỗi gửi dữ liệu: '+e.message)}).then(function(){wbusy=Math.max(0,wbusy-1)})}
function scOf(){return {X:(R.sc&&R.sc.X)||0,O:(R.sc&&R.sc.O)||0,D:(R.sc&&R.sc.D)||0}}
function onMove(m){
if(!R||R.status!=='play'||wbusy)return;
var s=E.parse(R.fen),ns=AA(s,m),st=E.status(ns);
var c=clk(R);if(R.tb&&R.tb!==role)c[R.tb]=Math.max(0,c[R.tb]-10000);var p={fen:E.ser(ns),last:m.f+'-'+m.t,mc:(R.mc||0)+1,td:0,dr:'',pf:R.fen,pl:R.last||'',tb:'',tbt:0,tX:c.X,tO:c.O,tt:Date.now()};
if(st){var sc=scOf();p.status='done';p.how=st;if(st==='mate'){p.winner=role;sc[role]++}else{p.winner='D';sc.D++}p.sc=sc}
loc(R,p);render();write(p);
}
function finish(w,how){if(!R||R.status!=='play')return;var sc=scOf();sc[w]++;var p={status:'done',winner:w,how:how,sc:sc,dr:''};loc(R,p);render();write(p)}
function mainBtn(){
if(M==='off'){offStart(G.opp);return}
if(M!=='on'||!R||wbusy)return;
var p;
if(R.left&&role==='X'&&R.left==='O')p={guest:null,left:'',status:'wait',gr:false,fen:emptyFen(),winner:'',last:'',wh:'X',sc:{X:0,O:0,D:0},hbO:0,how:''};
else if(R.left||R.status==='wait'||R.status==='play')return;
else if(role==='X'){if(!R.gr)return;
var wh=R.status==='done'?(R.wh==='X'?'O':'X'):(Math.random()<.5?'X':'O');
p={fen:emptyFen(),status:'play',winner:'',last:'',wh:wh,rid:(R.rid||1)+1,gr:false,mc:0,dn:-1,td:0,dr:'',how:'',tX:tlOf()*1000,tO:tlOf()*1000,tt:Date.now(),pf:'',pl:'',tb:'',tbt:0}}
else p={gr:!R.gr};
loc(R,p);render();write(p);
}
async function leave(ok){
if(M==='spec'){closeUI();openPick('cvOn');return}
if(ok!==true&&R&&R.status==='play'&&!R.left)return window.__askLeave(function(){leave(true)});
var snap=R,id=rid,rl=role;closeUI();if(!snap)return;
try{
if(snap.status==='wait'||snap.left)await api('DELETE',RP+'/'+id);
else if(snap.status==='play'){var sc={X:(snap.sc&&snap.sc.X)||0,O:(snap.sc&&snap.sc.O)||0,D:(snap.sc&&snap.sc.D)||0},w=rl==='X'?'O':'X';sc[w]++;
await api('PATCH',RP+'/'+id,{left:rl,status:'done',winner:w,how:'left',sc:sc})}
else if(rl==='O')await api('PATCH',RP+'/'+id,{guest:null,status:'wait',gr:false,fen:emptyFen(snap.fen),winner:'',last:'',wh:'X',sc:{X:0,O:0,D:0},hbO:0,left:''});
else await api('DELETE',RP+'/'+id);
}catch(e){}
}
var TLS=[60,180,300,600,900,1800,3600,0],tsel=$('cvTl'),lastTO=0,lastTK=0;
TLS.forEach(function(s){var o=document.createElement('option');o.value=s;o.textContent=s===0?'Không giới hạn':(s<60?s+'s':(s/60)+' phút');tsel.appendChild(o)});
function tlOf(){return (R.tl===undefined||R.tl===null)?1800:+R.tl}
tsel.onchange=function(){ var adm=!!(window.__isAdm&&window.__isAdm());
if((M!=='on'&&!(M==='spec'&&adm))||!R||(role!=='X'&&!adm)||wbusy){if(R)tsel.value=String(tlOf());return}
var v=+tsel.value;if(R.status==='play'&&!R.left&&!confirm('Đổi thời gian sẽ đặt lại đồng hồ của cả hai bên. Tiếp tục?')){tsel.value=String(tlOf());return}
var p={tl:v,tX:v*1000,tO:v*1000};if(R.status==='play'&&!R.left)p.tt=Date.now();loc(R,p);render();write(p)};
function fmtC(ms){var t=Math.ceil(Math.max(0,ms)/1000),m=Math.floor(t/60),s=t%60;return m+':'+(s<10?'0':'')+s}
function clk(R,raw){
var tl=tlOf();if(tl===0)return {X:0,O:0};
var X=R.tX!=null?+R.tX:tl*1000,O=R.tO!=null?+R.tO:tl*1000;
if(R.status==='play'&&!R.left&&R.tt){
var s=E.parse(R.fen),seat=s.t==='w'?R.wh:(R.wh==='X'?'O':'X'),el=Math.max(0,Date.now()-R.tt);
if(seat==='X')X-=el;else O-=el;
}
return raw?{X:X,O:O}:{X:Math.max(0,X),O:Math.max(0,O)};
}
function tkRender(){
var b=$('cvTb'),bx=$('cvTbBox');if(!b||!bx)return;
b.style.display=(M==='on')?'':'none';
var play=M==='on'&&R&&R.status==='play'&&!R.left;
if(!play){b.disabled=true;bx.className='tddr';bx.textContent='';return}
var s=E.parse(R.fen),justMoved=s.t!==myCol();
b.disabled=!(justMoved&&R.pf&&!R.tb&&!R.dr);
b.textContent=(R.tb===role)?'Đã xin đi lại…':'Xin đi lại';
var key=(R.tb||'')+'|'+(R.tbt||0);
if(bx.getAttribute('data-k')===key&&R.tb)return;
bx.setAttribute('data-k',key);
if(R.tb&&R.tb!==role){
bx.innerHTML='Đối thủ xin đi lại. Đồng ý? (<span id="cvTbS"></span>s)<br><button type="button" data-a="ok">Đồng ý</button><button type="button" data-a="no" class="alt">Từ chối</button>';
bx.className='tddr on';
}else if(R.tb===role){
bx.innerHTML='Đã xin đi lại — chờ đối thủ (<span id="cvTbS"></span>s). Không được trả lời sẽ bị trừ 10 giây.';
bx.className='tddr on';
}else{bx.className='tddr';bx.textContent=''}
}
function tkClose(accept){
if(!R||!R.tb||wbusy)return;
var rq=R.tb,c=clk(R),now=Date.now(),p;
if(accept&&R.pf){
p={fen:R.pf,last:R.pl||'',mc:Math.max(0,(R.mc||1)-1),pf:'',pl:'',tb:'',tbt:0,dr:'',tX:c.X,tO:c.O,tt:now};
}else{
c[rq]=Math.max(0,c[rq]-10000);
p={tb:'',tbt:0,tX:c.X,tO:c.O,tt:now};
}
loc(R,p);render();write(p);
}
$('cvTb').onclick=function(){
if(M!=='on'||!R||R.status!=='play'||R.left||R.tb||R.dr||!R.pf||wbusy)return;
if(E.parse(R.fen).t===myCol())return;
var p={tb:role,tbt:Date.now()};loc(R,p);render();write(p);
};
$('cvTbBox').addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('button[data-a]');if(!b||!R||!R.tb||R.tb===role)return;
tkClose(b.getAttribute('data-a')==='ok');
});
setInterval(function(){
if((M!=='on'&&M!=='spec')||!R)return;var tm=$('cvTmT');
if(R.status!=='play'||R.left){tm.textContent='';tm.className='';return}
var tl=tlOf();if(tl===0){tm.textContent='⏱ Không giới hạn';tm.className='';return}
var c=clk(R),raw=clk(R,1),s=E.parse(R.fen),ms=s.t==='w'?R.wh:(R.wh==='X'?'O':'X');
var cw=R.wh==='X'?c.X:c.O,cb=R.wh==='X'?c.O:c.X;
tm.textContent=(XV?'🔴 ':'⬜ ')+fmtC(cw)+(s.t==='w'?' ◀':'')+'   ·   '+(XV?'⚫ ':'⬛ ')+fmtC(cb)+(s.t==='b'?' ◀':'');
var rem=ms==='X'?raw.X:raw.O,mine=M==='on'&&ms===role;
tm.className=(mine&&rem<=30000)?'warn':'';
tm.style.color=(mine&&rem<=30000)?'#e5594f':'';
if(M==='on'&&!wbusy&&Date.now()-lastTO>3000&&(mine?rem<=0:rem<=-3000)){
lastTO=Date.now();finish(ms==='X'?'O':'X','timeout');return;
}
if(M==='on'&&R.tb&&R.tbt){
var over=Date.now()-R.tbt,sp=$('cvTbS');if(sp)sp.textContent=Math.max(0,Math.ceil((10000-over)/1000));
if(!wbusy&&Date.now()-lastTK>2000&&((R.tb===role&&over>=10000)||(R.tb!==role&&over>=13000))){lastTK=Date.now();tkClose(false)}
}
},250);
$('cvRes').onclick=function(){if(M!=='on'||!R||R.status!=='play'||R.left||wbusy)return;if(confirm('Đầu hàng ván này? Bạn sẽ bị xử thua.'))finish(role==='X'?'O':'X','resign')};
$('cvDraw').onclick=function(){if(M!=='on'||!R||R.status!=='play'||R.left||R.dr||wbusy)return;var p={dr:role};loc(R,p);render();write(p)};
$('cvDr').addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button[data-a]');if(!b||!R||R.status!=='play'||!R.dr||R.dr===role||wbusy)return;
if(b.getAttribute('data-a')==='ok')finish('D','draw');else{var p={dr:'',dn:R.mc||0};loc(R,p);render();write(p)}});
var prevS=null,histOk={};
function track(){
if(!R)return;var cur={k:rid+'|'+role,st:R.status,last:R.last||'',guest:!!R.guest,gr:!!R.gr,left:R.left||''},p=prevS;prevS=cur;
if(R.status==='done'&&R.winner)saveHist();
if(!p||p.k!==cur.k)return;
if(cur.last&&cur.last!==p.last&&R.status!=='wait')sfx('placeO');
if(cur.guest&&!p.guest&&role==='X')sfx('join');
if(cur.gr!==p.gr&&cur.guest&&R.status!=='play')sfx('ready');
if(cur.st==='play'&&p.st!=='play')sfx('start');
if(cur.left&&!p.left&&cur.left!==role)sfx('leave');
else if(cur.st==='done'&&p.st!=='done')sfx(R.winner==='D'?'draw':(M==='on'&&R.winner===role?'win':(M==='on'?'lose':'win')),.22);
}
function saveHist(){
var k='g'+(R.ts||0).toString(36)+'_'+(R.rid||0),sk=R.id+k;if(histOk[sk])return;histOk[sk]=1;
var rec={rid:R.rid||0,ts:Date.now(),fen:R.fen,last:R.last||'',winner:R.winner,how:R.how||(R.left?'left':''),wh:R.wh,
hn:(R.host&&R.host.n)||'?',gn:(R.guest&&R.guest.n)||'?',hu:(R.host&&R.host.u)||'',gu:(R.guest&&R.guest.u)||''};
api('PUT',HP+'/'+R.id+'/'+k,rec).catch(function(){histOk[sk]=0});
}
async function showHist(){
var h=$('cvHist');if(h.style.display!=='none'){h.style.display='none';return}
h.style.display='';h.innerHTML='<div class="tdhint">Đang tải…</div>';
try{
var v=await api('GET',HP+'/'+rid),ks=Object.keys(v||{});
if(!ks.length){h.innerHTML='<div class="tdhint">Phòng '+rid+' chưa có ván nào kết thúc.</div>';return}
var rows=ks.map(function(k){return v[k]}).sort(function(a,b){return (a.ts||0)-(b.ts||0)});h.innerHTML='';
rows.map(function(r,i){return {r:r,i:i+1}}).reverse().forEach(function(it){
var r=it.r,d=document.createElement('div');d.className='tdg';
var wn=r.wh==='X'?r.hn:r.gn,bn=r.wh==='X'?r.gn:r.hn;
var res=r.winner==='D'?'Hòa ('+(HOW[r.how]||'')+')':((r.winner==='X'?r.hn:r.gn)+' thắng'+(HOW[r.how]?' ('+HOW[r.how]+')':''));
var a=document.createElement('b');a.textContent='Ván '+it.i+' · '+fmt(r.ts);
var b=document.createElement('div');b.textContent=wn+' ['+CN.w+'] vs '+bn+' ['+CN.b+']';
var c=document.createElement('div');c.style.fontWeight='800';c.textContent='Kết quả: '+res;
var cn=document.createElement('canvas');d.appendChild(a);d.appendChild(b);d.appendChild(c);d.appendChild(cn);
thumb(cn,r.fen,r.last,Math.min(240,Math.max(160,(wrap.clientWidth||360)-80)));h.appendChild(d);
});
}catch(e){h.innerHTML='<div class="tdhint">Không tải được lịch sử ('+e.message+'). Cần thêm Rules Firebase cho nhánh chess_hist.</div>'}
}
$('cvHi').onclick=showHist;
var C={sig:'',busy:0,last:0};
function msgEl(m,mine){var d=document.createElement('div');d.className='tdm'+(mine?' me':'');var b=document.createElement('b');b.textContent=m.n||'?';
var i=document.createElement('i');i.textContent=fmt(m.ts);d.appendChild(b);d.appendChild(window.__chatFx?window.__chatFx.body(m.t):document.createTextNode(': '+(m.t||'')));d.appendChild(i);return d}
function cvAnchor(m){if(!R||M!=='on')return null;if(!((R.host&&R.host.u===m.u)||(R.guest&&R.guest.u===m.u)))return null;var s=(R.host&&R.host.u===m.u)?'X':'O';var bar=document.getElementById(s===role?'cvBarB':'cvBarT');return bar&&bar.style.display!=='none'?bar.querySelector('img'):null}
async function chatPoll(){
if(M!=='on'||!rid||!$('cvUI').classList.contains('on')||C.busy)return;C.busy=1;var id=rid;
try{var v=await api('GET',CP+'/'+id,undefined,'orderBy='+encodeURIComponent('"$key"')+'&limitToLast=80');if(id!==rid)return;
v=v||{};var ks=Object.keys(v).sort(),sig=ks.join('|');
if(window.__chatFx)window.__chatFx.track('cv'+id,v,cvAnchor);
if(sig!==C.sig){C.sig=sig;var box=$('cvCl'),me=uid();box.innerHTML='';
if(!ks.length)box.innerHTML='<div class="tdhint">Chưa có tin nhắn.</div>';
ks.forEach(function(k){box.appendChild(msgEl(v[k],v[k].u===me))});box.scrollTop=box.scrollHeight}
}catch(e){if(!C.sig){C.sig='err';$('cvCl').innerHTML='<div class="tdhint">Không tải được chat ('+e.message+'). Cần thêm Rules Firebase cho nhánh chess_chat.</div>'}}
finally{C.busy=0}
}
setInterval(chatPoll,1500);
async function sendChat(raw){
var t=(typeof raw==='string'?raw:$('cvCi').value.trim());if(!t||M!=='on'||!R||Date.now()-C.last<700)return;C.last=Date.now();if(typeof raw!=='string')$('cvCi').value='';
try{await api('POST',CP+'/'+rid,{u:uid(),n:pname(),t:(window.__chatFx?window.__chatFx.cut(t):t.slice(0,300)),ts:Date.now()});C.sig='';chatPoll()}catch(e){alert('Không gửi được tin nhắn: '+e.message)}
}
$('cvCs').onclick=function(){sendChat()};
if(window.__chatFx)window.__chatFx.mount('cvCi','cvCs',sendChat);
var A=window.__CVA,AX={on:false,as:'own',range:0,jump:false,own:false,chk:false,again:false,any:false,tool:null};
function isAdm(){try{return !!(window.__isAdm&&window.__isAdm())}catch(e){return false}}
function AON(){return !!A&&AX.on&&isAdm()&&(M==='off'||M==='on')}
function ANY(){return AON()&&AX.any}
function LG(V){return AON()?A.moves(V.s,V.mover,AX):E.legal(V.s)}
function AA(s,m){return AON()?A.apply(s,m,AX):E.apply(s,m)}
if(!E.__admSt){E.__admSt=1;var _st=E.status;E.status=function(s){return s.b.indexOf(s.t==='w'?'K':'k')<0?'mate':_st(s)}}
function meCol(){return M==='off'?(G.opp==='ai'?G.side:G.s.t):myCol()}
function admEdit(fn){
if(!(isAdm()&&(M==='off'||M==='on'||M==='spec')))return false;
if(M==='spec'){if(!R||wbusy)return false;var s0=E.parse(R.fen),n0={b:s0.b.slice(),t:s0.t,c:s0.c,ep:-1,h:s0.h,d:s0.d};fn(n0);var p0={fen:E.ser(n0)};loc(R,p0);sel=-1;render();write(p0);return true}var s,ns;
if(M==='off'){
if(G.over||G.busy)return false;s=G.s;
G.stack.push({s:s,last:G.last,keys:JSON.stringify(G.keys)});
ns={b:s.b.slice(),t:s.t,c:s.c,ep:-1,h:s.h,d:s.d};fn(ns);G.s=ns;sel=-1;hidePromo();render();if(aiTurn())sched();return true;
}
if(M==='on'){
if(!R||wbusy)return false;s=E.parse(R.fen);
ns={b:s.b.slice(),t:s.t,c:s.c,ep:-1,h:s.h,d:s.d};fn(ns);
var p={fen:E.ser(ns)};loc(R,p);sel=-1;render();write(p);return true;
}
return false;
}
/*CUSTOMBOARD-v1: nạp thế cờ mới = ván mới từ thế đó (xóa lịch sử / undo). Online hoặc xem: dùng đường sửa bàn cờ của admin.*/
function admSetPos(fn){
if(!(isAdm()&&(M==='off'||M==='on'||M==='spec')))return false;
if(M!=='off')return admEdit(fn);
if(G.busy)return false;
clearTimeout(G.tm);
var s=G.s,ns={b:s.b.slice(),t:s.t,c:s.c,ep:-1,h:s.h,d:s.d};fn(ns);
G.stack=[];G.keys={};G.keys[E.key(ns)]=1;G.s=ns;G.over='';G.win='';G.last=null;
sel=-1;hidePromo();render();if(aiTurn())sched();return true;
}
/*FREEBOARD-v1*/
function freeSet(fn){
if(M!=='off')return isAdm()&&admEdit(fn);
if(!G)return false;
clearTimeout(G.tm);G.busy=0;
var s=G.s,ns={b:s.b.slice(),t:s.t,c:s.c,ep:-1,h:0,d:s.d};fn(ns);
G.stack=[];G.keys={};G.keys[E.key(ns)]=1;G.s=ns;G.over='';G.win='';G.last=null;
G.autoUsed=1; /* thế cờ tự xếp: không tính tỉ số */
if(!isAdm()&&!(window.__isMod&&window.__isMod()&&G.opp==='ai')){G.weak=1;G.diff='sf1'} /*MODBOARD-v1*/ /* người thường: bot chỉ Stockfish Lite mức Dễ */
sel=-1;hidePromo();render();return true;
}
function freeEdit(v){
if(M!=='off'||!G)return;
clearTimeout(G.tm);G.busy=0;G.editing=v?1:0;sel=-1;pmReset();
if(!v&&!G.over){var st=E.status(G.s);if(st){G.over=st;G.win=st==='mate'?(G.s.t==='w'?'b':'w'):'d'}}
render();if(!v&&aiTurn())sched();
}
var admPD={};
function admBoard(){try{if(M==='off')return G.s.b;if(M==='on'&&R)return E.parse(R.fen).b}catch(e){}return null}
function admLevi(){try{return !!(window.__leviDel&&window.__leviActive&&window.__leviActive())}catch(e){return false}}
function admRm(l,flip){
l.forEach(function(it){
var i=it[0],pc=it[1];if(admPD[i])return;admPD[i]=1;
window.__leviDel(i,flip,function(){
var n=0;(function go(){
var ok=admEditNow(function(ns){if(ns.b[i]===pc)ns.b[i]=''});
if(ok===false&&n++<30)setTimeout(go,60);else delete admPD[i]})()})})}
var admFT=0;
function admFlush(){
if(admFT)return;
admFT=setTimeout(function run(){
if(!R){admFT=0;return}
if(wbusy){admFT=setTimeout(run,40);return}
admFT=0;window.__admHold=Date.now()+2500;
write({fen:R.fen})
},0)}
function admEditNow(fn){
if(!(isAdm()&&(M==='on'||M==='spec')&&R))return admEdit(fn);
var s0=E.parse(R.fen),ns={b:s0.b.slice(),t:s0.t,c:s0.c,ep:-1,h:s0.h,d:s0.d};fn(ns);
var p={fen:E.ser(ns)};loc(R,p);sel=-1;render();
window.__admHold=Date.now()+2500;admFlush();return true}
function admRmList(flt,flip){
var bb=admBoard();if(!bb||!admLevi())return false;
var l=[];for(var i=0;i<bb.length;i++){var p=bb[i];if(p&&flt(p))l.push([i,p])}
if(l.length)admRm(l,flip);return true}
function admTool(V,sq){
if(AX.tool===null||!(isAdm()&&(M==='off'||M==='on'||M==='spec')))return false;
var t=AX.tool;if(t==='-'&&admLevi()){var bb=admBoard();if(bb&&bb[sq]){admRm([[sq,bb[sq]]],!!V.flip);sfx('placeO');return true}}admEdit(function(ns){if(t==='-'&&ns.b[sq]&&window.__leviDel)window.__leviDel(sq,!!V.flip);ns.b[sq]=(t==='-'?'':t)});sfx('placeO');return true;
}
var AO=[['own','Như quân gốc'],['K','Vua'],['Q','Hậu'],['R','Xe'],['B','Tượng'],['N','Mã'],['P','Tốt'],['A','Hậu + Mã (Amazon)'],['F','Dịch chuyển tự do (mọi ô)']];
var AC=[['jump','Đi xuyên qua quân khác'],['own','Được ăn cả quân mình'],['chk','Bỏ qua luật chiếu vua'],['again','Đi liên tiếp (không mất lượt)'],['any','Đi bất kể lượt (online)']];
var AP='KQRBNP'.split('');
var XQN={T:'Tướng',D:'Sĩ',E:'Tượng',H:'Mã',X:'Xe',C:'Pháo',S:'Chốt'};
(function(){
var st=document.createElement('style');st.id='admCss';
st.textContent='#cvAdmBar{display:none;margin:8px 0;text-align:left}#cvAdmBar.on{display:block}'+
'#cvAdm{display:none;margin-top:8px;padding:10px;border:1px dashed var(--acc);border-radius:12px;background:var(--soft);font-size:13px;color:var(--ink)}'+
'#cvAdm.on{display:block}#cvAdm b{display:block;margin:8px 0 4px}#cvAdm label{display:flex;align-items:center;gap:8px;margin:5px 0;font-weight:700}'+
'#cvAdm select,#cvAdm input[type=number]{padding:6px 8px;border-radius:8px;border:1px solid var(--line);background:var(--panel);color:var(--ink);font-size:14px}'+
'#cvAdm input[type=number]{width:64px}#cvAdm input[type=checkbox]{width:18px;height:18px}'+
'.axrow{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:5px 0;font-weight:700}'+
'.axpal{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}'+
'.axpal button{width:44px;height:44px;border-radius:10px;border:1px solid var(--line);background:var(--panel);color:var(--ink);font-size:28px;line-height:1;cursor:pointer;font-family:"Segoe UI Symbol","Noto Sans Symbols2","DejaVu Sans",serif}'+
'.axpal button.on{outline:3px solid var(--acc);background:var(--me)}.axpal button.ers{font-size:20px}'+
'#cvAdm.off .axpal,#cvAdm.off .axacts{opacity:.45}'+
'.axacts{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}'+
'.axacts button{flex:1 1 auto;padding:9px 10px;border-radius:10px;border:0;background:var(--panel);color:var(--ink);font-weight:700;font-size:13px;cursor:pointer}'+
'#axHint{margin:4px 0 0;font-size:12px;color:var(--mut)}';
document.head.appendChild(st);
var h=['<button type="button" class="btn alt" id="cvAdmBtn">🛠 Admin mode</button><div id="cvAdm">',
'<label><input type="checkbox" id="axOn"> Bật luật admin cho quân của tôi</label>',
'<div class="axrow">Cách đi: <select id="axAs">'+AO.map(function(o){return '<option value="'+o[0]+'">'+o[1]+'</option>'}).join('')+'</select>',
' Số ô tối đa: <input type="number" id="axRg" min="0" max="7" value="0" inputmode="numeric"> <span style="font-weight:400;color:var(--mut)">(0 = mặc định)</span></div>',
AC.map(function(o){return '<label><input type="checkbox" data-k="'+o[0]+'"> '+o[1]+'</label>'}).join(''),
'<b>Đặt quân vào bàn — chọn quân rồi chạm ô bất kỳ (không tốn lượt)</b>',
'<div class="axgrp"><span class="axlb">⬜ Quân TRẮNG</span><div class="axpal w">'+AP.map(function(k){return '<button type="button" data-t="'+k+'" title="Trắng"><img alt="" src="'+PURI(k)+'"></button>'}).join('')+'</div></div>',
'<div class="axgrp"><span class="axlb">⬛ Quân ĐEN</span><div class="axpal bk">'+AP.map(function(k){k=k.toLowerCase();return '<button type="button" data-t="'+k+'" title="Đen"><img alt="" src="'+PURI(k)+'"></button>'}).join('')+'</div></div>',
'<div class="axgrp"><span class="axlb">🔴 CỜ TƯỚNG — Đỏ (đi như quân Trắng)</span><div class="axpal w">'+'TDEHXCS'.split('').map(function(k){return '<button type="button" data-t="'+k+'" title="'+XQN[k]+' (đỏ)"><img alt="" src="'+PURI(k)+'"></button>'}).join('')+'</div></div>',
'<div class="axgrp"><span class="axlb">⚫ CỜ TƯỚNG — Đen (đi như quân Đen)</span><div class="axpal bk">'+'TDEHXCS'.split('').map(function(k){k=k.toLowerCase();return '<button type="button" data-t="'+k+'" title="'+XQN[k.toUpperCase()]+' (đen)"><img alt="" src="'+PURI(k)+'"></button>'}).join('')+'</div></div>',
'<div class="axgrp"><div class="axpal"><button type="button" class="ers wide" data-t="-">Cục tẩy (xóa quân)</button></div></div>',
'<div id="axHint"></div>',
'<div class="axacts"><button type="button" data-act="turn">Đổi lượt</button><button type="button" data-act="clr">Xóa quân địch (trừ vua)</button><button type="button" data-act="clrall">Xóa hết quân</button><button type="button" data-act="rst">Đặt lại bàn</button></div>',
'</div>'].join('');
var bar=document.createElement('div');bar.id='cvAdmBar';bar.innerHTML=h;
$('cvPromo').parentNode.insertBefore(bar,$('cvPromo').nextSibling);
['keydown','keyup','keypress'].forEach(function(ev){$('axRg').addEventListener(ev,function(e){e.stopPropagation()})});
bar.addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('button');if(!b)return;
if(b.id==='cvAdmBtn'){$('cvAdm').classList.toggle('on');return}
if(!isAdm())return;
var t=b.getAttribute('data-t'),a=b.getAttribute('data-act');
if(t!==null){AX.tool=(AX.tool===t)?null:t;sfx('click');admSync();return}
if(a==='turn')admEdit(function(ns){ns.t=ns.t==='w'?'b':'w'});
else if(a==='clr'){var en=meCol()==='w'?'b':'w';
if(!admRmList(function(p){return E.cl(p)===en&&!isK(p)},!!view().flip))admEdit(function(ns){for(var i=0;i<ns.b.length;i++){var p=ns.b[i];if(p&&E.cl(p)===en&&!isK(p)){if(window.__leviDel)window.__leviDel(i,!!view().flip);ns.b[i]=''}}})}
else if(a==='clrall'){if(!admRmList(function(p){return !isK(p)},!!view().flip))admEdit(function(ns){for(var i=0;i<ns.b.length;i++){var p=ns.b[i];if(p&&!isK(p)){if(window.__leviDel)window.__leviDel(i,!!view().flip);ns.b[i]=''}}})}
else if(a==='rst')admEdit(function(ns){var s0=E.start(ns.d);ns.b=s0.b.slice();ns.c=s0.c});
sfx('click');
});
bar.addEventListener('change',function(e){
var i=e.target,k=i.getAttribute&&i.getAttribute('data-k');
if(i.id==='axOn')AX.on=i.checked;
else if(i.id==='axAs')AX.as=i.value;
else if(i.id==='axRg'){var v=parseInt(i.value,10);AX.range=isNaN(v)?0:Math.max(0,Math.min(ROWS-1,v))}
else if(k)AX[k]=i.checked;
sel=-1;admSync();draw();
});
})();
var XAO=[['own','Như quân gốc'],['T','Tướng'],['D','Sĩ'],['E','Tượng'],['H','Mã'],['X','Xe'],['C','Pháo'],['S','Chốt'],['Q','Hậu (cờ vua)'],['B','Tượng (cờ vua)'],['N','Mã (cờ vua)'],['K','Vua (cờ vua)'],['P','Tốt (cờ vua)'],['A','Xe + Mã'],['F','Dịch chuyển tự do (mọi ô)']];
function admVariant(){
var sl=$('axAs');if(!sl)return;
sl.innerHTML=(XV?XAO:AO).map(function(o){return '<option value="'+o[0]+'">'+o[1]+'</option>'}).join('');
$('axRg').max=ROWS-1;
var g=$('cvAdm').querySelectorAll('.axgrp');
g[0].style.display=g[1].style.display='';
g[0].querySelector('.axlb').textContent=XV?'♙ Quân CỜ VUA — Trắng (đi cho phe Đỏ)':'⬜ Quân TRẮNG';
g[1].querySelector('.axlb').textContent=XV?'♟ Quân CỜ VUA — Đen (đi cho phe Đen)':'⬛ Quân ĐEN';
g[2].querySelector('.axlb').textContent=XV?'🔴 Quân ĐỎ':'🔴 CỜ TƯỚNG — Đỏ (đi như quân Trắng)';
g[3].querySelector('.axlb').textContent=XV?'⚫ Quân ĐEN':'⚫ CỜ TƯỚNG — Đen (đi như quân Đen)';
}
function admSync(){
var bar=$('cvAdmBar');if(!bar)return;
var show=isAdm()&&(M==='off'||M==='on'||M==='spec');
bar.classList.toggle('on',show);
if(!show){AX.on=false;AX.tool=null;$('cvAdm').classList.remove('on');return}
$('cvAdm').classList.remove('off');
$('axOn').checked=AX.on;$('axAs').value=AX.as;
if(document.activeElement!==$('axRg'))$('axRg').value=String(AX.range);
var cs=$('cvAdm').querySelectorAll('input[data-k]');for(var i=0;i<cs.length;i++)cs[i].checked=!!AX[cs[i].getAttribute('data-k')];
var bs=$('cvAdm').querySelectorAll('.axpal button');for(var j=0;j<bs.length;j++)bs[j].classList.toggle('on',AX.tool!==null&&bs[j].getAttribute('data-t')===AX.tool);
$('axHint').textContent=false?'':
(AX.tool===null?'Chọn một quân (hoặc 🗑) rồi chạm ô trên bàn cờ để đặt — không tốn lượt. Bấm lại quân đang chọn để quay về đi cờ. (Online: chỉ đặt được khi ván đang chơi.)':
'Đang ở chế độ đặt quân: chạm ô trên bàn để '+(AX.tool==='-'?'xóa quân':'đặt quân')+'. Bấm lại quân đang chọn để quay về đi cờ.');
}
function showUI(){pmReset();$('cvUI').classList.add('on');$('cvHist').style.display='none';$('cvMsg').textContent='';fit();render()}
function closeUI(){
if(G)clearTimeout(G.tm);if(G)G.busy=0;stopRoom();hidePromo();
$('cvUI').classList.remove('on');M='';R=null;rid='';role='';sel=-1;
}
function render(){
var on=M==='on',sp=M==='spec',st,pl='',sc='',a1='Ván mới',a1d=false,a2=M==='off',a3=on?'Rời phòng':sp?'Thoát xem':'Thoát';
$('cvOnA').style.display=(on||sp)?'flex':'none';$('cvDraw').style.display=$('cvRes').style.display=on?'':'none';
$('cvChat').style.display=on?'':'none';$('cvTm').style.display=(on||sp)?'flex':'none';
if(M==='off'){
var s=G.s,who=function(c){return G.opp==='pvp'?CN[c]:(c===G.side?'Bạn ('+CN[c]+')':'Bot ('+CN[c]+')')};
$('cvT').textContent=gname()+' · '+(G.opp==='pvp'?'2 người':'Bot '+((window.__dfLbl?window.__dfLbl(G.diff):(G.diff==='hard'?'Khó':'Dễ'))));
if(G.over)st=G.win==='d'?'Hòa — '+HOW[G.over]:(who(G.win)+' thắng — '+HOW.mate+'!');
else if(G.busy)st='Bot đang nghĩ…';else st='Lượt: '+who(s.t)+(E.inCheck(s,s.t)?' · Đang bị chiếu!':'');
if(G.opp==='ai'){var x=SC.ai;sc='Tỉ số với Bot — Thắng: '+x.win+' · Thua: '+x.lose+' · Hòa: '+x.draw}
else{var y=SC.pvp;sc='Tỉ số — '+CN.w+': '+y.w+' · '+CN.b+': '+y.b+' · Hòa: '+y.d}
$('cvA2').disabled=G.busy||!G.stack.length;
}else if(R){
var host=(R.host&&R.host.n)||'?',guest=R.guest?R.guest.n:'(chờ người chơi)',inG=R.status==='play'||R.status==='done',mc=myCol(),s2=E.parse(R.fen);
var cn=function(seat){return R.wh===seat?CN.w:CN.b},nm=function(seat){return seat==='X'?host:guest};
$('cvT').textContent=gname()+' · '+(sp?'Đang xem phòng ':'Phòng ')+R.id;
pl=host+(role==='X'?' (bạn)':'')+(inG?' ['+cn('X')+']':'')+'  vs  '+guest+(role==='O'?' (bạn)':'')+(inG&&R.guest?' ['+cn('O')+']':'');
var res=function(){return R.winner==='D'?'Hòa':(on?(R.winner===role?'Bạn thắng!':'Bạn thua!'):nm(R.winner)+' thắng!')};
if(R.status==='wait')st=on?'Chờ đối thủ… ID phòng: '+R.id+(R.pwh?' (có mật khẩu)':''):'Phòng đang chờ đối thủ vào';
else if(R.left&&R.left!==role)st=on?(R.winner===role?'Đối thủ đã thoát — bạn thắng!':'Đối thủ đã thoát phòng.'):'Một người chơi đã thoát phòng';
else if(R.status==='play'){var tseat=s2.t===(R.wh==='X'?'w':'b')?'X':'O',chk=E.inCheck(s2,s2.t)?' · Chiếu!':'';
st=on?((s2.t===mc?'Đến lượt bạn ('+CN[mc]+')':'Đợi đối thủ…')+chk+((Date.now()-((role==='X'?R.hbO:R.hbX)||Date.now()))>45000?' · đối thủ có vẻ mất kết nối':'')):('Lượt của '+nm(tseat)+' ('+CN[s2.t]+')'+chk)}
else if(R.status==='done')st=res()+(R.how&&HOW[R.how]?' — '+HOW[R.how]:'');
else st='Đã đủ người';
if(on){
if(R.status==='wait'){a1='Bắt đầu';a1d=true}
else if(R.status==='play'){a1='Đang chơi';a1d=true}
else if(R.left){a1=(role==='X'&&R.left==='O')?'Mở lại phòng':'Bắt đầu';a1d=!(role==='X'&&R.left==='O')}
else if(role==='X'){a1='Bắt đầu';a1d=!R.gr;st+=' — '+(R.gr?'đối thủ đã sẵn sàng, bấm Bắt đầu':'đợi đối thủ sẵn sàng…')}
else{a1=R.gr?'Hủy sẵn sàng':'Sẵn sàng';st+=' — '+(R.gr?'chờ chủ phòng bắt đầu':'bấm Sẵn sàng')}
var play=R.status==='play'&&!R.left;
$('cvRes').disabled=!play;$('cvDraw').disabled=!(play&&!R.dr&&(R.dn==null||R.dn<0||(R.mc||0)-R.dn>=2));
$('cvDraw').textContent=(play&&R.dr===role)?'Đã xin hòa…':'Xin hòa';
var dr=$('cvDr');
if(play&&R.dr&&R.dr!==role){dr.innerHTML='Đối thủ xin hòa. Bạn đồng ý?<br><button type="button" data-a="ok">Chấp nhận</button><button type="button" data-a="no" class="alt">Từ chối</button>';dr.className='tddr on'}
else if(play&&R.dr===role){dr.textContent='Đã gửi lời xin hòa — chờ đối thủ trả lời…';dr.className='tddr on'}
else{dr.className='tddr';dr.textContent=''}
if(document.activeElement!==tsel)tsel.value=String(tlOf());tsel.disabled=!(window.__isAdm&&window.__isAdm())&&role!=='X';
}else $('cvDr').className='tddr';
var c=R.sc||{};sc='Tỉ số — '+host+': '+(c.X||0)+' · '+guest+': '+(c.O||0)+' · Hòa: '+(c.D||0)+(R.status==='done'&&!R.left?' · Ván sau hai bên đổi màu quân':'');
}else st='Đang kết nối…';
if(M==='off')$('cvDr').className='tddr';
$('cvSt').textContent=st;$('cvPl').textContent=pl;$('cvSc').textContent=sc;
$('cvA1').textContent=a1;$('cvA1').disabled=a1d;$('cvA1').style.display=sp?'none':'';
$('cvA2').style.display=a2?'':'none';$('cvA3').textContent=a3;var _ad=!!(window.__isAdm&&window.__isAdm());$('cvTlL').style.display=(on||(sp&&_ad))?'':'none';tkRender();
if(sp&&R&&(window.__isAdm&&window.__isAdm())){if(document.activeElement!==tsel)tsel.value=String(tlOf());tsel.disabled=false}
admSync();try{pmSync()}catch(e){}draw();try{window.__cvBars&&window.__cvBars({M:M,R:R,role:role,G:G})}catch(e){}
}
$('cvA1').onclick=function(){sfx('click');hidePromo();sel=-1;mainBtn()};
$('cvA2').onclick=function(){sfx('click');if(M==='off')undo()};
$('cvA3').onclick=function(){sfx('click');if(M!=='off')return leave();if(!G||G.over)return closeUI();
window.__askLeave(function(){if(G&&!G.over){G.over='resign';if(!G.autoUsed){if(G.opp==='ai')SC.ai.lose++;else SC.pvp[G.s.t==='w'?'b':'w']++;saveCfg()}}closeUI()})};
addEventListener('keydown',function(e){
if(e.code!=='Escape')return;
if(window.__pskEsc&&window.__pskEsc()){e.stopPropagation();return}
if($('cvUI').classList.contains('on')){e.stopPropagation();if(promo){hidePromo();draw()}}
else if($('cvPick').classList.contains('on')){e.stopPropagation();if($('cvMode').classList.contains('on'))closePick();else step('cvMode')}
},true);
addEventListener('resize',function(){if($('cvUI').classList.contains('on')){fit();draw()}});
window.__cvKick=function(){if(M==='on'||M==='spec')closeUI();if($('cvOn').classList.contains('on'))closePick()};window.__CVR={join:joinRoom,watch:startSpec,get M(){return M},get R(){return R},get role(){return role},get rid(){return rid},close:closeUI,enter:enterRoom,emptyFen:function(){return emptyFen()},spec:function(id){return api('GET',RP+'/'+id).then(function(r){if(!r)return;stopRoom();setVar(gv(r.gm));closePick();M='spec';rid=id;role='';R=r;sel=-1;hidePromo();showUI();var tok=++ptok;poll(tok)})}};
var hb=$('caroHelp'),tabs=$('chTabs'),c15=$('chc15');
if(hb&&tabs&&c15){
var tbn=document.createElement('button');tbn.type='button';tbn.setAttribute('data-t','chess');tbn.textContent='Cờ vua';tabs.appendChild(tbn);
c15.insertAdjacentHTML('afterend',
'<div class="chsec" id="chcv">'+
'<div class="chc"><b>Mục tiêu &amp; luật</b><ul>'+
'<li>Bàn 8×8, Trắng đi trước. Thắng khi <b>chiếu hết</b> vua đối phương.</li>'+
'<li>Vua 1 ô mọi hướng · Hậu đi ngang, dọc, chéo · Xe ngang/dọc · Tượng chéo · Mã hình chữ L (nhảy qua quân) · Tốt đi thẳng 1 ô (lần đầu được 2 ô), ăn chéo.</li>'+
'<li><b>Nhập thành</b>: bấm vua rồi bấm ô cách 2 ô (vua và xe chưa đi, ô giữa trống, vua không bị chiếu/đi qua ô bị khống chế).</li>'+
'<li><b>Bắt tốt qua đường</b> và <b>phong cấp</b> (tốt tới cuối bàn được chọn Hậu/Xe/Tượng/Mã).</li>'+
'<li><b>Hòa</b>: hết nước đi mà không bị chiếu (pat), 50 nước không ăn quân/không đi tốt, lặp thế cờ 3 lần (offline), không đủ quân chiếu hết, hoặc hai bên đồng ý.</li></ul></div>'+
'<div class="chc"><b>Cách chơi</b><ul>'+
'<li>Chạm quân của mình để chọn (ô vàng), chấm tròn = nước đi hợp lệ, vòng tròn = ăn quân. Vua bị chiếu sẽ đỏ lên.</li>'+
'<li><b>Offline</b>: với Bot (Dễ/Khó, chọn Trắng/Đen/ngẫu nhiên) hoặc 2 người chung máy; có Đi lại, tỉ số lưu trên máy.</li>'+
'<li><b>Online</b>: tạo phòng (ID 6 số, mật khẩu tùy chọn) hoặc nhập ID / chọn phòng chờ. Khách bấm Sẵn sàng, chủ phòng bấm Bắt đầu; màu quân ván đầu ngẫu nhiên, ván sau đổi. Có giờ mỗi nước, xin hòa, đầu hàng, chat, lịch sử ván; rời phòng giữa ván là thua. Có thể xem phòng đang đấu.</li></ul></div>'+
'<div class="chc"><b>Mẹo</b><p>Phát triển Mã, Tượng sớm, chiếm trung tâm, nhập thành để bảo vệ vua; đừng đưa Hậu ra quá sớm. Trước mỗi nước hãy xem quân nào của mình đang bị tấn công.</p></div></div>');
var cvs=$('chcv');
var tbx=document.createElement('button');tbx.type='button';tbx.setAttribute('data-t','xiangqi');tbx.textContent='Cờ tướng';tabs.appendChild(tbx);
cvs.insertAdjacentHTML('afterend',
'<div class="chsec" id="chxq">'+
'<div class="chc"><b>Mục tiêu &amp; bàn cờ</b><ul>'+
'<li>Bàn 9×10, quân đặt trên <b>giao điểm</b>. Đỏ đi trước.</li>'+
'<li>Thắng khi <b>chiếu bí</b> tướng đối phương. Bên <b>hết nước đi</b> cũng bị xử thua.</li></ul></div>'+
'<div class="chc"><b>Cách đi quân</b><ul>'+
'<li><b>Tướng</b>: 1 bước ngang/dọc, không ra khỏi cung. Hai tướng không được đối mặt trên cùng cột trống.</li>'+
'<li><b>Sĩ</b>: 1 bước chéo, trong cung.</li>'+
'<li><b>Tượng</b>: chéo 2 bước, không qua sông, bị cản nếu có quân ở giữa.</li>'+
'<li><b>Xe</b>: đi thẳng ngang/dọc không giới hạn.</li>'+
'<li><b>Mã</b>: 1 bước thẳng rồi 1 bước chéo, bị cản nếu có quân ngay hướng đi thẳng.</li>'+
'<li><b>Pháo</b>: đi như xe; muốn ăn quân phải nhảy qua đúng 1 quân.</li>'+
'<li><b>Chốt</b>: đi tới 1 bước; qua sông được đi ngang, không được lùi.</li></ul></div>'+
'<div class="chc"><b>Hòa cờ</b><ul>'+
'<li>60 nước mỗi bên không ăn quân, cả hai bên hết Xe/Mã/Pháo/Chốt, hoặc hai bên đồng ý.</li>'+
'<li>Lặp thế cờ 3 lần (chỉ khi chơi offline). Game chưa xử luật chiếu dai, đuổi dai.</li></ul></div>'+
'<div class="chc"><b>Cách chơi</b><ul>'+
'<li>Chạm quân của mình rồi chạm vào chấm xanh để đi; vòng xanh là quân ăn được. Tướng bị chiếu sẽ đỏ lên.</li>'+
'<li><b>Offline</b>: với Bot (Dễ/Khó) hoặc 2 người chung máy, có Đi lại.</li>'+
'<li><b>Online</b>: tạo phòng hoặc vào bằng ID 6 số; khách bấm Sẵn sàng, chủ phòng bấm Bắt đầu.</li></ul></div></div>');
var xqs=$('chxq');
hb.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('#chTabs button');if(t)xqs.classList.toggle('on',t.getAttribute('data-t')==='xiangqi')});
new MutationObserver(function(){if(!hb.classList.contains('on'))xqs.classList.remove('on')}).observe(hb,{attributes:true,attributeFilter:['class']});
hb.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('#chTabs button');if(t)cvs.classList.toggle('on',t.getAttribute('data-t')==='chess')});
new MutationObserver(function(){if(!hb.classList.contains('on'))cvs.classList.remove('on')}).observe(hb,{attributes:true,attributeFilter:['class']});
}
})();
/* MX-HELP */
(function(){
var hb=document.getElementById('caroHelp'),tabs=document.getElementById('chTabs');
if(!hb||!tabs||document.getElementById('chmx'))return;
var bt=document.createElement('button');bt.type='button';bt.setAttribute('data-t','mx');bt.textContent='Tướng × Vua';tabs.appendChild(bt);
var sec=document.createElement('div');sec.className='chsec';sec.id='chmx';
function card(h,L){return '<div class="chc"><b>'+h+'</b><ul><li>'+L.join('</li><li>')+'</li></ul></div>'}
sec.innerHTML=card('Mục tiêu &amp; bàn cờ',['Bàn 9×10 giao điểm như cờ tướng. <b>Cờ Vua</b> (dưới) đi trước, <b>Cờ Tướng</b> (trên).','Cờ tướng xếp đúng như gốc. Cờ vua xếp đúng thứ tự Xe, Mã, Tượng, Hậu, Vua, Tượng, Mã, Xe ở cột a–h, 8 Tốt ngay phía trước; cột i để trống.','Thắng khi chiếu bí Tướng hoặc Vua đối phương.'])+
card('Bàn cờ vua (tùy chọn)',['Người tạo ván chọn kích thước: ngang 9, 11, 13, 15 và dọc 8 đến 16. Mặc định 9×9.','Hai bên cùng chiếm 9 cột ở giữa. Cờ vua chừa cột trống giữa Hậu và Vua để đối xứng.','Đường xanh là sông, khung đỏ là cung. Nhập thành: Vua đi 2 ô về phía Xe, các ô ở giữa phải trống.'])+
card('Quân cờ vua',['Vua: 1 ô mọi hướng. Hậu: thẳng và chéo. Xe: thẳng. Tượng: chéo. Hậu, Xe, Tượng đi tối đa 8 ô. Mã: chữ L, <b>nhảy qua được quân</b>.','Tốt: đi thẳng 1 ô (nước đầu được 2), ăn chéo, tới hàng cuối được phong Hậu/Xe/Tượng/Mã.','Nhập thành hai bên khi Vua và Xe chưa đi, đường trống, không bị chiếu. Không có bắt Tốt qua đường vì Chốt không đi 2 ô.'])+
card('Quân cờ tướng',['Tướng, Sĩ ở trong cung. Tượng đi chéo 2 ô, không qua sông, bị cản mắt.','Mã bị cản chân. Xe đi thẳng tối đa 8 ô. Pháo ăn phải qua đúng 1 quân làm ngòi.','Chốt đi tới 1 ô, qua sông được đi ngang. Không có luật lộ mặt Tướng với Vua.'])+
card('Hết nước &amp; hòa',['Cờ Tướng hết nước đi là thua. Cờ Vua hết nước mà không bị chiếu là hòa.','Hòa khi lặp lại 3 lần, 60 nước mỗi bên không ăn quân và không đi Tốt, hoặc hai bên đồng ý.'])+
card('Cách chơi',['Vào Game tư duy → Cờ Tướng × Cờ Vua → chơi với Bot, 2 người cùng máy hoặc Online (tạo phòng, vào bằng ID, xem, chat, đồng hồ).','Mẹo khai cuộc: Pháo có thể ăn Xe h1 ngay nước đầu của bên Tướng. Đi Mã g1 lên h3 để chèn thêm một quân trên cột h.','Bot của cờ lai dùng máy tính sẵn trong game (Dễ/Khó); các mức Stockfish được tính như Khó.','Admin đăng nhập sẽ thấy nút 🛠 Admin mode dưới bàn cờ.']);
var q=hb.querySelectorAll('.chsec'),x=q[q.length-1];x.parentNode.insertBefore(sec,x.nextSibling);
hb.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('#chTabs button');if(t)sec.classList.toggle('on',t.getAttribute('data-t')==='mx')});
})();
