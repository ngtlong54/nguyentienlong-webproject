/* SKYHOP-UNIQUE-UID-v3
   Mỗi TAB / cửa sổ đang mở cùng lúc phải có ID người chơi riêng. Nếu hai tab dùng chung
   localStorage.skyhop_uid thì người vào phòng bị coi là CHỦ PHÒNG (cùng uid) và cả hai kẹt
   nút Sẵn sàng / Bắt đầu.
   - Tab đầu tiên giữ ID gốc (localStorage.skyhop_uid) => tên, bảng xếp hạng, "vào lại phòng" không đổi.
   - Tab mở thêm khi tab khác còn sống => ID riêng, lưu trong sessionStorage (sống tới khi đóng tab).
   - "Còn sống" được xác định bằng Web Locks (chính xác cả khi tab nền bị trình duyệt làm chậm / đóng băng)
     + dấu claim trong localStorage (nhanh, và là dự phòng khi trang không có Web Locks, vd http thường).
   - Nhân đôi tab (Duplicate) cũng được xử lý: bản mở sau tự đổi sang ID riêng.
   Debug: window.__SKUID  ->  {uid, own, tab, doc} */
(function(){
try{
  var K='skyhop_uid', CL='skyhop_uid_claim', OWN='skyhop_uid_tab', TAB='skyhop_tab_id', LK='skuid|', BASE='*base*';
  var P=Storage.prototype, G=P.getItem, S=P.setItem, R=P.removeItem;
  var LS=window.localStorage, SS=window.sessionStorage;
  /* NOBORROW-v1: tính năng "dùng tài khoản người khác" đã bị gỡ. Máy nào còn kẹt ở tài khoản mượn
     (skyhop_uid_orig) thì trả về ID + tên gốc NGAY, trước khi bất kỳ script nào đọc ID. */
  try{
    var ou=G.call(LS,'skyhop_uid_orig');
    if(ou){
      S.call(LS,K,ou);
      var onm=G.call(LS,'skyhop_name_orig');if(onm)S.call(LS,'skyhop_name',onm);
      R.call(LS,'skyhop_uid_orig');R.call(LS,'skyhop_name_orig');
    }
  }catch(e){}
  var LM=(window.navigator&&navigator.locks&&navigator.locks.request&&navigator.locks.query)?navigator.locks:null;
  var T0=Date.now();
  function rnd(){return 'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,8)}
  var DOC='d'+T0.toString(36)+Math.random().toString(36).slice(2,6);

  var tab='';try{tab=G.call(SS,TAB)||''}catch(e){}
  if(!tab){tab='t'+T0.toString(36)+Math.random().toString(36).slice(2,8);try{S.call(SS,TAB,tab)}catch(e){}}
  var own='';try{own=G.call(SS,OWN)||''}catch(e){}
  var stale='';      /* uid gốc đã lỡ trả cho script khác trước khi tab này đổi sang ID riêng */

  /* ---------- dấu claim trong localStorage ---------- */
  function claimRead(){try{return JSON.parse(G.call(LS,CL)||'null')}catch(e){return null}}
  function claimFresh(c){
    if(!c||typeof c.t!=='number')return false;
    var age=Date.now()-c.t;
    return age<(c.h?40000:5000);        /* tab nền bị làm chậm timer => cho cửa sổ rộng hơn */
  }
  var gone=false;      /* đã rời trang: Chrome bắn pagehide RỒI mới visibilitychange(hidden) -> không ghi claim nữa */
  function claimWrite(){if(gone)return;try{S.call(LS,CL,JSON.stringify({tab:tab,doc:DOC,t:Date.now(),h:document.hidden?1:0}))}catch(e){}}
  var timer=0;
  function beatOn(){claimWrite();if(!timer)timer=setInterval(function(){if(!own)claimWrite()},1500)}
  function claimClear(){var c=claimRead();if(c&&c.doc===DOC){try{R.call(LS,CL)}catch(e){}}}

  /* ---------- quyết định đồng bộ lúc tải trang ---------- */
  if(!own){
    var c0=claimRead();
    if(c0&&c0.doc!==DOC&&c0.tab!==tab&&claimFresh(c0)){
      own=rnd();try{S.call(SS,OWN,own)}catch(e){}   /* có tab khác đang giữ ID gốc */
    }else{
      try{if(!G.call(LS,K))S.call(LS,K,rnd())}catch(e){}        /* tạo sẵn ID gốc để mọi nơi dùng chung 1 giá trị */
      beatOn();
    }
  }

  /* ---------- Web Locks: mỗi trang giữ 1 khoá suốt đời, tên = uid đang dùng ---------- */
  var rel=null,myLock='';
  function hold(){
    if(!LM)return;
    var name=LK+(own||BASE)+'|'+tab+'|'+DOC+'|'+T0,r,p=new Promise(function(res){r=res});
    var prev=rel;rel=r;myLock=name;
    try{LM.request(name,function(){return p}).catch(function(){})}catch(e){}
    if(prev)prev();
  }
  function useOwn(v){
    stale=own?stale:cur();own=v;
    try{S.call(SS,OWN,own)}catch(e){}
    claimClear();hold();
    try{window.dispatchEvent(new Event('skuid-changed'))}catch(e){}
  }
  function cur(){if(own)return own;try{return G.call(LS,K)||''}catch(e){return ''}}

  function verify(second){
    if(!LM)return;
    var mine=myLock;if(!mine)return;
    LM.query().then(function(q){
      if(mine!==myLock)return;
      var held=(q&&q.held)||[],key=own||BASE,rivals=[];
      held.forEach(function(h){
        var n=(h&&h.name)||'';
        if(n.indexOf(LK)!==0||n===mine)return;
        var a=n.split('|');if(a.length<5||a[3]===DOC)return;
        if(a[1]!==key)return;
        var s=+a[4]||0;
        if(s<T0||(s===T0&&a[3]<DOC))rivals.push(a[2]);      /* trang cũ hơn thắng */
      });
      if(rivals.length){
        if(rivals.some(function(t){return t!==tab})){useOwn(rnd());return}   /* tab khác đang dùng cùng ID */
        /* cùng tab id: đang chuyển trang (khoá cũ sắp nhả) hoặc là tab nhân đôi => kiểm tra lại */
        if(second){useOwn(rnd())}else{setTimeout(function(){verify(true)},1500)}
        return;
      }
    }).catch(function(){});
  }

  hold();
  /* kiểm tra vài lần lúc mới tải (xử lý hai tab mở cùng lúc) và mỗi khi tab được xem lại */
  [30,900,2600].forEach(function(ms){setTimeout(function(){verify(false)},ms)});
  document.addEventListener('visibilitychange',function(){
    if(!own)claimWrite();
    if(!document.hidden)verify(false);
  });
  addEventListener('pageshow',function(){gone=false;if(!own)beatOn();verify(false)});
  addEventListener('pagehide',function(){gone=true;claimClear()});

  /* ---------- localStorage.skyhop_uid trả về ID riêng của tab ---------- */
  P.getItem=function(k){
    if(own&&k===K&&this===LS)return own;
    return G.apply(this,arguments);
  };
  P.setItem=function(k,v){
    if(own&&k===K&&this===LS){
      v=String(v);
      if(v===stale||v===own)return;           /* script cũ ghi lại ID gốc đã đọc trước khi đổi => bỏ qua */
      own=v;try{S.call(SS,OWN,own)}catch(e){}hold();return;
    }
    return S.apply(this,arguments);
  };
  P.removeItem=function(k){
    if(own&&k===K&&this===LS){own='';try{R.call(SS,OWN)}catch(e){}hold();return}
    return R.apply(this,arguments);
  };
  try{Object.defineProperty(window,'__SKUID',{configurable:true,get:function(){return {uid:cur(),own:!!own,tab:tab,doc:DOC,locks:!!LM}}})}catch(e){}
}catch(e){}
})();
