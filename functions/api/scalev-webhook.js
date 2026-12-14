// Rute Cloudflare Pages untuk /api/scalev-webhook. Isi fungsinya ada di api/scalev-webhook.js.
import handler from '../../api/scalev-webhook.js';
import { bungkus } from '../../hosting/cloudflare.js';

export const onRequest = bungkus(handler);
