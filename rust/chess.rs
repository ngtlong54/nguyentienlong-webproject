// Chess AI search (port of pseudo/legal/qs/neg/best from js/chess/chessengine.js), standard rules.
#![no_std]
#[panic_handler]
fn panic(_: &core::panic::PanicInfo) -> ! {
    loop {}
}

static mut BOARD: [u8; 64] = [0; 64];
#[no_mangle]
pub extern "C" fn board_ptr() -> *mut u8 {
    core::ptr::addr_of_mut!(BOARD) as *mut u8
}

// Admin "break the rules" mask: bit0 K, 1 Q, 2 R, 3 B, 4 N, 5 P (order of RL.cv in freeboard.js).
static mut RULES: u32 = 0;
#[no_mangle]
pub extern "C" fn set_rules(mask: u32) {
    unsafe { core::ptr::write(core::ptr::addr_of_mut!(RULES), mask) }
}
fn rules() -> u32 {
    unsafe { core::ptr::read(core::ptr::addr_of!(RULES)) }
}

// Extra target squares of the piece on sq (port of extra() in freeboard.js).
fn extra(b: &[u8; 64], sq: i32, visit: &mut dyn FnMut(i32)) {
    let p = b[sq as usize];
    let w = p.is_ascii_uppercase();
    let u = p.to_ascii_uppercase();
    let Some(bit) = b"KQRBNP".iter().position(|&x| x == u) else { return };
    if rules() & (1 << bit) == 0 {
        return;
    }
    let (r, c) = (sq / 8, sq % 8);
    let mut add = |y: i32, x: i32| {
        if !ok(y, x) {
            return false;
        }
        if !own(at(b, y, x), w) {
            visit(y * 8 + x);
        }
        true
    };
    let all = DR.iter().chain(DB.iter());
    match u {
        b'K' => {
            for &(dy, dx) in all {
                for i in 1..=2 {
                    let (y, x) = (r + dy * i, c + dx * i);
                    if !add(y, x) || at(b, y, x) != 0 {
                        break;
                    }
                }
            }
        }
        b'R' | b'B' => {
            for (dy, dx) in if u == b'R' { DR } else { DB } {
                for i in 1..12 {
                    if !add(r + dy * i, c + dx * i) {
                        break;
                    }
                }
            }
        }
        b'Q' => {
            for (dy, dx) in DN {
                add(r + dy, c + dx);
            }
        }
        b'N' => {
            for (dy, dx) in [(-3, -1), (-3, 1), (-1, -3), (-1, 3), (1, -3), (1, 3), (3, -1), (3, 1)] {
                add(r + dy, c + dx);
            }
        }
        _ => {
            for &(dy, dx) in all {
                add(r + dy, c + dx);
            }
        }
    }
}

fn extra_attack(b: &[u8; 64], sq: i32, by_white: bool) -> bool {
    let mut hit = false;
    if rules() != 0 {
        for f in 0..64 {
            if own(b[f as usize], by_white) {
                extra(b, f, &mut |t| hit |= t == sq);
            }
        }
    }
    hit
}

const DN: [(i32, i32); 8] = [(-2, -1), (-2, 1), (-1, -2), (-1, 2), (1, -2), (1, 2), (2, -1), (2, 1)];
const DK: [(i32, i32); 8] = [(-1, -1), (-1, 0), (-1, 1), (0, -1), (0, 1), (1, -1), (1, 0), (1, 1)];
const DR: [(i32, i32); 4] = [(-1, 0), (1, 0), (0, -1), (0, 1)];
const DB: [(i32, i32); 4] = [(-1, -1), (-1, 1), (1, -1), (1, 1)];

#[derive(Clone, Copy)]
struct Pos {
    b: [u8; 64],
    white: bool,
    c: u8, // castling: K=1 Q=2 k=4 q=8
    ep: i32,
    h: i32,
}

// code: from | to<<8 | promo<<16 (1..4 = qrbn) | double 1<<20 | en passant 1<<21 | castle<<22
#[derive(Clone, Copy)]
struct List {
    m: [u32; 512],
    o: [i32; 512],
    n: usize,
}
impl List {
    fn new() -> List {
        List { m: [0; 512], o: [0; 512], n: 0 }
    }
    fn push(&mut self, f: i32, t: i32, extra: u32) {
        if self.n < 512 {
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
fn promo(m: u32) -> u32 {
    (m >> 16) & 15
}
fn ok(r: i32, c: i32) -> bool {
    r >= 0 && r < 8 && c >= 0 && c < 8
}
fn at(b: &[u8; 64], r: i32, c: i32) -> u8 {
    b[(r * 8 + c) as usize]
}
fn own(p: u8, white: bool) -> bool {
    p != 0 && p.is_ascii_uppercase() == white
}
fn piece(p: u8, white: bool) -> u8 {
    if white { p } else { p.to_ascii_lowercase() }
}
fn value(p: u8) -> i32 {
    match p.to_ascii_uppercase() {
        b'P' => 100,
        b'N' => 320,
        b'B' => 330,
        b'R' => 500,
        b'Q' => 900,
        _ => 0,
    }
}

fn attacked(b: &[u8; 64], sq: i32, by_white: bool) -> bool {
    if extra_attack(b, sq, by_white) {
        return true;
    }
    let (r, c) = (sq / 8, sq % 8);
    let pr = r + if by_white { 1 } else { -1 };
    let is = |rr: i32, cc: i32, p: u8| ok(rr, cc) && at(b, rr, cc) == piece(p, by_white);
    if is(pr, c - 1, b'P') || is(pr, c + 1, b'P') {
        return true;
    }
    if DN.iter().any(|d| is(r + d.0, c + d.1, b'N')) || DK.iter().any(|d| is(r + d.0, c + d.1, b'K')) {
        return true;
    }
    for (dirs, slider) in [(DR, b'R'), (DB, b'B')] {
        for (dr, dc) in dirs {
            let (mut rr, mut cc) = (r + dr, c + dc);
            while ok(rr, cc) {
                let p = at(b, rr, cc);
                if p != 0 {
                    if p == piece(slider, by_white) || p == piece(b'Q', by_white) {
                        return true;
                    }
                    break;
                }
                rr += dr;
                cc += dc;
            }
        }
    }
    false
}

fn in_check(b: &[u8; 64], white: bool) -> bool {
    let k = piece(b'K', white);
    match b.iter().position(|&p| p == k) {
        Some(i) => attacked(b, i as i32, !white),
        None => false,
    }
}

fn pseudo(s: &Pos, out: &mut List) {
    let (b, w) = (&s.b, s.white);
    out.n = 0;
    for sq in 0..64i32 {
        let p = b[sq as usize];
        if !own(p, w) {
            continue;
        }
        let u = p.to_ascii_uppercase();
        let (r, c) = (sq / 8, sq % 8);
        if u == b'P' {
            let dir = if w { -1 } else { 1 };
            let (start, last) = if w { (6, 0) } else { (1, 7) };
            let rr = r + dir;
            let add = |out: &mut List, t: i32| {
                if t / 8 == last {
                    for k in 1..=4u32 {
                        out.push(sq, t, k << 16);
                    }
                } else {
                    out.push(sq, t, 0);
                }
            };
            if ok(rr, c) && at(b, rr, c) == 0 {
                add(out, rr * 8 + c);
                if r == start && at(b, r + 2 * dir, c) == 0 {
                    out.push(sq, (r + 2 * dir) * 8 + c, 1 << 20);
                }
            }
            for cc in [c - 1, c + 1] {
                if !ok(rr, cc) {
                    continue;
                }
                let t = rr * 8 + cc;
                if own(b[t as usize], !w) {
                    add(out, t);
                } else if t == s.ep {
                    out.push(sq, t, 1 << 21);
                }
            }
        } else if u == b'N' || u == b'K' {
            for d in if u == b'N' { DN } else { DK } {
                let (rr, cc) = (r + d.0, c + d.1);
                if ok(rr, cc) && !own(at(b, rr, cc), w) {
                    out.push(sq, rr * 8 + cc, 0);
                }
            }
            let k0: i32 = if w { 60 } else { 4 };
            if u == b'K' && sq == k0 && !attacked(b, k0, !w) {
                let empty = |i: i32| b[i as usize] == 0;
                let rook = piece(b'R', w);
                let safe = |i: i32| !attacked(b, i, !w);
                let (king_side, queen_side) = if w { (1, 2) } else { (4, 8) };
                if s.c & king_side != 0 && empty(k0 + 1) && empty(k0 + 2) && b[(k0 + 3) as usize] == rook && safe(k0 + 1) && safe(k0 + 2) {
                    out.push(k0, k0 + 2, 1 << 22);
                }
                if s.c & queen_side != 0 && empty(k0 - 1) && empty(k0 - 2) && empty(k0 - 3) && b[(k0 - 4) as usize] == rook && safe(k0 - 1) && safe(k0 - 2) {
                    out.push(k0, k0 - 2, 2 << 22);
                }
            }
        } else {
            let straight = u == b'R' || u == b'Q';
            let diagonal = u == b'B' || u == b'Q';
            for (j, &(dr, dc)) in DR.iter().chain(DB.iter()).enumerate() {
                if (j < 4 && !straight) || (j >= 4 && !diagonal) {
                    continue;
                }
                let (mut rr, mut cc) = (r + dr, c + dc);
                while ok(rr, cc) {
                    let q = at(b, rr, cc);
                    if q != 0 {
                        if own(q, !w) {
                            out.push(sq, rr * 8 + cc, 0);
                        }
                        break;
                    }
                    out.push(sq, rr * 8 + cc, 0);
                    rr += dr;
                    cc += dc;
                }
            }
        }
    }
    if rules() != 0 {
        add_extra(s, out);
    }
}

fn add_extra(s: &Pos, out: &mut List) {
    let mut seen = [0u64; 64];
    for &m in &out.m[..out.n] {
        seen[from(m)] |= 1 << to(m);
    }
    for f in 0..64i32 {
        let p = s.b[f as usize];
        if !own(p, s.white) {
            continue;
        }
        extra(&s.b, f, &mut |t| {
            if seen[f as usize] & (1 << t) != 0 {
                return;
            }
            seen[f as usize] |= 1 << t;
            if (p == b'P' && t < 8) || (p == b'p' && t >= 56) {
                for k in 1..=4u32 {
                    out.push(f, t, k << 16);
                }
            } else {
                out.push(f, t, 0);
            }
        });
    }
}

fn apply(s: &Pos, m: u32) -> Pos {
    let mut b = s.b;
    let (f, t, w) = (from(m), to(m), s.white);
    let p = b[f];
    let mut capture = b[t] != 0;
    b[t] = match promo(m) {
        0 => p,
        k => piece(b"QRBN"[(k - 1) as usize], w),
    };
    b[f] = 0;
    if m & (1 << 21) != 0 {
        b[if w { t + 8 } else { t - 8 }] = 0;
        capture = true;
    }
    match (m >> 22) & 3 {
        1 => {
            b[t - 1] = b[t + 1];
            b[t + 1] = 0;
        }
        2 => {
            b[t + 1] = b[t - 2];
            b[t - 2] = 0;
        }
        _ => {}
    }
    let mut c = s.c;
    if p == b'K' {
        c &= !3;
    }
    if p == b'k' {
        c &= !12;
    }
    for (square, bit) in [(63, 1), (56, 2), (7, 4), (0, 8)] {
        if f == square || t == square {
            c &= !bit;
        }
    }
    Pos {
        b,
        white: !w,
        c,
        ep: if m & (1 << 20) != 0 { ((f + t) / 2) as i32 } else { -1 },
        h: if p == b'P' || p == b'p' || capture { 0 } else { s.h + 1 },
    }
}

fn legal(s: &Pos, out: &mut List) {
    pseudo(s, out);
    let mut n = 0;
    for i in 0..out.n {
        let m = out.m[i];
        if !in_check(&apply(s, m).b, s.white) {
            out.m[n] = m;
            n += 1;
        }
    }
    out.n = n;
}

// Stable sort, the same order as Array.sort in the JS version.
fn order(s: &Pos, l: &mut List) {
    for i in 0..l.n {
        let m = l.m[i];
        let t = s.b[to(m)];
        let mut o = if t == 0 { 0 } else { value(t) * 10 - value(s.b[from(m)]) / 10 };
        if promo(m) == 1 {
            o += 8000;
        }
        if m & (1 << 21) != 0 {
            o += 900;
        }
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

fn eval(b: &[u8; 64]) -> i32 {
    let mut s = 0;
    for i in 0..64 {
        let p = b[i];
        if p == 0 {
            continue;
        }
        let w = p.is_ascii_uppercase();
        let (r, c) = (i as i32 / 8, i as i32 % 8);
        let centre = c.min(7 - c) + r.min(7 - r);
        let mut v = value(p);
        match p.to_ascii_uppercase() {
            b'P' => {
                let adv = if w { 6 - r } else { r - 1 };
                v += adv * 7 + if c >= 2 && c <= 5 { adv * 3 } else { 0 };
            }
            b'N' | b'B' => v += centre * 7,
            b'Q' => v += centre * 2,
            b'K' => v += (if r == if w { 7 } else { 0 } { 14 } else { 0 }) - centre * 3,
            _ => {}
        }
        s += if w { v } else { -v };
    }
    s
}

fn quiet(s: &Pos, mut a: i32, beta: i32, depth: i32) -> i32 {
    let stand = eval(&s.b) * if s.white { 1 } else { -1 };
    if stand >= beta {
        return stand;
    }
    a = a.max(stand);
    if depth <= 0 {
        return a;
    }
    let mut l = List::new();
    pseudo(s, &mut l);
    let mut n = 0;
    for i in 0..l.n {
        let m = l.m[i];
        if s.b[to(m)] != 0 || m & (1 << 21) != 0 || promo(m) != 0 {
            l.m[n] = m;
            n += 1;
        }
    }
    l.n = n;
    order(s, &mut l);
    for &m in &l.m[..l.n] {
        let next = apply(s, m);
        if in_check(&next.b, s.white) {
            continue;
        }
        let v = -quiet(&next, -beta, -a, depth - 1);
        if v > a {
            a = v;
            if a >= beta {
                break;
            }
        }
    }
    a
}

fn search(s: &Pos, depth: i32, mut a: i32, beta: i32) -> i32 {
    if depth <= 0 {
        return quiet(s, a, beta, 4);
    }
    let mut l = List::new();
    legal(s, &mut l);
    if l.n == 0 {
        return if in_check(&s.b, s.white) { -100000 - depth } else { 0 };
    }
    if s.h >= 100 {
        return 0;
    }
    order(s, &mut l);
    for &m in &l.m[..l.n] {
        let v = -search(&apply(s, m), depth - 1, -beta, -a);
        if v > a {
            a = v;
            if a >= beta {
                break;
            }
        }
    }
    a
}

/// Returns the move code, -1 if there is no legal move, -2 if the board has other pieces.
#[no_mangle]
pub extern "C" fn best_move(white: i32, castling: u32, ep: i32, halfmove: i32, depth: i32, noise: f64, seed: u32) -> i32 {
    let b = unsafe { core::ptr::read(core::ptr::addr_of!(BOARD)) };
    if b.iter().any(|&p| p != 0 && !b"PNBRQK".contains(&p.to_ascii_uppercase())) {
        return -2;
    }
    let s = Pos { b, white: white != 0, c: castling as u8, ep, h: halfmove };
    let mut seed = seed | 1;
    let mut l = List::new();
    legal(&s, &mut l);
    order(&s, &mut l);
    let (mut best, mut chosen) = (-1e12, -1);
    for &m in &l.m[..l.n] {
        seed ^= seed << 13;
        seed ^= seed >> 17;
        seed ^= seed << 5;
        let v = -search(&apply(&s, m), depth - 1, -1_000_000_000, 1_000_000_000) as f64
            + seed as f64 / 4294967296.0 * noise;
        if v > best {
            best = v;
            chosen = m as i32;
        }
    }
    chosen
}

// Rules API for the UI: legal moves and game status (standard pieces only).
static mut MOVES: [u32; 512] = [0; 512];
#[no_mangle]
pub extern "C" fn moves_ptr() -> *const u32 {
    core::ptr::addr_of!(MOVES) as *const u32
}

fn read_pos(white: i32, castling: u32, ep: i32, halfmove: i32) -> Option<Pos> {
    let b = unsafe { core::ptr::read(core::ptr::addr_of!(BOARD)) };
    if b.iter().any(|&p| p != 0 && !b"PNBRQK".contains(&p.to_ascii_uppercase())) {
        return None;
    }
    Some(Pos { b, white: white != 0, c: castling as u8, ep, h: halfmove })
}

/// Writes the legal move codes to MOVES and returns their count, or -2 for other pieces.
#[no_mangle]
pub extern "C" fn legal_moves(white: i32, castling: u32, ep: i32, halfmove: i32) -> i32 {
    let Some(s) = read_pos(white, castling, ep, halfmove) else { return -2 };
    let mut l = List::new();
    legal(&s, &mut l);
    unsafe { core::ptr::write(core::ptr::addr_of_mut!(MOVES), l.m) };
    l.n as i32
}

fn insufficient(b: &[u8; 64]) -> bool {
    let mut rest = b.iter().filter(|&&p| p != 0 && p != b'K' && p != b'k');
    match (rest.next(), rest.next()) {
        (None, _) => true,
        (Some(p), None) => matches!(p.to_ascii_uppercase(), b'B' | b'N'),
        _ => false,
    }
}

/// 0 playing, 1 mate, 2 stalemate, 3 fifty moves, 4 insufficient material, -2 other pieces.
#[no_mangle]
pub extern "C" fn status(white: i32, castling: u32, ep: i32, halfmove: i32) -> i32 {
    let Some(s) = read_pos(white, castling, ep, halfmove) else { return -2 };
    let mut l = List::new();
    legal(&s, &mut l);
    if l.n == 0 {
        if in_check(&s.b, s.white) { 1 } else { 2 }
    } else if s.h >= 100 {
        3
    } else if insufficient(&s.b) {
        4
    } else {
        0
    }
}
