#!/usr/bin/env python3
"""Generate a standalone preview for viewers that only receive one HTML file."""

import base64
import html
import mimetypes
from pathlib import Path
import re
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
OUTPUT = ROOT / ".sites-local" / "nextgen-preview.html"


def local_path(url, directory):
    parts = urlsplit(html.unescape(url))
    if parts.scheme or parts.netloc or not parts.path:
        raise ValueError(f"La vista previa requiere un archivo local: {url}")
    path = (directory / unquote(parts.path)).resolve()
    path.relative_to(DIST.resolve())
    return path


def data_url(url, directory):
    path = local_path(url, directory)
    mime = mimetypes.guess_type(path.name)[0] or "application/octet-stream"
    payload = base64.b64encode(path.read_bytes()).decode("ascii")
    return f"data:{mime};base64,{payload}"


def attribute(tag, name):
    match = re.search(rf"\b{re.escape(name)}\s*=\s*([\"'])(.*?)\1", tag)
    return match.group(2) if match else None


def inline_link(match):
    tag = match.group(0)
    href = attribute(tag, "href")
    if attribute(tag, "rel") == "stylesheet":
        path = local_path(href, DIST)
        css = re.sub(
            r"url\(\s*([\"']?)(.*?)\1\s*\)",
            lambda url: f'url("{data_url(url.group(2), path.parent)}")',
            path.read_text(encoding="utf-8"),
        )
        return f"<style>\n{css}\n</style>"
    if attribute(tag, "rel") == "icon":
        return tag.replace(href, data_url(href, DIST), 1)
    raise ValueError(f"Recurso link no contemplado en la vista previa: {tag}")


def build():
    document = (DIST / "index.html").read_text(encoding="utf-8")
    document = re.sub(r"<link\b[^>]*>", inline_link, document)
    document = re.sub(
        r"(<img\b[^>]*\bsrc\s*=\s*)([\"'])(.*?)\2",
        lambda image: image.group(1) + '"' + data_url(image.group(3), DIST) + '"',
        document,
    )
    scripts = []

    def inline_script(match):
        source = attribute(match.group(0), "src")
        if source is None:
            raise ValueError("Se esperaba un script externo en el documento fuente")
        scripts.append(local_path(source, DIST).read_text(encoding="utf-8"))
        return ""

    document = re.sub(r"<script\b[^>]*>\s*</script>", inline_script, document)
    # Inline scripts run immediately, so place them after the application markup.
    script_tags = "\n".join(f"<script>\n{source}\n</script>" for source in scripts)
    document = document.replace("</body>", script_tags + "\n</body>", 1)
    OUTPUT.parent.mkdir(exist_ok=True)
    OUTPUT.write_text(document, encoding="utf-8")
    print(f"Vista previa generada: {OUTPUT}")


if __name__ == "__main__":
    build()
