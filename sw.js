/* Sky NoHope - service worker
   Đổi VERSION mỗi lần cập nhật game để máy người chơi tải bản mới. */
const VERSION = 'v85-vpro';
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
  './css/m3e.css?v=1',
  './js/m3e.js?v=1',
  './js/core/modauto.js?v=ma1',
  './js/chess/sfmax.js?v=1',
  './js/core/bgs.js?v=34',
  './js/core/uncap.js?v=34',
  './css/core/core-14.css?v=34',
  './css/core/core-15.css?v=34',
  './css/core/core-16.css?v=34',
  './js/core/fitw-2.js?v=34',
  './css/theme/skthemefixcss-2.css?v=34',
  './js/theme/skuithemeearly-2.js?v=34',
  './css/theme/skfxcss-2.css?v=34',
  './js/theme/skfxearly-2.js?v=34',
  './css/theme/gfxcss-2.css?v=34',
  './js/theme/gfxcore-2.js?v=34',
  './css/theme/skultracss-2.css?v=34',
  './js/theme/skultracore-2.js?v=34',
  './js/core/dprcap-2.js?v=34',
  './css/core/core-17.css?v=34',
  './js/menu/iconfix-2.js?v=34',
  './js/core/script-l3155.js?v=34',
  './js/core/script-l3164.js?v=34',
  './js/core/script-l3184.js?v=34',
  './js/core/script-l3189.js?v=34',
  './css/core/core-18.css?v=34',
  './js/caro/caro-2.js?v=34',
  './css/core/core-19.css?v=34',
  './js/caro/caro_tabs-2.js?v=34',
  './css/core/core-20.css?v=34',
  './js/caro/caro_online-2.js?v=34',
  './css/core/core-21.css?v=34',
  './js/core/logo_text-2.js?v=34',
  './css/core/core-22.css?v=34',
  './js/caro/caro_thinkui-2.js?v=34',
  './js/caro/caro_ready-2.js?v=34',
  './css/core/core-23.css?v=34',
  './js/caro/caro_spec-2.js?v=34',
  './css/theme/luxecss-2.css?v=34',
  './js/think/think_audio-2.js?v=34',
  './css/theme/ver10css-2.css?v=34',
  './css/td/tdroomcss-2.css?v=34',
  './js/online/chatfx-2.js?v=34',
  './js/td/td_room-2.js?v=34',
  './css/chess/chesscss-2.css?v=34',
  './js/chess/chessengine-2.js?v=34',
  './js/chess/chessadminengine-2.js?v=34',
  './js/xiangqi/xqengine-2.js?v=34',
  './js/chess/chessui-2.js?v=34',
  './css/chess/chesscomcss-2.css?v=34',
  './js/levi/levimode-2.js?v=34',
  './css/menu/avbarcss-2.css?v=34',
  './js/menu/avbarjs-2.js?v=34',
  './js/menu/nameavatarjs-2.js?v=34',
  './css/core/core-24.css?v=34',
  './js/online/onlineoffjs-2.js?v=34',
  './css/chess/pskcss-2.css?v=34',
  './js/chess/pieceskin-2.js?v=34',
  './css/theme/uirefreshcss-2.css?v=34',
  './js/online/room_adm.js?v=34',
  './js/uno/unogame-2.js?v=34',
  './js/online/spectimejs-2.js?v=34',
  './css/core/core-25.css?v=34',
  './js/online/roomboard-2.js?v=34',
  './css/core/core-26.css?v=34',
  './css/background/gamebgcss-2.css?v=34',
  './css/theme/perfcss-2.css?v=34',
  './css/menu/hubcss-2.css?v=34',
  './js/core/script-l9627.js?v=34',
  './css/theme/themecss-2.css?v=34',
  './js/core/menusk.js?v=34',
  './css/menu/slidecss-2.css?v=34',
  './js/core/script-l9707.js?v=34',
  './js/online/rkp.js?v=34',
  './js/core/gbglive.js?v=34',
  './css/menu/menu.css?v=34',
  './js/core/upd.js?v=34',
  './css/menu/updnowcss-2.css?v=34',
  './js/core/script-l10159.js?v=34',
  './js/core/script-l10225.js?v=34',
  './js/core/script-l10228.js?v=34',
  './js/core/gbg.js?v=34',
  './css/theme/helpsamecss-2.css?v=34',
  './css/background/mbgcss-2.css?v=34',
  './js/core/script-l10472.js?v=34',
  './js/core/sf.js?v=34',
  './js/core/xf.js?v=34',
  './css/chess/sflevelscss-2.css?v=34',
  './js/core/sfdf.js?v=34',
  './css/admin/admuxcss-2.css?v=34',
  './js/admin/admuxjs-2.js?v=34',
  './css/menu/fbchipcss-2.css?v=34',
  './js/menu/fbchipjs-2.js?v=34',
  './js/core/script-l12537.js?v=34',
  './css/online/fixonlinev1-2.css?v=34',
  './js/core/unokick-2.js?v=34',
  './js/core/ismod-2.js?v=34',
  './css/menu/iconfixallv1-2.css?v=34',
  './js/core/iconall-2.js?v=34',
  './css/menu/publicbgmcss-2.css?v=34',
  './css/core/core-27.css?v=34',
  './js/theme/skthemelockjs-2.js?v=34',
  './js/menu/pdnmenujs-2.js?v=34',
  './js/online/specchatjs-2.js?v=34',
  './css/admin/admfloatcss-2.css?v=34',
  './js/admin/admfloatjs-2.js?v=34',
  './css/admin/ingadmfloatcss-2.css?v=34',
  './js/admin/ingadmfloatjs-2.js?v=34',
  './css/admin/admdockcss-2.css?v=34',
  './js/admin/admdockjs-2.js?v=34',
  './css/menu/fixinstallcss-2.css?v=34',
  './js/menu/fixinstallhub-2.js?v=34',
  './js/theme/skthemefixjs-2.js?v=34',
  './js/theme/skfxjs-2.js?v=34',
  './js/uno/gfxui-2.js?v=34',
  './js/uno/unohelpextra-2.js?v=34',
  './js/theme/skultraui-2.js?v=34',
  './jump/',
  './sky/',
  './deep/',
  './caro/',
  './gomoku/',
  './covua/',
  './cotuong/',
  './covuatuong/',
  './js/chess/mxengine.js?v=66',
  './js/chess/cvtidy.js?v=1',
  './js/chess/chessui.js?v=65',
  './uno/',
  /*SPLIT:files*/
  './css/core/core.css?v=34',
  './css/core/core-2.css?v=34',
  './css/core/core-3.css?v=34',
  './js/core/fitw.js?v=34',
  './css/theme/skthemefixcss.css?v=34',
  './js/theme/skuithemeearly.js?v=34',
  './css/theme/skfxcss.css?v=34',
  './js/theme/skfxearly.js?v=34',
  './css/theme/gfxcss.css?v=34',
  './js/theme/gfxcore.js?v=34',
  './css/theme/skultracss.css?v=34',
  './js/theme/skultracore.js?v=34',
  './js/core/dprcap.js?v=34',
  './css/core/core-4.css?v=34',
  './js/menu/iconfix.js?v=34',
  './js/core/script-l3116.js?v=34',
  './js/core/script-l3125.js?v=34',
  './js/core/script-l3145.js?v=34',
  './js/core/script-l3150.js?v=34',
  './css/core/core-5.css?v=34',
  './js/caro/caro.js?v=34',
  './css/core/core-6.css?v=34',
  './js/caro/caro_tabs.js?v=34',
  './css/core/core-7.css?v=34',
  './js/caro/caro_online.js?v=34',
  './css/core/core-8.css?v=34',
  './js/core/logo_text.js?v=34',
  './css/core/core-9.css?v=34',
  './js/caro/caro_thinkui.js?v=34',
  './js/caro/caro_ready.js?v=34',
  './css/core/core-10.css?v=34',
  './js/caro/caro_spec.js?v=34',
  './css/theme/luxecss.css?v=34',
  './js/think/think_audio.js?v=34',
  './css/theme/ver10css.css?v=34',
  './css/td/tdroomcss.css?v=34',
  './js/online/chatfx.js?v=34',
  './js/td/td_room.js?v=34',
  './css/chess/chesscss.css?v=34',
  './js/chess/chessengine.js?v=34',
  './js/chess/chessadminengine.js?v=34',
  './js/xiangqi/xqengine.js?v=34',
  './js/chess/chessui.js?v=34',
  './css/chess/chesscomcss.css?v=34',
  './js/levi/levimode.js?v=34',
  './css/menu/avbarcss.css?v=34',
  './js/menu/avbarjs.js?v=34',
  './js/menu/nameavatarjs.js?v=34',
  './css/core/core-11.css?v=34',
  './js/online/onlineoffjs.js?v=34',
  './css/chess/pskcss.css?v=34',
  './js/chess/pieceskin.js?v=34',
  './css/theme/uirefreshcss.css?v=34',
  './js/online/roomadmin.js?v=34',
  './js/uno/unogame.js?v=lag1',
  './js/online/spectimejs.js?v=34',
  './css/core/core-12.css?v=34',
  './js/online/roomboard.js?v=34',
  './css/core/core-13.css?v=34',
  './css/background/gamebgcss.css?v=34',
  './css/theme/perfcss.css?v=34',
  './css/menu/hubcss.css?v=34',
  './js/menu/hub.js?v=34',
  './css/theme/themecss.css?v=34',
  './js/theme/theme.js?v=34',
  './css/menu/slidecss.css?v=34',
  './js/menu/slide.js?v=34',
  './js/online/roomrejoinkick.js?v=34',
  './js/background/animbg.js?v=34',
  './css/menu/pmcss.css?v=34',
  './css/menu/updbtncss.css?v=34',
  './js/menu/updbtn.js?v=34',
  './css/menu/updnowcss.css?v=34',
  './js/menu/updnow.js?v=34',
  './js/core/script-l10086.js?v=34',
  './js/uno/unohelp.js?v=34',
  './js/background/bgpick.js?v=34',
  './css/theme/helpsamecss.css?v=34',
  './css/background/mbgcss.css?v=34',
  './js/background/mybg.js?v=34',
  './js/chess/stockfish.js?v=61',
  './js/xiangqi/xqstockfish.js?v=65',
  './css/chess/sflevelscss.css?v=34',
  './js/chess/sflevels.js?v=34',
  './css/admin/admuxcss.css?v=34',
  './js/admin/admuxjs.js?v=34',
  './css/menu/fbchipcss.css?v=34',
  './js/menu/fbchipjs.js?v=34',
  './js/core/script-l12403.js?v=34',
  './css/online/fixonlinev1.css?v=34',
  './js/core/unokick.js?v=34',
  './js/core/ismod.js?v=34',
  './css/menu/iconfixallv1.css?v=34',
  './js/core/iconall.js?v=34',
  './css/menu/publicbgmcss.css?v=34',
  './css/theme/skcss.css?v=34',
  './js/theme/skthemelockjs.js?v=34',
  './js/menu/pdnmenujs.js?v=34',
  './js/online/specchatjs.js?v=34',
  './css/admin/admfloatcss.css?v=34',
  './js/admin/admfloatjs.js?v=34',
  './css/admin/ingadmfloatcss.css?v=34',
  './js/admin/ingadmfloatjs.js?v=34',
  './css/admin/admdockcss.css?v=34',
  './js/admin/admdockjs.js?v=34',
  './css/menu/fixinstallcss.css?v=34',
  './js/menu/fixinstallhub.js?v=34',
  './js/theme/skthemefixjs.js?v=34',
  './js/theme/skfxjs.js?v=34',
  './js/uno/gfxui.js?v=34',
  './js/uno/unohelpextra.js?v=34',
  './js/theme/skultraui.js?v=34',
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-mx-192.png',
  './icon-mx-512.png',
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
  if (req.url.split('?')[0].endsWith('/stockfish-19-single.wasm')) return; // sfmax.js tự lưu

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
