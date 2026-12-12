// Rute Cloudflare Pages untuk /api/stash-attribution. Isi fungsinya ada di api/stash-attribution.js.
import handler from '../../api/stash-attribution.js';
import { bungkus } from '../../hosting/cloudflare.js';

export const onRequest = bungkus(handler);
