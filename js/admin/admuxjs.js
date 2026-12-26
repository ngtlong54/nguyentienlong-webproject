/* tách từ index.html, dòng 12086 */
(function(){
'use strict';
if(window.__ADMUX)return;window.__ADMUX=1;

var TABS=['pl','rooms','mode','snd','gbg','cfg'];
var L2K={'Người chơi':'pl','Phòng online':'rooms','Chế độ':'mode','Âm thanh':'snd','Nền game':'gbg','Khác':'cfg'};
function tabKey(b){return L2K[b.textContent.trim()]||''}
var ICON={pl:'👥',rooms:'🚪',mode:'🎮',snd:'🔊',gbg:'🖼️',cfg:'⚙️'};
var FIRST={mode:'🧩 Thông tin chế độ',snd:'🎚 Phạm vi & chung',gbg:'🖼 Nền game',cfg:'🚫 Từ cấm khi đặt tên'};
var TIC={'Tài khoản đang chơi':'👤 '};
var shut={},Q='',lastTab='',skip=0;
try{shut=JSON.parse(localStorage.getItem('admUxShut')||'{}')||{}}catch(e){shut={}}
function saveShut(){try{localStorage.setItem('admUxShut',JSON.stringify(shut))}catch(e){}}

function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function isT(n,t){return !!n&&n.nodeType===1&&n.tagName===t}
function hasC(n,c){return !!n&&n.nodeType===1&&n.classList.contains(c)}
function norm(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d')}
function mark(e){e.setAttribute('data-ad-item','');return e}
function stopKeys(i){['keydown','keyup','keypress'].forEach(function(k){i.addEventListener(k,function(e){e.stopPropagation()})})}

/* ---------- tìm kiếm ---------- */
function itemText(it){
  var p=[];
  [].forEach.call(it.querySelectorAll('label,h4,.ad-st,.ad-uid,.hp,input,textarea'),function(n){
    if(n.tagName==='INPUT'||n.tagName==='TEXTAREA'){if(n.type!=='checkbox'&&n.type!=='file')p.push(n.value)}
    else p.push(n.textContent);
  });
  return norm(p.join(' '));
}
function applyFilter(root){
  var q=norm(Q.trim()),cards=root.querySelectorAll('.ad-card'),shown=0;
  root.classList.toggle('ad-filtering',!!q);
  [].forEach.call(cards,function(c){
    var items=c.querySelectorAll('[data-ad-item]'),tm=!q||c._ttl.indexOf(q)>=0,vis=0;
    [].forEach.call(items,function(it){var ok=tm||itemText(it).indexOf(q)>=0;it.hidden=!ok;if(ok)vis++});
    c.hidden=!!q&&!tm&&vis===0;
    if(!c.hidden)shown++;
  });
  var em=root.querySelector('.ad-empty');
  if(em)em.hidden=!(q&&shown===0);
}

/* ---------- thẻ ---------- */
function setShut(c,s){c.classList.toggle('shut',!!s);c._hd.setAttribute('aria-expanded',s?'false':'true')}

function addInfo(f){
  var lb=f.querySelector('label');if(!lb)return;
  var b=el('button','ad-i','ⓘ');b.type='button';b.title='Xem mô tả';
  b.onclick=function(e){e.preventDefault();f.classList.toggle('show-hp')};
  lb.after(b);
}

function fieldize(nodes,bd){
  var i=0,n,k;
  while(i<nodes.length){
    n=nodes[i];
    /* cụm nút */
    if(isT(n,'BUTTON')&&hasC(n,'btn')){
      var row=el('div','ad-btnrow');
      while(i<nodes.length&&isT(nodes[i],'BUTTON')&&hasC(nodes[i],'btn')){row.append(nodes[i]);i++}
      bd.append(row);continue;
    }
    /* texture: dòng tiêu đề + dòng chọn file */
    if(hasC(n,'texr')&&hasC(nodes[i+1],'rw')){
      k=mark(el('div','ad-tex'));k.append(n,nodes[i+1]);bd.append(k);i+=2;continue;
    }
    /* âm thanh: nhãn + 3 dòng điều khiển */
    if(hasC(n,'rw')&&n.children.length===1&&isT(n.children[0],'LABEL')&&
       hasC(nodes[i+1],'rw')&&hasC(nodes[i+2],'rw')&&hasC(nodes[i+3],'rw')){
      k=mark(el('div','ad-snd'));
      k.append(el('div','ad-st',n.children[0].textContent),nodes[i+1],nodes[i+2],nodes[i+3]);
      bd.append(k);i+=4;continue;
    }
    /* nhãn + 1 ô điều khiển */
    if(hasC(n,'rw')&&n.children.length===2&&isT(n.children[0],'LABEL')&&
       /^(INPUT|SELECT|TEXTAREA)$/.test(n.children[1].tagName)){
      k=mark(el('div','ad-field'));
      var ctl=n.children[1];
      if(ctl.type==='checkbox')k.classList.add('tg');else if(ctl.type==='file')k.classList.add('fl');
      k.append(n);i++;
      if(isT(nodes[i],'P')&&hasC(nodes[i],'hp')){k.append(nodes[i]);i++;addInfo(k)}
      bd.append(k);continue;
    }
    /* h4 + dòng chọn (tab Nền game) */
    if(isT(n,'H4')&&hasC(nodes[i+1],'rw')){
      k=mark(el('div','ad-field stack'));k.append(n,nodes[i+1]);i+=2;
      if(isT(nodes[i],'P')&&hasC(nodes[i],'hp')){k.append(nodes[i]);i++}
      bd.append(k);continue;
    }
    bd.append(n);i++;
  }
}

function mkCard(tk,title,nodes){
  var c=el('section','ad-card'),hd=el('button','ad-hd'),bd=el('div','ad-bd');
  hd.type='button';
  var cn=el('span','ad-cn','');
  hd.append(el('span','ad-ct',title),cn,el('span','ad-cv','▾'));
  c.append(hd,bd);
  var helps=[],body=[];
  nodes.forEach(function(n){
    if(isT(n,'P')&&!n.className&&!n.getAttribute('style')&&n.textContent.length>120)helps.push(n);
    else body.push(n);
  });
  if(helps.length){
    var d=el('details','ad-help');d.append(el('summary','','ℹ️ Hướng dẫn'));
    helps.forEach(function(p){d.append(p)});bd.append(d);
  }
  fieldize(body,bd);
  var cnt=bd.querySelectorAll('[data-ad-item]').length;
  if(cnt>1)cn.textContent=String(cnt);
  c._hd=hd;c._key=tk+'|'+title;c._ttl=norm(title);
  hd.onclick=function(){var s=!c.classList.contains('shut');setShut(c,s);shut[c._key]=s;saveShut()};
  return c;
}

/* ---------- tab Người chơi ---------- */
function splitPlayers(rest){
  var users=[],intro=[],cur=null,i=0,n;
  while(i<rest.length){
    n=rest[i];
    if(hasC(n,'rw')&&n.children[0]&&isT(n.children[0],'INPUT')&&isT(rest[i+1],'P')&&/^ID: /.test(rest[i+1].textContent)){
      cur=mark(el('div','ad-user'));
      n.classList.add('ad-urow');rest[i+1].classList.add('ad-uid');
      cur.append(n,rest[i+1]);
      if(/\(thiết bị này\)/.test(rest[i+1].textContent))cur.classList.add('me');
      users.push(cur);i+=2;continue;
    }
    if(cur){n.classList.add('ad-score');cur.append(n)}else intro.push(n);
    i++;
  }
  return {users:users,intro:intro};
}

/* ---------- dựng lại toàn bộ ---------- */
function build(B,kids){
  var root=el('div','ad-root'),first=kids[0];

  /* màn đăng nhập */
  if(!hasC(first,'tabs')){
    root.className+=' ad-login';
    var lc=el('div','ad-logincard');
    kids.forEach(function(n){lc.append(n)});
    root.append(el('div','ad-lockic','🔐'),lc);
    B.replaceChildren(root);return;
  }

  var tabBtns=[].slice.call(first.children),ai=0;
  tabBtns.forEach(function(b,i){if(b.style.outline)ai=i});
  var tk=tabKey(tabBtns[ai])||'pl';
  var rest=kids.slice(1),onl=null,sub=null,pick=null,acts=[];

  if(lastTab!==tk){
    lastTab=tk;Q='';
    var ad=document.getElementById('admin');if(ad)ad.scrollTop=0;
  }

  if(hasC(rest[0],'onlbtn'))onl=rest.shift();
  if(hasC(rest[0],'tabs'))sub=rest.shift();

  /* nút đăng xuất gốc (tab Khác) → chuyển lên thanh trên */
  rest=rest.filter(function(n){return !(isT(n,'BUTTON')&&/^Đăng xuất/.test(n.textContent))});

  /* nút hành động cuối tab → thanh lưu dính đáy */
  while(rest.length&&isT(rest[rest.length-1],'BUTTON')&&hasC(rest[rest.length-1],'btn'))acts.unshift(rest.pop());

  /* ô chọn chế độ / phạm vi → thanh công cụ */
  if(tk==='mode'||tk==='snd'){
    for(var i=0;i<rest.length&&i<8;i++){
      if(isT(rest[i],'SELECT')){pick=rest.splice(i,1)[0];break}
    }
  }

  /* nút "Ẩn / hiện mô tả" → bật/tắt mô tả tất cả các trường */
  rest.forEach(function(n){
    if(isT(n,'BUTTON')&&/^Ẩn \/ hiện mô tả/.test(n.textContent)){
      n.textContent='💡 Hiện / ẩn mô tả tất cả';
      n.onclick=function(){root.classList.toggle('ad-allhp')};
    }
  });

  /* chia thẻ */
  var cards=[];
  if(tk==='pl'){
    var sp=splitPlayers(rest);
    cards.push({title:'👥 Danh sách người chơi',nodes:sp.intro.concat(sp.users)});
  }else{
    var cur=null,intro=[];
    rest.forEach(function(n){
      var isH=isT(n,'H3')&&hasC(n,'gh'),isP=isT(n,'P')&&/^📣/.test(n.textContent);
      if(isH||isP){cur={title:(TIC[n.textContent.trim()]||'')+n.textContent.trim(),nodes:[]};cards.push(cur);return}
      (cur?cur.nodes:intro).push(n);
    });
    if(intro.length)cards.unshift({title:FIRST[tk]||'Chung',nodes:intro});
    else if(tk==='mode'&&cards.length)cards[0].title='🧩 '+cards[0].title;
  }
  var cardEls=cards.filter(function(c){return c.nodes.length}).map(function(c){return mkCard(tk,c.title,c.nodes)});

  /* mặc định: nhiều thẻ → chỉ mở thẻ đầu */
  var many=cardEls.length>3;
  cardEls.forEach(function(c,idx){
    var s=(c._key in shut)?!!shut[c._key]:(many&&idx>0);
    setShut(c,s);
  });

  /* thanh trên */
  var top=el('div','ad-top');
  first.className='ad-seg';
  tabBtns.forEach(function(b,i){
    var k=tabKey(b),t=b.textContent.replace(/^[^\p{L}\p{N}]+/u,'');
    b.style.outline='';b.classList.toggle('on',i===ai);
    b.textContent='';b.append(el('span','ad-ti',ICON[k]||''),el('span','ad-tl',t));
  });
  top.append(first);
  var bar=el('div','ad-bar');
  var rl=window.__role?window.__role():'';
  if(rl)bar.append(el('span','ad-role',rl==='mod'?'👷 MOD':'👑 Admin'));
  if(onl)bar.append(onl);
  var lo=el('button','ad-out','⎋ Đăng xuất');lo.type='button';
  lo.onclick=function(){
    if(!confirm('Đăng xuất admin?'))return;
    if(window.__admOut)window.__admOut();
    if(tabBtns[0])tabBtns[0].click();
  };
  bar.append(lo);top.append(bar);
  root.append(top);

  /* công cụ */
  var tools=el('div','ad-tools');
  if(sub){
    sub.className='ad-seg ad-sub';
    [].forEach.call(sub.children,function(b){if(b.style.outline){b.style.outline='';b.classList.add('on')}});
    tools.append(sub);
  }
  if(pick){pick.classList.add('ad-pick');tools.append(pick)}
  if(tk!=='cfg'&&tk!=='gbg'&&cardEls.length){
    var q=el('input','in ad-q');q.type='search';q.value=Q;q.autocomplete='off';
    q.placeholder='🔎 Tìm '+(tk==='pl'?'người chơi (tên / ID)…':tk==='rooms'?'phòng (số / tên)…':tk==='snd'?'âm thanh…':'thông số…');
    stopKeys(q);
    q.oninput=function(){Q=q.value;applyFilter(root)};
    var tg=el('button','sm ad-all','⇕ Thu/Mở');tg.type='button';tg.title='Thu gọn / mở tất cả các nhóm';
    tg.onclick=function(){
      var any=cardEls.some(function(c){return !c.classList.contains('shut')});
      cardEls.forEach(function(c){setShut(c,any);shut[c._key]=any});saveShut();
    };
    var qr=el('div','ad-qrow');qr.append(q);
    if(cardEls.length>1)qr.append(tg);
    tools.append(qr);
  }
  if(tools.children.length)root.append(tools);

  cardEls.forEach(function(c){root.append(c)});
  root.append(Object.assign(el('div','ad-empty','Không tìm thấy mục nào.'),{hidden:true}));

  /* thanh lưu dính đáy */
  if(acts.length){
    var ab=el('div','ad-actions');
    acts.sort(function(a,b){return (hasC(b,'good')?1:0)-(hasC(a,'good')?1:0)});
    acts.forEach(function(b,i){
      var full=b.textContent;
      if(full.length>22){b.title=full;b.textContent=full.replace(/\s*\(.*$/,'')}
      if(i===0&&hasC(b,'good'))b.classList.add('ad-primary');
      if(/^(Xóa|Khôi phục)/.test(b.textContent))b.classList.add('danger');
      ab.append(b);
    });
    root.append(ab);
  }

  /* nút "Xóa" → màu cảnh báo */
  [].forEach.call(root.querySelectorAll('button.sm'),function(b){
    if(/^Xóa/.test(b.textContent))b.classList.add('danger');
  });

  B.replaceChildren(root);
  applyFilter(root);
}

function organize(){
  var B=document.getElementById('admBody');if(!B)return;
  var kids=[].slice.call(B.children);
  if(!kids.length)return;
  if(kids.length===1&&hasC(kids[0],'ad-root'))return;
  if(kids.length===1&&hasC(kids[0],'ad-login'))return;
  try{build(B,kids)}
  catch(err){
    console.error('[admUx] lỗi, trả về giao diện gốc:',err);
    skip=1;B.replaceChildren.apply(B,kids);
  }
}

function boot(){
  var B=document.getElementById('admBody');
  if(!B){setTimeout(boot,300);return}
  new MutationObserver(function(){
    if(skip){skip=0;return}
    organize();
  }).observe(B,{childList:true});
  organize();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
