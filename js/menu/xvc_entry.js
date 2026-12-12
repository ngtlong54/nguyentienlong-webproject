(function(){
  function add(){
    var h=document.getElementById('hub');
    if(!h||document.getElementById('xvcLink'))return;
    var a=document.createElement('a');a.id='xvcLink';a.href='covuatuong/';a.className='btn';
    a.textContent='♟ Cờ Tướng vs Cờ Vua';
    a.style.cssText='display:block;margin:10px 0;text-decoration:none;text-align:center';
    h.appendChild(a);
  }
  new MutationObserver(add).observe(document.getElementById('menu')||document.body,{childList:true,subtree:true});
  add();
})();
