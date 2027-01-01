#!/bin/sh
# Biên dịch bộ chấm cờ lai: rust/mxscore.rs -> wasm/mxscore.wasm
# Cần rustc có target wasm32-unknown-unknown (đặt biến RUSTC nếu không dùng rustc mặc định).
cd "$(dirname "$0")/.." && "${RUSTC:-rustc}" --edition 2021 --target wasm32-unknown-unknown --crate-type cdylib \
  -C opt-level=3 -C lto -C panic=abort -C strip=symbols -o wasm/mxscore.wasm rust/mxscore.rs
