// Server Node untuk menjalankan kopibing.id di VPS (di belakang Caddy/Cloudflare).
//
// Melayani dua hal dari satu proses, tanpa pustaka tambahan:
//   1. dist/ hasil `npm run build`, dengan rewrite dan header yang sama seperti
//      vercel.json. Kalau vercel.json berubah, samakan ATURAN di bawah.
//   2. /api/* : handler gaya Web di api/ dipanggil apa adanya.
//
// Jalankan:  node --env-file-if-exists=.env hosting/vps.mjs
// Rahasia dibaca dari .env di akar repo (tidak ikut git). PORT bawaan 8787,
// HOST bawaan 127.0.0.1 supaya hanya proxy di mesin yang sama yang bisa masuk.

import http from 'node:http';
import path from 'node:path';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const AKAR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(AKAR, 'dist');
const PORT = Number(process.env.PORT || 8787);
const HOST = process.env.HOST || '127.0.0.1';
const MAKS_BODY = 1024 * 1024;

const FUNGSI = {
  '/api/scalev-webhook': () => import('../api/scalev-webhook.js'),
  '/api/stash-attribution': () => import('../api/stash-attribution.js'),
  '/api/lacak': () => import('../api/lacak.js'),
};

// ---- ATURAN: salinan vercel.json ----
const REWRITE = [
  [/^\/o\/[^/]+\/success\/?$/, '/pesanan'],
  [/^\/o\/[^/]+\/?$/, '/pesanan'],
  [/^\/lacak\/[^/]+\/?$/, '/lacak'],
];

const HEADER_UMUM = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

function headerUntuk(jalur) {
  const h = { ...HEADER_UMUM };
  if (jalur === '/lacak' || jalur.startsWith('/lacak/')) h['X-Robots-Tag'] = 'noindex, nofollow';
  return h;
}

// Berkas aturan milik Cloudflare Pages ikut tersalin ke dist/; jangan dilayani.
const TERSEMBUNYI = new Set(['/_redirects', '/_headers']);

const JENIS = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.pdf': 'application/pdf',
  '.map': 'application/json',
};

async function cariBerkas(jalur) {
  // path.join menormalkan "..", lalu dipastikan hasilnya tetap di dalam dist/.
  const dasar = path.join(DIST, jalur);
  if (dasar !== DIST && !dasar.startsWith(DIST + path.sep)) return null;

  const calon = jalur.endsWith('/')
    ? [path.join(dasar, 'index.html')]
    : [dasar, path.join(dasar, 'index.html'), `${dasar}.html`];

  for (const berkas of calon) {
    try {
      const info = await stat(berkas);
      if (info.isFile()) return { berkas, info };
    } catch {
      // coba calon berikutnya
    }
  }
  return null;
}

function balas(res, status, headers, isi) {
  res.writeHead(status, headers);
  res.end(isi);
}

async function layaniStatis(req, res, jalurAsli) {
  const headers = headerUntuk(jalurAsli);

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return balas(res, 405, { ...headers, Allow: 'GET, HEAD' }, 'Method not allowed');
  }

  let jalur = jalurAsli;
  for (const [pola, tujuan] of REWRITE) {
    if (pola.test(jalur)) {
      jalur = tujuan;
      break;
    }
  }

  const ketemu = TERSEMBUNYI.has(jalur) || jalur.includes('\0') ? null : await cariBerkas(jalur);
  if (!ketemu) {
    return balas(
      res,
      404,
      { ...headers, 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
      req.method === 'HEAD'
        ? undefined
        : '<!doctype html><meta charset="utf-8"><title>Halaman tidak ditemukan</title><p>Halaman tidak ditemukan. <a href="/">Kembali ke Toko Kopi Bing</a></p>'
    );
  }

  const { berkas, info } = ketemu;
  const etag = `W/"${info.size.toString(16)}-${Math.floor(info.mtimeMs).toString(16)}"`;
  headers['Content-Type'] = JENIS[path.extname(berkas).toLowerCase()] || 'application/octet-stream';
  headers['Cache-Control'] = jalur.startsWith('/_astro/')
    ? 'public, max-age=31536000, immutable'
    : 'public, max-age=0, must-revalidate';
  headers.ETag = etag;

  if (req.headers['if-none-match'] === etag) return balas(res, 304, headers);

  headers['Content-Length'] = info.size;
  res.writeHead(200, headers);
  if (req.method === 'HEAD') return res.end();
  createReadStream(berkas)
    .on('error', () => res.destroy())
    .pipe(res);
}

function bacaBody(req) {
  return new Promise((selesai, gagal) => {
    const potongan = [];
    let ukuran = 0;
    req.on('data', (p) => {
      ukuran += p.length;
      if (ukuran > MAKS_BODY) {
        gagal(Object.assign(new Error('Body terlalu besar'), { status: 413 }));
        req.destroy();
        return;
      }
      potongan.push(p);
    });
    req.on('end', () => selesai(Buffer.concat(potongan)));
    req.on('error', gagal);
  });
}

function ipPelanggan(req) {
  const cf = req.headers['cf-connecting-ip'];
  if (cf) return String(cf).trim();
  const fwd = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return fwd || req.socket.remoteAddress || '';
}

async function layaniFungsi(req, res, url, muat) {
  const headers = new Headers();
  for (const [kunci, nilai] of Object.entries(req.headers)) {
    if (nilai === undefined) continue;
    headers.set(kunci, Array.isArray(nilai) ? nilai.join(', ') : nilai);
  }
  const ip = ipPelanggan(req);
  if (ip) {
    headers.set('x-real-ip', ip);
    headers.set('x-forwarded-for', ip);
  }

  const punyaBody = req.method !== 'GET' && req.method !== 'HEAD';
  const body = punyaBody ? await bacaBody(req) : undefined;
  const request = new Request(url, { method: req.method, headers, body });

  const { default: handler } = await muat();
  const jawaban = await handler(request);

  const keluar = { ...HEADER_UMUM };
  jawaban.headers.forEach((nilai, kunci) => {
    if (kunci !== 'set-cookie') keluar[kunci] = nilai;
  });
  const kuki = jawaban.headers.getSetCookie();
  if (kuki.length) keluar['set-cookie'] = kuki;

  res.writeHead(jawaban.status, keluar);
  res.end(Buffer.from(await jawaban.arrayBuffer()));
}

const server = http.createServer(async (req, res) => {
  try {
    const proto = String(req.headers['x-forwarded-proto'] || 'https').split(',')[0].trim();
    const url = new URL(req.url, `${proto}://${req.headers.host || 'kopibing.id'}`);

    let jalur;
    try {
      jalur = decodeURIComponent(url.pathname);
    } catch {
      return balas(res, 400, HEADER_UMUM, 'Bad request');
    }

    const muat = FUNGSI[jalur.replace(/\/+$/, '')];
    if (muat) return await layaniFungsi(req, res, url, muat);
    return await layaniStatis(req, res, jalur);
  } catch (err) {
    // Hanya nama dan pesan galat: body request bisa memuat data pelanggan.
    console.error(`vps: ${req.method} ${String(req.url).split('?')[0]} gagal: ${err.name}: ${err.message}`);
    if (res.headersSent) return res.destroy();
    balas(res, err.status || 500, HEADER_UMUM, err.status === 413 ? 'Payload too large' : 'Internal error');
  }
});

server.listen(PORT, HOST, () => {
  console.log(`kopibing-store melayani dist/ dan /api di http://${HOST}:${PORT}`);
});
