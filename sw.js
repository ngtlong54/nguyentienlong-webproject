/* Sky NoHope - service worker
   Đổi VERSION mỗi lần cập nhật game để máy người chơi tải bản mới. */
const VERSION = 'v33';
const CACHE = 'sky-nohope-' + VERSION;


/* Gắn COOP/COEP để trang được "cô lập" (cross-origin isolated) => dùng được SharedArrayBuffer
   cho Fairy-Stockfish đa luồng. Chỉ áp dụng cho file cùng domain (request ngoài vốn đã bỏ qua). */
function coiWrap(res) {
  try {
    if (!res || res.status === 0 || res.type === 'opaque' || res.type === 'opaqueredirect') return res;
    const h = new Headers(res.headers);
    h.set('Cross-Origin-Embedder-Policy', 'credentialless');
    h.set('Cross-Origin-Opener-Policy', 'same-origin');
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
  } catch (err) { return res; }
}
const CORE = [
  './jump/',
  './sky/',
  './deep/',
  './caro/',
  './gomoku/',
  './covua/',
  './cotuong/',
  './uno/',
  /*SPLIT:files*/
  './css/core/core.css?v=32',
  './css/core/core-2.css?v=32',
  './css/core/core-3.css?v=32',
  './js/core/fitw.js?v=32',
  './css/theme/skthemefixcss.css?v=32',
  './js/theme/skuithemeearly.js?v=32',
  './css/theme/skfxcss.css?v=32',
  './js/theme/skfxearly.js?v=32',
  './css/theme/gfxcss.css?v=32',
  './js/theme/gfxcore.js?v=32',
  './css/theme/skultracss.css?v=32',
  './js/theme/skultracore.js?v=32',
  './js/core/dprcap.js?v=32',
  './css/core/core-4.css?v=32',
  './js/menu/iconfix.js?v=32',
  './js/core/script-l3116.js?v=32',
  './js/core/script-l3125.js?v=32',
  './js/core/script-l3145.js?v=32',
  './js/core/script-l3150.js?v=32',
  './css/core/core-5.css?v=32',
  './js/caro/caro.js?v=32',
  './css/core/core-6.css?v=32',
  './js/caro/caro_tabs.js?v=32',
  './css/core/core-7.css?v=32',
  './js/caro/caro_online.js?v=32',
  './css/core/core-8.css?v=32',
  './js/core/logo_text.js?v=32',
  './css/core/core-9.css?v=32',
  './js/caro/caro_thinkui.js?v=32',
  './js/caro/caro_ready.js?v=32',
  './css/core/core-10.css?v=32',
  './js/caro/caro_spec.js?v=32',
  './css/theme/luxecss.css?v=32',
  './js/think/think_audio.js?v=32',
  './css/theme/ver10css.css?v=32',
  './css/td/tdroomcss.css?v=32',
  './js/online/chatfx.js?v=32',
  './js/td/td_room.js?v=32',
  './css/chess/chesscss.css?v=32',
  './js/chess/chessengine.js?v=32',
  './js/chess/chessadminengine.js?v=32',
  './js/xiangqi/xqengine.js?v=32',
  './js/chess/chessui.js?v=32',
  './css/chess/chesscomcss.css?v=32',
  './js/levi/levimode.js?v=32',
  './css/menu/avbarcss.css?v=32',
  './js/menu/avbarjs.js?v=32',
  './js/menu/nameavatarjs.js?v=32',
  './css/core/core-11.css?v=32',
  './js/online/onlineoffjs.js?v=32',
  './css/chess/pskcss.css?v=32',
  './js/chess/pieceskin.js?v=32',
  './css/theme/uirefreshcss.css?v=32',
  './js/online/roomadmin.js?v=32',
  './js/uno/unogame.js?v=lag1',
  './js/online/spectimejs.js?v=32',
  './css/core/core-12.css?v=32',
  './js/online/roomboard.js?v=32',
  './css/core/core-13.css?v=32',
  './css/background/gamebgcss.css?v=32',
  './css/theme/perfcss.css?v=32',
  './css/menu/hubcss.css?v=32',
  './js/menu/hub.js?v=32',
  './css/theme/themecss.css?v=32',
  './js/theme/theme.js?v=32',
  './css/menu/slidecss.css?v=32',
  './js/menu/slide.js?v=32',
  './js/online/roomrejoinkick.js?v=32',
  './js/background/animbg.js?v=32',
  './css/menu/pmcss.css?v=32',
  './css/menu/updbtncss.css?v=32',
  './js/menu/updbtn.js?v=32',
  './css/menu/updnowcss.css?v=32',
  './js/menu/updnow.js?v=32',
  './js/core/script-l10086.js?v=32',
  './js/uno/unohelp.js?v=32',
  './js/background/bgpick.js?v=32',
  './css/theme/helpsamecss.css?v=32',
  './css/background/mbgcss.css?v=32',
  './js/background/mybg.js?v=32',
  './js/chess/stockfish.js?v=32',
  './js/xiangqi/xqstockfish.js?v=32',
  './css/chess/sflevelscss.css?v=32',
  './js/chess/sflevels.js?v=32',
  './css/admin/admuxcss.css?v=32',
  './js/admin/admuxjs.js?v=32',
  './css/menu/fbchipcss.css?v=32',
  './js/menu/fbchipjs.js?v=32',
  './js/core/script-l12403.js?v=32',
  './css/online/fixonlinev1.css?v=32',
  './js/core/unokick.js?v=32',
  './js/core/ismod.js?v=32',
  './css/menu/iconfixallv1.css?v=32',
  './js/core/iconall.js?v=32',
  './css/menu/publicbgmcss.css?v=32',
  './css/theme/skcss.css?v=32',
  './js/theme/skthemelockjs.js?v=32',
  './js/menu/pdnmenujs.js?v=32',
  './js/online/specchatjs.js?v=32',
  './css/admin/admfloatcss.css?v=32',
  './js/admin/admfloatjs.js?v=32',
  './css/admin/ingadmfloatcss.css?v=32',
  './js/admin/ingadmfloatjs.js?v=32',
  './css/admin/admdockcss.css?v=32',
  './js/admin/admdockjs.js?v=32',
  './css/menu/fixinstallcss.css?v=32',
  './js/menu/fixinstallhub.js?v=32',
  './js/theme/skthemefixjs.js?v=32',
  './js/theme/skfxjs.js?v=32',
  './js/uno/gfxui.js?v=32',
  './js/uno/unohelpextra.js?v=32',
  './js/theme/skultraui.js?v=32',
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './thumbnail.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) =>
      // thiếu file nào cũng không làm hỏng việc cài đặt
      Promise.all(CORE.map((u) => c.add(u).catch(() => {})))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('sky-nohope-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (ev) => {
  const e = { request: ev.request, respondWith: (p) => ev.respondWith(Promise.resolve(p).then(coiWrap)) }; 
  const req = e.request;
  if (req.method !== 'GET') return;
  if (req.headers.has('range')) return;

  const url = new URL(req.url);
  // Chỉ xử lý file cùng domain. Firebase (bảng xếp hạng, config, đăng nhập admin, EventSource)
  // và mọi request ngoài luôn đi thẳng ra mạng, không bị cache.
  if (url.origin !== self.location.origin) return;

  // Trang chính: ưu tiên mạng (luôn có bản mới), mất mạng thì dùng bản đã lưu
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req)
          .then((r) => r || caches.match('./index.html'))
          .then((r) => r || caches.match('./')))
    );
    return;
  }

  // File tĩnh: dùng cache ngay, đồng thời cập nhật ngầm
  e.respondWith(
    caches.match(req).then((cached) => {
      const net = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || net;
    })
  );
});
