(function(){
var R=document.documentElement,D=document;
function get(k,d){try{return localStorage.getItem(k)||d}catch(e){return d}}
function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var HUES=[['Xanh dương',210],['Tím',265],['Hồng',330],['Cam',25],['Xanh lá',140],['Ngọc',180]];
var hue=+get('m3hue',210),mode=get('m3mode',matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');
function el(tag,id,text,fn){var e=D.createElement(tag);if(id)e.id=id;if(text)e.textContent=text;if(fn){e.type='button';e.onclick=function(ev){ev.stopPropagation();fn()}}return e}
var dock=el('nav','m3dock'),fab=el('button','m3fab','',function(){pick.hidden=!pick.hidden;fab.setAttribute('aria-expanded',!pick.hidden)}),pick=el('div','m3pick');
fab.setAttribute('aria-label','Đổi màu giao diện');pick.hidden=true;
var sw=HUES.map(function(h){var b=el('button','','',function(){hue=h[1];apply()});b.style.setProperty('--c',h[1]);b.title=h[0];b.setAttribute('aria-label',h[0]);pick.append(b);return b});
var mb=el('button','','',function(){mode=mode==='dark'?'light':'dark';apply()});mb.className='mode2';pick.append(mb);
function apply(){
 R.style.setProperty('--h',hue);R.setAttribute('data-m3',mode);put('m3hue',hue);put('m3mode',mode);
 sw.forEach(function(b,i){b.setAttribute('aria-pressed',HUES[i][1]===hue)});
 mb.textContent=mode==='dark'?'Chuyển nền sáng':'Chuyển nền tối';
 var m=D.querySelector('meta[name="theme-color"]');if(m)m.content=mode==='dark'?'hsl('+hue+',25%,8%)':'hsl('+hue+',80%,98%)';
}
function q(s){return D.querySelector(s)}
/* dock điều khiển lại menu #hub có sẵn */
function home(){[].some.call(D.querySelectorAll('#hub .hbtn'),function(b){if(b.textContent==='Quay lại'){b.click();return true}})}
function go(i){home();var t=D.querySelectorAll('#hub .htile');if(t[i])t[i].click();sync()}
var items=[['Trang chủ',function(){home();sync()}],['Tư duy',function(){go(0)}],['Kĩ năng',function(){go(1)}],['Cài đặt',function(){var s=q('#menu [data-a="settings"]');if(s)s.click()}]];
var tabs=items.map(function(it){var b=el('button','',it[0],it[1]);dock.append(b);return b});
function sync(){
 var on=!!q('#menu.on #hub');dock.hidden=fab.hidden=!on;if(!on)pick.hidden=true;
 var h=q('#hub h1'),t=h?h.textContent:'',cur=/tư duy/.test(t)?1:/kĩ năng/.test(t)?2:0;
 tabs.forEach(function(b,i){b.setAttribute('aria-current',i===cur)});
}
D.body.append(dock,fab,pick);apply();sync();setInterval(sync,300);
D.addEventListener('click',function(e){if(!pick.contains(e.target))pick.hidden=true;setTimeout(sync,0)});
D.addEventListener('keydown',function(e){if(e.key==='Escape')pick.hidden=true});
})();
