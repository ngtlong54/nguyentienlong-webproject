/* Bimbimbambam - service worker
   VERSION và danh sách CORE do tools/build.py tự sinh - chạy script đó sau mỗi lần sửa game. */
const VERSION = 'v-1d83842d';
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
  './',
  './index.html',
  './bye.html',
  './manifest.json',
  './icon-192.png',
  './fonts/patrick-hand-latin-400-normal.woff2',
  './fonts/patrick-hand-vietnamese-400-normal.woff2',
  './icon-512.png',
  './icon-mx-192.png',
  './icon-mx-512.png',
  './thumbnail.png',
  './jump/',
  './sky/',
  './deep/',
  './caro/',
  './gomoku/',
  './covua/',
  './cotuong/',
  './covuatuong/',
  './uno/',
  './js/core/script-l4.js?v=302bfefd',
  './js/core/bgs.js?v=5345e99c',
  './js/core/uncap.js?v=fac5ac5b',
  './js/theme/lagfix.js?v=038098e0',
  './css/core/core.css?v=9dd2210c',
  './css/core/core-2.css?v=da86a822',
  './css/core/core-3.css?v=493a2193',
  './js/core/fitw.js?v=97d095b3',
  './css/theme/skthemefixcss.css?v=ea7b0f73',
  './js/theme/skuithemeearly.js?v=7d771c37',
  './css/theme/skfxcss.css?v=6df01cff',
  './js/theme/skfxearly.js?v=d7481039',
  './css/theme/gfxcss.css?v=b7daf806',
  './js/theme/gfxcore.js?v=0dcab8e7',
  './css/theme/skultracss.css?v=4922203e',
  './js/theme/skultracore.js?v=58c94a46',
  './js/core/dprcap.js?v=c7110a3b',
  './css/core/core-4.css?v=b3f19b39',
  './js/menu/iconfix.js?v=165f0b0a',
  './js/core/script-l3184.js?v=3372506f',
  './js/core/script-l3193.js?v=fb21c419',
  './js/core/script-l3213.js?v=d90218aa',
  './js/core/script-l3218.js?v=55edd9c3',
  './css/core/core-5.css?v=ee673172',
  './js/core/modauto.js?v=c0c874a4',
  './js/caro/caro.js?v=ba8453c8',
  './css/core/core-6.css?v=04a689be',
  './js/caro/caro_tabs.js?v=99f8dc99',
  './css/core/core-7.css?v=188a4cb4',
  './js/caro/caro_online.js?v=11b65281',
  './css/core/core-8.css?v=136a4da9',
  './js/core/logo_text.js?v=a3e19395',
  './css/core/core-9.css?v=2c9163b5',
  './js/caro/caro_thinkui.js?v=3bf04d44',
  './js/caro/caro_ready.js?v=82d58442',
  './css/core/core-10.css?v=00048e21',
  './js/caro/caro_spec.js?v=2f8dd8fa',
  './css/theme/luxecss.css?v=06dab527',
  './js/think/think_audio.js?v=a4248c7e',
  './css/theme/ver10css.css?v=573cbe4d',
  './css/td/tdroomcss.css?v=565f03ae',
  './js/online/chatfx.js?v=27840631',
  './js/td/td_room.js?v=755c2534',
  './css/chess/chesscss.css?v=b80a749d',
  './js/chess/chessengine.js?v=90fc7005',
  './js/chess/chessadminengine.js?v=95b03b3a',
  './js/xiangqi/xqengine.js?v=6f79b5e4',
  './js/chess/mxengine.js?v=7a8a8354',
  './js/chess/chessui.js?v=bee2c9dc',
  './js/chess/cvtidy.js?v=5d1df65f',
  './js/chess/freeboard.js?v=8beb2fb9',
  './css/chess/chesscomcss.css?v=640c7534',
  './js/levi/levimode.js?v=d571ff5e',
  './css/menu/avbarcss.css?v=7a2cb1b5',
  './js/menu/avbarjs.js?v=8fae61e1',
  './js/menu/nameavatarjs.js?v=5d998fef',
  './css/core/core-11.css?v=d8453ea1',
  './js/online/onlineoffjs.js?v=3542e14f',
  './css/chess/pskcss.css?v=89f735cb',
  './js/chess/pieceskin.js?v=e76211f0',
  './css/theme/uirefreshcss.css?v=e755fe13',
  './js/online/room_adm.js?v=b6a18ccd',
  './js/uno/unogame.js?v=4eb7127c',
  './js/online/spectimejs.js?v=262d9177',
  './css/core/core-12.css?v=f3594e72',
  './js/online/roomboard.js?v=9131644e',
  './css/core/core-13.css?v=a90c9a31',
  './css/background/gamebgcss.css?v=bef7c931',
  './css/theme/perfcss.css?v=a759768c',
  './css/menu/hubcss.css?v=aaa509fc',
  './js/core/script-l9655.js?v=a5f87dde',
  './css/theme/themecss.css?v=1d258ec8',
  './js/core/menusk.js?v=b94abe5c',
  './css/menu/slidecss.css?v=1326473c',
  './js/core/script-l9735.js?v=ba143cdf',
  './js/online/rkp.js?v=9460c902',
  './js/core/gbglive.js?v=89960031',
  './css/menu/pmcss.css?v=daf96cc9',
  './js/core/upd.js?v=ba8b8f7c',
  './css/menu/updnowcss.css?v=0bc5405f',
  './js/core/script-l10183.js?v=747b4163',
  './js/core/script-l10251.js?v=3e9fa8f6',
  './js/core/gbg.js?v=79af8373',
  './css/theme/helpsamecss.css?v=419fb1e9',
  './css/background/mbgcss.css?v=fcb07ba6',
  './js/core/script-l10494.js?v=b7f5dd52',
  './js/chess/score.js?v=1cb3f82b',
  './js/core/sf.js?v=f0d26d4d',
  './js/core/xf.js?v=d30f2bc4',
  './js/chess/mxgrade.js?v=292a1f80',
  './css/chess/sflevelscss.css?v=880c7eae',
  './js/chess/sfmax.js?v=0840a3b8',
  './js/chess/sflevels.js?v=2f92898f',
  './css/admin/admuxcss.css?v=c0611d03',
  './js/admin/admuxjs.js?v=50168af0',
  './css/menu/fbchipcss.css?v=00995eff',
  './js/menu/fbchipjs.js?v=b798478f',
  './js/core/script-l12556.js?v=1c076da3',
  './css/online/fixonlinev1.css?v=39dd3ddf',
  './js/core/unokick.js?v=a00aca55',
  './js/core/ismod.js?v=a6880962',
  './css/menu/iconfixallv1.css?v=94d2faba',
  './js/core/iconall.js?v=ff6d78be',
  './css/menu/publicbgmcss.css?v=19b86fbe',
  './css/core/core-14.css?v=fbf79e04',
  './js/theme/skthemelockjs.js?v=60ae297d',
  './js/menu/pdnmenujs.js?v=6819c7a4',
  './js/online/specchatjs.js?v=19b1a52b',
  './css/admin/admfloatcss.css?v=b67b83e5',
  './js/admin/admfloatjs.js?v=a3c3d063',
  './css/admin/ingadmfloatcss.css?v=baa447d1',
  './js/admin/ingadmfloatjs.js?v=eafb3a50',
  './css/admin/admdockcss.css?v=66c21efb',
  './js/admin/admdockjs.js?v=95398670',
  './css/menu/fixinstallcss.css?v=11a01ab6',
  './js/menu/fixinstallhub.js?v=410f55c0',
  './js/theme/skthemefixjs.js?v=12350027',
  './js/theme/skfxjs.js?v=84a71bd6',
  './js/uno/gfxui.js?v=cdf46ceb',
  './js/uno/unohelpextra.js?v=218715da',
  './js/theme/skultraui.js?v=5c3a464b',
  './css/theme/lagfix.css?v=8597f654',
  './css/theme/minimal.css?v=b1f4da2c',
  './css/m3e.css?v=231b5011',
  './js/m3e.js?v=ed18534f',
  './css/uno/unoux.css?v=01570bb7',
  './css/ux.css?v=d72194ce',
  './css/hubv11.css?v=a18ebf87',
  './js/ux.js?v=6c3ef357',
  './js/core/preload.js?v=ba2e3e0b',
  './js/core/script-l10248.js?v=6e340fd3'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) =>
      // thiếu file nào cũng không làm hỏng việc cài đặt
      Promise.all(CORE.map((u) =>
        // file không có ?v= (trang, ảnh) phải lấy thẳng từ mạng, tránh dính cache HTTP cũ
        c.add(u.includes('?v=') ? u : new Request(u, { cache: 'reload' })).catch(() => {})))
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

// Mất mạng: tìm trang trong kho của bản hiện tại trước, rồi mới tới kho "Tài nguyên" đã tải
async function offlinePage(req) {
  const current = await caches.open(CACHE);
  const opt = { ignoreSearch: true };
  return (await current.match(req, opt)) || (await caches.match(req, opt)) ||
    (await current.match('./index.html')) || (await caches.match('./')) || Response.error();
}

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
        .catch(() => offlinePage(req))
    );
    return;
  }

  // Trang đang cố lấy bản mới nhất (ô Tài nguyên, kiểm tra cập nhật): hỏi mạng trước
  const fresh = req.cache === 'no-cache' || req.cache === 'no-store';
  // File có ?v=<mã băm> không bao giờ đổi nội dung: đã có trong kho thì khỏi hỏi mạng nữa
  const fixed = /^[0-9a-f]{8}$/.test(url.searchParams.get('v') || '');

  // File tĩnh: dùng cache ngay, đồng thời cập nhật ngầm
  e.respondWith(
    caches.match(req).then((cached) => {
      if (cached && fixed) return cached;
      const net = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => cached || Response.error());
      return fresh ? net : cached || net;
    })
  );
});
