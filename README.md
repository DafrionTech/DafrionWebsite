# DafrionWebsite

Website for Dafrion Technologies Inc. The existing ChatGPT Site uses the static files in `dist/`. The proposed Cloudflare Worker serves those files and handles the contact form; it is a separate deployment target and does not change the existing Site automatically.

## Validate

```sh
node --test tests/contact.test.mjs
node --check worker/index.mjs
node --check worker/contact.mjs
node --check dist/contact/contact.js
npx --yes wrangler@4.172.1 deploy --dry-run --outdir /tmp/dafrion-worker-build
```

## Cloudflare contact setup

Before any approved production deployment, enable Cloudflare Email Routing for the account and configure a verified sender domain/address and verified destination as required by the account. The Worker uses the `SEND_EMAIL` binding and `CONTACT_RATE_LIMIT` configured in `wrangler.jsonc`. Configure `CONTACT_FROM` and `CONTACT_RECIPIENT` as Worker secrets through Cloudflare; do not put real values in the repository, browser code or a tracked configuration file. The recipient must be the address designated by the site owner.

Deploy the Worker and static assets only after approval, route the intended hostname to it, and verify the final routing, rate limiting and real email delivery with the verified addresses. Until that setup is complete, the contact endpoint responds with an error; it does not claim delivery. The tests use a mock email binding and do not prove Cloudflare delivery. The current ChatGPT-hosted Site remains on its existing static deployment unless it is separately migrated.
webpage for Dafrion.ai

## CI checks

GitHub Actions validates the static site on pushes and pull requests. Run the
same checks locally from the repository root with Python 3.9+ and Node.js:

```bash
python3 scripts/check_site.py
bash -e -O globstar -c 'for script in dist/**/*.js; do node --check "$script"; done'
```
