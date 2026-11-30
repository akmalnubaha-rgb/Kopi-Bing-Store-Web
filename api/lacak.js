// Perantara halaman /lacak/<kode>: memanggil webhook n8n "lacak-data" dari server,
// supaya alamat n8n dan rahasianya tidak pernah sampai ke browser.
//
// Environment variable yang WAJIB diisi di Vercel (jangan pernah ditulis di kode):
//   LACAK_URL      - alamat webhook n8n lacak-data, tanpa ?kode=
//   LACAK_RAHASIA  - rahasia bersama, dikirim sebagai header X-Kunci-Lacak
//
// Semua kegagalan (kode salah, env kosong, n8n mati, kena batas laju) dibalas sama:
// 404 {"ok":false}, supaya dari luar tidak bisa dibedakan.
// Kode akses dan rahasia tidak pernah ditulis ke log.

export const config = { runtime: 'edge' };

// Longgar dengan sengaja: banyak pelanggan seluler berbagi satu IP.
const BATAS_PER_MENIT = 30;
const BATAS_TUNGGU_MS = 8000;
const POLA_KODE = /^[A-Za-z0-9]{8,64}$/;

const HEADER = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, nofollow',
};
const balas = (isi, status = 200) => new Response(JSON.stringify(isi), { status, headers: HEADER });
const gagal = () => balas({ ok: false }, 404);

// ---- Batas laju per IP ----
// Dihitung di KV (Upstash) kalau tersambung, supaya berlaku di semua instance.
// Kalau tidak, dihitung di memori instance ini saja.
// Helper KV disalin (bukan di-import dari route sebelah), sama seperti scalev-webhook.js.

const hitungan = new Map();

function hitungDiMemori(kunci) {
  if (hitungan.size > 5000) hitungan.clear();
  const n = (hitungan.get(kunci) || 0) + 1;
  hitungan.set(kunci, n);
  return n;
}

async function kvCommand(url, token, perintah) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(perintah),
    signal: AbortSignal.timeout(2000),
  });
  if (!res.ok) throw new Error(`KV ${res.status}`);
  return (await res.json()).result;
}

async function kenaBatas(ip) {
  const sidik = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ip));
  const idIp = [...new Uint8Array(sidik)].slice(0, 12).map((b) => b.toString(16).padStart(2, '0')).join('');
  const kunci = `kb:lacak:laju:${idIp}:${Math.floor(Date.now() / 60000)}`;

  const url = (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '').replace(/\/+$/, '');
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    try {
      const n = Number(await kvCommand(url, token, ['INCR', kunci]));
      if (n === 1) await kvCommand(url, token, ['EXPIRE', kunci, '120']);
      return n > BATAS_PER_MENIT;
    } catch (err) {
      console.error(`lacak: KV batas laju gagal (${err.name})`);
    }
  }
  return hitungDiMemori(kunci) > BATAS_PER_MENIT;
}

// ---- Hanya field yang dipakai halaman yang diteruskan ----
// Termasuk `bukti` (foto) yang sengaja dibuang di sini, bukan cuma disembunyikan.

const teks = (v) => (typeof v === 'string' && v ? v.slice(0, 300) : null);

function rapikanPaket(p) {
  const cod = p.cod === null || p.cod === undefined || p.cod === '' ? null : Number(p.cod);
  return {
    produk: teks(p.produk),
    status: teks(p.status),
    lencana: teks(p.lencana),
    kurir: teks(p.kurir),
    layanan: teks(p.layanan),
    resi: teks(p.resi),
    tujuan: teks(p.tujuan),
    cod: Number.isFinite(cod) ? cod : null,
    dikemas_pada: teks(p.dikemas_pada),
    dikirim_pada: teks(p.dikirim_pada),
    sampai_pada: teks(p.sampai_pada),
    riwayat: (Array.isArray(p.riwayat) ? p.riwayat : [])
      .filter((r) => r && teks(r.ket))
      .map((r) => ({ waktu: teks(r.waktu), ket: teks(r.ket) })),
  };
}

export default async function handler(req) {
  try {
    if (req.method !== 'GET') return gagal();

    // Di Vercel kedua header ini diisi Vercel sendiri, tidak bisa dipalsukan pengunjung.
    const ip = req.headers.get('x-real-ip') || (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'tanpa-ip';
    if (await kenaBatas(ip)) return gagal();

    const kode = new URL(req.url).searchParams.get('kode') || '';
    if (!POLA_KODE.test(kode)) return gagal();

    const alamat = (process.env.LACAK_URL || '').trim();
    const rahasia = (process.env.LACAK_RAHASIA || '').trim();
    if (!alamat || !rahasia) {
      console.error('lacak: LACAK_URL atau LACAK_RAHASIA belum diisi');
      return gagal();
    }

    const tujuan = new URL(alamat);
    tujuan.searchParams.set('kode', kode);
    const res = await fetch(tujuan, {
      headers: { 'X-Kunci-Lacak': rahasia, Accept: 'application/json' },
      redirect: 'manual', // header rahasia tidak boleh ikut pindah ke alamat lain
      cache: 'no-store',
      signal: AbortSignal.timeout(BATAS_TUNGGU_MS),
    });
    if (res.status !== 200) {
      if (res.status !== 404) console.error(`lacak: sumber data membalas ${res.status}`);
      return gagal();
    }

    const data = await res.json();
    if (!data || data.ok !== true || !Array.isArray(data.paket)) return gagal();

    return balas({
      ok: true,
      sapaan: teks(data.sapaan),
      diperbarui: teks(data.diperbarui),
      paket: data.paket.filter((p) => p && typeof p === 'object').map(rapikanPaket),
    });
  } catch (err) {
    // Hanya jenis galatnya: pesan galat bisa memuat alamat berikut kodenya.
    console.error(`lacak: gagal (${err && err.name})`);
    return gagal();
  }
}
