/* tách từ index.html, dòng 12625 */
(function(){
if(window.__PDN)return;window.__PDN=1;
var $=function(id){return document.getElementById(id)};
function RA(){return window.__RA||null}
var st={pk:'',conf:0};
var pop=document.createElement('div');pop.id='pdnPop';document.body.appendChild(pop);
['keydown','keyup','keypress','touchstart','wheel'].forEach(function(ev){pop.addEventListener(ev,function(e){e.stopPropagation()})});
function ctx(){var r=RA();if(!r)return null;try{return r.ctx()}catch(e){return null}}
/* người này có quyền quản lý đối tượng u không */
function can(c,u){
 var r=RA(),R=c.R,me=r.uid(),adm=r.isAdm();
 if(!u||u===me)return false;
 var host=c.mode==='play'&&R.host&&R.host.u===me;
 if(!host&&!adm)return false;
 if(!adm&&r.isAdmUid(R,u))return false;
 if(c.key==='uno')return u!==(R.host&&R.host.u);
 return !!(R.guest&&R.guest.u===u)}
function attach(box,info){
 var a=null,k;for(k=0;k<box.children.length;k++)if(box.children[k].classList&&box.children[k].classList.contains('pdn'))a=box.children[k];
 var c=ctx();
 if(!c||c.key!==info.key||!can(c,info.u)){if(a)a.remove();return}
 if(!a){a=document.createElement('button');a.type='button';a.className='pdn';a.textContent='\u25BE';
  a.title='Quản lý người chơi';a.setAttribute('aria-label','Quản lý người chơi');
  a.addEventListener('click',function(e){e.stopPropagation();e.preventDefault();toggle(a)});
  box.appendChild(a)}
 a._i=info;a.setAttribute('data-pk',info.key+'|'+info.seat);
 if(st.pk===info.key+'|'+info.seat)a.classList.add('on')}
window.__pdnAttach=attach;
function arrowOf(pk){return document.querySelector('.pdn[data-pk="'+pk+'"]')}
function toggle(a){
 var pk=a.getAttribute('data-pk');
 if(st.pk===pk){closePop();return}
 st.pk=pk;st.conf=0;sig='';refresh(true)}
function closePop(){st.pk='';st.conf=0;sig='';pop.classList.remove('on');
 [].forEach.call(document.querySelectorAll('.pdn.on'),function(x){x.classList.remove('on')})}
function place(a){
 var r=a.getBoundingClientRect(),w=pop.offsetWidth||250,h=pop.offsetHeight||160;
 var left=Math.min(Math.max(8,r.right-w),window.innerWidth-w-8),top=r.bottom+6;
 if(top+h>window.innerHeight-8)top=Math.max(8,r.top-h-6);
 pop.style.left=left+'px';pop.style.top=top+'px'}
function mk(t,cls,text,fn){var e=document.createElement(t);if(cls)e.className=cls;if(text)e.textContent=text;if(fn){e.type='button';e.onclick=fn}return e}
var sig='';
function refresh(force){
 if(!st.pk){pop.classList.remove('on');return}
 var a=arrowOf(st.pk),c=ctx();
 if(!a||!c||!a._i||!can(c,a._i.u)){closePop();return}
 var r=RA(),i=a._i,me=r.uid(),R=c.R;
 var sp=r.spList(R).filter(function(s){return s.u!==me&&s.u!==i.u});
 var s2=[c.key,c.id,i.u,i.name,st.conf,sp.map(function(s){return s.u+s.n}).join(',')].join('|');
 if(s2!==sig||force){
  sig=s2;pop.textContent='';
  pop.appendChild(mk('b','t','\uD83D\uDC64 '+i.name));
  if(!st.conf){
   pop.appendChild(mk('button','red','\u2716 Kick '+i.name,function(){st.conf=1;sig='';refresh(true)}));
  }else{
   pop.appendChild(mk('div','q','Bạn muốn kick '+i.name+' ra khỏi phòng?'));
   var row=mk('div','row2');
   row.appendChild(mk('button','red','Kick',function(){
    var cc=ctx(),aa=arrowOf(st.pk);closePop();
    if(!cc||!aa||!aa._i)return;
    var seat=aa._i.seat;
    Promise.resolve(r.kick(cc,aa._i.u,aa._i.name,(cc.key==='uno'?Number(seat):seat),1)).then(function(){try{r.toast('Đã kick '+aa._i.name)}catch(e){}})}));
   row.appendChild(mk('button','','Hủy',function(){st.conf=0;sig='';refresh(true)}));
   pop.appendChild(row)}
  pop.appendChild(mk('h5','','\uD83D\uDD04 Đổi người chơi'));
  if(!sp.length){
   var d=mk('button','','Chưa có người xem để đổi');d.disabled=true;pop.appendChild(d);
   pop.appendChild(mk('div','hint','Cần có người đang xem phòng này mới đổi được.'))
  }else{
   sp.forEach(function(s){
    pop.appendChild(mk('button','','\u2192 Cho '+s.n+' vào thay '+i.name,function(){
     if(!confirm('Cho '+s.n+' vào thay '+i.name+'?'))return;
     var cc=ctx(),aa=arrowOf(st.pk);closePop();
     if(!cc||!aa||!aa._i)return;
     if(cc.key==='uno')r.unoSeat(cc,s,Number(aa._i.seat));else r.swap(cc,s,'O')}))})}
 }
 pop.classList.add('on');a.classList.add('on');place(a)}
function scan(){
 var c=ctx(),r=RA();
 if(!c||!r){if(st.pk)closePop();
  [].forEach.call(document.querySelectorAll('.pdn'),function(x){x.remove()});return}
 ['cvBarT','cvBarB'].forEach(function(id){
  var bar=$(id);if(!bar)return;
  var seat=bar.getAttribute('data-seat'),u=bar.getAttribute('data-u'),shown=bar.style.display!=='none';
  var pn=bar.querySelector('.pn');
  if(shown&&c.key==='chess'&&seat==='O'&&u)attach(bar,{key:'chess',seat:'O',u:u,name:pn?pn.textContent:'?'});
  else{var o=bar.querySelector('.pdn');if(o)o.remove()}});
 var w=document.querySelector('#tdAv .tdavw[data-seat="O"]');
 if(w){if(c.key==='caro'&&c.R.guest&&c.R.guest.u)attach(w,{key:'caro',seat:'O',u:c.R.guest.u,name:c.R.guest.n||'?'});
  else{var o2=w.querySelector('.pdn');if(o2)o2.remove()}}
 refresh(false)}
setInterval(scan,600);
document.addEventListener('pointerdown',function(e){
 if(!st.pk)return;var t=e.target;
 if(pop.contains(t)||(t.closest&&t.closest('.pdn')))return;closePop()},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&st.pk)closePop()},true);
window.addEventListener('resize',function(){if(st.pk)refresh(true)});
})();
