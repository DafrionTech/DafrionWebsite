import { EmailMessage } from 'cloudflare:email';
import { handleContact } from './contact.mjs';

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname === '/api/contact') return handleContact(request, env, (from, to, raw) => new EmailMessage(from, to, raw));
    return env.ASSETS.fetch(request);
  },
};
