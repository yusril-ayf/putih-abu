# Putih Abu

Game simulasi kehidupan anak SMA di kota: sekolah, ekskul, berkebun, memancing, layangan, dan bertetangga dengan pemain lain. Satu kota berisi paling banyak 10 pemain.

## Pasang di Cloudflare Workers (gratis)

1. Masuk ke https://dash.cloudflare.com, lalu buka **Workers & Pages**.
2. Pilih **Create application**, lalu **GitHub**, dan pilih repository ini.
3. Biarkan namanya `putih-abu`, lalu tekan **Save and Deploy**.

Pengaturannya ada di `wrangler.jsonc`. Setiap perubahan di cabang `main` dipasang otomatis.

## Pilihan lain: Render

`render.yaml` sudah tersedia. Render kadang meminta kartu untuk verifikasi, dan paket gratisnya tidur setelah 15 menit sepi.

## Jalankan di komputer sendiri

Butuh Node.js 18 atau lebih baru.

    npm install
    npm start

Buka http://localhost:3000.

## Isi folder

- `src/worker.js`: server main bersama untuk Cloudflare.
- `server.js`: server yang sama untuk Node.js. Keduanya tidak menyimpan data pemain.
- `public/index.html`: halaman dan tampilan.
- `public/data.js`, `public/warga.js`: soal, jadwal, warga, barang, dan misi.
- `public/dunia.js`, `public/dunia2.js`: kota 3D.
- `public/waktu.js`: jam bersama. Atur kecepatan waktu di `SIANG` dan `MALAM`.
- `public/acara.js`: presensi, rumah sakit, layangan, dan hantu.
- `public/bersama.js`: Kampung Pemain dan main bersama.
- `public/main.js`: alur utama game.
