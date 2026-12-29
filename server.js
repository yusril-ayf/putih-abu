// Server Putih Abu: menyajikan game dan menghubungkan pemain (maks. 10 per kota).
const http = require('http'), fs = require('fs'), path = require('path');
const { WebSocketServer } = require('ws');
const PORT = process.env.PORT || 3000, MAKS = 10, ROOT = path.join(__dirname, 'public');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png' };

const web = http.createServer((req, res) => {
  if (req.url.split('?')[0] === '/waktu') { res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' }).end(JSON.stringify({ t: Date.now() })); return; }
  let p;
  try { p = decodeURIComponent(req.url.split('?')[0]); } catch { res.writeHead(400).end(); return; }
  const f = path.normalize(path.join(ROOT, p === '/' ? 'index.html' : p));
  if (!f.startsWith(ROOT + path.sep)) { res.writeHead(403).end(); return; }
  fs.readFile(f, (e, d) => {
    if (e) { res.writeHead(404, { 'content-type': 'text/plain' }).end('Tidak ditemukan'); return; }
    res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-cache', 'x-content-type-options': 'nosniff' }).end(d);
  });
});

const wss = new WebSocketServer({ server: web, path: '/main', maxPayload: 4096 });
const kota = new Map(); // nama kota -> Map(id -> { ws, s, baru })
let no = 1;
const kirim = (ws, d) => { if (ws.readyState === 1 && ws.bufferedAmount < 200000) ws.send(JSON.stringify(d)); };

function cariKota(kode) {
  if (kode !== 'umum') { const k = kota.get(kode); return k && k.size >= MAKS ? null : kode; }
  for (let n = 1; ; n++) { const nama = n > 1 ? `umum ${n}` : 'umum'; if ((kota.get(nama)?.size || 0) < MAKS) return nama; }
}

wss.on('connection', ws => {
  let nama = null, id = null, jatah = 40;
  const isi = setInterval(() => { jatah = Math.min(40, jatah + 20); }, 1000);
  const tunggu = setTimeout(() => { if (!nama) ws.terminate(); }, 10000);
  ws.hidup = true;
  ws.on('pong', () => { ws.hidup = true; });
  ws.on('error', () => {});
  ws.on('message', raw => {
    if (jatah-- <= 0) return;
    let d; try { d = JSON.parse(raw); } catch { return; }
    if (!d || typeof d !== 'object') return;
    const s = d.s && typeof d.s === 'object' && !Array.isArray(d.s) ? d.s : null;
    if (d.t === 'masuk' && !nama && s) {
      const kode = String(d.kode || 'umum').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 12) || 'umum';
      const k = cariKota(kode);
      if (!k) { kirim(ws, { t: 'penuh' }); return; }
      nama = k; id = 'p' + (no++).toString(36);
      if (!kota.has(k)) kota.set(k, new Map());
      const m = kota.get(k);
      kirim(ws, { t: 'ok', id, kota: k, w: Date.now() });
      kirim(ws, { t: 'semua', a: [...m].map(([i, p]) => [i, p.s]) });
      m.set(id, { ws, s, baru: true });
    } else if (d.t === 's' && nama && s) {
      const p = kota.get(nama)?.get(id); if (p) { p.s = s; p.baru = true; }
    }
  });
  ws.on('close', () => {
    clearInterval(isi); clearTimeout(tunggu);
    const m = kota.get(nama); if (!m) return;
    m.delete(id);
    if (!m.size) kota.delete(nama); else for (const p of m.values()) kirim(p.ws, { t: 'semua', a: [[id, null]] });
  });
});

// sebarkan perubahan sekitar 10 kali per detik
setInterval(() => {
  for (const m of kota.values()) {
    const a = []; for (const [i, p] of m) if (p.baru) { a.push([i, p.s]); p.baru = false; }
    if (a.length) for (const [i, p] of m) { const b = a.filter(x => x[0] !== i); if (b.length) kirim(p.ws, { t: 'semua', a: b }); }
  }
}, 100);
setInterval(() => { for (const ws of wss.clients) { if (!ws.hidup) { ws.terminate(); continue; } ws.hidup = false; ws.ping(); } }, 30000);

web.listen(PORT, () => console.log('Putih Abu berjalan di http://localhost:' + PORT));
