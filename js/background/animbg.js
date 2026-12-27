/* tách từ index.html, dòng 9735 */
(function(){
if(window.__gbgLive)return;
/*PFB_STATIC_V2*/
window.__bgIsStatic=window.__bgIsStatic||(function(){
 var cache=false,at=0;
 var VT=/^(static|still|tinh|tĩnh|frozen|off)$/i,ON=/^(1|true|on|yes|bat|bật)$/i;
 /* Cài đặt chính thức của game: __GFX.bg = 'anim' (động) | giá trị khác (tĩnh / tắt) */
 function fromGfx(){
  try{
   var G=window.__GFX,b=G&&G.bg,r=document.documentElement;
   if(typeof b!=='string'||!b)b=r.getAttribute('data-gfx-bg');
   if(typeof b==='string'&&b&&b!=='anim'&&b!=='on')return true;
  }catch(e){}
  return false;
 }
 function scan(){
  if(fromGfx())return true;
  try{
   /* Tuỳ chọn thủ công: localStorage.skStaticKey = "tenKey=giaTri" */
   var o=localStorage.getItem('skStaticKey');
   if(o){var p=o.split('=');var v=localStorage.getItem(p[0]);return p.length>1?String(v)===p[1]:ON.test(String(v))}
   for(var i=0;i<localStorage.length;i++){
    var k=localStorage.key(i),v=localStorage.getItem(k);
    if(/^(gbgPick|skMyBg|fbChipHide|skStaticKey|skGfx|skFx|skUltra)$/.test(k))continue;
    if(/(bg|background|nen|nền)/i.test(k)&&/^(static|still|tinh|tĩnh|frozen)$/i.test(String(v).replace(/^"|"$/g,'')))return true;
    if(/(static|tinh|tĩnh|still)/i.test(k)&&(ON.test(String(v))||/^(static|still|tinh|tĩnh)$/i.test(String(v))))return true;
   }
  }catch(e){}
  return false;
 }
 var f=function(){var t=Date.now();if(t-at>200){at=t;cache=scan()}return cache};
 window.__bgDebug=function(){var G=window.__GFX||{};console.log('static?',scan(),'| __GFX.bg =',G.bg,'| data-gfx-bg =',document.documentElement.getAttribute('data-gfx-bg'),'| skGfx =',localStorage.getItem('skGfx'));return scan()};
 return f;
})();

var $=function(id){return document.getElementById(id)};
function rnd(seed){var s=seed%2147483647;if(s<=0)s+=2147483646;return function(){s=s*16807%2147483647;return (s-1)/2147483646}}
function F(n){return Math.round(n*10)/10}
var CSS=['.a{transform-box:fill-box;transform-origin:50% 50%}',
'@keyframes dx{from{transform:translateX(-300px)}to{transform:translateX(1100px)}}',
'@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-18px)}}',
'@keyframes tw{0%,100%{opacity:.2}50%{opacity:1}}',
'@keyframes fall{from{transform:translateY(-200px)}to{transform:translateY(1500px)}}',
'@keyframes rise{from{transform:translateY(400px)}to{transform:translateY(-1700px)}}',
'@keyframes spin{to{transform:rotate(360deg)}}',
'@keyframes pulse{0%,100%{opacity:.5}50%{opacity:1}}',
'@keyframes sway{0%,100%{transform:translateX(-16px)}50%{transform:translateX(16px)}}',
'@keyframes ms{0%{transform:translate(0,0);opacity:0}4%{opacity:1}22%{transform:translate(-300px,820px);opacity:0}100%{transform:translate(-300px,820px);opacity:0}}',
'@keyframes drift{from{transform:translate(0,0)}to{transform:translate(200px,200px)}}',
'@keyframes wob{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}',
'@keyframes flap{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.35)}}',
'@media (prefers-reduced-motion:reduce){.a{animation:none!important}}'].join('');
function an(n,d,dl,inner,tf){return '<g class="a" style="animation:'+n+' '+F(d)+'s '+(tf||'linear')+' '+F(-dl)+'s infinite">'+inner+'</g>'}
function T(x,y,inner,s,rot){return '<g transform="translate('+F(x)+' '+F(y)+')'+(rot?' rotate('+F(rot)+')':'')+(s&&s!==1?' scale('+F(s)+')':'')+'">'+inner+'</g>'}
function stp(a){return a.map(function(s){return '<stop offset="'+s[0]+'" stop-color="'+s[1]+'"'+(s[2]!=null?' stop-opacity="'+s[2]+'"':'')+'/>'}).join('')}
function lg(id,a,v){return '<linearGradient id="'+id+'" x1="0" y1="0" x2="'+(v?0:1)+'" y2="'+(v?1:0)+'">'+stp(a)+'</linearGradient>'}
function rg(id,a){return '<radialGradient id="'+id+'">'+stp(a)+'</radialGradient>'}
function svg(w,h,defs,body){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="xMidYMid slice"><style>'+CSS+(window.__bgIsStatic()||window.__bgInGame?'.a{animation-play-state:paused!important}':'')+'</style><defs>'+defs+'</defs>'+body+'</svg>'}
var EA='ease-in-out';

/* ---------- Sky Jump: ngày nắng, mây trôi, đảo nổi, khinh khí cầu, chim ---------- */
function tJump(){
 var r=rnd(7),i,b='',d=lg('g',[[0,'#3f9bff'],[.55,'#9fd8ff'],[1,'#eaf8ff']],1)+rg('s',[[0,'#fff7c2',1],[.35,'#ffe680',.7],[1,'#ffe680',0]]);
 var CL='<ellipse rx="90" ry="32"/><ellipse cx="-50" cy="-18" rx="48" ry="30"/><ellipse cx="22" cy="-30" rx="58" ry="38"/><ellipse cx="68" cy="-8" rx="40" ry="26"/>';
 var ISL='<path d="M-70 0 Q0 18 70 0 L40 46 Q10 80 -6 92 Q-30 70 -48 40Z" fill="#8a5a33"/><path d="M-76 4 Q-70 -16 -40 -16 Q-10 -26 20 -16 Q58 -22 76 4 Q0 24 -76 4Z" fill="#5fcf5a"/><path d="M-76 4 Q0 24 76 4 Q0 14 -76 4Z" fill="#3fa93d"/><rect x="26" y="-48" width="5" height="32" fill="#6b4423"/><circle cx="28" cy="-58" r="19" fill="#2f9a43"/>';
 var BALL='<path d="M0 -70 C48 -70 62 -22 36 14 L-36 14 C-62 -22 -48 -70 0 -70Z" fill="#ff5a4f"/><path d="M0 -70 C16 -70 22 -22 12 14 L-12 14 C-22 -22 -16 -70 0 -70Z" fill="#fff3d6"/><line x1="-26" y1="14" x2="-10" y2="46" stroke="#5a3a1c" stroke-width="2"/><line x1="26" y1="14" x2="10" y2="46" stroke="#5a3a1c" stroke-width="2"/><rect x="-12" y="46" width="24" height="16" rx="3" fill="#8a5a33"/>';
 var BIRD='<path d="M0 0q8-9 16 0q8-9 16 0" stroke="#34495e" fill="none" stroke-width="3.6" stroke-linecap="round"/>';
 b+='<rect width="800" height="1280" fill="url(#g)"/>';
 var rays='';for(i=0;i<12;i++)rays+='<rect x="-7" y="-175" width="14" height="80" rx="7" fill="#fff9d0" opacity=".5" transform="rotate('+i*30+')"/>';
 b+=T(640,170,an('pulse',5,0,'<circle r="230" fill="url(#s)"/>',EA)+an('spin',80,0,rays)+'<circle r="62" fill="#fff3a8"/>');
 for(i=0;i<10;i++){var s=.7+r()*1.1,du=170-s*55+r()*30;
  b+=T(0,60+i*125+r()*60,an('dx',du,r()*du,'<g fill="#fff" opacity="'+F(.55+r()*.35)+'" transform="scale('+F(s)+')">'+CL+'</g>'))}
 [[130,330,.9],[660,520,.7],[210,800,.8],[620,1030,1]].forEach(function(p){b+=T(p[0],p[1],an('bob',5+r()*3,r()*6,ISL,EA),p[2])});
 [[420,.9],[120,.6],[650,.75]].forEach(function(p,k){var du=75+k*14;
  b+=T(p[0],1000,an('rise',du,k*du/3,an('sway',6+k,k*2,'<g transform="scale('+p[1]+')">'+BALL+'</g>',EA)))});
 for(i=0;i<5;i++){var du2=16+r()*10;b+=T(0,200+r()*700,an('dx',du2,r()*du2,an('flap',.55,r(),'<g transform="scale('+F(1+r()*.5)+')">'+BIRD+'</g>',EA)))}
 return svg(800,1280,d,b);
}

/* ---------- Falling Sky: đêm sao nhấp nháy, sao băng, mưa, thành phố ---------- */
function tSky(){
 var r=rnd(11),i,j,b='',d=lg('g',[[0,'#060a20'],[.5,'#251456'],[.82,'#7b2a5b'],[1,'#ee7a2c']],1)+lg('m',[[0,'#fff',0],[1,'#fff6d6',1]])+rg('mo',[[0,'#fffbe0',.9],[.4,'#fff1b8',.35],[1,'#fff1b8',0]]);
 b+='<rect width="800" height="1280" fill="url(#g)"/>';
 for(j=0;j<4;j++){var st='';for(i=0;i<28;i++)st+='<circle cx="'+F(r()*800)+'" cy="'+F(r()*1000)+'" r="'+F(.6+r()*1.6)+'" fill="#fff"/>';b+=an('tw',2+j*1.1,j*.8,st,EA)}
 b+=T(656,170,an('pulse',6,0,'<circle r="240" fill="url(#mo)"/>',EA)+'<circle r="54" fill="#fff6d0"/><circle cx="-16" cy="-12" r="10" fill="#e8dcae" opacity=".6"/><circle cx="16" cy="18" r="7" fill="#e8dcae" opacity=".6"/>');
 for(i=0;i<5;i++){var du=6+r()*6;
  b+=T(250+r()*500,-40+r()*350,an('ms',du,r()*du,'<g transform="rotate(110)"><rect x="-150" y="-2.5" width="150" height="5" rx="2.5" fill="url(#m)"/><circle r="14" fill="#ffb347" opacity=".45"/><circle r="6" fill="#fff"/></g>'))}
 var q=rnd(5),bd='',w1='',w2='',cx,h,wy;
 for(cx=0;cx<800;cx+=30){h=40+q()*130;bd+='<rect x="'+cx+'" y="'+F(1280-h)+'" width="26" height="'+F(h)+'"/>';
  for(wy=1280-h+10;wy<1265;wy+=16){if(q()<.28){var wr='<rect x="'+(cx+5)+'" y="'+F(wy)+'" width="5" height="7"/>';if(q()<.5)w1+=wr;else w2+=wr}}}
 b+='<g fill="#0d0720">'+bd+'</g>'+an('tw',5,0,'<g fill="#ffd36b">'+w1+'</g>',EA)+an('tw',7,2,'<g fill="#ffd36b">'+w2+'</g>',EA);
 for(i=0;i<24;i++){var dr=.8+r()*.9;b+=T(r()*800,0,an('fall',dr,r()*dr,'<line x2="-7" y2="30" stroke="#bcd4ff" stroke-opacity=".38" stroke-width="1.4"/>'))}
 return svg(800,1280,d,b);
}

/* ---------- Sky Deep: vực sâu, tinh thể phát sáng, đốm sáng bay lên ---------- */
function tDeep(){
 var r=rnd(23),i,b='',d=lg('g',[[0,'#d6ecff'],[.22,'#8fa6d6'],[.55,'#35386e'],[1,'#07071c']],1)+rg('c1',[[0,'#7ffcff',.95],[1,'#7ffcff',0]])+rg('c2',[[0,'#ff7bf0',.95],[1,'#ff7bf0',0]])+rg('lv',[[0,'#ff6a3d',.6],[1,'#ff6a3d',0]])+lg('sh',[[0,'#fff',.22],[1,'#fff',0]],1);
 function wall(left,seed,fill,wmin,wvar,op){
  var q=rnd(seed),pts=[],x,y;
  for(y=0;y<=1280;y+=64){x=wmin+q()*wvar+Math.sin(y/190)*30;pts.push(F(left?x:800-x)+' '+y)}
  return '<polygon points="'+(left?'0 0':'800 0')+' '+pts.join(' ')+' '+(left?'0 1280':'800 1280')+'" fill="'+fill+'" opacity="'+op+'"/>';
 }
 b+='<rect width="800" height="1280" fill="url(#g)"/>';
 for(i=0;i<3;i++)b+=T(160+i*240,0,an('sway',9+i*3,i*2.5,'<polygon points="-30,0 30,0 90,1280 -90,1280" fill="url(#sh)"/>',EA));
 b+=wall(true,3,'#1c1f45',70,60,.92)+wall(false,4,'#1c1f45',70,60,.92)+wall(true,5,'#10122e',40,40,1)+wall(false,6,'#10122e',40,40,1);
 function cr(x,y,s,c,gl,fl){return T(x,y,'<g transform="scale('+(fl?-s:s)+' '+s+')">'+an('pulse',3+r()*3,r()*4,'<circle cy="-40" r="70" fill="url(#'+gl+')"/>',EA)+'<path d="M0 0L-16 -50L0 -100L16 -50Z" fill="'+c+'"/><path d="M18 0L8 -34L24 -66L36 -30Z" fill="'+c+'" opacity=".8"/><path d="M-18 0L-30 -28L-20 -56L-8 -26Z" fill="'+c+'" opacity=".7"/></g>')}
 b+=cr(70,300,1,'#7ffcff','c1')+cr(60,620,.8,'#ff7bf0','c2')+cr(90,930,1.1,'#7ffcff','c1')+cr(730,420,1,'#ff7bf0','c2',1)+cr(740,760,.9,'#7ffcff','c1',1)+cr(710,1050,1.1,'#ff7bf0','c2',1);
 b+=T(400,1300,an('pulse',4,0,'<ellipse rx="520" ry="200" fill="url(#lv)"/>',EA));
 for(i=0;i<20;i++){var du=14+r()*16;b+=T(r()*800,1000,an('rise',du,r()*du,'<circle r="'+F(1.5+r()*3)+'" fill="'+(r()<.5?'#7ffcff':'#ff9bf3')+'" opacity=".8"/>'))}
 return svg(800,1280,d,b);
}

/* ---------- Chế độ Hell: lò lửa, tàn lửa bay lên ---------- */
function tHell(){
 var r=rnd(61),i,b='',d=lg('g',[[0,'#12020a'],[.6,'#4a0a0a'],[1,'#b3200a']],1)+rg('lv',[[0,'#ff8a2a',.85],[1,'#ff8a2a',0]]);
 b+='<rect width="800" height="1280" fill="url(#g)"/>';
 b+=T(400,1320,an('pulse',3,0,'<ellipse rx="620" ry="300" fill="url(#lv)"/>',EA));
 var sp='';for(i=0;i<9;i++)sp+='<polygon points="'+(i*100-20)+',1280 '+(i*100+30)+','+F(1130-r()*90)+' '+(i*100+80)+',1280"/>';
 b+='<g fill="#12020a" opacity=".85">'+sp+'</g>';
 for(i=0;i<30;i++){var du=10+r()*12;b+=T(r()*800,1000,an('rise',du,r()*du,an('sway',2+r()*2,r()*3,'<circle r="'+F(1.5+r()*3.5)+'" fill="'+(r()<.5?'#ff8a2a':'#ffd36b')+'"/>',EA)))}
 return svg(800,1280,d,b);
}

/* ---------- Caro: trang vở ô ly, X và O bồng bềnh ---------- */
function tCaro(){
 var r=rnd(31),i,b='',d='<pattern id="p1" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0H0V25" fill="none" stroke="#bcd6f2" stroke-width="1.2"/></pattern><pattern id="p2" width="125" height="125" patternUnits="userSpaceOnUse"><path d="M125 0H0V125" fill="none" stroke="#8fb9e8" stroke-width="1.6"/></pattern>';
 b+='<rect width="1000" height="1000" fill="#f4f0e4"/><rect width="1000" height="1000" fill="url(#p1)"/><rect width="1000" height="1000" fill="url(#p2)"/><line x1="90" y1="0" x2="90" y2="1000" stroke="#e58a8a" stroke-width="2" opacity=".6"/>';
 var X='<g stroke="#2f6fb5" stroke-width="7" stroke-linecap="round" fill="none"><path d="M-30 -32Q0 -2 32 34"/><path d="M32 -30Q2 0 -33 33"/></g>';
 var O='<g stroke="#d94a4a" stroke-width="7" stroke-linecap="round" fill="none"><path d="M0 -32C26 -34 38 -6 30 16C20 40 -26 38 -34 10C-40 -14 -22 -34 6 -31"/></g>';
 for(i=0;i<16;i++)b+=T(60+r()*880,60+r()*880,an('bob',4+r()*4,r()*8,an('wob',7+r()*6,r()*8,i%2?X:O,EA),EA),.6+r()*.9,r()*360);
 return svg(1000,1000,d,b);
}

/* ---------- Cờ vua: gỗ óc chó, ô bàn cờ trượt chéo, quân cờ bồng bềnh ---------- */
function tChess(){
 var r=rnd(41),i,b='',d=lg('g',[[0,'#4a2e1a'],[1,'#1b100a']],1)+rg('v',[[0,'#e8b64a',.4],[1,'#e8b64a',0]])+'<pattern id="ck" width="200" height="200" patternUnits="userSpaceOnUse"><rect width="100" height="100" fill="#fff" opacity=".07"/><rect x="100" y="100" width="100" height="100" fill="#fff" opacity=".07"/></pattern>';
 var G='fill="#0b0604" stroke="#e8b64a" stroke-opacity=".45" stroke-width="3"';
 var P=['<g '+G+'><circle cy="-92" r="26"/><path d="M-16 -68Q-10 -40 -34 -4L34 -4Q10 -40 16 -68Z"/><rect x="-46" y="-6" width="92" height="16" rx="6"/></g>',
  '<g '+G+'><path d="M-38 -120H-22V-102H-8V-120H8V-102H22V-120H38V-86L26 -74V-18L40 -4V12H-40V-4L-26 -18V-74L-38 -86Z"/></g>',
  '<g '+G+'><path d="M-6 -168H6V-154H20V-142H6V-128H-6V-142H-20V-154H-6Z"/><path d="M-30 -112Q-44 -64 -22 -42L-34 -8H34L22 -42Q44 -64 30 -112Q0 -124 -30 -112Z"/><rect x="-46" y="-8" width="92" height="18" rx="7"/></g>'];
 b+='<rect width="1000" height="1000" fill="url(#g)"/>';
 b+=an('drift',26,0,'<rect x="-200" y="-200" width="1400" height="1400" fill="url(#ck)"/>');
 b+=T(500,430,an('pulse',6,0,'<circle r="460" fill="url(#v)"/>',EA));
 for(i=0;i<9;i++)b+=T(80+r()*840,200+r()*760,an('bob',4+r()*4,r()*8,an('wob',8+r()*6,r()*8,'<g opacity="'+F(.6+r()*.35)+'">'+P[i%3]+'</g>',EA),EA),.8+r()*.7);
 return svg(1000,1000,d,b);
}

/* ---------- Cờ tướng: đỏ vàng, lưới bàn cờ, mây vàng trôi, đồng xu bồng bềnh ---------- */
function tXq(){
 var r=rnd(53),i,j,b='',d=rg('g',[[0,'#c0271f'],[.65,'#8e1612'],[1,'#4a0807']]);
 b+='<rect width="1000" height="1000" fill="url(#g)"/>';
 var x0=150,dx=87.5,y0=120,dy=84.4,ln='stroke="#ffd877" stroke-opacity=".22" stroke-width="2.4"',gl='';
 for(i=0;i<9;i++){var x=x0+i*dx;gl+=(i===0||i===8)?'<line x1="'+x+'" y1="'+y0+'" x2="'+x+'" y2="'+(y0+9*dy)+'" '+ln+'/>':'<line x1="'+x+'" y1="'+y0+'" x2="'+x+'" y2="'+(y0+4*dy)+'" '+ln+'/><line x1="'+x+'" y1="'+(y0+5*dy)+'" x2="'+x+'" y2="'+(y0+9*dy)+'" '+ln+'/>'}
 for(j=0;j<10;j++)gl+='<line x1="'+x0+'" y1="'+(y0+j*dy)+'" x2="'+(x0+8*dx)+'" y2="'+(y0+j*dy)+'" '+ln+'/>';
 b+=gl;
 var CLD='<g fill="none" stroke="#f3c04d" stroke-width="5" stroke-linecap="round" opacity=".55"><path d="M0 0c0 -22 30 -22 30 0c0 14 -18 14 -18 2c0 -8 10 -8 10 -2"/><path d="M-70 14H90"/><path d="M-50 30c-20 0 -20 -28 6 -28"/><path d="M60 30c20 0 20 -28 -6 -28"/></g>';
 for(i=0;i<6;i++){var du=60+r()*50;b+=T(0,90+i*160+r()*60,an('dx',du,r()*du,'<g transform="scale('+F(.8+r()*.9)+')">'+CLD+'</g>'))}
 var chs=['帥','將','兵'];
 for(i=0;i<3;i++){var cx=170+i*330+r()*80,cy=230+r()*560;
  b+=T(cx,cy,an('bob',4+r()*3,r()*6,an('wob',7+r()*4,r()*6,'<circle r="104" fill="#f6dfa8" stroke="#7a3a10" stroke-width="10"/><circle r="84" fill="none" stroke="#b0201a" stroke-width="4"/><text y="40" font-size="112" font-weight="700" fill="#b0201a" text-anchor="middle" font-family="serif">'+chs[i]+'</text>',EA),EA),.62)}
 var sp='';for(i=0;i<30;i++)sp+='<circle cx="'+F(r()*1000)+'" cy="'+F(r()*1000)+'" r="'+F(1.5+r()*2.5)+'" fill="#ffe08a"/>';
 b+=an('tw',3,0,sp,EA);
 return svg(1000,1000,d,b);
}

/* ---------- UNO: lá bài bốn màu bồng bềnh ---------- */
function tUno(){
 var r=rnd(67),i,b='',d=rg('g',[[0,'#2c2c38'],[1,'#0c0c10']]);
 b+='<rect width="1000" height="1000" fill="url(#g)"/>';
 var C=['#d72600','#ecd407','#379711','#0956bf'];
 for(i=0;i<4;i++)b+=T(i%2?850:150,i<2?150:850,an('pulse',5+i,i*1.3,'<circle r="300" fill="'+C[i]+'" opacity=".16"/>',EA));
 var cols=['#d72600','#ecd407','#379711','#0956bf'],txt=['7','+2','5','R','9','S','+4','0','3','8'];
 function card(c,t){return '<rect x="-95" y="-140" width="190" height="280" rx="22" fill="#fff"/><rect x="-82" y="-127" width="164" height="254" rx="15" fill="'+c+'"/><ellipse rx="62" ry="100" transform="rotate(30)" fill="#fff"/><text y="30" font-size="84" font-weight="800" fill="'+c+'" text-anchor="middle" font-family="Arial,Helvetica,sans-serif">'+t+'</text>'}
 for(i=0;i<10;i++)b+=T(60+r()*880,60+r()*880,an('bob',5+r()*5,r()*10,an('wob',9+r()*7,r()*10,'<g opacity=".92">'+card(cols[i%4],txt[i])+'</g>',EA),EA),.35+r()*.4,r()*80-40);
 return svg(1000,1000,d,b);
}

var BUILD={jump:tJump,sky:tSky,deep:tDeep,hell:tHell,caro:tCaro,chess:tChess,xq:tXq,uno:tUno},CACHE={};
function url(k){
 var K=k+(window.__bgIsStatic()||window.__bgInGame?'#s':'');if(!CACHE[K]){try{CACHE[K]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(BUILD[k]())}catch(e){CACHE[K]=''}}return CACHE[K];
}
window.__gbgAnimUrl=url;

var st=document.createElement('style');st.id='animBgCss';
st.textContent='#wrap{isolation:isolate}#gbgLive{position:absolute;left:0;top:0;right:0;bottom:0;z-index:-1;pointer-events:none;overflow:hidden;background:#10131c}'+
 'html.ingame #hub h1{animation-play-state:paused!important}'+
 '#gbgLive img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .9s ease}#gbgLive img.on{opacity:1}';
(document.head||document.documentElement).appendChild(st);

/* ---------- lớp nền động nằm sau canvas (sảnh + 3 game Sky) ---------- */
var wrap=$('wrap');if(!wrap)return;
var layer=document.createElement('div');layer.id='gbgLive';layer.setAttribute('aria-hidden','true');
var imgs=[document.createElement('img'),document.createElement('img')],front=0,cur=null,key='';
imgs.forEach(function(im){im.alt='';im.draggable=false;layer.appendChild(im)});
wrap.insertBefore(layer,wrap.firstChild);
window.__gbgLive={
 show:function(k){
  if(!BUILD[k])return;key=k;
  var u=window.__gbgResolve?window.__gbgResolve(k):url(k);
  if(u===cur)return;cur=u;
  if(!u){imgs.forEach(function(im){im.classList.remove('on')});return}
  var nb=imgs[1-front],ob=imgs[front];
  nb.src=u;nb.classList.add('on');ob.classList.remove('on');front=1-front;
 },
 refresh:function(){if(key)this.show(key)},
 get key(){return key}
};
/* đang trong ván: đứng hình nền động phía sau cho đỡ lag */
setInterval(function(){
 var g=!!document.querySelector('#cvUI.on,#caroUI.on,#olUI.on,#unUI.on');
 if(g===!!window.__bgInGame)return;
 window.__bgInGame=g;document.documentElement.classList.toggle('ingame',g);window.__gbgLive.refresh();
},400);
/* không vẽ nền động khi đang bị hộp thoại đục che kín */
setInterval(function(){
 var hid=[].some.call(document.querySelectorAll('.olov.on,#caroUI.on'),function(o){
  var c=getComputedStyle(o).backgroundColor;return /^rgb\(/.test(c)&&o.offsetWidth>=wrap.offsetWidth&&o.offsetHeight>=wrap.offsetHeight});
 var v=hid?'hidden':'';if(layer.style.visibility!==v)layer.style.visibility=v;
},400);
/*PFB_STATIC_V2 poll*/
(function(){var s=window.__bgIsStatic();setInterval(function(){var n=window.__bgIsStatic();if(n!==s){s=n;var L=window.__gbgLive;if(L&&L.refresh)L.refresh()}},300)})();

})();
