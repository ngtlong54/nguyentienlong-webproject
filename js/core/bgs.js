/* tách từ index.html, dòng 41 */
/* ver.52: __BGS() = true khi "Nền game" KHÔNG ở chế độ Động (Tĩnh / Tắt) hoặc đang bật Siêu mượt.
   Các hiệu ứng nền chạy theo thời gian trong game / trận đấu đều kiểm tra hàm này. */
window.__BGS=function(){
 try{
  if(window.__ULTRA)return true;
  var G=window.__GFX,b=G&&G.bg;
  if(typeof b!=='string'||!b)b=document.documentElement.getAttribute('data-gfx-bg');
  if(typeof b==='string'&&b&&b!=='anim'&&b!=='on')return true;
  return !!(window.__bgIsStatic&&window.__bgIsStatic());
 }catch(e){return !!window.__ULTRA}
};
