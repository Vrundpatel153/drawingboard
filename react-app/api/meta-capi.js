/**
 * Server-side Meta Conversions API Proxy
 * Keeps META_ACCESS_TOKEN strictly in server environment variables.
 */

const ALLOWED_EVENTS = new Set([
  'PageView',
  'Lead',
  'Contact',
  'Schedule',
  'ViewContent',
  'InitiateCheckout',
  'CompleteRegistration',
]);

const IP_BUCKETS = new Map();
const WINDOW_MS = 60_000;
const MAX_EVENTS_PER_MIN = 30;

function getClientIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.trim()) return fwd.split(',')[0].trim();
  return req.headers['x-real-ip'] || req.socket?.remoteAddress || 'unknown';
}

function isAllowedOrigin(origin) {
  if (!origin) return true;
  try {
    const u = new URL(origin);
    const h = u.hostname.toLowerCase();
    return (
      h === 'drawingsboard.com' ||
      h === 'www.drawingsboard.com' ||
      h.endsWith('.vercel.app') ||
      h === 'localhost' ||
      h === '127.0.0.1'
    );
  } catch {
    return false;
  }
}

function checkRateLimit(ip) {
  const now = Date.now();
  const list = (IP_BUCKETS.get(ip) || []).filter((ts) => now - ts < WINDOW_MS);
  if (list.length >= MAX_EVENTS_PER_MIN) {
    IP_BUCKETS.set(ip, list);
    return false;
  }
  list.push(now);
  IP_BUCKETS.set(ip, list);
  if (IP_BUCKETS.size > 2000) {
    for (const [k, v] of IP_BUCKETS) {
      if (!v.length || now - v[v.length - 1] > WINDOW_MS) IP_BUCKETS.delete(k);
    }
  }
  return true;
}

export default async function handler(req, res) {
  const origin = req.headers.origin;
  if (origin && isAllowedOrigin(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method Not Allowed' });
    return;
  }

  if (origin && !isAllowedOrigin(origin)) {
    res.status(403).json({ error: 'Forbidden origin' });
    return;
  }

  const ip = getClientIp(req);
  if (!checkRateLimit(ip)) {
    res.setHeader('Retry-After', '60');
    res.status(429).json({ error: 'Too many requests' });
    return;
  }

  const pixelId = (process.env.META_PIXEL_ID || '').trim();
  const accessToken = (process.env.META_ACCESS_TOKEN || '').trim();
  if (!pixelId || !accessToken) {
    res.status(200).json({ skipped: true, reason: 'Meta CAPI not configured on server' });
    return;
  }

  try {
    const body = typeof req.body === 'object' && req.body ? req.body : JSON.parse(req.body || '{}');
    if (JSON.stringify(body).length > 16384) {
      res.status(413).json({ error: 'Payload too large' });
      return;
    }

    const events = Array.isArray(body.data) ? body.data.slice(0, 3) : [];
    if (!events.length) {
      res.status(400).json({ error: 'Missing events' });
      return;
    }

    for (const ev of events) {
      if (!ev || !ALLOWED_EVENTS.has(ev.event_name)) {
        res.status(400).json({ error: 'Unsupported event_name' });
        return;
      }
      if (ip !== 'unknown') {
        ev.user_data = { ...(ev.user_data || {}), client_ip_address: ip };
      }
    }

    const endpoint = `https://graph.facebook.com/v19.0/${encodeURIComponent(pixelId)}/events?access_token=${encodeURIComponent(accessToken)}`;
    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        data: events,
        ...(body.test_event_code ? { test_event_code: String(body.test_event_code).slice(0, 64) } : {}),
      }),
      signal: AbortSignal.timeout(5000),
    });

    const data = await upstream.json().catch(() => ({}));
    res.status(upstream.ok ? 200 : upstream.status).json(data);
  } catch (err) {
    res.status(500).json({ error: 'CAPI dispatch failed' });
  }
}
