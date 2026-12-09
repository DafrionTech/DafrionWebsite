const json = (status, message) => new Response(JSON.stringify({ message }), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } });
const safeAddress = value => typeof value === 'string' && value.length <= 254 && /^[^\s@<>\r\n]+@[^\s@<>\r\n]+\.[^\s@<>\r\n]+$/.test(value);

export async function handleContact(request, env, makeEmail) {
  if (request.method !== 'POST') return json(405, 'Method not allowed');
  if (request.headers.get('origin') !== new URL(request.url).origin) return json(403, 'Invalid origin');
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) return json(415, 'Expected JSON');
  const length = Number(request.headers.get('content-length') || 0);
  if (length > 16384) return json(413, 'Message too large');
  if (!request.body) return json(400, 'Invalid request');
  const reader = request.body.getReader();
  let size = 0; const chunks = [];
  while (true) {
    const { done, value } = await reader.read(); if (done) break;
    size += value.byteLength;
    if (size > 16384) { await reader.cancel(); return json(413, 'Message too large'); }
    chunks.push(value);
  }
  let input;
  try { const bytes = new Uint8Array(size); let offset = 0; for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; } input = JSON.parse(new TextDecoder().decode(bytes)); }
  catch { return json(400, 'Invalid request'); }
  if (!input || typeof input !== 'object' || Array.isArray(input)) return json(400, 'Invalid request');
  if (typeof input.website === 'string' && input.website.trim()) return json(200, 'Received');
  const clean = (value, limit) => typeof value === 'string' && value.length <= limit ? value.trim() : '';
  const name = clean(input.name, 120), email = clean(input.email, 254), organization = clean(input.organization || '', 160), message = clean(input.message, 5000);
  if (!name || !safeAddress(email) || message.length < 10 || /[\r\n]/.test(name) || /[\r\n]/.test(organization)) return json(400, 'Check the form fields');
  if (!env.SEND_EMAIL || !env.CONTACT_RATE_LIMIT || !safeAddress(env.CONTACT_FROM) || !safeAddress(env.CONTACT_RECIPIENT)) return json(503, 'Service unavailable');
  try {
    const { success } = await env.CONTACT_RATE_LIMIT.limit({ key: request.headers.get('cf-connecting-ip') || 'unknown' });
    if (!success) return json(429, 'Please try again later');
    const body = `Name: ${name}\nEmail: ${email}\nOrganization: ${organization || 'Not provided'}\n\n${message}`;
    const raw = `From: ${env.CONTACT_FROM}\r\nTo: ${env.CONTACT_RECIPIENT}\r\nReply-To: ${email}\r\nSubject: Dafrion website inquiry\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\n\r\n${body.replace(/\r?\n/g, '\r\n')}`;
    await env.SEND_EMAIL.send(makeEmail(env.CONTACT_FROM, env.CONTACT_RECIPIENT, raw));
    return json(200, 'Received');
  } catch { return json(503, 'Service unavailable'); }
}
