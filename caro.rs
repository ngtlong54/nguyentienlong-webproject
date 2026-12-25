// Caro AI for boards up to 15x15 (port of ls/mvG from js/caro/caro.js).
// Build: rustc --target wasm32-unknown-unknown --crate-type cdylib -C opt-level=3 -C panic=abort -C strip=symbols rust/caro.rs -o wasm/caro.wasm
#![no_std]

#[panic_handler]
fn panic(_: &core::panic::PanicInfo) -> ! {
    loop {}
}

const MAX: usize = 15 * 15;
// 0 = empty, 1 = X, 2 = O. JavaScript writes the board here.
static mut BOARD: [u8; MAX] = [0; MAX];

#[no_mangle]
pub extern "C" fn board_ptr() -> *mut u8 {
    core::ptr::addr_of_mut!(BOARD) as *mut u8
}

fn inside(n: i32, r: i32, c: i32) -> bool {
    r >= 0 && c >= 0 && r < n && c < n
}

fn line_score(b: &[u8; MAX], n: i32, r: i32, c: i32, p: u8) -> f64 {
    let mut total = 0.0;
    for &(dr, dc) in &[(0, 1), (1, 0), (1, 1), (1, -1)] {
        let (mut count, mut open) = (1, 0);
        for s in [1, -1] {
            let (mut rr, mut cc) = (r + dr * s, c + dc * s);
            while inside(n, rr, cc) && b[(rr * n + cc) as usize] == p {
                count += 1;
                rr += dr * s;
                cc += dc * s;
            }
            if inside(n, rr, cc) && b[(rr * n + cc) as usize] == 0 {
                open += 1;
            }
        }
        if count >= 5 {
            return 1e6;
        }
        total += match (count, open) {
            (4, 2) => 20000.0,
            (4, 1) | (3, 2) => 2000.0,
            (3, 1) | (2, 2) => 200.0,
            (2, 1) => 20.0,
            (1, 1) | (1, 2) => 2.0,
            _ => 0.0,
        };
    }
    total
}

fn random(seed: &mut u32) -> f64 {
    *seed ^= *seed << 13;
    *seed ^= *seed >> 17;
    *seed ^= *seed << 5;
    *seed as f64 / 4294967296.0
}

/// Returns the chosen cell index, or -1 if there is no legal move.
#[no_mangle]
pub extern "C" fn best_move(n: i32, me: u8, hard: i32, seed: u32) -> i32 {
    if n < 5 || n > 15 {
        return -1;
    }
    let b: [u8; MAX] = unsafe { core::ptr::read(core::ptr::addr_of!(BOARD)) };
    let op = 3 - me;
    let mut seed = seed | 1;
    let (mut best, mut chosen, mut stones) = (-1.0, -1, false);
    for i in 0..n * n {
        if b[i as usize] != 0 {
            stones = true;
            continue;
        }
        let (r, c) = (i / n, i % n);
        let near = (-2..=2).any(|dr| {
            (-2..=2).any(|dc| {
                inside(n, r + dr, c + dc) && b[((r + dr) * n + c + dc) as usize] != 0
            })
        });
        if !near {
            continue;
        }
        let attack = line_score(&b, n, r, c, me);
        let value = if attack >= 1e6 {
            1e9
        } else {
            let defend = line_score(&b, n, r, c, op);
            attack
                + defend * if hard != 0 { 1.1 } else { 0.6 }
                + random(&mut seed) * if hard != 0 { 3.0 } else { 300.0 }
        };
        if value > best {
            best = value;
            chosen = i;
        }
    }
    if !stones {
        return (n / 2) * n + n / 2;
    }
    chosen
}
