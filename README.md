# Putih Abu

Game simulasi kehidupan anak SMA di kota: sekolah, ekskul, berkebun, memancing, layangan, dan bertetangga dengan pemain lain. Satu kota berisi paling banyak 10 pemain.

## Pasang di Render

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/yusril-ayf/putih-abu)

Pengaturannya sudah ada di `render.yaml`. Pada paket gratis, server tidur setelah 15 menit tanpa pemain dan butuh sekitar satu menit untuk bangun.

## Jalankan di komputer sendiri

Butuh Node.js 18 atau lebih baru.

    npm install
    npm start

Buka http://localhost:3000.

## Isi folder

- `server.js`: menyajikan game dan menghubungkan pemain. Tidak menyimpan data pemain ke disk.
- `public/index.html`: halaman dan tampilan.
- `public/data.js`, `public/warga.js`: soal, jadwal, warga, barang, dan misi.
- `public/dunia.js`, `public/dunia2.js`: kota 3D.
- `public/acara.js`: presensi, rumah sakit, layangan, dan hantu.
- `public/bersama.js`: Kampung Pemain dan main bersama.
- `public/main.js`: alur utama game.
