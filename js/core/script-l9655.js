/* tách từ index.html, dòng 9655 */
(function(){
var $=function(id){return document.getElementById(id)},menu=$('menu');if(!menu||$('hub'))return;
var hub=document.createElement('div');hub.id='hub';menu.appendChild(hub);
var view='home';
var P={'res':'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>','image':'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 17l5-5 4 4 3-3 6 6M15.5 9h.01"/>','exit':'<path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10"/>','palette':'<circle cx="12" cy="12" r="9"/><path d="M8 10h.01M12 8h.01M16 10h.01M9 15h.01"/>','upd':'<path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/>','brain': '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 0V7a3 3 0 0 0-3-3zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 0"/>', 'pad': '<rect x="2" y="7" width="20" height="11" rx="5.5"/><path d="M7.5 10v5M5 12.5h5M15.5 11.5h.01M18 14h.01"/>', 'cloud': '<path d="M7 18a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.5 1.5 3.8 3.8 0 0 1-.5 7.5z"/>', 'meteor': '<circle cx="8.5" cy="15.5" r="5"/><path d="M11 10l7-7M14 13l7-7M8 9l3-4"/>', 'deep': '<path d="M3 4l6 16M21 4l-6 16M12 4v11m-3-3l3 3 3-3"/>', 'caro': '<path d="M3 3l8 8M11 3l-8 8"/><circle cx="17" cy="17" r="4.5"/>', 'grid': '<path d="M8 3v18M16 3v18M3 8h18M3 16h18"/>', 'chess': '<path d="M7 21h11M8 21c0-5 5-5 5-9l-5 2-3-2 6-7V3l3 3c4 3 4 9 2 15"/>', 'xq': '<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="6.5"/><path d="M9 10h6M12 8v8M9 15l3-3 3 3"/>', 'uno': '<rect x="3" y="5" width="11" height="15" rx="2" transform="rotate(-10 8 12)"/><rect x="10" y="4" width="11" height="15" rx="2" transform="rotate(10 15 12)"/>', 'user': '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 4-7 8-7s8 2 8 7"/>', 'gear': '<circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>', 'lock': '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', 'cup': '<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1 4 3 4M17 6h3c0 3-1 4-3 4M12 14v4M8 21h8M9 18h6"/>', 'help': '<circle cx="12" cy="12" r="9.5"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/>', 'back': '<path d="M20 12H5M11 6l-6 6 6 6"/>', 'off': '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>', 'on': '<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c3 3 3 16 0 19M12 2.5c-3 3-3 16 0 19"/>', 'bot': '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4M9 13h.01M15 13h.01M9 17h6"/>', 'pvp': '<circle cx="8" cy="8" r="3.5"/><circle cx="17" cy="9" r="3"/><path d="M2 20c0-4 3-6 6-6s6 2 6 6M15 14c4 0 7 2 7 6"/>'};
/*MXLOGO-v66*/P.mx='<circle cx="12" cy="12" r="10.5"/><circle cx="12" cy="12" r="8.4"/><path d="M12 5.2v2.7M10.7 6.5h2.6"/><path d="M9.2 9.7h5.6c0 1-.6 1.8-1.5 2.3.2 1.4.7 2.7 1.7 4.2H9c1-1.5 1.5-2.8 1.7-4.2-.9-.5-1.5-1.3-1.5-2.3z"/><path d="M8.5 17.4h7"/>';
function svg(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+P[k]+'</svg>'}
function put(b,k,text){b.innerHTML=svg(k);b.append(el('span','',text))}

function el(tag,cls,text,fn){var e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;if(fn){e.type='button';e.onclick=function(ev){ev.stopPropagation();fn()}}return e}
function tile(icon,name,fn){var b=el('button','htile','',fn);var i=el('i','c-'+icon);i.innerHTML=svg(icon);b.append(i,el('span','',name));return b}
function press(q){var e=document.querySelector(q);if(e)e.click()}
function isAdm(){return !!(window.__isAdm&&window.__isAdm())}
function playerName(){var s=document.querySelector('#nameBtn span');return s?s.textContent:'Đặt tên'}
function btn(k,text,fn){var b=el('button','hbtn','',fn);put(b,k,text);return b}
var SKILL=[['classic','cloud','Sky Jump'],['sky','meteor','Falling Sky'],['deep','deep','Sky Deep']];
function thinkIcon(t){return /15/.test(t)?'grid':/caro/i.test(t)?'caro':(/×/.test(t)||(/vua/i.test(t)&&/tướng/i.test(t)))?'mx':/vua/i.test(t)?'chess':/tướng/i.test(t)?'xq':/uno/i.test(t)?'uno':'grid'}
function go(v){view=v;draw()}
var nameB,admB;
function draw(){
 hub.textContent='';nameB=admB=null;
 var grid=el('div','hgrid'),bar=el('div','hbar');
 hub.append(el('h1','',view==='home'?'Sky NoHope':view==='skill'?'Game kĩ năng':'Game tư duy'),grid,bar);
 if(view==='home'){
  grid.append(tile('brain','Game tư duy',function(){go('think')}),tile('pad','Game kĩ năng',function(){go('skill')}));
  nameB=btn('user',playerName(),function(){press('#nameBtn')});
  admB=btn('lock','Đăng nhập admin',function(){press('#wrenchBtn')});
  bar.append(nameB,btn('palette','Theme',function(){if(window.__openTheme)window.__openTheme()}),btn('gear','Cài đặt',function(){press('#menu [data-a="settings"]')}),(function(){var u=btn('upd','Cập nhật',function(){if(window.__updNow)window.__updNow()});u.id='updNowBtn';return u})(),admB,(function(){var x=btn('exit','Thoát',function(){window.__askExit()});x.id='exitBtn';return x})());
  bar.append(btn('res','Tài nguyên',function(){if(window.__openRes)window.__openRes()}));
  sync();return;
 }
 if(view==='skill'){
  SKILL.forEach(function(g){grid.append(tile(g[1],g[2],function(){press('#gtype [data-g="'+g[0]+'"]');press('#menu [data-a="pick"]')}))});
  bar.append(btn('cup','Bảng xếp hạng',function(){press('#menu [data-b="lb"]')}),btn('help','Hướng dẫn',function(){window.__helpThink=0;press('#menu [data-a="help"]')}));
 }else{
  [].forEach.call(document.querySelectorAll('#thinkBox button'),function(src){
   var c=src.cloneNode(true),s=c.querySelector('small');if(s)s.remove();
   var name=c.textContent.trim();if(!name)return;
   grid.append(tile(thinkIcon(name),name,function(){src.click()}));
  });
 }
 if(view==='think')bar.append(btn('help','Hướng dẫn',function(){window.__helpThink=1;try{press('#menu [data-a="help"]')}finally{window.__helpThink=0}}));
 bar.append(btn('back','Quay lại',function(){go('home')}));
}
/*WELCOME-v2: nút đăng nhập đổi thành lời chào kèm icon admin / mod*/
var ROLEICON={admin:'<svg viewBox="0 0 64 64" style="width:1.5em;height:1.5em;flex:none" aria-hidden="true"><path d="M32 3 57 12v18c0 16-11 26-25 31C18 56 7 46 7 30V12z" fill="#b91c1c" stroke="#fbbf24" stroke-width="3"/><path d="M17 41l-2-20 10 8 7-13 7 13 10-8-2 20z" fill="#fbbf24"/></svg>',
mod:'<svg viewBox="0 0 64 64" style="width:1.5em;height:1.5em;flex:none" aria-hidden="true"><path d="M32 3 57 12v18c0 16-11 26-25 31C18 56 7 46 7 30V12z" fill="#1d4ed8" stroke="#bfdbfe" stroke-width="3"/><path d="M32 15l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#fff"/></svg>'};
function role(){return isAdm()?'admin':(window.__isMod&&window.__isMod()?'mod':'')}
function syncAdm(){var r=role();if((admB.getAttribute('data-role')||'')===r)return;admB.setAttribute('data-role',r);
 if(!r){put(admB,'lock','Đăng nhập admin');return}
 admB.innerHTML=ROLEICON[r];admB.append(el('span','',r==='admin'?'Xin chào Admin':'Xin chào Mod'))}
function sync(){
 if(nameB&&nameB.textContent!==playerName())nameB.lastChild.textContent=playerName();
 if(admB)syncAdm();
}
draw();setInterval(sync,500);
})();
