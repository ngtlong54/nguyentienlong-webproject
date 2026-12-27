//! Scoring for chess and xiangqi: move classes, move accuracy, CAPS2-style game accuracy.
//! Class index: 0 brilliant, 1 great, 2 best, 3 excellent, 4 good, 5 book,
//! 6 tricky, 7 inaccuracy, 8 mistake, 9 miss, 10 blunder.

fn wp(cp: f64) -> f64 {
    100.0 / (1.0 + (-0.00368208 * cp.clamp(-1500.0, 1500.0)).exp())
}

/// Lost winning chance, 0..1. The engine's own choice never loses anything.
#[no_mangle]
pub extern "C" fn loss(cb: f64, ca: f64, is_best: i32) -> f64 {
    if is_best != 0 { 0.0 } else { ((wp(cb) - wp(ca)) / 100.0).max(0.0) }
}

#[no_mangle]
pub extern "C" fn accuracy(lost: f64, book: i32) -> f64 {
    if book != 0 {
        return 100.0;
    }
    (103.1668 * (-0.04354 * lost * 100.0).exp() - 3.1669).clamp(0.0, 100.0)
}

/// cb/ca: score before/after for the mover; second: second-best line or NaN.
#[no_mangle]
pub extern "C" fn classify(
    cb: f64, ca: f64, is_best: i32, choices: i32, second: f64,
    sacrifice: i32, book: i32, had_mate: i32, prev_loss: f64,
) -> u32 {
    let (wb, wa) = (wp(cb), wp(ca));
    let l = loss(cb, ca, is_best);
    let mut c = if l <= 0.005 { 2 }
        else if l <= 0.02 { 3 }
        else if l <= 0.05 { 4 }
        else if l <= 0.10 { 7 }
        else if l <= 0.20 { 8 }
        else { 10 };
    if matches!(c, 7 | 8 | 10) && prev_loss >= 0.10 && wb >= 60.0 && (0.10..=0.30).contains(&l) {
        c = 9;
    }
    if c == 2 && choices > 1 && !second.is_nan() {
        let gap = (wp(cb) - wp(second)) / 100.0;
        if gap >= 0.10 && wa >= 35.0 && wb <= 90.0 {
            c = 1;
        }
    }
    if sacrifice != 0 {
        if matches!(c, 1..=3) && choices > 1 && l <= 0.02 && wb < 95.0 && wa >= 40.0 {
            c = 0;
        }
        if matches!(c, 4 | 7) && wa >= 35.0 {
            c = 6;
        }
    }
    if is_best == 0 && had_mate != 0 && ca < 9000.0 && l <= 0.30 && c != 8 && c != 10 {
        c = 9;
    }
    if book != 0 && l < 0.10 {
        c = 5;
    }
    c
}

const CAP: usize = 2048;
static mut COLOR: [u8; CAP] = [0; CAP];
static mut ACC: [f64; CAP] = [0.0; CAP];
static mut CPW: [f64; CAP] = [0.0; CAP];

#[no_mangle]
pub extern "C" fn color_ptr() -> *mut u8 {
    core::ptr::addr_of_mut!(COLOR) as *mut u8
}
#[no_mangle]
pub extern "C" fn acc_ptr() -> *mut f64 {
    core::ptr::addr_of_mut!(ACC) as *mut f64
}
#[no_mangle]
pub extern "C" fn cp_ptr() -> *mut f64 {
    core::ptr::addr_of_mut!(CPW) as *mut f64
}

/// Game accuracy of one side over the first n moves, or -1 if it has none.
#[no_mangle]
pub extern "C" fn caps2(n: usize, color: u8) -> f64 {
    let n = n.min(CAP);
    let (colors, acc, cp) = unsafe {
        (
            core::slice::from_raw_parts(color_ptr(), n),
            core::slice::from_raw_parts(acc_ptr(), n),
            core::slice::from_raw_parts(cp_ptr(), n),
        )
    };
    let mut win = vec![wp(15.0)];
    win.extend(cp.iter().map(|&c| wp(c)));
    let size = (n / 10).clamp(2, 8);
    let (mut sw, mut swa, mut inv, mut count) = (0.0, 0.0, 0.0, 0.0);
    for i in 0..n {
        if colors[i] != color {
            continue;
        }
        let from = (i + 2).saturating_sub(size).min(win.len().saturating_sub(size));
        let part = &win[from..(from + size).min(win.len())];
        let mean = part.iter().sum::<f64>() / part.len() as f64;
        let std = (part.iter().map(|x| (x - mean) * (x - mean)).sum::<f64>() / part.len() as f64).sqrt();
        let w = std.clamp(0.5, 12.0);
        sw += w;
        swa += w * acc[i];
        inv += 1.0 / acc[i].max(1.0);
        count += 1.0;
    }
    if count == 0.0 { -1.0 } else { (swa / sw + count / inv) / 2.0 }
}
