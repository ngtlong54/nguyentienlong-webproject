// Xiangqi x Chess AI search (port of js/chess/mxengine.js). White = chess, black = xiangqi.
#![no_std]
#[panic_handler]
fn panic(_: &core::panic::PanicInfo) -> ! {
    loop {}
}

const MAX: usize = 240;
const CAP: i32 = 8;
static mut BOARD: [u8; MAX] = [0; MAX];
#[no_mangle]
pub extern "C" fn board_ptr() -> *mut u8 {
    core::ptr::addr_of_mut!(BOARD) as *mut u8
}

const D4: [(i32, i32); 4] = [(-1, 0), (1, 0), (0, -1), (0, 1)];
const DG: [(i32, i32); 4] = [(-1, -1), (-1, 1), (1, -1), (1, 1)];
const KN: [(i32, i32); 8] = [(-2, -1), (-2, 1), (-1, -2), (-1, 2), (1, -2), (1, 2), (2, -1), (2, 1)];

#[derive(Clone, Copy)]
struct Geo {
    w: i32,
    h: i32,
    pal: i32,
    own: i32,
    k: i32,
    rk: i32,
    rq: i32,
}

#[derive(Clone, Copy)]
struct Pos {
    b: [u8; MAX],
    white: bool,
    c: u8, // castling: K=1 Q=2
    h: i32,
}

// code: from | to<<8 | promo<<16 (1..4 = qrbn)
struct List {
    m: [u32; 384],
    o: [i32; 384],
    n: usize,
}
impl List {
    fn new() -> List {
        List { m: [0; 384], o: [0; 384], n: 0 }
    }
    fn push(&mut self, f: i32, t: i32, extra: u32) {
        if self.n < 384 {
            self.m[self.n] = f as u32 | (t as u32) << 8 | extra;
            self.n += 1;
        }
    }
}
fn from(m: u32) -> usize {
    (m & 255) as usize
}
fn to(m: u32) -> usize {
    ((m >> 8) & 255) as usize
}
fn black(p: u8) -> bool {
    p.is_ascii_lowercase()
}
fn value(p: u8) -> i32 {
    match p.to_ascii_uppercase() {
        b'D' | b'E' => 200,
        b'H' => 400,
        b'X' | b'Q' => 900,
        b'C' => 450,
        b'S' | b'P' => 100,
        b'R' => 500,
        b'B' => 330,
        b'N' => 320,
        _ => 0,
    }
}
impl Geo {
    fn ok(&self, r: i32, c: i32) -> bool {
        r >= 0 && r < self.h && c >= 0 && c < self.w
    }
}

fn xiangqi(g: &Geo, b: &[u8; MAX], out: &mut List) {
    for sq in 0..g.w * g.h {
        let p = b[sq as usize];
        if !black(p) {
            continue;
        }
        let (r, c) = (sq / g.w, sq % g.w);
        let get = |rr: i32, cc: i32| b[(rr * g.w + cc) as usize];
        let add = |out: &mut List, rr: i32, cc: i32| {
            if g.ok(rr, cc) && !black(get(rr, cc)) {
                out.push(sq, rr * g.w + cc, 0);
            }
        };
        match p {
            b'x' => {
                for (dr, dc) in D4 {
                    for n in 1..=CAP {
                        let (rr, cc) = (r + dr * n, c + dc * n);
                        if !g.ok(rr, cc) {
                            break;
                        }
                        add(out, rr, cc);
                        if get(rr, cc) != 0 {
                            break;
                        }
                    }
                }
            }
            b'h' => {
                for (dr, dc) in D4 {
                    if !g.ok(r + dr, c + dc) || get(r + dr, c + dc) != 0 {
                        continue;
                    }
                    for k in [-1, 1] {
                        add(out, if dr != 0 { r + 2 * dr } else { r + k }, if dr != 0 { c + k } else { c + 2 * dc });
                    }
                }
            }
            b'c' => {
                for (dr, dc) in D4 {
                    let mut seen = false;
                    for n in 1..=CAP {
                        let (rr, cc) = (r + dr * n, c + dc * n);
                        if !g.ok(rr, cc) {
                            break;
                        }
                        let occupied = get(rr, cc) != 0;
                        if !seen {
                            if occupied {
                                seen = true;
                            } else {
                                add(out, rr, cc);
                            }
                        } else if occupied {
                            add(out, rr, cc);
                            break;
                        }
                    }
                }
            }
            b't' | b'd' => {
                for (dr, dc) in if p == b't' { D4 } else { DG } {
                    let (rr, cc) = (r + dr, c + dc);
                    if g.ok(rr, cc) && cc >= g.pal && cc <= g.pal + 2 && rr <= 2 {
                        add(out, rr, cc);
                    }
                }
            }
            b'e' => {
                for (dr, dc) in DG {
                    let (rr, cc) = (r + 2 * dr, c + 2 * dc);
                    if g.ok(rr, cc) && get(r + dr, c + dc) == 0 && rr < g.own {
                        add(out, rr, cc);
                    }
                }
            }
            b's' => {
                add(out, r + 1, c);
                if r >= g.own {
                    add(out, r, c - 1);
                    add(out, r, c + 1);
                }
            }
            _ => {}
        }
    }
}

fn chess(g: &Geo, b: &[u8; MAX], out: &mut List) {
    for f in 0..g.w * g.h {
        let p = b[f as usize];
        if !b"KQRBNP".contains(&p) {
            continue;
        }
        let (r, c) = (f / g.w, f % g.w);
        let get = |rr: i32, cc: i32| b[(rr * g.w + cc) as usize];
        let add = |out: &mut List, t: i32| {
            if p == b'P' && t < g.w {
                for k in 1..=4u32 {
                    out.push(f, t, k << 16);
                }
            } else {
                out.push(f, t, 0);
            }
        };
        let step = |out: &mut List, dirs: &[(i32, i32)], max: i32| {
            for &(dr, dc) in dirs {
                for n in 1..=max {
                    let (rr, cc) = (r + dr * n, c + dc * n);
                    if !g.ok(rr, cc) {
                        break;
                    }
                    let q = get(rr, cc);
                    if !q.is_ascii_uppercase() {
                        add(out, rr * g.w + cc);
                    }
                    if q != 0 {
                        break;
                    }
                }
            }
        };
        match p {
            b'R' => step(out, &D4, CAP),
            b'B' => step(out, &DG, CAP),
            b'Q' => {
                step(out, &D4, CAP);
                step(out, &DG, CAP);
            }
            b'K' => {
                step(out, &D4, 1);
                step(out, &DG, 1);
            }
            b'N' => step(out, &KN, 1),
            _ if r > 0 => {
                if get(r - 1, c) == 0 {
                    add(out, f - g.w);
                    if r == g.h - 2 && get(r - 2, c) == 0 {
                        add(out, f - 2 * g.w);
                    }
                }
                for k in [-1, 1] {
                    if g.ok(r - 1, c + k) && black(get(r - 1, c + k)) {
                        add(out, (r - 1) * g.w + c + k);
                    }
                }
            }
            _ => {}
        }
    }
}

fn gen(g: &Geo, b: &[u8; MAX], white: bool, out: &mut List) {
    out.n = 0;
    if white {
        chess(g, b, out)
    } else {
        xiangqi(g, b, out)
    }
}

fn attacked(g: &Geo, b: &[u8; MAX], sq: usize, by_white: bool) -> bool {
    let mut l = List::new();
    gen(g, b, by_white, &mut l);
    l.m[..l.n].iter().any(|&m| to(m) == sq)
}

fn king(b: &[u8; MAX], white: bool) -> Option<usize> {
    let k = if white { b'K' } else { b't' };
    b.iter().position(|&p| p == k)
}

fn in_check(g: &Geo, b: &[u8; MAX], white: bool) -> bool {
    match king(b, white) {
        Some(k) => attacked(g, b, k, !white),
        None => false,
    }
}

fn apply(g: &Geo, s: &Pos, m: u32) -> Pos {
    let row = ((g.h - 1) * g.w) as usize;
    let home = row + g.k as usize;
    let (rk, rq) = (row + g.rk as usize, row + g.rq as usize);
    let mut b = s.b;
    let (f, t) = (from(m), to(m));
    let mut p = b[f];
    let capture = b[t] != 0;
    let pawn = p == b'P';
    if pawn && (t as i32) < g.w {
        let k = (m >> 16) & 15;
        p = if k == 0 { b'Q' } else { b"QRBN"[(k - 1) as usize] };
    }
    b[t] = p;
    b[f] = 0;
    if p == b'K' && f == home {
        if t == home + 2 && b[rk] == b'R' {
            b[home + 1] = b'R';
            b[rk] = 0;
        } else if t + 2 == home && b[rq] == b'R' {
            b[home - 1] = b'R';
            b[rq] = 0;
        }
    }
    let mut c = 0;
    if b[home] == b'K' {
        if s.c & 1 != 0 && b[rk] == b'R' {
            c |= 1;
        }
        if s.c & 2 != 0 && b[rq] == b'R' {
            c |= 2;
        }
    }
    Pos { b, white: !s.white, c, h: if capture || pawn { 0 } else { s.h + 1 } }
}

fn castles(g: &Geo, s: &Pos, out: &mut List) {
    let row = (g.h - 1) * g.w;
    let home = row + g.k;
    let b = &s.b;
    if !s.white || b[home as usize] != b'K' || s.c == 0 || attacked(g, b, home as usize, false) {
        return;
    }
    let safe = |t: i32| {
        let mut n = *b;
        n[home as usize] = 0;
        n[t as usize] = b'K';
        !attacked(g, &n, t as usize, false)
    };
    for (bit, rook, dir) in [(1, g.rk, 1), (2, g.rq, -1)] {
        if s.c & bit == 0 || b[(row + rook) as usize] != b'R' {
            continue;
        }
        if (g.k.min(rook) + 1..g.k.max(rook)).any(|x| b[(row + x) as usize] != 0) {
            continue;
        }
        if safe(home + dir) && safe(home + 2 * dir) {
            out.push(home, home + 2 * dir, 0);
        }
    }
}

fn order(s: &Pos, l: &mut List) {
    for i in 0..l.n {
        let m = l.m[i];
        let t = s.b[to(m)];
        let o = if t == 0 {
            0
        } else if t == b't' || t == b'T' || t == b'K' {
            1_000_000
        } else {
            value(t) * 10 - value(s.b[from(m)]) / 10
        };
        let mut j = i;
        while j > 0 && l.o[j - 1] < o {
            l.m[j] = l.m[j - 1];
            l.o[j] = l.o[j - 1];
            j -= 1;
        }
        l.m[j] = m;
        l.o[j] = o;
    }
}

fn eval(g: &Geo, b: &[u8; MAX]) -> i32 {
    let mid = (g.w - 1) / 2;
    let mut sum = 0;
    for i in 0..g.w * g.h {
        let p = b[i as usize];
        if p == 0 {
            continue;
        }
        let w = p.is_ascii_uppercase();
        let r = i / g.w;
        let adv = if w { g.h - 1 - r } else { r };
        let mut v = value(p) + (4 - (i % g.w - mid).abs()).max(0) * 4;
        match p.to_ascii_uppercase() {
            b'P' => v += adv * 8,
            b'S' if adv >= g.own => v += 80,
            _ => {}
        }
        sum += if w { v } else { -v };
    }
    sum
}

fn search(g: &Geo, s: &Pos, depth: i32, mut a: i32, beta: i32) -> i32 {
    if king(&s.b, s.white).is_none() {
        return -100000 - depth;
    }
    let stand = eval(g, &s.b) * if s.white { 1 } else { -1 };
    if depth <= 0 {
        if stand >= beta || depth <= -2 {
            return stand;
        }
        a = a.max(stand);
    }
    let mut l = List::new();
    gen(g, &s.b, s.white, &mut l);
    if depth <= 0 {
        let mut n = 0;
        for i in 0..l.n {
            if s.b[to(l.m[i])] != 0 {
                l.m[n] = l.m[i];
                n += 1;
            }
        }
        l.n = n;
    }
    order(s, &mut l);
    let mut any = false;
    for &m in &l.m[..l.n] {
        let next = apply(g, s, m);
        if in_check(g, &next.b, s.white) {
            continue;
        }
        any = true;
        let v = -search(g, &next, depth - 1, -beta, -a);
        if v > a {
            a = v;
            if a >= beta {
                break;
            }
        }
    }
    if depth > 0 && !any {
        return if !s.white || in_check(g, &s.b, s.white) { -100000 - depth } else { 0 };
    }
    a
}

/// Returns the move code, -1 if there is no legal move, -2 if the board has other pieces.
#[no_mangle]
pub extern "C" fn best_move(w: i32, h: i32, square: i32, white: i32, castling: u32, halfmove: i32, depth: i32, noise: f64, seed: u32) -> i32 {
    if w < 9 || h < 8 || w * h > MAX as i32 {
        return -2;
    }
    let raw = unsafe { core::ptr::read(core::ptr::addr_of!(BOARD)) };
    if raw.iter().any(|&p| p != 0 && !b"KQRBNPxhedtcs".contains(&p)) {
        return -2;
    }
    let m = if square != 0 { (w - 9) / 2 } else { 0 };
    let sq = square != 0;
    let g = Geo {
        w,
        h,
        pal: m + 3,
        own: (h + 1) / 2,
        k: if sq { m + 5 } else { 4 },
        rk: if sq { m + 8 } else { 7 },
        rq: if sq { m } else { 0 },
    };
    let s = Pos { b: raw, white: white != 0, c: castling as u8, h: halfmove };
    let mut seed = seed | 1;
    let mut l = List::new();
    gen(&g, &s.b, s.white, &mut l);
    let mut n = 0;
    for i in 0..l.n {
        if !in_check(&g, &apply(&g, &s, l.m[i]).b, s.white) {
            l.m[n] = l.m[i];
            n += 1;
        }
    }
    l.n = n;
    castles(&g, &s, &mut l);
    order(&s, &mut l);
    let (mut best, mut chosen) = (-1e12, -1);
    for &mv in &l.m[..l.n] {
        seed ^= seed << 13;
        seed ^= seed >> 17;
        seed ^= seed << 5;
        let v = -search(&g, &apply(&g, &s, mv), depth - 1, -1_000_000_000, 1_000_000_000) as f64
            + seed as f64 / 4294967296.0 * noise;
        if v > best {
            best = v;
            chosen = mv as i32;
        }
    }
    chosen
}
