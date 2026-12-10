"""Build the Uzbekistan Privatization Atlas from the data modules in this folder.

    python3 src/build.py            -> ../index.html (self-contained single-file page)
    python3 src/build.py --artifact -> ../dist/uzbekistan-privatization-atlas.html (headless fragment)

No runtime fetches or external JS dependencies; runs directly from disk or static hosting.
"""
import os
import sys

here = os.path.dirname(os.path.abspath(__file__))
root = os.path.dirname(here)
DATA_FILES = [
    "d_sources.js",
    "d_regions.js",
    "d_pf177_registry.js",
    "d_entities.js",
    "d_land.js",
    "d_precedents.js",
    "d_meta.js",
]

SITE_URL = "https://uzbekistan-privatization-atlas.vercel.app"
TITLE = "Uzbekistan Privatization Atlas"
DESCRIPTION = (
    "Interactive map and directory of Uzbekistan's privatization deals: Presidential Decree PF-177 "
    "(€7.6B / 84 companies / 1,242 properties / 8,000 ha land), PF-70 strategic tenders & 10 TPPs, "
    "Franklin Templeton's UzNIF LSE IPO, and 14-region land allocations."
)

HEAD = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="{description}">
<meta name="theme-color" content="#0b1215" media="(prefers-color-scheme: dark)">
<meta name="theme-color" content="#eaefec" media="(prefers-color-scheme: light)">
<link rel="canonical" href="{site_url}/">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="{title}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{description}">
<meta property="og:url" content="{site_url}/">
<meta property="og:image" content="{site_url}/og.png">
<meta property="og:image:secure_url" content="{site_url}/og.png">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Uzbekistan Privatization Atlas: 84 PF-177 companies, 1,242 properties, 8,000 ha land, 10 TPPs and UzNIF LSE IPO">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{title}">
<meta name="twitter:description" content="{description}">
<meta name="twitter:image" content="{site_url}/og.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<style>:root{{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}}body{{margin:0}}img{{max-width:100%}}[hidden]{{display:none!important}}</style>
{head}</head>
<body>
{body}</body>
</html>
"""


def read(name):
    with open(os.path.join(here, name), encoding="utf-8") as f:
        return f.read()


def fragment():
    data = "(function(){const D={};\n" + "".join(read(f) + "\n" for f in DATA_FILES) + "\nreturn D})()"
    base = read("base.json")
    assert "</script" not in data.lower() and "</script" not in base.lower()
    return read("page.tpl.html").replace("/*BASE*/", base).replace("/*DATA*/", data)


def main():
    page = fragment()
    if "--artifact" in sys.argv:
        out = os.path.join(root, "dist")
        os.makedirs(out, exist_ok=True)
        path = os.path.join(out, "uzbekistan-privatization-atlas.html")
        with open(path, "w", encoding="utf-8") as f:
            f.write(page)
    else:
        marker = '<div class="app">'
        cut = page.index(marker)
        doc = HEAD.format(
            title=TITLE,
            description=DESCRIPTION,
            site_url=SITE_URL,
            head=page[:cut],
            body=page[cut:],
        )
        path = os.path.join(root, "index.html")
        with open(path, "w", encoding="utf-8") as f:
            f.write(doc)
    print("built", os.path.relpath(path, root), os.path.getsize(path), "bytes")


if __name__ == "__main__":
    main()
