import test from 'node:test';
import assert from 'node:assert/strict';
import { handleContact } from '../worker/contact.mjs';

const valid = { name: 'A Visitor', email: 'visitor@example.com', organization: 'Example', message: 'Please tell me about the product.', website: '' };
const env = () => ({ CONTACT_FROM: 'site@example.com', CONTACT_RECIPIENT: 'owner@example.com', CONTACT_RATE_LIMIT: { limit: async () => ({ success: true }) }, SEND_EMAIL: { send: async () => {} } });
const request = (data = valid, origin = 'https://example.com') => new Request('https://example.com/api/contact', { method: 'POST', headers: { origin, 'content-type': 'application/json' }, body: JSON.stringify(data) });
const build = (from, to, raw) => ({ from, to, raw });

test('valid inquiry sends one message with a server-side recipient', async () => {
  const e = env(); let sent; e.SEND_EMAIL.send = async value => { sent = value; };
  const response = await handleContact(request(), e, build);
  assert.equal(response.status, 200); assert.equal(sent.to, 'owner@example.com');
  assert.match(sent.raw, /Reply-To: visitor@example\.com/); assert.match(sent.raw, /Please tell me about the product/);
  assert.doesNotMatch(await response.text(), /owner@example/);
});
test('rejects foreign origins, invalid inputs and oversized bodies', async () => {
  assert.equal((await handleContact(request(valid, 'https://other.example'), env(), build)).status, 403);
  assert.equal((await handleContact(request({ ...valid, email: 'victim@example.com\r\nBcc:evil@example.com' }), env(), build)).status, 400);
  assert.equal((await handleContact(request({ ...valid, message: 'x'.repeat(17000) }), env(), build)).status, 413);
});
test('does not send spam traps or exceed the configured rate limit', async () => {
  const e = env(); let sends = 0; e.SEND_EMAIL.send = async () => { sends++; };
  assert.equal((await handleContact(request({ ...valid, website: 'spam' }), e, build)).status, 200);
  e.CONTACT_RATE_LIMIT.limit = async () => ({ success: false });
  assert.equal((await handleContact(request(), e, build)).status, 429); assert.equal(sends, 0);
});
test('reports configuration and delivery failures without claiming success', async () => {
  const e = env(); delete e.CONTACT_RECIPIENT;
  assert.equal((await handleContact(request(), e, build)).status, 503);
  const failed = env(); failed.SEND_EMAIL.send = async () => { throw new Error('provider error'); };
  assert.equal((await handleContact(request(), failed, build)).status, 503);
});
