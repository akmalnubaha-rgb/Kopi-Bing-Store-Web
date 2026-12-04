// Total terjual per kopi (rumus Bambang 4 Des 2026):
//   angka "terjual" di toko marketplace saat ini (Shopee + TikTok/Tokopedia, seumur toko)
//   + penjualan WA dan web sejak April dari CSV Ujang.
// Bagian marketplace tidak boleh lebih kecil dari catatan Ujang untuk channel itu
// (angka toko dibulatkan ke bawah, mis. "1rb+").
// Pakai: node scripts/terjual.mjs [path-csv-ujang]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const csvPath = process.argv[2] || path.resolve(root, '../../Bersama/dari-ujang/penjualan-per-kopi.csv');
const mp = JSON.parse(fs.readFileSync(path.join(root, 'src/data/terjual-marketplace.json'), 'utf8'));
const [head, ...lines] = fs.readFileSync(csvPath, 'utf8').trim().split(/\r?\n/);
const kol = head.split(',');
const iSlug = kol.indexOf('slug'), iCh = kol.indexOf('channel'), iUnit = kol.indexOf('unit_terjual'), iBulan = kol.indexOf('bulan');
const uj = {}; let bulanAkhir = '';
for (const l of lines) {
  const c = l.split(',');
  (uj[c[iSlug]] ??= {})[c[iCh]] = (uj[c[iSlug]]?.[c[iCh]] || 0) + (Number(c[iUnit]) || 0);
  if (c[iBulan] > bulanAkhir) bulanAkhir = c[iBulan];
}
const slugs = new Set([...Object.keys(uj), ...Object.keys(mp.shopee), ...Object.keys(mp.tiktok_tokopedia)]);
const data = {}, rincian = {};
for (const s of slugs) {
  const u = uj[s] || {};
  const r = {
    shopee: Math.max(mp.shopee[s] || 0, u.shopee || 0),
    tiktok_tokopedia: Math.max(mp.tiktok_tokopedia[s] || 0, u.tiktok || 0),
    wa: u.wa || 0,
    web: u.web || 0,
  };
  rincian[s] = r;
  data[s] = r.shopee + r.tiktok_tokopedia + r.wa + r.web;
}
const out = { marketplace_dicek: mp.dicek, wa_web_sampai: bulanAkhir, data, rincian };
fs.writeFileSync(path.join(root, 'src/data/terjual.json'), JSON.stringify(out, null, 2) + '\n');
for (const [s, n] of Object.entries(data).sort((a, b) => b[1] - a[1])) console.log(String(n).padStart(6), s, JSON.stringify(rincian[s]));
