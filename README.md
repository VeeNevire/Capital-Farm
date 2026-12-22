# CapitalFarm

**Kalkulator modal dan keuntungan usaha agribisnis**

CapitalFarm membantu petani dan peternak di Indonesia memperkirakan modal, biaya, dan keuntungan sebelum memulai usaha.

| Sektor | Status |
|---|---|
| Perikanan (budidaya lele) | Tersedia |
| Perkebunan | Segera hadir |
| Peternakan | Segera hadir |

## Teknologi

| Lapisan | Teknologi |
|---|---|
| Backend | [Laravel for Rust](https://github.com/laravel/rust) 0.4 (beta) |
| Frontend | React 19, TypeScript, Inertia 3, Tailwind CSS 4 |
| Build | Cargo dan Vite Plus |

Aplikasi ini tidak memakai database. Data formulir dihitung di server lalu langsung ditampilkan, tanpa disimpan.

> Laravel for Rust masih beta. API-nya bisa berubah sebelum versi 1.0.

## Menjalankan di komputer sendiri

Butuh Rust 1.99 atau lebih baru (`rustup update`) dan Node.js 22.18+ atau 24.11+.

```shell
cp .env.example .env
npm install
cargo run -- key:generate
npm run dev
```

Buka <http://127.0.0.1:8000>. Kompilasi pertama butuh beberapa menit.

## Memeriksa kode

```shell
cargo test
cargo clippy --all-targets
npm run check
```

## Produksi

```shell
npm run build
cargo build --release
```

Jalankan `target/release/capital-farm` dari folder yang berisi `public/`, `resources/views/`, dan `storage/`. Set `APP_ENV=production`, `APP_DEBUG=false`, `APP_KEY`, dan `APP_URL`. Di dalam container, set juga `SERVER_HOST=0.0.0.0`.

Hasil build adalah program yang berjalan terus, jadi butuh VPS, container, atau Laravel Cloud, bukan shared hosting PHP.

## Susunan kode

- `src/kalkulator/`: rumus perhitungan
- `src/http/handlers/`: halaman dan validasi formulir
- `src/routes/web.rs`: daftar rute
- `resources/js/pages/`: halaman React
- `tests/`: test

## Lisensi

MIT
