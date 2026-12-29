// Versi Cloudflare Workers dari server main bersama. Tiap kota adalah satu Durable Object, maks. 10 pemain.
import { DurableObject } from 'cloudflare:workers';
const MAKS = 10, KOTA_UMUM = 30;
const objek = d => d && typeof d === 'object' && !Array.isArray(d);

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === '/waktu') return Response.json({ t: Date.now() }, { headers: { 'cache-control': 'no-store' } });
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
