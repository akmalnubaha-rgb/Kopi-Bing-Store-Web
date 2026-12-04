import t from './terjual.json';

// Gaya marketplace: "4,3rb+ terjual", di bawah 1.000 "176+ terjual".
// Selalu "+", karena data sebelum Apr 2026 (dan sebagian toko/WA) belum tercatat.
export function labelTerjual(slug) {
  const n = t.data[slug];
  if (!n) return null;
  if (n < 1000) return `${n}+ terjual`;
  const rb = Math.floor(n / 100) / 10;
  return `${rb.toLocaleString('id-ID')}rb+ terjual`;
}
