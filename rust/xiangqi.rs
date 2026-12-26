// Xiangqi AI search, standard rules only (port of best/neg/gen from js/xiangqi/xqengine.js).
#![no_std]

#[panic_handler]
fn panic(_: &core::panic::PanicInfo) -> ! {
    loop {}
}

type Board = [u8; 90];
// JavaScript writes the board here: 0 = empty, uppercase = red, lowercase = black.
static mut BOARD: Board = [0; 90];

#[no_mangle]
pub extern "C" fn board_ptr() -> *mut u8 {
    core::ptr::addr_of_mut!(BOARD) as *mut u8
}

const DR: [(i32, i32); 4] = [(-1, 0), (1, 0), (0, -1), (0, 1)];
const DX: [(i32, i32); 4] = [(-1, -1), (-1, 1), (1, -1), (1, 1)];

// Admin "break the rules" mask: bits follow T D E H X C S (RL.xq in freeboard.js).
static mut RULES: u32 = 0;
#[no_mangle]
pub extern "C" fn set_rules(mask: u32) {
    unsafe { core::ptr::write(core::ptr::addr_of_mut!(RULES), mask) }
}
fn rules() -> u32 {
    unsafe { core::ptr::read(core::ptr::addr_of!(RULES)) }
}

// Extra target squares of the piece on sq (port of extra() in freeboard.js).
fn extra(b: &Board, sq: i32, visit: &mut dyn FnMut(i32)) {
    let p = b[sq as usize];
    let red = p.is_ascii_uppercase();
    let u = p.to_ascii_uppercase();
    let Some(bit) = b"TDEHXCS".iter().position(|&x| x == u) else { return };
    if rules() & (1 << bit) == 0 {
        return;
    }
    let (r, c) = (sq / 9, sq % 9);
    let mut add = |y: i32, x: i32| {
        if !inside(y, x) {
            return false;
        }
        if !mine(at(b, y, x), red) {
            visit(y * 9 + x);
        }
        true
    };
    match u {
        b'T' => {
            for &(dy, dx) in DR.iter().chain(DX.iter()) {
                add(r + dy, c + dx);
            }
        }
        b'D' | b'E' => {
            let k = if u == b'E' { 2 } else { 1 };
            for (dy, dx) in DX {
                add(r + k * dy, c + k * dx);
            }
        }
        b'H' => {
            for (dy, dx) in [(-2, -1), (-2, 1), (-1, -2), (-1, 2), (1, -2), (1, 2), (2, -1), (2, 1)] {
                add(r + dy, c + dx);
            }
        }
        b'S' => {
            for (dy, dx) in DR {
                add(r + dy, c + dx);
            }
        }
        _ => {
            for (dy, dx) in DR {
                for i in 1..12 {
                    if !add(r + dy * i, c + dx * i) {
                        break;
                    }
                }
            }
        }
    }
}

fn add_extra(b: &Board, red: bool, out: &mut List) {
    let mut seen = [0u128; 90];
    for m in &out.m[..out.n] {
        seen[m.f as usize] |= 1 << m.t;
    }
    for f in 0..90i32 {
        if !mine(b[f as usize], red) {
            continue;
        }
        extra(b, f, &mut |t| {
            if seen[f as usize] & (1 << t) == 0 && out.n < 512 {
                seen[f as usize] |= 1 << t;
                out.m[out.n] = Move { f: f as u8, t: t as u8, o: 0 };
                out.n += 1;
            }
        });
    }
}

#[derive(Clone, Copy)]
struct Move {
    f: u8,
    t: u8,
    o: i32,
}

struct List {
    m: [Move; 512],
    n: usize,
}

fn mine(p: u8, red: bool) -> bool {
    p != 0 && p.is_ascii_uppercase() == red
}
fn inside(r: i32, c: i32) -> bool {
    r >= 0 && r < 10 && c >= 0 && c < 9
}
fn at(b: &Board, r: i32, c: i32) -> u8 {
    b[(r * 9 + c) as usize]
}
fn value(p: u8) -> i32 {
    match p.to_ascii_uppercase() {
        b'D' | b'E' => 200,
        b'H' => 400,
        b'X' => 900,
        b'C' => 450,
        b'S' => 100,
        _ => 0,
    }
}

fn gen(b: &Board, red: bool, out: &mut List) {
    out.n = 0;
    for sq in 0..90i32 {
        let p = b[sq as usize];
        if !mine(p, red) {
            continue;
        }
        let (r, c) = (sq / 9, sq % 9);
        let mut add = |rr: i32, cc: i32| {
            if inside(rr, cc) && !mine(at(b, rr, cc), red) && out.n < 512 {
                out.m[out.n] = Move { f: sq as u8, t: (rr * 9 + cc) as u8, o: 0 };
                out.n += 1;
            }
        };
        match p.to_ascii_uppercase() {
            b'X' => {
                for (dr, dc) in DR {
                    for n in 1..=9 {
                        let (rr, cc) = (r + dr * n, c + dc * n);
                        if !inside(rr, cc) {
                            break;
                        }
                        add(rr, cc);
                        if at(b, rr, cc) != 0 {
                            break;
                        }
                    }
                }
            }
            b'H' => {
                for (dr, dc) in DR {
                    if !inside(r + dr, c + dc) || at(b, r + dr, c + dc) != 0 {
                        continue;
                    }
                    for k in [-1, 1] {
                        add(
                            if dr != 0 { r + 2 * dr } else { r + k },
                            if dr != 0 { c + k } else { c + 2 * dc },
                        );
                    }
                }
            }
            b'C' => {
                for (dr, dc) in DR {
                    let mut seen = false;
                    for n in 1..=9 {
                        let (rr, cc) = (r + dr * n, c + dc * n);
                        if !inside(rr, cc) {
                            break;
                        }
                        let occupied = at(b, rr, cc) != 0;
                        if !seen {
                            if occupied {
                                seen = true;
                            } else {
                                add(rr, cc);
                            }
                        } else if occupied {
                            add(rr, cc);
                            break;
                        }
                    }
                }
            }
            ty @ (b'T' | b'D') => {
                for (dr, dc) in if ty == b'T' { DR } else { DX } {
                    let (rr, cc) = (r + dr, c + dc);
                    if cc >= 3 && cc <= 5 && (if red { rr >= 7 } else { rr <= 2 }) {
                        add(rr, cc);
                    }
                }
            }
            b'E' => {
                for (dr, dc) in DX {
                    let (rr, cc) = (r + 2 * dr, c + 2 * dc);
                    if !inside(rr, cc) || at(b, r + dr, c + dc) != 0 {
                        continue;
                    }
                    if if red { rr >= 5 } else { rr <= 4 } {
                        add(rr, cc);
                    }
                }
            }
            b'S' => {
                add(r + if red { -1 } else { 1 }, c);
                if if red { r <= 4 } else { r >= 5 } {
                    add(r, c - 1);
                    add(r, c + 1);
                }
            }
            _ => {}
        }
    }
    if rules() != 0 {
        add_extra(b, red, out);
    }
}

fn empty_list() -> List {
    List { m: [Move { f: 0, t: 0, o: 0 }; 512], n: 0 }
}

fn king(b: &Board, red: bool) -> Option<usize> {
    let k = if red { b'T' } else { b't' };
    b.iter().position(|&p| p == k)
}

fn in_check(b: &Board, red: bool) -> bool {
    let Some(k) = king(b, red) else { return false };
    let mut l = empty_list();
    gen(b, !red, &mut l);
    if l.m[..l.n].iter().any(|m| m.t as usize == k) {
        return true;
    }
    // generals facing each other
    let other = if red { b't' } else { b'T' };
    for d in [-9i32, 9] {
        let mut i = k as i32 + d;
        while i >= 0 && i < 90 {
            if b[i as usize] != 0 {
                if b[i as usize] == other {
                    return true;
                }
                break;
            }
            i += d;
        }
    }
    false
}

fn apply(b: &Board, m: Move) -> Board {
    let mut n = *b;
    n[m.t as usize] = n[m.f as usize];
    n[m.f as usize] = 0;
    n
}

fn eval(b: &Board) -> i32 {
    let mut s = 0;
    for i in 0..90 {
        let p = b[i];
        if p == 0 {
            continue;
        }
        let red = p.is_ascii_uppercase();
        let (r, c) = (i as i32 / 9, i as i32 % 9);
        let adv = if red { 9 - r } else { r };
        let mut v = value(p);
        match p.to_ascii_uppercase() {
            b'S' if adv >= 5 => v += 80 + (4 - (c - 4).abs()) * 10,
            b'H' => v += (4 - (c - 4).abs()) * 6 + adv.min(7) * 5,
            b'X' => v += adv.min(8) * 4,
            b'C' if c == 4 => v += 25,
            _ => {}
        }
        s += if red { v } else { -v };
    }
    s
}

// Stable sort, captures first: the same order as Array.sort in the JS version.
fn order(b: &Board, l: &mut List) {
    for i in 0..l.n {
        let m = l.m[i];
        let t = b[m.t as usize];
        l.m[i].o = if t == 0 {
            0
        } else if t.to_ascii_uppercase() == b'T' {
            1_000_000
        } else {
            value(t) * 10 - value(b[m.f as usize]) / 10
        };
    }
    for i in 1..l.n {
        let m = l.m[i];
        let mut j = i;
        while j > 0 && l.m[j - 1].o < m.o {
            l.m[j] = l.m[j - 1];
            j -= 1;
        }
        l.m[j] = m;
    }
}

fn search(b: &Board, red: bool, depth: i32, mut a: i32, beta: i32) -> i32 {
    if king(b, red).is_none() {
        return -100000 - depth;
    }
    let stand = eval(b) * if red { 1 } else { -1 };
    if depth <= 0 {
        if stand >= beta || depth <= -3 {
            return stand;
        }
        a = a.max(stand);
    }
    let mut l = empty_list();
    gen(b, red, &mut l);
    order(b, &mut l);
    let mut any = false;
    for &m in &l.m[..l.n] {
        if depth <= 0 && b[m.t as usize] == 0 {
            continue;
        }
        let n = apply(b, m);
        if in_check(&n, red) {
            continue;
        }
        any = true;
        let v = -search(&n, !red, depth - 1, -beta, -a);
        if v > a {
            a = v;
            if a >= beta {
                break;
            }
        }
    }
    if depth > 0 && !any {
        return -100000 - depth;
    }
    a
}

/// Returns from * 256 + to, -1 if there is no legal move, -2 if the board has non-xiangqi pieces.
#[no_mangle]
pub extern "C" fn best_move(red: i32, depth: i32, noise: f64, seed: u32) -> i32 {
    let b: Board = unsafe { core::ptr::read(core::ptr::addr_of!(BOARD)) };
    if b.iter().any(|&p| p != 0 && !b"TDEHXCS".contains(&p.to_ascii_uppercase())) {
        return -2;
    }
    let red = red != 0;
    let mut seed = seed | 1;
    let mut l = empty_list();
    gen(&b, red, &mut l);
    order(&b, &mut l);
    let (mut best, mut chosen) = (-1e12, -1);
    for &m in &l.m[..l.n] {
        let n = apply(&b, m);
        if in_check(&n, red) {
            continue;
        }
        seed ^= seed << 13;
        seed ^= seed >> 17;
        seed ^= seed << 5;
        let v = -search(&n, !red, depth - 1, -1_000_000_000, 1_000_000_000) as f64
            + seed as f64 / 4294967296.0 * noise;
        if v > best {
            best = v;
            chosen = m.f as i32 * 256 + m.t as i32;
        }
    }
    chosen
}
