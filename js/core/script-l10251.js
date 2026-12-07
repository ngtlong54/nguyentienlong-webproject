/* tách từ index.html, dòng 10251 */
(function(){
var hb=document.getElementById('caroHelp'),tabs=document.getElementById('chTabs'),xq=document.getElementById('chxq');
if(!hb||!tabs||!xq)return;
var tb=document.createElement('button');tb.type='button';tb.setAttribute('data-t','uno');tb.textContent='UNO';tabs.appendChild(tb);
xq.insertAdjacentHTML('afterend',
'<div class="chsec" id="chuno">'+
'<div class="chc"><b>Mục tiêu &amp; luật</b><ul>'+
'<li>Mỗi người được chia <b>7 lá</b>. Đánh hết bài trên tay sớm nhất để thắng; người về đích sau xếp hạng tiếp theo.</li>'+
'<li>Lá đánh ra phải <b>cùng màu, cùng số hoặc cùng ký hiệu</b> với lá trên cùng. Lá đen luôn đánh được.</li>'+
'<li>Không có lá hợp lệ thì bấm vào chồng <b>Bốc</b>. Nếu lá vừa bốc đánh được, bạn đánh nó hoặc <b>Bỏ lượt</b>.</li></ul></div>'+
'<div class="chc"><b>Lá đặc biệt</b><ul>'+
'<li><b>⊘ Cấm lượt</b>: người kế tiếp mất lượt.</li>'+
'<li><b>⇄ Đảo chiều</b>: đổi chiều vòng chơi (2 người thì được đánh tiếp).</li>'+
'<li><b>+2</b>: người kế tiếp bốc 2 lá và mất lượt.</li>'+
'<li><b>✦ Đổi màu</b>: chọn màu bất kỳ cho lượt sau.</li>'+
'<li><b>+4 Đổi màu</b>: chọn màu, người kế tiếp bốc 4 lá và mất lượt.</li></ul></div>'+
'<div class="chc"><b>Hô UNO</b><p>Khi ai đó còn đúng 1 lá, nút <b>UNO!</b> đỏ hiện giữa màn hình. Bấm trước mọi người: nếu là chính bạn thì an toàn, nếu bấm cho người khác thì họ bị phạt bốc 2 lá.</p></div>'+
'<div class="chc"><b>Cách chơi</b><ul>'+
'<li>Chạm lá sáng (nổi lên) để đánh; lá tối là không đánh được. Có thanh thời gian mỗi lượt, hết giờ sẽ tự bốc bài.</li>'+
'<li><b>Với Bot</b>: chọn 1–9 Bot. <b>Online</b>: 2–10 người, tạo phòng (ID 6 số, mật khẩu tùy chọn) hoặc vào bằng ID; chủ phòng có thể thêm Bot, đổi thời gian lượt và bấm Bắt đầu. Có chat phòng và chế độ xem.</li>'+
'<li>Thoát giữa ván online thì Bot đánh thay bạn; chủ phòng thoát sẽ kết thúc ván.</li></ul></div></div>');
var sec=document.getElementById('chuno');
hb.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('#chTabs button');if(t)sec.classList.toggle('on',t.getAttribute('data-t')==='uno')});
new MutationObserver(function(){if(!hb.classList.contains('on'))sec.classList.remove('on')}).observe(hb,{attributes:true,attributeFilter:['class']});
})();
