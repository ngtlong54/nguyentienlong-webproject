/* Sky NoHope - service worker
   Đổi VERSION mỗi lần cập nhật game để máy người chơi tải bản mới. */
const VERSION = 'v-caps-sync';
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
  './js/core/preload.js?v=3',
  './css/ux.css?v=1',
  './js/ux.js?v=1',
  './bye.html',
  './css/m3e.css?v=ux1',
  './js/m3e.js?v=2',
  './js/core/modauto.js?v=mp1',
  './js/chess/sfmax.js?v=1',
  './js/core/bgs.js?v=34',
  './js/core/uncap.js?v=34',
  './css/core/core-14.css?v=34',
  './js/core/script-l3184.js?v=34',
  './js/online/room_adm.js?v=mp1',
  './js/core/menusk.js?v=34',
  './js/online/rkp.js?v=34',
  './js/core/gbglive.js?v=sync1',
  './js/core/upd.js?v=rustplus',
  './js/core/gbg.js?v=mp1',
  './js/chess/score.js?v=3',
  './js/core/sf.js?v=sync1',
  './js/core/xf.js?v=sync1',
  './js/core/sfdf.js?v=34',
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
  './js/chess/chessui.js?v=mp2',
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
  './js/core/dprcap.js?v=mp2',
  './css/core/core-4.css?v=34',
  './js/menu/iconfix.js?v=34',
  './js/core/script-l3116.js?v=34',
  './js/core/script-l3125.js?v=34',
  './js/core/script-l3145.js?v=34',
  './js/core/script-l3150.js?v=34',
  './css/core/core-5.css?v=34',
  './js/caro/caro.js?v=rust1',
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
  './js/xiangqi/xqengine.js?v=rustplus',
  './js/chess/chessui.js?v=mp2',
  './css/chess/chesscomcss.css?v=34',
  './js/levi/levimode.js?v=mp2',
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
  './js/menu/hub.js?v=hello1',
  './css/theme/themecss.css?v=34',
  './js/theme/theme.js?v=34',
  './css/menu/slidecss.css?v=34',
  './js/menu/slide.js?v=34',
  './js/online/roomrejoinkick.js?v=34',
  './js/background/animbg.js?v=sync1',
  './css/menu/pmcss.css?v=34',
  './css/menu/updbtncss.css?v=34',
  './js/menu/updbtn.js?v=34',
  './css/menu/updnowcss.css?v=34',
  './js/menu/updnow.js?v=rustplus',
  './js/core/script-l10086.js?v=34',
  './js/uno/unohelp.js?v=34',
  './js/background/bgpick.js?v=34',
  './css/theme/helpsamecss.css?v=34',
  './css/background/mbgcss.css?v=34',
  './js/background/mybg.js?v=34',
  './js/chess/stockfish.js?v=lite8',
  './js/xiangqi/xqstockfish.js?v=score5',
  './css/chess/sflevelscss.css?v=34',
  './js/chess/sflevels.js?v=mp2',
  './css/admin/admuxcss.css?v=34',
  './js/admin/admuxjs.js?v=mp1',
  './css/menu/fbchipcss.css?v=34',
  './js/menu/fbchipjs.js?v=34',
  './js/core/script-l12403.js?v=34',
  './css/online/fixonlinev1.css?v=34',
  './js/core/unokick.js?v=34',
  './js/core/ismod.js?v=34',
  './css/menu/iconfixallv1.css?v=34',
  './js/core/iconall.js?v=off1',
  './css/menu/publicbgmcss.css?v=34',
  './css/theme/skcss.css?v=34',
  './js/theme/skthemelockjs.js?v=34',
  './js/menu/pdnmenujs.js?v=34',
  './js/online/specchatjs.js?v=34',
  './css/admin/admfloatcss.css?v=34',
  './js/admin/admfloatjs.js?v=ux1',
  './css/admin/ingadmfloatcss.css?v=34',
  './js/admin/ingadmfloatjs.js?v=ux1',
  './css/admin/admdockcss.css?v=34',
  './js/admin/admdockjs.js?v=34',
  './css/menu/fixinstallcss.css?v=34',
  './js/menu/fixinstallhub.js?v=ux1',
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

  // Engine và WASM: đã có trong kho thì dùng luôn, không tải lại (xem js/core/preload.js)
  if (/\/(stockfish-19-lite(-single)?\.(js|wasm)|fairy-stockfish(\.worker)?\.(js|wasm)|wasm\/\w+\.wasm)$/.test(url.pathname)) {
    e.respondWith(caches.open('sky-assets-v1').then((c) => c.match(req).then((r) => r || fetch(req).then((res) => {
      if (res && res.ok) c.put(req, res.clone()).catch(() => {});
      return res;
    }))));
    return;
  }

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
        .catch(() => caches.match(req, { ignoreSearch: true })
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
