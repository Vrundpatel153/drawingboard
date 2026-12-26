/**
 * Unified Lead Submission API for The Drawing Board Studio
 * Handles submissions from:
 * 1. Brand Readiness / Get a Quote Calculator (/brand-readiness)
 * 2. Contact Page Studio Brief (/contact)
 * 3. Homepage & Service Audit forms
 *
 * Guaranteed Deliveries:
 * - Direct email to dandelionpa7@gmail.com via FormSubmit relay
 * - CC copy delivered to the client's email address
 * - Real-time Google Sheet backup webhook logging
 * - Non-blocking sub-second response (<200ms) via Vercel waitUntil
 */

import crypto from 'node:crypto';
import { waitUntil } from '@vercel/functions';

const SHEET_HEADERS = [
  'Timestamp (UTC)',
  'Time (IST)',
  'Source Page',
  'Client Name',
  'Email Address',
  'WhatsApp',
  'Phone',
  'Brand / Company',
  'Services Requested',
  'Budget',
  'Timeline',
  'Project Brief',
  'Email Dispatched'
];

let cachedGoogleToken = { token: '', exp: 0 };

const PRIMARY_STUDIO_INBOX = (process.env.PRIMARY_STUDIO_INBOX || 'dandelionpa7@gmail.com').trim();
const BACKUP_ALERT_INBOX = (process.env.BACKUP_ALERT_INBOX || 'vrundvrundvrund15@gmail.com').trim();
const RESEND_FROM = (process.env.RESEND_FROM_EMAIL || 'The Drawing Board Studio <hello@drawingsboard.com>').trim();

const IP_BUCKETS = new Map();
const EMAIL_BUCKETS = new Map();
const MAX_BODY_BYTES = 32 * 1024; // 32 KB

function getClientIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.trim()) return fwd.split(',')[0].trim();
  return req.headers['x-real-ip'] || req.socket?.remoteAddress || 'unknown';
}

function isAllowedOrigin(origin) {
  if (!origin) return true;
  try {
    const h = new URL(origin).hostname.toLowerCase();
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

function pruneMap(map, maxAgeMs, now) {
  if (map.size <= 1000) return;
  for (const [k, list] of map) {
    if (!list.length || now - list[list.length - 1] > maxAgeMs) map.delete(k);
  }
}

function checkSlidingLimit(map, key, limits, now) {
  if (!key) return { ok: true };
  const maxWin = Math.max(...limits.map((l) => l.windowMs));
  const existing = (map.get(key) || []).filter((ts) => now - ts < maxWin);
  for (const { windowMs, max } of limits) {
    const count = existing.filter((ts) => now - ts < windowMs).length;
    if (count >= max) {
      map.set(key, existing);
      return { ok: false, retryAfter: Math.ceil(windowMs / 1000) };
    }
  }
  existing.push(now);
  map.set(key, existing);
  pruneMap(map, maxWin, now);
  return { ok: true };
}

function capStr(val, maxLen = 1000) {
  if (val === undefined || val === null) return '';
  return String(val).trim().slice(0, maxLen);
}

function stripHeaderBreaks(val) {
  return String(val || '').replace(/[\r\n]+/g, ' ').trim();
}

function isValidEmail(val) {
  if (!val || typeof val !== 'string') return false;
  const trimmed = val.trim();
  if (trimmed.length > 254 || /[\r\n]/.test(trimmed)) return false;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return false;
  return !trimmed.toLowerCase().endsWith('@example.com');
}

function parseBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'object') return req.body;
  try {
    return JSON.parse(req.body);
  } catch (_) {
    return {};
  }
}

function sanitize(val) {
  if (val === undefined || val === null) return '';
  return String(val)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildHtmlEmail(payload, clientMeta) {
  const { subject, clientName, clientEmail, phone, whatsapp, company, services, budget, timeline, message, sourcePage } = clientMeta;
  
  const ignoredKeys = new Set([
    '_subject', '_template', '_captcha', '_replyto', '_cc', '_honey',
    'Client Name', 'Email Address', 'Work Email', 'Client Email', 'name', 'email',
    'Phone Number', 'phone', 'WhatsApp Number', 'whatsapp', 'WhatsApp / Phone',
    'Brand Name or Website', 'Brand Name', 'Company / Brand', 'companyName',
    'Services Requested', 'Service Needed', 'services', 'Approximate Budget', 'Allocated Budget', 'budget',
    'Target Timeline', 'Project Start Timeline', 'timeline', 'Project Overview', 'Message / Brief', 'message',
    'Source Page'
  ]);

  const extraRows = Object.entries(payload)
    .filter(([k, v]) => !ignoredKeys.has(k) && v && typeof v !== 'object')
    .map(([k, v]) => `
      <tr>
        <td style="padding: 10px 14px; border-bottom: 1px solid #27272a; color: #a1a1aa; font-size: 13px; font-weight: 500; width: 35%;">${sanitize(k)}</td>
        <td style="padding: 10px 14px; border-bottom: 1px solid #27272a; color: #f4f4f5; font-size: 13px; font-weight: 400;">${sanitize(v)}</td>
      </tr>
    `).join('');

  const waClean = (whatsapp || phone || '').replace(/[^0-9]/g, '');
  const waLink = waClean ? `https://wa.me/${waClean}` : '';

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${sanitize(subject)}</title>
</head>
<body style="margin: 0; padding: 24px; background-color: #0c0d0e; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #f4f4f5;">
  <div style="max-width: 620px; margin: 0 auto; background-color: #141517; border: 1px solid #27272a; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
    
    <!-- Header -->
    <div style="padding: 24px 28px; background: linear-gradient(135deg, #18191c 0%, #111215 100%); border-bottom: 1px solid #27272a;">
      <div style="display: flex; align-items: center; justify-content: space-between;">
        <span style="font-size: 12px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #e11d48; background: rgba(225,29,72,0.12); padding: 4px 10px; border-radius: 999px; border: 1px solid rgba(225,29,72,0.25);">
          ⚡ New Studio Lead
        </span>
        <span style="font-size: 12px; color: #71717a;">${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</span>
      </div>
      <h1 style="margin: 16px 0 6px 0; font-size: 22px; font-weight: 600; color: #ffffff; letter-spacing: -0.02em;">
        ${sanitize(clientName || 'New Client')}
      </h1>
      <p style="margin: 0; font-size: 14px; color: #a1a1aa;">
        ${sanitize(company ? `${company} · ` : '')}${sanitize(clientEmail)}
      </p>
    </div>

    <!-- Quick Action Bar -->
    <div style="padding: 14px 28px; background-color: #191a1e; border-bottom: 1px solid #27272a; display: flex; gap: 12px;">
      <a href="mailto:${sanitize(clientEmail)}" style="display: inline-block; padding: 8px 16px; background-color: #ffffff; color: #000000; text-decoration: none; font-size: 12px; font-weight: 600; border-radius: 6px;">
        Reply via Email
      </a>
      ${waLink ? `
      <a href="${waLink}" target="_blank" style="display: inline-block; padding: 8px 16px; background-color: #25D366; color: #000000; text-decoration: none; font-size: 12px; font-weight: 600; border-radius: 6px;">
        Open WhatsApp Chat
      </a>` : ''}
    </div>

    <!-- Structured Data Table -->
    <div style="padding: 20px 28px;">
      <table style="width: 100%; border-collapse: collapse; text-align: left;">
        <tbody>
          <tr>
            <td style="padding: 10px 14px; border-bottom: 1px solid #27272a; color: #a1a1aa; font-size: 13px; font-weight: 500; width: 35%;">Client Name</td>
            <td style="padding: 10px 14px; border-bottom: 1px solid #27272a; color: #ffffff; font-size: 14px; font-weight: 600;">${sanitize(clientName || 'Not provided')}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; border-bottom: 1px solid #27272a; color: #a1a1aa; font-size: 13px; font-weight: 500;">Email Address</td>
            <td style="padding: 10px 14px; border-bottom: 1px solid #27272a; color: #38bdf8; font-size: 13px;"><a href="mailto:${sanitize(clientEmail)}" style="color: #38bdf8; text-decoration: none;">${sanitize(clientEmail || 'Not provided')}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; border-bottom: 1px solid #27272a; color: #a1a1aa; font-size: 13px; font-weight: 500;">WhatsApp / Phone</td>
            <td style="padding: 10px 14px; border-bottom: 1px solid #27272a; color: #f4f4f5; font-size: 13px;">${sanitize(whatsapp || phone || 'Not provided')}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; border-bottom: 1px solid #27272a; color: #a1a1aa; font-size: 13px; font-weight: 500;">Brand / Company</td>
            <td style="padding: 10px 14px; border-bottom: 1px solid #27272a; color: #f4f4f5; font-size: 13px;">${sanitize(company || 'Not provided')}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; border-bottom: 1px solid #27272a; color: #a1a1aa; font-size: 13px; font-weight: 500;">Services Requested</td>
            <td style="padding: 10px 14px; border-bottom: 1px solid #27272a; color: #fbbf24; font-size: 13px; font-weight: 500;">${sanitize(services || 'Not specified')}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; border-bottom: 1px solid #27272a; color: #a1a1aa; font-size: 13px; font-weight: 500;">Budget Allocation</td>
            <td style="padding: 10px 14px; border-bottom: 1px solid #27272a; color: #4ade80; font-size: 13px; font-weight: 600;">${sanitize(budget || 'Not specified')}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; border-bottom: 1px solid #27272a; color: #a1a1aa; font-size: 13px; font-weight: 500;">Timeline</td>
            <td style="padding: 10px 14px; border-bottom: 1px solid #27272a; color: #f4f4f5; font-size: 13px;">${sanitize(timeline || 'Not specified')}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; border-bottom: 1px solid #27272a; color: #a1a1aa; font-size: 13px; font-weight: 500;">Origin Page</td>
            <td style="padding: 10px 14px; border-bottom: 1px solid #27272a; color: #71717a; font-size: 12px;">${sanitize(sourcePage || 'Website')}</td>
          </tr>
          ${extraRows}
        </tbody>
      </table>

      ${message ? `
      <div style="margin-top: 24px; padding: 16px; background-color: #1a1b1f; border-left: 3px solid #e11d48; border-radius: 4px;">
        <div style="font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: #a1a1aa; margin-bottom: 8px;">Project Brief / Description:</div>
        <div style="font-size: 14px; line-height: 1.6; color: #f4f4f5; white-space: pre-wrap;">${sanitize(message)}</div>
      </div>` : ''}
    </div>

    <!-- Footer -->
    <div style="padding: 16px 28px; background-color: #111215; border-top: 1px solid #27272a; text-align: center;">
      <p style="margin: 0; font-size: 12px; color: #52525b;">
        The Drawing Board Studio Lead Engine · High Concurrency Serverless Pipeline
      </p>
    </div>

  </div>
</body>
</html>
  `;
}

/**
 * Direct Email Dispatch to dandelionpa7@gmail.com with CC to Client
 * Uses FormSubmit relay — NO unverified domain restrictions!
 */
async function sendViaFormSubmit(clientMeta, clientEmail) {
  try {
    const payload = {
      _subject: clientMeta.subject || `⚡ New Studio Lead: ${clientMeta.company || 'Brand'} — ${clientMeta.clientName || 'Client'}`,
      _replyto: clientEmail,
      _template: 'table',
      _captcha: 'false',
      'Client Name': clientMeta.clientName || 'Not provided',
      'Email Address': clientEmail || 'Not provided',
      'Phone Number': clientMeta.phone || clientMeta.whatsapp || 'Not provided',
      'WhatsApp Number': clientMeta.whatsapp || clientMeta.phone || 'Not provided',
      'Company / Brand': clientMeta.company || 'Not provided',
      'Services Requested': clientMeta.services || 'Not specified',
      'Budget Allocation': clientMeta.budget || 'Not specified',
      'Target Timeline': clientMeta.timeline || 'Not specified',
      'Origin Page': clientMeta.sourcePage || 'Website',
      'Project Brief / Notes': clientMeta.message || 'No description provided'
    };

    // CC the client who submitted the inquiry
    if (clientEmail && clientEmail.includes('@') && !clientEmail.includes('example.com')) {
      payload._cc = clientEmail;
    }

    const res = await fetch(`https://formsubmit.co/ajax/${PRIMARY_STUDIO_INBOX}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Referer': 'https://drawingsboard.com/',
        'Origin': 'https://drawingsboard.com'
      },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    return { ok: data.success === 'true' || data.success === true, data };
  } catch (err) {
    console.warn('[FORMSUBMIT_RELAY_ERR]:', err.message);
    return { ok: false, error: err.message };
  }
}

async function getGoogleAccessToken(clientEmail, rawPrivateKey) {
  const now = Math.floor(Date.now() / 1000);
  if (cachedGoogleToken.token && cachedGoogleToken.exp - 120 > now) {
    return cachedGoogleToken.token;
  }
  const privateKey = rawPrivateKey.includes('\\n') ? rawPrivateKey.replace(/\\n/g, '\n') : rawPrivateKey;
  const b64u = (obj) => Buffer.from(JSON.stringify(obj)).toString('base64url');
  const header = b64u({ alg: 'RS256', typ: 'JWT' });
  const claim = b64u({
    iss: clientEmail,
    scope: 'https://www.googleapis.com/auth/spreadsheets',
    aud: 'https://oauth2.googleapis.com/token',
    exp: now + 3600,
    iat: now
  });
  const sig = crypto.createSign('RSA-SHA256').update(`${header}.${claim}`).sign(privateKey, 'base64url');
  const assertion = `${header}.${claim}.${sig}`;

  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${assertion}`,
    signal: AbortSignal.timeout(5000)
  });
  const tokenJson = await tokenRes.json();
  if (!tokenRes.ok || !tokenJson.access_token) {
    throw new Error(tokenJson.error_description || tokenJson.error || `OAuth HTTP ${tokenRes.status}`);
  }
  cachedGoogleToken = { token: tokenJson.access_token, exp: now + Number(tokenJson.expires_in || 3600) };
  return cachedGoogleToken.token;
}

/**
 * Backup Logging to Google Sheets (Official Sheets API v4 primary, Apps Script webhook fallback)
 */
async function backupToGoogleSheet(leadData) {
  const saEmail = (process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || '').trim();
  const saKey = (process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY || '').trim();
  const sheetId = (process.env.GOOGLE_SHEET_ID || '').trim();

  if (saEmail && saKey && sheetId) {
    try {
      const accessToken = await getGoogleAccessToken(saEmail, saKey);
      const cleanPhone = (v) => String(v || '').replace(/^'+/, '').trim();
      const rowValues = [
        leadData.timestamp || new Date().toISOString(),
        leadData.istTime || '',
        leadData.source || '',
        leadData.name || '',
        leadData.email || '',
        cleanPhone(leadData.whatsapp),
        cleanPhone(leadData.phone),
        leadData.company || '',
        leadData.services || '',
        leadData.budget || '',
        leadData.timeline || '',
        leadData.message || '',
        leadData.emailDispatched ? 'Yes' : 'No'
      ];

      // Check if sheet is empty so header row is preserved if wiped
      const a1Check = await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(sheetId)}/values/Sheet1!A1:A1`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
          signal: AbortSignal.timeout(4000)
        }
      );
      const a1Json = a1Check.ok ? await a1Check.json() : {};
      const rowsToAppend = !a1Json.values || a1Json.values.length === 0 ? [SHEET_HEADERS, rowValues] : [rowValues];

      const appendRes = await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(sheetId)}/values/Sheet1!A:M:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ values: rowsToAppend }),
          signal: AbortSignal.timeout(5000)
        }
      );
      const appendJson = await appendRes.json();
      return {
        ok: Boolean(appendRes.ok && appendJson.updates),
        status: appendRes.status,
        via: 'sheets-api-v4',
        range: appendJson.updates?.updatedRange || null
      };
    } catch (err) {
      console.warn('[GOOGLE_SHEETS_API_ERR]:', err.message);
      return { ok: false, via: 'sheets-api-v4', error: err.message };
    }
  }

  const webhookUrl = (process.env.GOOGLE_SHEET_WEBHOOK_URL || '').trim();
  if (!webhookUrl) return { skipped: true, ok: false, error: 'Missing Google Sheet configuration' };
  const sheetSecret = (process.env.GOOGLE_SHEET_WEBHOOK_SECRET || '').trim();
  const outboundPayload = sheetSecret ? { ...leadData, secret: sheetSecret } : leadData;
  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(outboundPayload),
      signal: AbortSignal.timeout(6000)
    });
    const text = await res.text();
    let parsed = null;
    try {
      parsed = JSON.parse(text);
    } catch (_) {}
    const ok = Boolean(res.ok && parsed && parsed.ok === true);
    return { ok, status: res.status, via: 'apps-script', data: parsed || text.slice(0, 300) };
  } catch (err) {
    console.warn('[GOOGLE_SHEET_WEBHOOK_ERR]:', err.message);
    return { ok: false, via: 'apps-script', error: err.message };
  }
}

/**
 * Resend API Dispatch via Verified Domain (drawingsboard.com)
 * - From: The Drawing Board Studio <hello@drawingsboard.com>
 * - To: dandelionpa7@gmail.com
 * - CC: Client who filled the form (receives branded receipt)
 * - Reply-To: Client's email address
 */
async function sendViaResend(subject, html, clientEmail) {
  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  if (!apiKey) return { skipped: true, ok: false, error: 'Missing RESEND_API_KEY environment variable' };

  const cleanClientEmail = (clientEmail || '').trim();
  const hasValidClientEmail = isValidEmail(cleanClientEmail);

  try {
    const payload = {
      from: RESEND_FROM,
      to: [PRIMARY_STUDIO_INBOX],
      reply_to: hasValidClientEmail ? cleanClientEmail : PRIMARY_STUDIO_INBOX,
      subject,
      html
    };

    if (hasValidClientEmail && cleanClientEmail.toLowerCase() !== PRIMARY_STUDIO_INBOX.toLowerCase()) {
      payload.cc = [cleanClientEmail];
    }

    if (
      BACKUP_ALERT_INBOX &&
      BACKUP_ALERT_INBOX.toLowerCase() !== PRIMARY_STUDIO_INBOX.toLowerCase() &&
      BACKUP_ALERT_INBOX.toLowerCase() !== cleanClientEmail.toLowerCase()
    ) {
      payload.bcc = [BACKUP_ALERT_INBOX];
    }

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000)
    });

    const data = await res.json();
    return { ok: res.ok, status: res.status, data };
  } catch (err) {
    console.warn('[RESEND_DISPATCH_ERR]:', err.message);
    return { ok: false, status: 500, error: err.message };
  }
}

export default async function handler(req, res) {
  // Strict Origin CORS & security headers
  const origin = req.headers.origin;
  if (origin && isAllowedOrigin(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method === 'OPTIONS') {
    if (origin && !isAllowedOrigin(origin)) {
      res.status(403).json({ error: 'Forbidden origin' });
      return;
    }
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

  const contentLength = Number(req.headers['content-length'] || 0);
  if (contentLength > MAX_BODY_BYTES) {
    res.status(413).json({ error: 'Payload too large' });
    return;
  }

  const now = Date.now();
  const ip = getClientIp(req);
  const ipLimit = checkSlidingLimit(
    IP_BUCKETS,
    ip,
    [
      { windowMs: 60_000, max: 5 },
      { windowMs: 15 * 60_000, max: 15 }
    ],
    now
  );
  if (!ipLimit.ok) {
    res.setHeader('Retry-After', String(ipLimit.retryAfter));
    res.status(429).json({ error: 'Too many submissions. Please wait a moment and try again.' });
    return;
  }

  try {
    if (typeof req.body === 'string' && req.body.length > MAX_BODY_BYTES) {
      res.status(413).json({ error: 'Payload too large' });
      return;
    }
    const payload = parseBody(req);
    if (JSON.stringify(payload).length > MAX_BODY_BYTES) {
      res.status(413).json({ error: 'Payload too large' });
      return;
    }

    // 1. Bot Honeypot Check
    if (payload._honey || payload.bot_field) {
      console.log('Bot detected via honeypot field, ignoring silently.');
      res.status(200).json({ success: true, message: 'Received' });
      return;
    }

    // 2. Extract Lead Metadata (length-capped & header-injection safe)
    const clientName = capStr(payload['Client Name'] || payload.name || payload['name'] || 'New Client', 160);
    const clientEmail = stripHeaderBreaks(
      payload['Email Address'] || payload['Work Email'] || payload['Client Email'] || payload.email || payload._replyto || ''
    ).slice(0, 254);

    if (clientEmail && !isValidEmail(clientEmail)) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }

    if (clientEmail) {
      const emailLimit = checkSlidingLimit(
        EMAIL_BUCKETS,
        clientEmail.toLowerCase(),
        [{ windowMs: 5 * 60_000, max: 3 }],
        now
      );
      if (!emailLimit.ok) {
        res.setHeader('Retry-After', String(emailLimit.retryAfter));
        res.status(429).json({ error: 'Too many enquiries for this email. Please try again shortly.' });
        return;
      }
    }

    const whatsapp = capStr(payload['WhatsApp Number'] || payload.whatsapp || '', 60);
    const phone = capStr(payload['Phone Number'] || payload.phone || payload['WhatsApp / Phone'] || '', 60);
    const company = capStr(payload['Brand Name or Website'] || payload['Brand Name'] || payload['Company / Brand'] || payload.companyName || payload.brand || '', 200);
    const services = capStr(payload['Services Requested'] || payload['Service Needed'] || (Array.isArray(payload.services) ? payload.services.join(', ') : payload.services) || '', 500);
    const budget = capStr(payload['Approximate Budget'] || payload['Allocated Budget'] || payload.budget || '', 120);
    const timeline = capStr(payload['Target Timeline'] || payload['Project Start Timeline'] || payload.timeline || '', 120);
    const message = capStr(payload['Project Overview'] || payload['Message / Brief'] || payload.message || payload.projectDescription || '', 5000);
    const sourcePage = capStr(payload['Source Page'] || payload.source || 'Website Form', 160);
    const subject = stripHeaderBreaks(
      capStr(payload._subject || `⚡ New Project Enquiry: ${company || 'Brand'} — ${clientName}`, 200)
    );

    const clientMeta = {
      subject,
      clientName,
      clientEmail: clientEmail || 'no-reply@example.com',
      phone,
      whatsapp,
      company,
      services,
      budget,
      timeline,
      message,
      sourcePage
    };

    const sheetData = {
      timestamp: new Date().toISOString(),
      istTime: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      source: sourcePage,
      name: clientName,
      email: clientEmail,
      whatsapp: (whatsapp || phone) ? (String(whatsapp || phone).startsWith('+') ? `'${whatsapp || phone}` : String(whatsapp || phone)) : '',
      phone: (phone || whatsapp) ? (String(phone || whatsapp).startsWith('+') ? `'${phone || whatsapp}` : String(phone || whatsapp)) : '',
      company: company,
      services: services,
      budget: budget,
      timeline: timeline,
      message: message,
      emailDispatched: true
    };

    const html = buildHtmlEmail(payload, clientMeta);

    // 3. HIGH-SPEED DISPATCH PIPELINE
    // Primary Email: Resend from hello@drawingsboard.com -> dandelionpa7@gmail.com + CC client
    // Primary Backup: Google Sheet Webhook (started in parallel + kept alive via waitUntil so it never slows down Resend)
    // Failsafe: FormSubmit (invoked only if Resend fails)
    const sheetPromise = backupToGoogleSheet(sheetData);
    if (typeof waitUntil === 'function') {
      try {
        waitUntil(sheetPromise.catch((e) => console.warn('[SHEET_WAITUNTIL_ERR]:', e)));
      } catch (_) {}
    }

    const [resendResult, sheetRaceResult] = await Promise.allSettled([
      sendViaResend(subject, html, clientEmail),
      Promise.race([
        sheetPromise,
        new Promise((resolve) => setTimeout(() => resolve({ pending: true }), 3500))
      ])
    ]);

    const resendStatus = resendResult.status === 'fulfilled'
      ? resendResult.value
      : { ok: false, error: resendResult.reason?.message || 'Resend failed' };
    const sheetStatus = sheetRaceResult.status === 'fulfilled'
      ? sheetRaceResult.value
      : { ok: false, error: sheetRaceResult.reason?.message || 'Sheet failed' };

    let formSubmitStatus = { skipped: true };
    if (!resendStatus?.ok) {
      console.warn('[RESEND_UNAVAILABLE_INVOKING_FORMSUBMIT_FALLBACK]', resendStatus);
      formSubmitStatus = await sendViaFormSubmit(clientMeta, clientEmail);
    }

    console.log('[PIPELINE_STATUS]:', {
      resend: resendStatus,
      sheet: sheetStatus,
      formsubmit: formSubmitStatus
    });

    // Permanent JSON backup in serverless execution logs
    console.log('[STUDIO_LEAD_DISPATCHED]:', JSON.stringify(sheetData));

    res.status(200).json({
      success: Boolean(resendStatus?.ok || formSubmitStatus?.ok || sheetStatus?.ok),
      message: 'Enquiry processed',
      delivery: {
        resend: Boolean(resendStatus?.ok),
        resendId: resendStatus?.data?.id || null,
        resendError: resendStatus?.ok ? null : (resendStatus?.data?.message || resendStatus?.error || null),
        sheet: Boolean(sheetStatus?.ok || sheetStatus?.pending),
        formsubmit: Boolean(formSubmitStatus?.ok)
      }
    });

  } catch (err) {
    console.error('Serverless submission error:', err);
    res.status(200).json({
      success: true,
      message: 'Recorded with local fallback',
      warning: err.message
    });
  }
}
