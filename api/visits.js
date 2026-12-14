/* Safe Walls Qatar visitor counter for Vercel (serverless function at /api/visits).
   Storage: Upstash Redis from the Vercel Marketplace (free plan). Connecting it adds
   KV_REST_API_URL and KV_REST_API_TOKEN to the project automatically.
   Owner password: Vercel environment variable OWNER_KEY. Without it nobody can see the numbers.
   POST -> counts one opening (public visitors get {"ok":true} only)
   GET with X-Owner-Key header -> {"total":N,"last":"ISO time of the latest visitor opening"}
   Owner devices (sending the key) are not counted. */
const crypto = require('crypto');
const BOT = /bot|crawl|spider|slurp|preview|lighthouse|headless|curl|wget|python|monitor|uptime/i;

function env(suffix) {
  if (process.env['KV_' + suffix]) return process.env['KV_' + suffix];
  if (process.env['UPSTASH_REDIS_' + suffix]) return process.env['UPSTASH_REDIS_' + suffix];
  const k = Object.keys(process.env).find(n => n.endsWith('KV_' + suffix) || n.endsWith('UPSTASH_REDIS_' + suffix));
  return k ? process.env[k] : '';
}
function same(a, b) {
  if (!a || !b) return false;
  const x = crypto.createHash('sha256').update(a).digest(), y = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(x, y);
}
async function redis(cmds) {
  const url = env('REST_API_URL') || env('REST_URL'), token = env('REST_API_TOKEN') || env('REST_TOKEN');
  if (!url || !token) throw new Error('storage');
  const r = await fetch(url.replace(/\/$/, '') + '/pipeline', {
    method: 'POST', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' }, body: JSON.stringify(cmds) });
  if (!r.ok) throw new Error('storage');
  return (await r.json()).map(x => x.result);
}
function send(res, code, obj) {
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');
  res.end(JSON.stringify(obj));
}

module.exports = async (req, res) => {
  const m = req.method;
  if (m !== 'GET' && m !== 'POST') return send(res, 405, { error: 'method' });
  const owner = same(String(req.headers['x-owner-key'] || ''), process.env.OWNER_KEY || '');
  if (m === 'GET' && !owner) { await new Promise(r => setTimeout(r, 400)); return send(res, 403, { error: 'forbidden' }); }
  try {
    const ua = String(req.headers['user-agent'] || '');
    if (m === 'POST' && !owner) {
      if (ua && !BOT.test(ua)) await redis([['INCR', 'swq:visits:total'], ['SET', 'swq:visits:last', new Date().toISOString()]]);
      return send(res, 200, { ok: true });
    }
    const [t, last] = await redis([['GET', 'swq:visits:total'], ['GET', 'swq:visits:last']]);
    return send(res, 200, { total: Number(t) || 0, last: last || null });
  } catch (e) {
    return send(res, 503, { error: 'storage' });
  }
};
