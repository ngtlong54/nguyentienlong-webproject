/* lagfix.js - tối ưu hiệu năng & chống nháy (không đổi logic game) */
(function(){
  if (window.__lagfix) return; window.__lagfix = 1;

  /* 1) Gán canvas.width/height cùng giá trị sẽ XOÁ canvas -> chớp xám.
        Bỏ qua khi giá trị không đổi. */
  try{
    var P = HTMLCanvasElement.prototype;
    ['width','height'].forEach(function(k){
      var d = Object.getOwnPropertyDescriptor(P,k);
      if(!d||!d.set||!d.configurable) return;
      Object.defineProperty(P,k,{
        configurable:true, enumerable:d.enumerable,
        get:d.get,
        set:function(v){ if(Number(v)===d.get.call(this)) return; d.set.call(this,v); }
      });
    });
  }catch(e){}

  /* 2) Gộp các sự kiện resize/scroll dồn dập về tối đa 1 lần / khung hình */
  (function(){
    var orig = window.addEventListener, W = window;
    var wrap = function(type, fn, opt){
      if (typeof fn !== 'function' || (type!=='resize' && type!=='orientationchange')) return orig.call(W,type,fn,opt);
      var q=0, last;
      var w=function(ev){ last=ev; if(q) return; q=requestAnimationFrame(function(){q=0; fn.call(W,last);}); };
      fn.__lf = w; return orig.call(W,type,w,opt);
    };
    W.addEventListener = wrap;
    var rm = W.removeEventListener;
    W.removeEventListener = function(t,f,o){ return rm.call(W,t,(f&&f.__lf)||f,o); };
  })();

  /* 3) Listener cảm ứng/cuộn: đánh dấu passive để không chặn luồng cuộn/chạm */
  (function(){
    var T = EventTarget.prototype, orig = T.addEventListener;
    var PASSIVE = {touchstart:1,touchmove:1,wheel:1,mousewheel:1};
    T.addEventListener = function(type, fn, opt){
      if (PASSIVE[type]) {
        if (opt === undefined || opt === false) opt = {passive:true};
        else if (opt && typeof opt==='object' && opt.passive===undefined) opt = Object.assign({}, opt, {passive:true});
      }
      return orig.call(this,type,fn,opt);
    };
  })();

  /* 4) Chạm bàn cờ: bỏ delay 300ms và chặn menu giữ / chọn text gây nháy */
  function harden(){
    ['cvCv','ogCv','spCv','crCv'].forEach(function(id){
      var c=document.getElementById(id); if(!c||c.__lf) return; c.__lf=1;
      c.style.touchAction='manipulation';
      c.addEventListener('contextmenu',function(e){e.preventDefault();});
      c.addEventListener('selectstart',function(e){e.preventDefault();});
      c.addEventListener('dragstart',function(e){e.preventDefault();});
    });
    /* Bàn UNO / cờ tướng nếu tạo canvas động */
    document.querySelectorAll('canvas').forEach(function(c){
      if(c.__lf) return; c.__lf=1; c.style.touchAction='manipulation';
      c.addEventListener('contextmenu',function(e){e.preventDefault();});
    });
  }
  harden();
  var t; new MutationObserver(function(){ clearTimeout(t); t=setTimeout(harden,200); })
    .observe(document.documentElement,{childList:true,subtree:true});

  /* 5) Tab ẩn: dừng vòng lặp vẽ nền thừa để đỡ tốn CPU (hiệu ứng vẫn chạy khi đang xem) */
  var raf = window.requestAnimationFrame;
  window.requestAnimationFrame = function(cb){
    if (document.hidden) return setTimeout(function(){ raf.call(window,cb); },250);
    return raf.call(window,cb);
  };
})();
