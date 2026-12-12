// Rute Cloudflare Pages untuk /api/lacak. Isi fungsinya ada di api/lacak.js.
import handler from '../../api/lacak.js';
import { bungkus } from '../../hosting/cloudflare.js';

export const onRequest = bungkus(handler);
