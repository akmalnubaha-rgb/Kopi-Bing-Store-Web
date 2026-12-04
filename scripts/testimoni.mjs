// Gabung testimoni (folder ../data-testimoni) jadi src/data/testimoni.json, maks 12 per kopi.
// Sumber: shopee-*.tsv, tiktok-*.tsv (bintang 4-5, nama sudah disamarkan), wa-*.csv (Herman; inisial + kota).
// Isi kutipan TIDAK diubah. Pakai: node scripts/testimoni.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dir = path.resolve(root, '../data-testimoni');
const MAKS = 12;

const tsv = (f) => {
  const [h, ...ls] = fs.readFileSync(f, 'utf8').trim().split(/\r?\n/);
  const k = h.split('\t');
  return ls.map(l => Object.fromEntries(l.split('\t').map((v, i) => [k[i], v])));
};
const csv = (f) => {
  const rows = []; let row = [], cell = '', q = false;
  const s = fs.readFileSync(f, 'utf8').replace(/^﻿/, '');
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (q) { if (ch === '"' && s[i + 1] === '"') { cell += '"'; i++; } else if (ch === '"') q = false; else cell += ch; }
    else if (ch === '"') q = true;
    else if (ch === ',') { row.push(cell); cell = ''; }
    else if (ch === '\n' || ch === '\r') { if (ch === '\r' && s[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += ch;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const [h, ...d] = rows.filter(r => r.length > 1);
  return d.map(r => Object.fromEntries(r.map((v, i) => [h[i], v])));
};
const terbaru = (pola) => fs.readdirSync(dir).filter(f => pola.test(f)).sort().pop();

const semua = [];
for (const [sumber, pola] of [['Shopee', /^shopee-.*\.tsv$/], ['TikTok Shop', /^tiktok-.*\.tsv$/]]) {
  const f = terbaru(pola); if (!f) continue;
  for (const r of tsv(path.join(dir, f))) semua.push({ slug: r.slug, sumber, bintang: Number(r.bintang), tanggal: r.tanggal, nama: r.nama === '-' ? 'Pembeli' : r.nama, isi: r.isi });
}
const fwa = terbaru(/^wa-.*\.csv$/);
if (fwa) for (const r of csv(path.join(dir, fwa))) {
  semua.push({ slug: r.slug_kopi, sumber: 'WhatsApp', bintang: 0, tanggal: r.tanggal, nama: [r.nama_samaran, r.kota].filter(Boolean).join(', '), isi: r.isi_testi });
}

// Skor: kutipan yang lebih bercerita dan lebih baru di depan; lalu selang-seling antarsumber.
const now = Date.now();
const skor = (t) => Math.min(t.isi.length, 220) / 220 * 2 - (now - Date.parse(t.tanggal)) / (365 * 864e5);
const per = {};
for (const t of semua) if (t.slug && t.isi.trim()) (per[t.slug] ??= []).push(t);
const out = {};
for (const [slug, list] of Object.entries(per)) {
  const grup = {};
  for (const t of list.sort((a, b) => skor(b) - skor(a))) (grup[t.sumber] ??= []).push(t);
  const urut = Object.values(grup).sort((a, b) => skor(b[0]) - skor(a[0]));
  const pilih = [];
  while (pilih.length < MAKS && urut.some(g => g.length)) for (const g of urut) if (g.length && pilih.length < MAKS) pilih.push(g.shift());
  out[slug] = { total: list.length, list: pilih };
}
fs.writeFileSync(path.join(root, 'src/data/testimoni.json'), JSON.stringify(out, null, 1) + '\n');
console.log(Object.entries(out).map(([s, v]) => `${s}:${v.list.length}/${v.total}`).join('  '));
