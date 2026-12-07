/* tách từ index.html, dòng 9740 */
(function(){
if(window.__RKP)return;window.__RKP=1;
var DB='https://sky-nohope-default-rtdb.asia-southeast1.firebasedatabase.app',FRESH=45000;
var $=function(id){return document.getElementById(id)};
function me(){try{return localStorage.getItem('skyhop_uid')||''}catch(e){return ''}}
function adm(){try{return !!(window.__isAdm&&window.__isAdm())}catch(e){return false}}
async function api(m,p,b){
 var r=await fetch(DB+'/'+p+'.json',{method:m,body:b===undefined?undefined:JSON.stringify(b),cache:'no-store'});
 if(!r.ok)throw new Error('HTTP '+r.status);
 return r.json();
}
function ctx(){
 var o=window.__OL,s=window.__SPEC,u=$('olUI');
 if(u&&u.classList.contains('on')&&o&&o.R)return {k:'caro',RP:'caro_rooms',id:o.rid,R:o.R,mode:'play'};
 if(s&&s.on&&s.R)return {k:'caro',RP:'caro_rooms',id:s.id,R:s.R,mode:'spec'};
 var c=window.__CVR,cu=$('cvUI');
 if(c&&cu&&cu.classList.contains('on')&&c.R&&(c.M==='on'||c.M==='spec'))return {k:'chess',RP:'chess_rooms',id:c.rid,R:c.R,mode:c.M==='on'?'play':'spec'};
 var n=window.__UNOR,nu=$('unUI');
 if(n&&n.M==='on'&&n.R&&nu&&nu.classList.contains('on'))return {k:'uno',RP:'uno_rooms',id:n.rid,R:n.R,mode:n.spec?'spec':'play'};
 return null;
}
function isPlayer(R,u){
 if((R.host&&R.host.u===u)||(R.guest&&R.guest.u===u))return true;
 for(var i=0;i<10;i++)if(R['p'+i]&&R['p'+i].u===u)return true;
 return false;
}
function isAdmUid(R,u){return !!((R.ad&&R.ad[u])||(R.sp&&R.sp[u]&&R.sp[u].a))}
function targets(c){
 var R=c.R,m=me(),a=adm(),t=[],now=Date.now(),sp=R.sp||{};
 function prot(u){return !a&&isAdmUid(R,u)}
 if(c.k==='uno'){
  for(var i=0;i<10;i++){var p=R['p'+i];
   if(p&&p.u&&p.u!=='bot'&&p.u!==m&&!(R.host&&p.u===R.host.u)&&!prot(p.u))t.push({u:p.u,n:String(p.n||'?'),seat:i});}
 }else if(R.guest&&R.guest.u&&R.guest.u!==m&&!prot(R.guest.u)){
  t.push({u:R.guest.u,n:String(R.guest.n||'?'),seat:'O'});
 }
 for(var k in sp){var v=sp[k];
  if(!v||k===m||now-(v.ts||0)>FRESH||isPlayer(R,k))continue;
  if(v.a&&!a)continue;
  t.push({u:k,n:String(v.n||'?').slice(0,14),seat:null});}
 return t;
}
function resetPatch(c,R){
 if(c.k==='caro'){var n=R.n||3;return {board:new Array(n*n+1).join('.'),winner:'',last:-1,start:'X',turn:'X',sc:{X:0,O:0,D:0},dr:'',dn:null,how:'',td:0}}
 return {fen:window.__CVR.emptyFen(),winner:'',last:'',wh:'X',sc:{X:0,O:0,D:0},how:'',dr:'',tb:'',tbt:0,td:0,mc:0,pf:'',pl:''};
}
async function kick(c,t){
 if(!confirm('Mời '+t.n+' ra khỏi phòng?'))return;
 try{
  var R=await api('GET',c.RP+'/'+c.id);
  if(!R){alert('Phòng không còn tồn tại.');return}
  if(!adm()&&isAdmUid(R,t.u)){alert('Không thể kick admin.');return}
  var p={};p['kk/'+t.u]=Date.now();p['sp/'+t.u]=null;
  if(t.seat!==null&&c.k==='uno'){
   var cur=R['p'+t.seat];if(!cur||cur.u!==t.u){alert('Người này đã rời ghế.');return}
   if(R.status==='wait'){p['p'+t.seat]=null;p['hb'+t.seat]=null}
   else{p['p'+t.seat]={u:'bot',n:'Bot'};p['hb'+t.seat]=null}
   p.bt=String(R.bt||'').split(String(t.seat)).join('');
  }else if(t.seat==='O'){
   if(!R.guest||R.guest.u!==t.u){alert('Người này đã rời ghế.');return}
   var rs=resetPatch(c,R);for(var k in rs)p[k]=rs[k];
   p.guest=null;p.hbO=null;p.left='';p.status='wait';p.gr=false;
  }
  await api('PATCH',c.RP+'/'+c.id,p);
 }catch(e){alert('Lỗi kick: '+e.message)}
 sig='';tick();
}
var css=document.createElement('style');
css.textContent='#pkBar{position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:2147482999;display:none;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;max-width:94vw;padding:6px 10px;background:rgba(14,20,32,.94);color:#ece7da;border:1px solid #c9a54e;border-radius:12px;font:13px system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.45)}'+
'#pkBar b{font-size:12px;color:#c9a54e}'+
'#pkBar button{padding:5px 10px;border-radius:999px;border:1px solid #ff8a70;background:#7a1f12;color:#fff;font-size:13px;cursor:pointer}';
document.head.appendChild(css);
var bar=document.createElement('div');bar.id='pkBar';document.body.appendChild(bar);
['keydown','keyup','keypress','pointerdown','touchstart'].forEach(function(ev){bar.addEventListener(ev,function(e){e.stopPropagation()})});
var sig='';
function tick(){
 var c=ctx(),show=false;
 if(c){
  var R=c.R,host=!!(R.host&&R.host.u===me());
  var idle=R.status!=='play'||!!R.left;
  if((host||adm())&&idle){
   var t=targets(c),s2=c.k+c.id+'|'+t.map(function(x){return x.u+x.n+x.seat}).join(',');
   if(t.length){
    show=true;
    if(s2!==sig){sig=s2;
     bar.textContent='';
     var lb=document.createElement('b');lb.textContent='👢 Kick:';bar.appendChild(lb);
     t.forEach(function(x){var b=document.createElement('button');b.type='button';
      b.textContent='✖ '+x.n+(x.seat===null?' (xem)':'');
      b.onclick=function(){kick(c,x)};bar.appendChild(b)});
    }
   }
  }
 }
 if(!show)sig='';
 bar.style.display=show?'flex':'none';
}
setInterval(tick,800);
})();
