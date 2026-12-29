// Versi Cloudflare Workers dari server main bersama. Tiap kota adalah satu Durable Object, maks. 10 pemain.
import { DurableObject } from 'cloudflare:workers';
const MAKS = 10, KOTA_UMUM = 30;
const objek = d => d && typeof d === 'object' && !Array.isArray(d);

// Kode simpanan: 10 huruf acak, satu objek kecil per kode, terhapus setelah 180 hari tidak dipakai.
const HURUF = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ', MAKS_SIMPAN = 48000;
const kodeBaru = () => [...crypto.getRandomValues(new Uint8Array(10))].map(b => HURUF[b % 32]).join('');
const jawab = (d, status = 200) => Response.json(d, { status, headers: { 'cache-control': 'no-store' } });
async function simpan(req, env, url) {
  const obj = k => env.KOTA.getByName('simpan:' + k), sah = k => typeof k === 'string' && /^[2-9A-HJ-NP-Z]{10}$/.test(k);
  if (req.method === 'GET') {
    const k = url.searchParams.get('kode'); if (!sah(k)) return jawab({ e: 'kode' }, 404);
    const isi = await obj(k).baca(); return isi ? jawab({ isi }) : jawab({ e: 'kosong' }, 404);
  }
  if (req.method !== 'POST') return jawab({ e: 'metode' }, 405);
  const asal = req.headers.get('origin'); if (asal && asal !== url.origin) return jawab({ e: 'asal' }, 403);
  const raw = await req.text(); if (raw.length > MAKS_SIMPAN * 2) return jawab({ e: 'besar' }, 413);
  let d, g; try { d = JSON.parse(raw); g = JSON.parse(d.isi); } catch { return jawab({ e: 'isi' }, 400); }
  if (d.isi.length > MAKS_SIMPAN) return jawab({ e: 'besar' }, 413);
  if (!objek(g) || g.v !== 2 || !objek(g.skill)) return jawab({ e: 'isi' }, 400);
  if (sah(d.kode) && await obj(d.kode).tulis(d.isi, false)) return jawab({ kode: d.kode });
  const k = kodeBaru(); await obj(k).tulis(d.isi, true); return jawab({ kode: k });
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === '/waktu') return Response.json({ t: Date.now() }, { headers: { 'cache-control': 'no-store' } });
    if (url.pathname === '/simpan') return simpan(req, env, url);
    if (url.pathname !== '/main') return env.ASSETS.fetch(req);
    if (req.headers.get('Upgrade') !== 'websocket') return new Response('Butuh WebSocket', { status: 426 });
    const kode = (url.searchParams.get('kode') || 'umum').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 12) || 'umum';
    const n = kode === 'umum' ? KOTA_UMUM : 1;
    for (let i = 1; i <= n; i++) {
      const nama = i > 1 ? `umum ${i}` : kode;
      const r = await env.KOTA.getByName(nama).fetch(new Request(`https://kota/?nama=${encodeURIComponent(nama)}`, { headers: req.headers }));
      if (r.status === 101) return r;
    }
    // semua penuh: beri tahu pemain lewat sambungan yang langsung ditutup
    const [a, b] = Object.values(new WebSocketPair());
    b.accept(); b.send('{"t":"penuh"}'); b.close(1000, 'penuh');
    return new Response(null, { status: 101, webSocket: a });
  }
};

export class Kota extends DurableObject {
  constructor(ctx, env) { super(ctx, env); this.s = new Map(); this.baru = new Set(); this.jatah = new Map(); this.jadwal = null; }
  // dipakai hanya oleh objek bernama "simpan:KODE"
  async baca() { const v = await this.ctx.storage.get('isi'); if (v) await this.ctx.storage.setAlarm(Date.now() + 180 * 864e5); return v || null; }
  async tulis(isi, baru) { if (!baru && !(await this.ctx.storage.get('isi'))) return false; await this.ctx.storage.put('isi', isi); await this.ctx.storage.setAlarm(Date.now() + 180 * 864e5); return true; }
  async alarm() { await this.ctx.storage.deleteAll(); }
  hidup() { return this.ctx.getWebSockets().filter(w => w.readyState === 1); }
  kirim(ws, d) { try { ws.send(JSON.stringify(d)); } catch {} }

  async fetch(req) {
    const kini = Date.now(), aktif = this.hidup().filter(w => {
      // sambungan yang diam terlalu lama dianggap putus
      const i = w.deserializeAttachment(), t = this.jatah.get(i.id)?.t ?? i.t;
      if (kini - t < 45000) return true;
      this.pergi(w); try { w.close(1001, 'diam'); } catch {} return false;
    });
    if (aktif.length >= MAKS) return new Response('penuh', { status: 409 });
    const [a, b] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(b);
    b.serializeAttachment({ id: crypto.randomUUID().slice(0, 8), kota: new URL(req.url).searchParams.get('nama'), t: kini, masuk: false });
    return new Response(null, { status: 101, webSocket: a });
  }

  webSocketMessage(ws, raw) {
    if (typeof raw !== 'string' || raw.length > 4096) return;
    const i = ws.deserializeAttachment(), kini = Date.now(), j = this.jatah.get(i.id) || { n: 40, t: kini };
    j.n = Math.min(40, j.n + (kini - j.t) / 50); j.t = kini; this.jatah.set(i.id, j);
    if (j.n < 1) return; j.n--;
    let d; try { d = JSON.parse(raw); } catch { return; }
    if (!objek(d) || !objek(d.s)) return;
    if (d.t === 'masuk' && !i.masuk) {
      i.masuk = true; i.t = kini; ws.serializeAttachment(i);
      this.kirim(ws, { t: 'ok', id: i.id, kota: i.kota, w: Date.now() });
      this.kirim(ws, { t: 'semua', a: [...this.s] });
    } else if (d.t !== 's' || !i.masuk) return;
    this.s.set(i.id, d.s); this.baru.add(i.id);
    this.jadwal ??= setTimeout(() => this.sebar(), 100);
  }

  sebar() {
    this.jadwal = null;
    const a = [...this.baru].filter(i => this.s.has(i)).map(i => [i, this.s.get(i)]); this.baru.clear();
    for (const w of this.hidup()) { const i = w.deserializeAttachment(); if (!i.masuk) continue; const b = a.filter(x => x[0] !== i.id); if (b.length) this.kirim(w, { t: 'semua', a: b }); }
  }

  pergi(ws) {
    const { id } = ws.deserializeAttachment(); this.jatah.delete(id);
    if (!this.s.delete(id)) return;
    for (const w of this.hidup()) if (w !== ws && w.deserializeAttachment().masuk) this.kirim(w, { t: 'semua', a: [[id, null]] });
  }
  webSocketClose(ws) { this.pergi(ws); }
  webSocketError(ws) { this.pergi(ws); }
}
