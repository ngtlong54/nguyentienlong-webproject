//! Bộ chấm cờ lai (Cờ Vua × Cờ Tướng). Trắng = cờ vua, Đen = cờ tướng.
//! Luật đi quân phải khớp js/chess/mxengine.js (và rust/mixed.rs).
//! Chạy trong Web Worker (js/chess/mxworker.js): alpha-beta đào sâu dần, có bảng băm,
//! tìm tiếp nước ăn quân, cắt tỉa nước rỗng và giảm độ sâu nước muộn.
//!
//! Biên dịch:
//!   rustc --edition 2021 --target wasm32-unknown-unknown --crate-type cdylib -C opt-level=3 \
//!     -C lto -C panic=abort -C strip=symbols -o wasm/mxscore.wasm rust/mxscore.rs
#![no_std]
#[panic_handler]
fn panic(_: &core::panic::PanicInfo) -> ! {
    core::arch::wasm32::unreachable()
}

#[link(wasm_import_module = "env")]
extern "C" {
    /// mili giây, chỉ cần tăng dần
    fn now() -> f64;
}

const MAX: usize = 240;
const CAP: i32 = 8;
const MAXPLY: usize = 64;
const MOVES: usize = 384;
const INF: i32 = 32000;
const MATE: i32 = 30000;
const TT_SIZE: usize = 1 << 16;

const D4: [(i32, i32); 4] = [(-1, 0), (1, 0), (0, -1), (0, 1)];
const DG: [(i32, i32); 4] = [(-1, -1), (-1, 1), (1, -1), (1, 1)];
const KN: [(i32, i32); 8] = [(-2, -1), (-2, 1), (-1, -2), (-1, 2), (1, -2), (1, 2), (2, -1), (2, 1)];

/* ================= VÙNG NHỚ CHUNG VỚI JS ================= */
static mut INPUT: [u8; MAX] = [0; MAX];
const OUT_LEN: usize = 32;
static mut OUT: [i32; OUT_LEN] = [0; OUT_LEN];
#[no_mangle]
pub extern "C" fn board_ptr() -> *mut u8 {
    core::ptr::addr_of_mut!(INPUT) as *mut u8
}
#[no_mangle]
pub extern "C" fn out_ptr() -> *mut i32 {
    core::ptr::addr_of_mut!(OUT) as *mut i32
}

/* ================= BÀN CỜ ================= */
#[derive(Clone, Copy)]
struct Geo {
    w: i32,
    h: i32,
    n: i32,
    pal: i32,
    own: i32,
    k: i32,
    rk: i32,
    rq: i32,
}

#[derive(Clone, Copy)]
struct Entry {
    key: u64,
    mv: u32,
    score: i16,
    depth: i8,
    flag: u8, // 1 đúng, 2 cận dưới, 3 cận trên
}
const EMPTY: Entry = Entry { key: 0, mv: 0, score: 0, depth: 0, flag: 0 };

struct Search {
    g: Geo,
    b: [u8; MAX],
    white: bool,
    castle: u8, // K=1 Q=2
    half: i32,
    kw: i32, // ô Vua
    kb: i32, // ô Tướng
    hash: u64,
    path: [u64; MAXPLY + 8],
    killer: [[u32; 2]; MAXPLY],
    history: [[i32; MAX]; 16],
    nodes: u32,
    deadline: f64,
    stop: bool,
}

struct Undo {
    moved: u8,
    taken: u8,
    castle: u8,
    half: i32,
    kw: i32,
    kb: i32,
    hash: u64,
    rook_from: i32,
    rook_to: i32,
}

struct List {
    m: [u32; MOVES],
    s: [i32; MOVES],
    n: usize,
}
impl List {
    fn new() -> List {
        List { m: [0; MOVES], s: [0; MOVES], n: 0 }
    }
    #[inline]
    fn push(&mut self, f: i32, t: i32, promo: u32) {
        if self.n < MOVES {
            self.m[self.n] = f as u32 | (t as u32) << 8 | promo << 16;
            self.n += 1;
        }
    }
    /// đưa nước điểm cao nhất còn lại lên vị trí i
    #[inline]
    fn pick(&mut self, i: usize) -> u32 {
        let mut best = i;
        for j in i + 1..self.n {
            if self.s[j] > self.s[best] {
                best = j;
            }
        }
        self.m.swap(i, best);
        self.s.swap(i, best);
        self.m[i]
    }
}

#[inline]
fn from(m: u32) -> i32 {
    (m & 255) as i32
}
#[inline]
fn to(m: u32) -> i32 {
    ((m >> 8) & 255) as i32
}
#[inline]
fn is_white(p: u8) -> bool {
    p.is_ascii_uppercase()
}
#[inline]
fn is_black(p: u8) -> bool {
    p.is_ascii_lowercase()
}
#[inline]
fn kind(p: u8) -> usize {
    match p {
        b'K' => 0,
        b'Q' => 1,
        b'R' => 2,
        b'B' => 3,
        b'N' => 4,
        b'P' => 5,
        b't' => 6,
        b'x' => 7,
        b'c' => 8,
        b'h' => 9,
        b'e' => 10,
        b'd' => 11,
        _ => 12,
    }
}
/* Xe (cờ tướng) và Xe (cờ vua) đi giống hệt nhau trong cờ lai nên cùng giá */
const VALUE: [i32; 16] = [0, 1000, 550, 350, 320, 100, 0, 550, 420, 280, 140, 130, 80, 0, 0, 0];

#[inline]
fn mix(mut x: u64) -> u64 {
    x = x.wrapping_add(0x9E37_79B9_7F4A_7C15);
    x = (x ^ (x >> 30)).wrapping_mul(0xBF58_476D_1CE4_E5B9);
    x = (x ^ (x >> 27)).wrapping_mul(0x94D0_49BB_1331_11EB);
    x ^ (x >> 31)
}
#[inline]
fn zob(p: u8, sq: i32) -> u64 {
    mix((kind(p) as u64) << 8 | sq as u64)
}
const SIDE: u64 = 0xA5A5_5A5A_C3C3_3C3C;

static mut TT: [Entry; TT_SIZE] = [EMPTY; TT_SIZE];
static mut SEARCH: core::mem::MaybeUninit<Search> = core::mem::MaybeUninit::uninit();

impl Search {
    #[inline]
    fn ok(&self, r: i32, c: i32) -> bool {
        r >= 0 && r < self.g.h && c >= 0 && c < self.g.w
    }
    #[inline]
    fn at(&self, r: i32, c: i32) -> u8 {
        self.b[(r * self.g.w + c) as usize]
    }
    #[inline]
    fn palace(&self, r: i32, c: i32) -> bool {
        c >= self.g.pal && c <= self.g.pal + 2 && r <= 2
    }

    /* ---------- ô sq có bị phe `white` tấn công không ---------- */
    fn attacked(&self, sq: i32, white: bool) -> bool {
        let (r, c) = (sq / self.g.w, sq % self.g.w);
        // đường thẳng: Xe/Hậu (vua sát bên), Xe tướng, Pháo (đúng một ngòi)
        for &(dr, dc) in &D4 {
            let mut screen = false;
            for n in 1..=CAP {
                let (rr, cc) = (r + dr * n, c + dc * n);
                if !self.ok(rr, cc) {
                    break;
                }
                let p = self.at(rr, cc);
                if p == 0 {
                    continue;
                }
                if !screen {
                    if white {
                        if p == b'R' || p == b'Q' || (n == 1 && p == b'K') {
                            return true;
                        }
                        break;
                    }
                    if p == b'x' || (n == 1 && p == b't' && self.palace(r, c)) {
                        return true;
                    }
                    screen = true;
                } else {
                    if p == b'c' {
                        return true;
                    }
                    break;
                }
            }
        }
        if white {
            for &(dr, dc) in &DG {
                for n in 1..=CAP {
                    let (rr, cc) = (r + dr * n, c + dc * n);
                    if !self.ok(rr, cc) {
                        break;
                    }
                    let p = self.at(rr, cc);
                    if p == 0 {
                        continue;
                    }
                    if p == b'B' || p == b'Q' || (n == 1 && p == b'K') {
                        return true;
                    }
                    break;
                }
            }
            for &(dr, dc) in &KN {
                if self.ok(r + dr, c + dc) && self.at(r + dr, c + dc) == b'N' {
                    return true;
                }
            }
            for k in [-1, 1] {
                if self.ok(r + 1, c + k) && self.at(r + 1, c + k) == b'P' {
                    return true;
                }
            }
            return false;
        }
        // Mã cờ tướng: đi thẳng 1 (chân) rồi chéo 1
        for &(dr, dc) in &D4 {
            for k in [-1, 1] {
                let (sr, sc) = if dr != 0 { (r - 2 * dr, c - k) } else { (r - k, c - 2 * dc) };
                if self.ok(sr, sc) && self.at(sr, sc) == b'h' && self.ok(sr + dr, sc + dc) && self.at(sr + dr, sc + dc) == 0 {
                    return true;
                }
            }
        }
        for &(dr, dc) in &DG {
            let (rr, cc) = (r + dr, c + dc);
            if self.ok(rr, cc) && self.at(rr, cc) == b'd' && self.palace(r, c) {
                return true;
            }
            let (er, ec) = (r + 2 * dr, c + 2 * dc);
            if r < self.g.own && self.ok(er, ec) && self.at(er, ec) == b'e' && self.at(r + dr, c + dc) == 0 {
                return true;
            }
        }
        // Chốt: từ phía trên xuống; đã qua sông thì đánh ngang
        if self.ok(r - 1, c) && self.at(r - 1, c) == b's' {
            return true;
        }
        if r >= self.g.own {
            for k in [-1, 1] {
                if self.ok(r, c + k) && self.at(r, c + k) == b's' {
                    return true;
                }
            }
        }
        false
    }

    #[inline]
    fn in_check(&self, white: bool) -> bool {
        let k = if white { self.kw } else { self.kb };
        k >= 0 && self.attacked(k, !white)
    }

    /* ---------- sinh nước đi (chưa kiểm tra bỏ vua) ---------- */
    fn slide(&self, out: &mut List, sq: i32, dirs: &[(i32, i32)], max: i32, white: bool, noisy: bool) {
        let (r, c) = (sq / self.g.w, sq % self.g.w);
        for &(dr, dc) in dirs {
            for n in 1..=max {
                let (rr, cc) = (r + dr * n, c + dc * n);
                if !self.ok(rr, cc) {
                    break;
                }
                let q = self.at(rr, cc);
                if q == 0 {
                    if !noisy {
                        out.push(sq, rr * self.g.w + cc, 0);
                    }
                    continue;
                }
                if is_white(q) != white {
                    out.push(sq, rr * self.g.w + cc, 0);
                }
                break;
            }
        }
    }

    #[inline]
    fn leap(&self, out: &mut List, sq: i32, r: i32, c: i32, white: bool, noisy: bool) {
        if !self.ok(r, c) {
            return;
        }
        let q = self.at(r, c);
        if q == 0 {
            if !noisy {
                out.push(sq, r * self.g.w + c, 0);
            }
        } else if is_white(q) != white {
            out.push(sq, r * self.g.w + c, 0);
        }
    }

    /// noisy = chỉ nước ăn quân và phong cấp
    fn generate(&mut self, out: &mut List, noisy: bool) {
        out.n = 0;
        let white = self.white;
        let w = self.g.w;
        for sq in 0..self.g.n {
            let p = self.b[sq as usize];
            if p == 0 || is_white(p) != white {
                continue;
            }
            let (r, c) = (sq / w, sq % w);
            match p {
                b'P' => {
                    if r == 0 {
                        continue;
                    }
                    let last = r == 1;
                    let mut add = |t: i32| {
                        if last {
                            // phong Hậu trước; Xe/Tượng/Mã chỉ cần khi sinh nước đầy đủ
                            for k in 1..=4u32 {
                                if !noisy || k == 1 {
                                    out.push(sq, t, k);
                                }
                            }
                        } else {
                            out.push(sq, t, 0);
                        }
                    };
                    if self.b[(sq - w) as usize] == 0 && (!noisy || last) {
                        add(sq - w);
                        if r == self.g.h - 2 && self.b[(sq - 2 * w) as usize] == 0 {
                            add(sq - 2 * w);
                        }
                    }
                    for k in [-1, 1] {
                        if self.ok(r - 1, c + k) && is_black(self.at(r - 1, c + k)) {
                            add(sq - w + k);
                        }
                    }
                }
                b'R' => self.slide(out, sq, &D4, CAP, white, noisy),
                b'B' => self.slide(out, sq, &DG, CAP, white, noisy),
                b'Q' => {
                    self.slide(out, sq, &D4, CAP, white, noisy);
                    self.slide(out, sq, &DG, CAP, white, noisy);
                }
                b'K' => {
                    self.slide(out, sq, &D4, 1, white, noisy);
                    self.slide(out, sq, &DG, 1, white, noisy);
                }
                b'N' => {
                    for &(dr, dc) in &KN {
                        self.leap(out, sq, r + dr, c + dc, white, noisy);
                    }
                }
                b'x' => self.slide(out, sq, &D4, CAP, white, noisy),
                b'c' => {
                    for &(dr, dc) in &D4 {
                        let mut seen = false;
                        for n in 1..=CAP {
                            let (rr, cc) = (r + dr * n, c + dc * n);
                            if !self.ok(rr, cc) {
                                break;
                            }
                            let q = self.at(rr, cc);
                            if !seen {
                                if q != 0 {
                                    seen = true;
                                } else if !noisy {
                                    out.push(sq, rr * w + cc, 0);
                                }
                            } else if q != 0 {
                                if is_white(q) {
                                    out.push(sq, rr * w + cc, 0);
                                }
                                break;
                            }
                        }
                    }
                }
                b'h' => {
                    for &(dr, dc) in &D4 {
                        if !self.ok(r + dr, c + dc) || self.at(r + dr, c + dc) != 0 {
                            continue;
                        }
                        for k in [-1, 1] {
                            let rr = if dr != 0 { r + 2 * dr } else { r + k };
                            let cc = if dr != 0 { c + k } else { c + 2 * dc };
                            self.leap(out, sq, rr, cc, white, noisy);
                        }
                    }
                }
                b't' | b'd' => {
                    let dirs = if p == b't' { &D4 } else { &DG };
                    for &(dr, dc) in dirs {
                        if self.palace(r + dr, c + dc) {
                            self.leap(out, sq, r + dr, c + dc, white, noisy);
                        }
                    }
                }
                b'e' => {
                    for &(dr, dc) in &DG {
                        let (rr, cc) = (r + 2 * dr, c + 2 * dc);
                        if self.ok(rr, cc) && self.at(r + dr, c + dc) == 0 && rr < self.g.own {
                            self.leap(out, sq, rr, cc, white, noisy);
                        }
                    }
                }
                _ => {
                    self.leap(out, sq, r + 1, c, white, noisy);
                    if r >= self.g.own {
                        self.leap(out, sq, r, c - 1, white, noisy);
                        self.leap(out, sq, r, c + 1, white, noisy);
                    }
                }
            }
        }
        if !noisy && white {
            self.castles(out);
        }
    }

    fn castles(&mut self, out: &mut List) {
        let row = (self.g.h - 1) * self.g.w;
        let home = row + self.g.k;
        if self.b[home as usize] != b'K' || self.castle == 0 || self.attacked(home, false) {
            return;
        }
        for (bit, rook, dir) in [(1u8, self.g.rk, 1), (2u8, self.g.rq, -1)] {
            if self.castle & bit == 0 || self.b[(row + rook) as usize] != b'R' {
                continue;
            }
            if (self.g.k.min(rook) + 1..self.g.k.max(rook)).any(|x| self.b[(row + x) as usize] != 0) {
                continue;
            }
            let t = home + 2 * dir;
            if t < 0 || t >= self.g.n {
                continue;
            }
            // Vua rời ô nhà trước khi xét: nó không được làm ngòi cho Pháo
            self.b[home as usize] = 0;
            let unsafe_path = self.attacked(home + dir, false) || self.attacked(t, false);
            self.b[home as usize] = b'K';
            if !unsafe_path {
                out.push(home, t, 0);
            }
        }
    }

    /* ---------- đi / hoàn tác ---------- */
    fn make(&mut self, m: u32) -> Undo {
        let (f, t) = (from(m), to(m));
        let moved = self.b[f as usize];
        let taken = self.b[t as usize];
        let mut u = Undo {
            moved,
            taken,
            castle: self.castle,
            half: self.half,
            kw: self.kw,
            kb: self.kb,
            hash: self.hash,
            rook_from: -1,
            rook_to: -1,
        };
        let mut p = moved;
        if moved == b'P' && t < self.g.w {
            let k = (m >> 16) & 15;
            p = if k == 0 { b'Q' } else { b"QRBN"[(k as usize - 1) & 3] };
        }
        self.hash ^= zob(moved, f) ^ zob(p, t) ^ SIDE;
        if taken != 0 {
            self.hash ^= zob(taken, t);
            if taken == b'K' {
                self.kw = -1;
            } else if taken == b't' {
                self.kb = -1;
            }
        }
        self.b[t as usize] = p;
        self.b[f as usize] = 0;
        let row = (self.g.h - 1) * self.g.w;
        let home = row + self.g.k;
        if moved == b'K' {
            self.kw = t;
            if f == home {
                if t == home + 2 && self.b[(row + self.g.rk) as usize] == b'R' {
                    u.rook_from = row + self.g.rk;
                    u.rook_to = home + 1;
                } else if t == home - 2 && self.b[(row + self.g.rq) as usize] == b'R' {
                    u.rook_from = row + self.g.rq;
                    u.rook_to = home - 1;
                }
                if u.rook_from >= 0 {
                    self.b[u.rook_to as usize] = b'R';
                    self.b[u.rook_from as usize] = 0;
                    self.hash ^= zob(b'R', u.rook_from) ^ zob(b'R', u.rook_to);
                }
            }
        } else if moved == b't' {
            self.kb = t;
        }
        let mut c = 0;
        if self.b[home as usize] == b'K' {
            if self.castle & 1 != 0 && self.b[(row + self.g.rk) as usize] == b'R' {
                c |= 1;
            }
            if self.castle & 2 != 0 && self.b[(row + self.g.rq) as usize] == b'R' {
                c |= 2;
            }
        }
        if c != self.castle {
            self.hash ^= mix(0x5000 | self.castle as u64) ^ mix(0x5000 | c as u64);
        }
        self.castle = c;
        self.half = if taken != 0 || moved == b'P' { 0 } else { self.half + 1 };
        self.white = !self.white;
        u
    }

    fn unmake(&mut self, m: u32, u: Undo) {
        if u.rook_from >= 0 {
            self.b[u.rook_from as usize] = b'R';
            self.b[u.rook_to as usize] = 0;
        }
        self.b[from(m) as usize] = u.moved;
        self.b[to(m) as usize] = u.taken;
        self.castle = u.castle;
        self.half = u.half;
        self.kw = u.kw;
        self.kb = u.kb;
        self.hash = u.hash;
        self.white = !self.white;
    }

    /* ---------- đánh giá thế cờ (theo phe đang đi) ---------- */
    fn mobility(&self, r: i32, c: i32, dirs: &[(i32, i32)]) -> i32 {
        let mut n = 0;
        for &(dr, dc) in dirs {
            for k in 1..=CAP {
                let (rr, cc) = (r + dr * k, c + dc * k);
                if !self.ok(rr, cc) {
                    break;
                }
                n += 1;
                if self.at(rr, cc) != 0 {
                    break;
                }
            }
        }
        n
    }

    fn evaluate(&self) -> i32 {
        let (w, h) = (self.g.w, self.g.h);
        let mid = (w - 1) / 2;
        let mut sum = 0; // theo Trắng
        let mut heavy_w = 0;
        let mut heavy_b = 0;
        let (kwr, kwc) = if self.kw >= 0 { (self.kw / w, self.kw % w) } else { (h - 1, mid) };
        let (kbr, kbc) = if self.kb >= 0 { (self.kb / w, self.kb % w) } else { (0, mid) };
        let mut press_w = 0; // quân Trắng áp sát Tướng
        let mut press_b = 0;
        for sq in 0..self.g.n {
            let p = self.b[sq as usize];
            if p == 0 {
                continue;
            }
            let (r, c) = (sq / w, sq % w);
            let white = is_white(p);
            let center = (4 - (c - mid).abs()).max(0);
            let mut v = VALUE[kind(p)];
            match p {
                b'P' => {
                    let adv = h - 1 - r;
                    v += adv * 6 + center * 3;
                    if r <= 3 {
                        v += (4 - r) * (4 - r) * 12; // sắp phong cấp
                    }
                }
                b's' => {
                    if r >= self.g.own {
                        v += 70 + center * 6;
                        if r == h - 1 {
                            v -= 50; // chốt xuống đáy chỉ còn đi ngang
                        }
                    } else {
                        v += r * 4;
                    }
                }
                b'N' => v += center * 8 + (3 - (r - h / 2).abs()).max(0) * 6,
                b'h' => v += center * 6 + (3 - (r - h / 2).abs()).max(0) * 6,
                b'R' | b'x' => v += self.mobility(r, c, &D4) * 4,
                b'B' => v += self.mobility(r, c, &DG) * 5,
                b'Q' => v += (self.mobility(r, c, &D4) + self.mobility(r, c, &DG)) * 2,
                b'c' => v += self.mobility(r, c, &D4) * 2 + if c == kwc { 30 } else { 0 },
                b'e' | b'd' => v += if c == mid { 15 } else { 0 },
                b'K' => v = 0,
                b't' => v = if c == mid { 15 } else { 0 } - (r * 10),
                _ => {}
            }
            if white {
                if matches!(p, b'Q' | b'R' | b'B' | b'N') {
                    heavy_w += VALUE[kind(p)];
                }
                if p != b'K' && (r - kbr).abs() <= 3 && (c - kbc).abs() <= 3 {
                    press_w += if p == b'Q' { 3 } else { 1 };
                }
                sum += v;
            } else {
                if matches!(p, b'x' | b'c' | b'h') {
                    heavy_b += VALUE[kind(p)];
                }
                if p != b't' && (r - kwr).abs() <= 3 && (c - kwc).abs() <= 3 {
                    press_b += if p == b'x' { 3 } else { 1 };
                }
                sum -= v;
            }
        }
        sum += press_w * press_w * 3 - press_b * press_b * 3;
        // Vua Trắng: còn nhiều quân nặng của đối thủ thì ở nhà sau hàng tốt, tàn cuộc thì ra giữa
        if heavy_b > 1200 {
            let mut shield = 0;
            for k in -1..=1 {
                if self.ok(kwr - 1, kwc + k) && self.at(kwr - 1, kwc + k) == b'P' {
                    shield += 1;
                }
            }
            sum += shield * 18 - (h - 1 - kwr) * 22;
        } else {
            sum += (4 - (kwc - mid).abs()).max(0) * 8 + (3 - (kwr - h / 2).abs()).max(0) * 8;
        }
        // Tướng Đen: Sĩ, Tượng che chắn càng quan trọng khi Trắng còn nhiều quân
        if heavy_w > 1500 {
            let mut guards = 0;
            for sq in 0..self.g.own * w {
                if matches!(self.b[sq as usize], b'd' | b'e') {
                    guards += 1;
                }
            }
            sum -= guards.min(4) * 16;
        }
        let tempo = 12;
        if self.white {
            sum + tempo
        } else {
            -sum + tempo
        }
    }

    fn material_dead(&self) -> bool {
        !self.b[..self.g.n as usize]
            .iter()
            .any(|&p| matches!(p.to_ascii_uppercase(), b'X' | b'H' | b'C' | b'S' | b'Q' | b'R' | b'B' | b'N' | b'P'))
    }

    #[inline]
    fn tick(&mut self) {
        self.nodes += 1;
        if self.nodes & 1023 == 0 && unsafe { now() } >= self.deadline {
            self.stop = true;
        }
    }

    fn score_moves(&self, l: &mut List, tt: u32, ply: usize) {
        for i in 0..l.n {
            let m = l.m[i];
            let victim = self.b[to(m) as usize];
            let piece = self.b[from(m) as usize];
            l.s[i] = if m == tt {
                1 << 30
            } else if victim != 0 {
                let v = if victim == b'K' || victim == b't' { 10000 } else { VALUE[kind(victim)] };
                (1 << 24) + v * 16 - VALUE[kind(piece)]
            } else if (m >> 16) == 1 {
                1 << 23
            } else if m == self.killer[ply][0] {
                1 << 22
            } else if m == self.killer[ply][1] {
                (1 << 22) - 1
            } else {
                self.history[kind(piece)][to(m) as usize]
            };
        }
    }

    /* ---------- tìm tiếp các nước ăn quân ---------- */
    fn quiesce(&mut self, mut alpha: i32, beta: i32, ply: usize, depth: i32) -> i32 {
        self.tick();
        if self.stop {
            return 0;
        }
        let check = depth == 0 && self.in_check(self.white);
        let stand = self.evaluate();
        if ply >= MAXPLY - 1 || depth <= -8 {
            return stand;
        }
        let mut best = -INF;
        if !check {
            if stand >= beta {
                return stand;
            }
            best = stand;
            alpha = alpha.max(stand);
        }
        let mut l = List::new();
        self.generate(&mut l, !check);
        self.score_moves(&mut l, 0, ply);
        let mut legal = 0;
        for i in 0..l.n {
            let m = l.pick(i);
            let victim = self.b[to(m) as usize];
            // ăn quân quá rẻ so với khoảng cần bù thì khỏi xét
            if !check && (m >> 16) == 0 && stand + VALUE[kind(victim)] + 200 <= alpha {
                continue;
            }
            let white = self.white;
            let u = self.make(m);
            if self.in_check(white) {
                self.unmake(m, u);
                continue;
            }
            legal += 1;
            let v = -self.quiesce(-beta, -alpha, ply + 1, depth - 1);
            self.unmake(m, u);
            if self.stop {
                return 0;
            }
            if v > best {
                best = v;
                if v > alpha {
                    alpha = v;
                    if v >= beta {
                        break;
                    }
                }
            }
        }
        if check && legal == 0 {
            return -MATE + ply as i32;
        }
        best
    }

    fn negamax(&mut self, mut depth: i32, mut alpha: i32, beta: i32, ply: usize, can_null: bool) -> i32 {
        if self.half >= 120 || self.material_dead() {
            return 0;
        }
        // lặp lại thế cờ trong nhánh đang tính = hòa
        let mut i = ply as i32 - 2;
        while i >= 0 {
            if self.path[i as usize] == self.hash {
                return 0;
            }
            i -= 2;
        }
        let check = self.in_check(self.white);
        if check && ply < 40 {
            depth += 1;
        }
        if depth <= 0 || ply >= MAXPLY - 1 {
            return self.quiesce(alpha, beta, ply, 0);
        }
        self.tick();
        if self.stop {
            return 0;
        }
        self.path[ply] = self.hash;
        let slot = (self.hash as usize) & (TT_SIZE - 1);
        let e = unsafe { *core::ptr::addr_of!(TT[slot]) };
        let mut tt_move = 0;
        if e.flag != 0 && e.key == self.hash {
            tt_move = e.mv;
            if e.depth as i32 >= depth {
                let mut s = e.score as i32;
                if s > MATE - 1000 {
                    s -= ply as i32;
                } else if s < -MATE + 1000 {
                    s += ply as i32;
                }
                if e.flag == 1 || (e.flag == 2 && s >= beta) || (e.flag == 3 && s <= alpha) {
                    return s;
                }
            }
        }
        let pv = beta - alpha > 1;
        // nước rỗng: bỏ lượt mà vẫn hơn thì cắt
        if can_null && !pv && !check && depth >= 3 && beta.abs() < MATE - 1000 && self.has_heavy() && self.evaluate() >= beta {
            let (h, half) = (self.hash, self.half);
            self.white = !self.white;
            self.hash ^= SIDE;
            self.half = 0;
            let v = -self.negamax(depth - 3, -beta, -beta + 1, ply + 1, false);
            self.white = !self.white;
            self.hash = h;
            self.half = half;
            if self.stop {
                return 0;
            }
            if v >= beta {
                return beta;
            }
        }
        let mut l = List::new();
        self.generate(&mut l, false);
        self.score_moves(&mut l, tt_move, ply);
        let start_alpha = alpha;
        let mut best = -INF;
        let mut best_move = 0;
        let mut legal = 0;
        for i in 0..l.n {
            let m = l.pick(i);
            let quiet = self.b[to(m) as usize] == 0 && (m >> 16) == 0;
            let piece = self.b[from(m) as usize];
            let white = self.white;
            let u = self.make(m);
            if self.in_check(white) {
                self.unmake(m, u);
                continue;
            }
            legal += 1;
            let v;
            if legal == 1 {
                v = -self.negamax(depth - 1, -beta, -alpha, ply + 1, true);
            } else {
                // nước yên tĩnh xếp cuối: thử nông trước
                let mut cut = 0;
                if depth >= 3 && quiet && !check && legal > 4 {
                    cut = 1 + (legal > 12) as i32 + (depth >= 6 && legal > 24) as i32;
                }
                let mut t = -self.negamax(depth - 1 - cut, -alpha - 1, -alpha, ply + 1, true);
                if t > alpha && cut > 0 {
                    t = -self.negamax(depth - 1, -alpha - 1, -alpha, ply + 1, true);
                }
                if t > alpha && t < beta {
                    t = -self.negamax(depth - 1, -beta, -alpha, ply + 1, true);
                }
                v = t;
            }
            self.unmake(m, u);
            if self.stop {
                return 0;
            }
            if v > best {
                best = v;
                best_move = m;
                if v > alpha {
                    alpha = v;
                    if v >= beta {
                        if quiet {
                            if self.killer[ply][0] != m {
                                self.killer[ply][1] = self.killer[ply][0];
                                self.killer[ply][0] = m;
                            }
                            let h = &mut self.history[kind(piece)][to(m) as usize];
                            *h = (*h + depth * depth).min(1 << 20);
                        }
                        break;
                    }
                }
            }
        }
        if legal == 0 {
            // hết nước: Đen (cờ tướng) thua; Trắng chỉ thua khi đang bị chiếu
            return if !self.white || check { -MATE + ply as i32 } else { 0 };
        }
        let flag = if best >= beta { 2 } else if best > start_alpha { 1 } else { 3 };
        let mut stored = best;
        if stored > MATE - 1000 {
            stored += ply as i32;
        } else if stored < -MATE + 1000 {
            stored -= ply as i32;
        }
        unsafe {
            *core::ptr::addr_of_mut!(TT[slot]) = Entry { key: self.hash, mv: best_move, score: stored as i16, depth: depth.min(127) as i8, flag };
        }
        best
    }

    fn has_heavy(&self) -> bool {
        let white = self.white;
        self.b[..self.g.n as usize].iter().any(|&p| {
            p != 0 && is_white(p) == white && matches!(p.to_ascii_uppercase(), b'Q' | b'R' | b'B' | b'N' | b'X' | b'C' | b'H')
        })
    }

    fn legal_moves(&mut self, out: &mut List) {
        let mut l = List::new();
        self.generate(&mut l, false);
        out.n = 0;
        for i in 0..l.n {
            let m = l.m[i];
            let white = self.white;
            let u = self.make(m);
            let bad = self.in_check(white);
            self.unmake(m, u);
            if !bad {
                out.m[out.n] = m;
                out.n += 1;
            }
        }
    }

    /// chuỗi nước đáp trả tốt nhất lấy từ bảng băm (đối thủ đi trước)
    fn line(&mut self, first: u32, out: &mut [i32]) -> usize {
        let mut undo: [Option<(u32, Undo)>; 8] = [None, None, None, None, None, None, None, None];
        let u = self.make(first);
        undo[0] = Some((first, u));
        let mut n = 0;
        while n < out.len() && n + 1 < undo.len() {
            let e = unsafe { *core::ptr::addr_of!(TT[(self.hash as usize) & (TT_SIZE - 1)]) };
            if e.flag == 0 || e.key != self.hash || e.mv == 0 {
                break;
            }
            let mut l = List::new();
            self.legal_moves(&mut l);
            if !l.m[..l.n].contains(&e.mv) {
                break;
            }
            out[n] = e.mv as i32;
            n += 1;
            let u = self.make(e.mv);
            undo[n] = Some((e.mv, u));
        }
        for i in (0..=n).rev() {
            if let Some((m, u)) = undo[i].take() {
                self.unmake(m, u);
            }
        }
        n
    }
}

fn load(w: i32, h: i32, square: bool, white: bool, castling: u32, half: i32) -> Option<&'static mut Search> {
    if w < 9 || h < 8 || w > 15 || w * h > MAX as i32 {
        return None;
    }
    let n = w * h;
    let raw = unsafe { core::ptr::read(core::ptr::addr_of!(INPUT)) };
    if raw[..n as usize].iter().any(|&p| p != 0 && !b"KQRBNPxhedtcs".contains(&p)) {
        return None;
    }
    let m = if square { (w - 9) / 2 } else { 0 };
    let g = Geo {
        w,
        h,
        n,
        pal: m + 3,
        own: (h + 1) / 2,
        k: if square { m + 5 } else { 4 },
        rk: if square { m + 8 } else { 7 },
        rq: if square { m } else { 0 },
    };
    let s = unsafe {
        let p = core::ptr::addr_of_mut!(SEARCH) as *mut Search;
        core::ptr::write_bytes(p as *mut u8, 0, core::mem::size_of::<Search>());
        &mut *p
    };
    s.g = g;
    s.b = raw;
    for i in n as usize..MAX {
        s.b[i] = 0;
    }
    s.white = white;
    s.castle = castling as u8;
    s.half = half;
    s.kw = -1;
    s.kb = -1;
    // kích thước bàn nằm trong mã băm để bảng băm không lẫn giữa các loại bàn
    s.hash = mix((w as u64) << 16 | (h as u64) << 8 | square as u64) ^ mix(0x5000 | s.castle as u64);
    for i in 0..n {
        let p = s.b[i as usize];
        if p == 0 {
            continue;
        }
        s.hash ^= zob(p, i);
        if p == b'K' {
            s.kw = i;
        } else if p == b't' {
            s.kb = i;
        }
    }
    if !white {
        s.hash ^= SIDE;
    }
    Some(s)
}

/// Liệt kê nước hợp lệ (để đối chiếu với JS). Trả về số nước, hoặc -2 nếu thế cờ không hỗ trợ.
/// Mã nước: từ | đến<<8 | phong<<16 (1..4 = qrbn). Ghi vào bộ đệm trả về bởi list_ptr().
static mut LIST: [u32; MOVES] = [0; MOVES];
#[no_mangle]
pub extern "C" fn list_ptr() -> *mut u32 {
    core::ptr::addr_of_mut!(LIST) as *mut u32
}
#[no_mangle]
pub extern "C" fn legal(w: i32, h: i32, square: i32, white: i32, castling: u32) -> i32 {
    let Some(s) = load(w, h, square != 0, white != 0, castling, 0) else { return -2 };
    let mut l = List::new();
    s.legal_moves(&mut l);
    let dst = core::ptr::addr_of_mut!(LIST) as *mut u32;
    for i in 0..l.n {
        unsafe { *dst.add(i) = l.m[i] };
    }
    l.n as i32
}

/// Chấm một thế cờ. `played` = mã nước vừa đi (hoặc -1 nếu chỉ cần đánh giá thế cờ).
/// Kết quả ghi vào OUT: [0] nước tốt nhất, [1] điểm, [2] nước thứ nhì (-1), [3] điểm,
/// [4] điểm nước đã đi, [5] độ sâu, [6] số nước hợp lệ, [7] số nút, [8] số nước đáp,
/// [9..] chuỗi đáp trả sau nước đã đi. Điểm tính theo phe đang đi.
/// Trả về 0 ổn, 1 hết nước đi, -1 nước đã đi không hợp lệ, -2 thế cờ không hỗ trợ.
#[no_mangle]
pub extern "C" fn analyze(w: i32, h: i32, square: i32, white: i32, castling: u32, half: i32, played: i32, max_ms: f64, max_depth: i32) -> i32 {
    let start = unsafe { now() };
    let Some(s) = load(w, h, square != 0, white != 0, castling, half) else { return -2 };
    s.deadline = start + max_ms;
    let out = unsafe { &mut *core::ptr::addr_of_mut!(OUT) };
    for v in out.iter_mut() {
        *v = 0;
    }
    let mut root = List::new();
    s.legal_moves(&mut root);
    if root.n == 0 {
        out[1] = if !s.white || s.in_check(s.white) { -MATE } else { 0 };
        out[0] = -1;
        out[2] = -1;
        return 1;
    }
    let played = if played < 0 { None } else { Some(played as u32) };
    if let Some(p) = played {
        if !root.m[..root.n].contains(&p) {
            return -1;
        }
    }
    s.score_moves(&mut root, played.unwrap_or(0), 0);
    let root_hash = s.hash;
    for depth in 1..=max_depth.clamp(1, 40) {
        // độ sâu 1 luôn chạy trọn để lúc nào cũng có kết quả
        if depth == 1 {
            s.deadline = start + 1.0e9;
        }
        let (mut best, mut best_mv, mut second, mut second_mv, mut played_score) = (-INF, 0u32, -INF, 0u32, -INF);
        for i in 0..root.n {
            let m = root.pick(i);
            let exact = played == Some(m);
            let u = s.make(m);
            s.path[0] = root_hash;
            let v = if exact || i == 0 || depth == 1 {
                -s.negamax(depth - 1, -INF, INF, 1, true)
            } else {
                // chỉ cần điểm đúng cho hai nước đầu; còn lại kiểm tra có vượt nước thứ nhì không
                let floor = second.max(-INF + 1);
                let mut t = -s.negamax(depth - 1, -floor - 1, -floor, 1, true);
                if t > floor {
                    t = -s.negamax(depth - 1, -INF, -floor, 1, true);
                }
                t
            };
            s.unmake(m, u);
            if s.stop {
                break;
            }
            if exact {
                played_score = v;
            }
            // thứ tự cho vòng sau
            root.s[i] = v.max(-INF);
            if v > best {
                second = best;
                second_mv = best_mv;
                best = v;
                best_mv = m;
            } else if v > second {
                second = v;
                second_mv = m;
            }
        }
        if s.stop {
            break;
        }
        for i in 0..root.n {
            let m = root.m[i];
            root.s[i] = if m == best_mv {
                3
            } else if m == second_mv {
                2
            } else if played == Some(m) {
                1
            } else {
                0
            };
        }
        out[0] = best_mv as i32;
        out[1] = best;
        out[2] = if root.n > 1 { second_mv as i32 } else { -1 };
        out[3] = second;
        out[4] = if played.is_some() { played_score } else { best };
        out[5] = depth;
        out[6] = root.n as i32;
        let shown = played.unwrap_or(best_mv);
        let mut line = [0i32; 6];
        let n = s.line(shown, &mut line);
        out[8] = n as i32;
        out[9..9 + n].copy_from_slice(&line[..n]);
        s.deadline = start + max_ms;
        // đã thấy chiếu hết chắc chắn, hoặc vòng sau khó kịp
        if best.abs() > MATE - 100 && depth >= 4 {
            break;
        }
        if unsafe { now() } - start > max_ms * 0.6 {
            break;
        }
    }
    out[7] = s.nodes as i32;
    0
}
