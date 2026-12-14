// Pembungkus Cloudflare Pages Functions untuk handler gaya Web di api/.
//
// Handler di api/ ditulis untuk Edge runtime Vercel: menerima Request, membalas
// Response, dan membaca rahasia dari process.env. Di Cloudflare bentuk Request dan
// Response-nya sama; yang beda hanya dua hal, dan dua-duanya dibereskan di sini
// supaya isi handler tidak perlu disentuh:
//
// 1. Rahasia datang lewat context.env, bukan process.env.
// 2. IP pelanggan ada di header cf-connecting-ip. x-forwarded-for bisa diisi
//    pengunjung sendiri, jadi ditimpa dengan IP yang dicatat Cloudflare.

export function bungkus(handler) {
  return async (context) => {
    const proses = (globalThis.process ??= {});
    proses.env ??= {};
    for (const [kunci, nilai] of Object.entries(context.env || {})) {
      if (typeof nilai === 'string') proses.env[kunci] = nilai;
    }

    let request = context.request;
    const ip = request.headers.get('cf-connecting-ip');
    if (ip) {
      const headers = new Headers(request.headers);
      headers.set('x-real-ip', ip);
      headers.set('x-forwarded-for', ip);
      request = new Request(request, { headers });
    }

    return handler(request);
  };
}
