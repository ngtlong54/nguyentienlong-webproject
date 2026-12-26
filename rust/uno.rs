// UNO bot card choice (port of botMove from js/uno/unogame.js).
#![no_std]
#[panic_handler]
fn panic(_: &core::panic::PanicInfo) -> ! {
    loop {}
}

const MAX: usize = 160;
// JavaScript writes the hand here (2 bytes per card), then the playable cards.
static mut CARDS: [u8; MAX * 4] = [0; MAX * 4];
#[no_mangle]
pub extern "C" fn cards_ptr() -> *mut u8 {
    core::ptr::addr_of_mut!(CARDS) as *mut u8
}

const COLORS: &[u8; 4] = b"rygb";

fn random(seed: &mut u32) -> f64 {
    *seed ^= *seed << 13;
    *seed ^= *seed >> 17;
    *seed ^= *seed << 5;
    *seed as f64 / 4294967296.0
}

/// Returns index in the playable list | colour index << 8, or -1.
#[no_mangle]
pub extern "C" fn bot_move(hand: usize, playable: usize, colour: u8, next_count: i32, noise: f64, seed: u32) -> i32 {
    if hand > MAX || playable == 0 || playable > MAX {
        return -1;
    }
    let cards = unsafe { core::ptr::read(core::ptr::addr_of!(CARDS)) };
    let card = |i: usize| (cards[i * 2], cards[i * 2 + 1]);
    let mut seed = seed | 1;

    let mut count = [0i32; 4];
    for i in 0..hand {
        if let Some(k) = COLORS.iter().position(|&c| c == card(i).0) {
            count[k] += 1;
        }
    }
    let (mut best_colour, mut most) = (None, 0);
    for k in 0..4 {
        if count[k] > most {
            most = count[k];
            best_colour = Some(k);
        }
    }
    let best_colour = match best_colour {
        Some(k) => k,
        None => ((random(&mut seed) * 4.0) as usize).min(3),
    };

    let (mut pick, mut best) = (None, -1e9);
    for i in 0..playable {
        let (c, v) = card(hand + i);
        if c == b'k' {
            continue;
        }
        let mut score = random(&mut seed) * noise;
        if b"sdr".contains(&v) {
            score += if next_count <= 2 { 6.0 } else { 1.5 };
        }
        if c == colour {
            score += 1.0;
        }
        if let Some(k) = COLORS.iter().position(|&x| x == c) {
            score += count[k] as f64 * 0.3;
        }
        if v.is_ascii_digit() {
            score += (v - b'0') as f64 * 0.05;
        }
        if score > best {
            best = score;
            pick = Some(i);
        }
    }
    let pick = pick.unwrap_or_else(|| {
        let find = |v: u8| (0..playable).find(|&i| card(hand + i) == (b'k', v));
        match (find(b'w'), find(b'f')) {
            (Some(w), f) if !(f.is_some() && next_count <= 2) => w,
            (_, Some(f)) => f,
            _ => 0,
        }
    });
    (pick | best_colour << 8) as i32
}
