# DafrionWebsite
webpage for Dafrion.ai

## CI checks

GitHub Actions validates the static site on pushes and pull requests. Run the
same checks locally from the repository root with Python 3.9+ and Node.js:

```bash
python3 scripts/check_site.py
bash -e -O globstar -c 'for script in dist/**/*.js; do node --check "$script"; done'
```
