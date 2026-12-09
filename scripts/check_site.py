"""Check that the published pages and their local references exist."""

from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

SITE_ROOT = Path(__file__).resolve().parents[1] / "dist"
REQUIRED_PAGES = ("index.html", "docs/index.html", "team/index.html")


class PageReferences(HTMLParser):
    def __init__(self):
        super().__init__()
        self.references = []

    def handle_starttag(self, tag, attrs):
        for name, value in attrs:
            if name in {"href", "src"} and value:
                self.references.append((self.getpos()[0], value))


def main():
    errors = [
        f"Missing or empty page: {page}"
        for page in REQUIRED_PAGES
        if not (path := SITE_ROOT / page).is_file() or path.stat().st_size == 0
    ]
    pages = sorted(SITE_ROOT.rglob("*.html"))
    for page in pages:
        relative_page = page.relative_to(SITE_ROOT).as_posix()
        parser = PageReferences()
        parser.feed(page.read_text(encoding="utf-8"))
        parser.close()
        for line, reference in parser.references:
            url = urlsplit(urljoin(f"/{relative_page}", reference))
            if url.scheme or url.netloc:
                continue
            target = (SITE_ROOT / unquote(url.path).lstrip("/")).resolve()
            if target.is_dir():
                target = target / "index.html"
            if not target.is_relative_to(SITE_ROOT) or not target.is_file():
                errors.append(f"{relative_page}:{line}: missing local target {reference!r}")

    if errors:
        raise SystemExit("\n".join(errors))
    print(f"Checked local references in {len(pages)} HTML pages")


if __name__ == "__main__":
    main()
