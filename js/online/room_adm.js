/* tách từ index.html, dòng 7807 */
(function(){
if(window.__ROOM_ADM)return;window.__ROOM_ADM=1;
var DB='https://sky-nohope-default-rtdb.asia-southeast1.firebasedatabase.app';
var BTN_POS='top:8px;right:8px';          /* đổi vị trí nút ⚙ ở đây */
var FRESH=45000,HB=8000;
var $=function(id){return document.getElementById(id)};
function uid(){var u='';try{u=localStorage.getItem('skyhop_uid')||''}catch(e){}return u}
function pname(){var n='';try{n=localStorage.getItem('skyhop_name')||''}catch(e){}return (n||('Khách'+uid().slice(-3))).slice(0,14)}
function isAdm(){try{return !!(window.__isAdm&&window.__isAdm())}catch(e){return false}}
/*MODPANEL-v1: Mod có quyền quản lý phòng, thấp hơn admin*/
function modRooms(){try{return !!(window.__isMod&&window.__isMod()&&window.__modCan('rooms'))}catch(e){return false}}
async function api(m,p,b,adm){
 var u=DB+'/'+p+'.json';
 if(adm){try{var t=await window.__admTok();if(t)u+='?auth='+encodeURIComponent(t)}catch(e){}}
 var r=await fetch(u,{method:m,body:b===undefined?undefined:JSON.stringify(b),cache:'no-store'});
 if(!r.ok)throw new Error('HTTP '+r.status);
 return r.json();
}
function loc(a,b){for(var k in b)a[k]=b[k];return a}

/* ---------- adapter từng game ---------- */
var G={
 caro:{RP:'caro_rooms',
  ctx:function(){var o=window.__OL,s=window.__SPEC,u=$('olUI');
   if(u&&u.classList.contains('on')&&o&&o.R)return {id:o.rid,R:o.R,role:o.role,mode:'play'};
   if(s&&s.on&&s.R)return {id:s.id,R:s.R,role:'',mode:'spec'};
   return null},
  reset:function(R){var n=R.n||3;return {board:new Array(n*n+1).join('.'),winner:'',last:-1,start:'X',turn:'X',sc:{X:0,O:0,D:0},dr:'',dn:null,how:'',td:0}},
  hidePlay:function(){window.__OL.hide()},
  spec:function(id){window.__SPEC.open(id)},
  closeSpec:function(){window.__SPEC.close(false)},
  enter:function(id,r){window.__OL.enter(id,r)}},
 uno:{RP:'uno_rooms',
  ctx:function(){var c=window.__UNOR,u=$('unUI');if(!c||c.M!=='on'||!c.R||!u||!u.classList.contains('on'))return null;
   return {id:c.rid,R:c.R,role:(c.R.host&&c.R.host.u===uid())?'X':'',mode:c.spec?'spec':'play'}},
  hidePlay:function(){window.__UNOR.close()},closeSpec:function(){window.__UNOR.close()}},
 chess:{RP:'chess_rooms',
  ctx:function(){var c=window.__CVR,u=$('cvUI');
   if(!c||!u||!u.classList.contains('on'))return null;
   if(c.M==='on'&&c.R)return {id:c.rid,R:c.R,role:c.role,mode:'play'};
   if(c.M==='spec'&&c.R)return {id:c.rid,R:c.R,role:'',mode:'spec'};
   return null},
  reset:function(){return {fen:window.__CVR.emptyFen(),winner:'',last:'',wh:'X',sc:{X:0,O:0,D:0},how:'',dr:'',tb:'',tbt:0,td:0,mc:0,pf:'',pl:''}},
  hidePlay:function(){window.__CVR.close()},
  spec:function(id){window.__CVR.spec(id)},
  closeSpec:function(){window.__CVR.close()},
  enter:function(id,r){window.__CVR.enter(id,r)}}
};
function curCtx(){for(var k in G){var c=null;try{c=G[k].ctx()}catch(e){}if(c){c.g=G[k];c.key=k;return c}}return null}

/* ---------- UI ---------- */
var css=document.createElement('style');
css.textContent=
'#raBtn{position:fixed;'+BTN_POS+';z-index:2147483000;width:34px;height:34px;border-radius:50%;border:1px solid rgba(201,165,78,.7);background:rgba(11,15,23,.88);color:#ece7da;font-size:17px;line-height:1;display:none;cursor:pointer;padding:0}'+
'#raBtn.on{display:block}#raBtn.adm{background:#7a1f12;border-color:#ff8a70}'+
'#raPan{position:fixed;top:48px;right:8px;z-index:2147483000;width:min(330px,calc(100vw - 16px));max-height:calc(100vh - 64px);overflow:auto;background:#161d2c;color:#ece7da;border:1px solid #3a4560;border-radius:12px;padding:10px 12px;font:14px/1.4 system-ui,sans-serif;display:none;box-shadow:0 10px 30px rgba(0,0,0,.45)}'+
'#raPan.on{display:block}#raPan h4{margin:10px 0 6px;font-size:13px;color:#c9a54e}#raPan h4:first-child{margin-top:0}'+
'#raPan input{width:100%;box-sizing:border-box;margin:3px 0;padding:7px 8px;border-radius:8px;border:1px solid #3a4560;background:#0e1420;color:#ece7da;font-size:14px}'+
'#raPan button.rb{display:block;width:100%;margin:4px 0;padding:8px;border-radius:8px;border:1px solid #3a4560;background:#222c42;color:#ece7da;font-size:13px;cursor:pointer;text-align:left}'+
'#raPan button.rb.red{background:#7a1f12;border-color:#ff8a70;text-align:center}#raPan button.rb.go{background:#1f4d3a;border-color:#7fb69e}'+
'#raPan .rs{padding:6px 0;border-top:1px solid #2a3350}#raPan .rm{font-size:12px;color:#9fb0cc}#raPan .re{color:#ff8a70;font-size:12px}'+
'#raToast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483001;background:#0e1420;color:#ece7da;border:1px solid #c9a54e;border-radius:10px;padding:8px 14px;font:14px system-ui,sans-serif;display:none;max-width:90vw;text-align:center}';
document.head.appendChild(css);
var btn=document.createElement('button');btn.id='raBtn';btn.type='button';btn.textContent='⚙';btn.title='Admin / đổi người chơi';
var pan=document.createElement('div');pan.id='raPan';
var tst=document.createElement('div');tst.id='raToast';
document.body.appendChild(btn);document.body.appendChild(pan);document.body.appendChild(tst);
['keydown','keyup','keypress','pointerdown','touchstart','wheel'].forEach(function(ev){pan.addEventListener(ev,function(e){e.stopPropagation()})});
var st={open:0,msg:'',err:'',sig:''};
var tTo=0;
function toast(t){tst.textContent=t;tst.style.display='block';clearTimeout(tTo);tTo=setTimeout(function(){tst.style.display='none'},4000)}
function say(t){st.msg=t;st.err='';st.sig=''}
btn.onclick=function(){st.open=!st.open;pan.classList.toggle('on',!!st.open);st.sig='';tick()};

function h(t,a,k){var e=document.createElement(t);
 if(a)for(var x in a){if(x==='text')e.textContent=a[x];else if(x.slice(0,2)==='on')e[x]=a[x];else e.setAttribute(x,a[x])}
 (k||[]).forEach(function(c){if(c)e.appendChild(c)});return e}

function isPlayer(R,u){if((R.host&&R.host.u===u)||(R.guest&&R.guest.u===u))return true;for(var i=0;i<10;i++)if(R['p'+i]&&R['p'+i].u===u)return true;return false}
function isAdmUid(R,u){return !!((R.ad&&R.ad[u])||(R.sp&&R.sp[u]&&R.sp[u].a))}
/* kick: seat = null nếu là người xem */
async function doKick(c,u,name,seat,pre){
 if(!pre&&!confirm('Mời '+name+' ra khỏi phòng?'))return;
 try{var R=await api('GET',c.g.RP+'/'+c.id);if(!R){say('Phòng không còn tồn tại.');return}
  if(!isAdm()&&isAdmUid(R,u)){say('Không thể kick admin.');tick();return}
  var p={};if(u!=='bot'){p['kk/'+u]=Date.now();p['sp/'+u]=null}
  if(seat!==null&&c.key==='uno'){if(R.status==='wait'){p['p'+seat]=null;p['hb'+seat]=null}else{p['p'+seat]={u:'bot',n:'Bot'};p['hb'+seat]=null}p.bt=String(R.bt||'').split(String(seat)).join('')}
  else if(seat==='O'){loc(p,c.g.reset(R));p.guest=null;p.hbO=null;p.left='';p.status='wait';p.gr=false}
  await api('PATCH',c.g.RP+'/'+c.id,p);say('Đã mời '+name+' ra.')}catch(e){say('Lỗi kick: '+e.message)}
 tick()}
async function doUnoSeat(c,sp,seat){
 try{var R=await api('GET',c.g.RP+'/'+c.id);if(!R){say('Phòng không còn tồn tại.');return}
  if(!isAdm()&&!modRooms()&&!(R.host&&R.host.u===uid())){say('Chỉ chủ phòng hoặc admin mới được đổi người.');tick();return}/*HOSTFIX-v1*/
  if(!R.sp||!R.sp[sp.u]){say('Người này đã rời phòng.');return}
  if(isPlayer(R,sp.u)&&!(R.host.u===sp.u&&!seated(R,sp.u))){say('Người này đang là người chơi.');return}
  var old=R['p'+seat],who={u:sp.u,n:sp.n},p={};
  if(!isAdm()&&old&&old.u!==R.host.u&&isAdmUid(R,old.u)){say('Không thể đổi admin ra.');tick();return}
  p['p'+seat]=who;p['hb'+seat]=Date.now();p['sp/'+sp.u]=null;p.bt=String(R.bt||'').split(String(seat)).join('');
  if(old&&R.host&&old.u===R.host.u)p.host=who;
  await api('PATCH',c.g.RP+'/'+c.id,p);say('Đã cho '+who.n+' vào ghế '+(seat+1)+'.')}catch(e){say('Lỗi đổi người: '+e.message)}
 tick()}
function seated(R,u){for(var i=0;i<10;i++)if(R['p'+i]&&R['p'+i].u===u)return true;return false}
function kickBtn(c,u,name,seat){return h('button',{type:'button','class':'rb red',text:'✖ Kick '+name,onclick:function(){doKick(c,u,name,seat)}})}
function spList(R){var o=[],now=Date.now(),sp=R.sp||{};
 for(var k in sp){var v=sp[k];if(!v||now-(v.ts||0)>FRESH)continue;
  if(isPlayer(R,k))continue;
  o.push({u:k,n:String(v.n||'?').slice(0,14),a:!!v.a})}
 return o}

/* ---------- thao tác ---------- */
async function doLogin(pw,em){
 st.err='Đang đăng nhập…';st.sig='';
 try{await window.__admLogin(pw,em&&em.trim()?em.trim():undefined);st.err='';st.msg='Đã đăng nhập.'}
 catch(e){var m=String(e&&e.message||e);
  st.err=/EMAIL_NOT_FOUND/.test(m)?'Email admin không tồn tại.':/INVALID_PASSWORD|INVALID_LOGIN_CREDENTIALS/.test(m)?'Sai mật khẩu.':/TOO_MANY/.test(m)?'Thử sai quá nhiều, đợi vài phút.':/Failed to fetch|Network/i.test(m)?'Lỗi mạng.':'Lỗi: '+m}
 st.sig='';tick()}
async function doDelete(c){
 if(!confirm('Xóa phòng #'+c.id+' và kick tất cả mọi người ra?'))return;
 try{if(!isAdm()){if(!modRooms())return;var cur=await api('GET',c.g.RP+'/'+c.id);if(cur&&cur.ad){say('Phòng có admin, Mod không được xóa.');tick();return}}
  await api('DELETE',c.g.RP+'/'+c.id,undefined,true);say('Đã xóa phòng.')}catch(e){say('Lỗi xóa phòng: '+e.message)}
 tick()}
async function doSwap(c,sp,seat){
 try{
  var R=await api('GET',c.g.RP+'/'+c.id);
  if(!R){say('Phòng không còn tồn tại.');return}
  if(!isAdm()&&!modRooms()&&!(R.host&&R.host.u===uid())){say('Chỉ chủ phòng hoặc admin mới được đổi người.');tick();return}/*HOSTFIX-v1*/
  var s=R.sp&&R.sp[sp.u];
  if(!s||Date.now()-(s.ts||0)>FRESH){say('Người xem này đã rời phòng.');return}
  if((R.host&&R.host.u===sp.u)||(R.guest&&R.guest.u===sp.u)){say('Người này đang là người chơi.');return}
  if(R.left)seat=R.left;                       /* ván có người thoát: chỉ lấp ghế đã trống */
  var now=Date.now(),p={},who={u:sp.u,n:String(s.n||sp.n||'?').slice(0,14)};
  if(R.left){loc(p,c.g.reset(R));p.left='';p.status='lobby';p.gr=false}
  else if(seat==='O'){p.gr=false;if(!R.guest)p.status='lobby'}
  if(seat==='X'){p.host=who;p.hbX=now}else{p.guest=who;p.hbO=now}
  p['sp/'+sp.u]=null;
  await api('PATCH',c.g.RP+'/'+c.id,p);
  say('Đã cho '+who.n+' vào ghế '+(seat==='X'?'chủ phòng':'đối thủ')+'.');
 }catch(e){say('Lỗi đổi người: '+e.message)}
 tick()}

/* ---------- dựng panel ---------- */
function build(c){
 var R=c.R,me=uid(),full=isAdm(),mod=!full&&modRooms(),adm=full||mod,staff=full||!!(window.__isMod&&window.__isMod());
 var isHost=c.mode==='play'&&c.role==='X'&&R.host&&R.host.u===me;
 var k=[];
 k.push(h('h4',{text:'Phòng #'+c.id+(c.mode==='spec'?' (đang xem)':'')}));
 if(!staff){
  var em=h('input',{type:'email',placeholder:'Email admin (bỏ trống = mặc định)',autocomplete:'off'});
  var pw=h('input',{type:'password',placeholder:'Mật khẩu admin',autocomplete:'current-password'});
  var go=function(){doLogin(pw.value,em.value)};
  pw.onkeydown=function(e){if(e.key==='Enter')go()};
  k.push(h('h4',{text:'Đăng nhập admin / mod'}),em,pw,h('button',{type:'button','class':'rb go',text:'Đăng nhập',onclick:go}));
  if(st.err)k.push(h('div',{'class':'re',text:st.err}));
 }else{
  k.push(h('div',{'class':'rs',text:full?'✅ Đang đăng nhập admin':(mod?'👷 Đang đăng nhập Mod':'👷 Mod (quyền quản lý phòng đang tắt)')}),
   h('button',{type:'button','class':'rb',text:'Đăng xuất',onclick:function(){window.__admOut();st.sig='';tick()}}));
 }
 if((isHost||adm)&&c.key==='uno'){
  var list2=spList(R),max=R.status==='wait'?(R.mx||2):(R.n||2),me2=me;
  if(full&&c.mode==='spec'&&!list2.some(function(x){return x.u===me2}))list2.push({u:me2,n:pname(),a:true});
  k.push(h('h4',{text:'👥 Ghế chơi UNO'}));
  for(var i=0;i<max;i++)(function(i){var p=R['p'+i],row=h('div',{'class':'rs'},[h('b',{text:'Ghế '+(i+1)+': '+(p?p.n:'(trống)')})]);
   if(p&&p.u!==me&&p.u!==(R.host&&R.host.u)&&(full||!isAdmUid(R,p.u)))row.appendChild(kickBtn(c,p.u,p.n,i));
   if(p||R.status==='wait')list2.forEach(function(sp){row.appendChild(h('button',{type:'button','class':'rb',text:'→ Cho '+sp.n+(sp.u===me?' (tôi)':'')+' vào ghế này',onclick:function(){if(confirm('Đổi ghế '+(i+1)+'?'))doUnoSeat(c,sp,i)}}))});
   k.push(row)})(i);
  k.push(h('h4',{text:'👁 Người xem'}));
  spList(R).forEach(function(sp){k.push(h('div',{'class':'rs'},[h('b',{text:sp.n+(sp.a?' (admin)':'')}),sp.u!==me&&(full||!sp.a)?kickBtn(c,sp.u,sp.n,null):null]))});
 }else if(isHost||adm){
  if(R.guest&&R.guest.u!==me&&(full||!isAdmUid(R,R.guest.u)))k.push(kickBtn(c,R.guest.u,R.guest.n,'O'));
  spList(R).forEach(function(sp){if(sp.u!==me&&(full||!sp.a))k.push(kickBtn(c,sp.u,sp.n,null))});
  k.push(h('h4',{text:'👥 Đổi người chơi'}));
  k.push(h('div',{'class':'rm',text:'Chủ phòng (X): '+((R.host&&R.host.n)||'?')+'  ·  Đối thủ (O): '+(R.guest?R.guest.n:'(trống)')}));
  var list=spList(R);
  if(!list.length)k.push(h('div',{'class':'rm',text:'Chưa có người xem nào. Người xem phải đang mở xem phòng này.'}));
  list.forEach(function(sp){
   var row=h('div',{'class':'rs'},[h('b',{text:sp.n})]);
   var seats=R.left?[R.left]:['X','O'];
   if(!full){if(R.host&&R.host.u!==me&&isAdmUid(R,R.host.u))seats=seats.filter(function(s){return s!=='X'});if(R.guest&&isAdmUid(R,R.guest.u))seats=seats.filter(function(s){return s!=='O'})}
   seats.forEach(function(seat){
    var lab;
    if(seat==='X')lab=isHost?'Thế chỗ tôi (người này thành chủ phòng)':'Thay chủ phòng '+((R.host&&R.host.n)||'?');
    else lab=R.guest?'Thay đối thủ '+R.guest.n:'Vào ghế trống (đối thủ)';
    row.appendChild(h('button',{type:'button','class':'rb',text:'→ '+lab,onclick:function(){
     if(confirm('Cho '+sp.n+' thế chỗ?'))doSwap(c,sp,seat)}}));
   });
   k.push(row);
  });
 }
 if(adm){
  k.push(h('h4',{text:'Quản trị phòng'}),
   h('button',{type:'button','class':'rb red',text:'🗑 Xóa phòng & kick tất cả',onclick:function(){doDelete(c)}}));
 }
 if(st.msg)k.push(h('div',{'class':'rm',text:st.msg}));
 pan.replaceChildren.apply(pan,k.filter(Boolean));
}
var seenKey='',seen={};
function watch(c){
 if(!c){seenKey='';return}var R=c.R,me=uid();
 if(R.kk&&R.kk[me]&&c.key!=='uno'){api('DELETE',c.g.RP+'/'+c.id+'/kk/'+me).catch(function(){});lock();if(c.mode==='spec')c.g.closeSpec();else c.g.hidePlay();alert('Bạn đã bị mời ra khỏi phòng.');return}
 if(seenKey!==c.key+c.id){seenKey=c.key+c.id;seen={}}
/*HOSTFIX-v1: báo khi chủ phòng bị đổi*/
var __hk=c.key+c.id,__hu=(R.host&&R.host.u)||'',__hn=(R.host&&R.host.n)||'?',__hm=window.__raHostMemo;
if(__hm&&__hm.k===__hk&&__hm.u&&__hu&&__hm.u!==__hu){
 try{console.warn('[phòng] chủ phòng đổi',{phong:c.id,game:c.key,tu:__hm.n+' ('+__hm.u+')',sang:__hn+' ('+__hu+')',toi:me,khach:R.guest&&R.guest.u,luc:new Date().toISOString()})}catch(e){}
 toast('👑 Chủ phòng đổi: '+__hm.n+' → '+__hn+(__hu===me?' (bạn)':''));
}
window.__raHostMemo={k:__hk,u:__hu,n:__hn};
 var host=R.host&&R.host.u===me;if(!host&&!isAdm())return;
 var now={},fresh=[];spList(R).forEach(function(s){now[s.u]=1;if(s.u!==me&&!seen[s.u])fresh.push(s.n)});seen=now;
 if(fresh.length)toast('👁 '+fresh.join(', ')+' vừa vào xem phòng #'+c.id)}
setInterval(function(){watch(curCtx())},700);
function tick(){
 var c=curCtx();
 btn.classList.toggle('on',!!c);btn.classList.toggle('adm',isAdm());
 if(!c){if(st.open){st.open=0;pan.classList.remove('on')}return}
 if(!st.open)return;
 var R=c.R;
 var sig=[c.key,c.id,c.mode,c.role,isAdm()?1:0,modRooms()?1:0,(window.__isMod&&window.__isMod())?1:0,R.status,R.left||'',(R.host&&R.host.u)||'',(R.guest&&R.guest.u)||'',
  spList(R).map(function(x){return x.u+x.n+x.a}).join(','),[0,1,2,3,4,5,6,7,8,9].map(function(i){var p=R['p'+i];return p?p.u+p.n:''}).join(','),st.msg,st.err].join('|');
 if(sig===st.sig)return;st.sig=sig;build(c);
}
setInterval(tick,700);

/* ---------- ghi danh người xem (heartbeat) ---------- */
var last=null;
function spBeat(){
 var c=curCtx(),me=uid();
 var cur=(c&&c.mode==='spec'&&me)?{rp:c.g.RP,id:c.id}:null;
 if(last&&(!cur||cur.rp!==last.rp||cur.id!==last.id))api('DELETE',last.rp+'/'+last.id+'/sp/'+me).catch(function(){});
 last=cur;
 if(cur)api('PUT',cur.rp+'/'+cur.id+'/sp/'+me,{n:pname(),ts:Date.now(),a:isAdm()}).catch(function(){});
 if(c&&c.mode==='play'&&me&&isAdm()&&!(c.R.ad&&c.R.ad[me]))api('PUT',c.g.RP+'/'+c.id+'/ad/'+me,true).catch(function(){});
}
setInterval(spBeat,HB);setInterval(function(){var c=curCtx();var cur=(c&&c.mode==='spec')?c.g.RP+'/'+c.id:null;var l=last?last.rp+'/'+last.id:null;if(cur!==l)spBeat()},1000);

/* ---------- bị thay ghế / được vào ghế ---------- */
var busy=0;
function lock(){busy=1;setTimeout(function(){busy=0},2500)}
function lostSeat(gk,R,role){
 if(busy)return;var me=uid();if(!me||!R||(R.kk&&R.kk[me]))return;
 var lost=(role==='X'&&R.host&&R.host.u&&R.host.u!==me)||(role==='O'&&(!R.guest||R.guest.u!==me));
 if(!lost)return;
 var g=G[gk],c=g.ctx();if(!c||c.mode!=='play')return;
 lock();var id=c.id;
 toast('Bạn đã bị đổi ra khỏi ghế chơi — chuyển sang chế độ xem.');
 g.hidePlay();setTimeout(function(){g.spec(id)},200);
}
function gotSeat(gk,R,id){
 if(busy||!R)return;var me=uid();if(!me||(R.kk&&R.kk[me]))return;
 var seat=(R.host&&R.host.u===me)?'X':((R.guest&&R.guest.u===me)?'O':'');
 if(!seat||R.left===seat)return;
 var g=G[gk];lock();
 toast(seat==='X'?'Bạn đã được vào ghế CHỦ PHÒNG.':'Bạn đã được vào ghế chơi.');
 g.closeSpec();setTimeout(function(){g.enter(id,seat)},200);
}
window.__RA={ctx:curCtx,kick:doKick,swap:doSwap,unoSeat:doUnoSeat,spList:spList,isAdmUid:isAdmUid,uid:uid,isAdm:isAdm,toast:toast,pname:pname};
var oh=window.__olHook;
window.__olHook=function(R,role){if(oh)oh(R,role);try{lostSeat('caro',R,role)}catch(e){}};
var sh=window.__spHook;
window.__spHook=function(R,id){if(sh)sh(R,id);try{gotSeat('caro',R,id)}catch(e){}};
var ch=window.__cvRoomHook;
window.__cvRoomHook=function(R,M,role,rid){if(ch)ch(R,M,role,rid);try{if(M==='on')lostSeat('chess',R,role);else if(M==='spec')gotSeat('chess',R,rid)}catch(e){}};
})();
