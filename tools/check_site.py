#!/usr/bin/env python3
"""Static checks for index.html. Exits non-zero on any failure.

    python3 tools/check_site.py

1. Every Shop link carries data-shop-link and points at SHOP_URL exactly,
   the script constant agrees, and no other Shopify, cart or checkout
   address appears anywhere in the page.
2. The catalog in the page matches data/cards.json (run build_catalog.py
   if it does not).
3. Every card image the page uses exists in the repo, and only
   Monochrome art (#73-80) is shown in the page body.
4. No em dashes, and no Product or Offer structured data.
5. The 2026 report's links and files.
6. Analytics loads once per page and every shop link names its location.
"""
import json
import pathlib
import re
import sys

SHOP_URL = "https://chess-trading-cards.myshopify.com/"
ROOT = pathlib.Path(__file__).resolve().parent.parent
doc = (ROOT / "index.html").read_text(encoding="utf-8")
data = json.loads((ROOT / "data" / "cards.json").read_text(encoding="utf-8"))
fails = []

# 1. shop links
anchors = re.findall(r"<a\b[^>]*>.*?</a>", doc, re.S)
shop = [a for a in anchors if re.search(r">\s*(Shop|Buy|Packs?)\b", re.sub(r"<(?!/?a)[^>]+>", "", a), re.I)
        or "data-shop-link" in a]
for a in shop:
    href = re.search(r'href="([^"]*)"', a).group(1)
    if href != SHOP_URL:
        fails.append(f"shop link points at {href!r}: {a[:90]}")
    if "data-shop-link" not in a:
        fails.append(f"shop link missing data-shop-link: {a[:90]}")
if f"var SHOP_URL='{SHOP_URL}'" not in doc:
    fails.append("SHOP_URL constant missing or different")
for u in set(re.findall(r"https?://[^\s\"'<>]*(?:shopify|/cart|/checkout)[^\s\"'<>]*", doc)):
    if u != SHOP_URL:
        fails.append(f"unexpected shop address: {u}")
print(f"shop links: {len(shop)} found, all -> {SHOP_URL}" if not fails else "shop links: FAIL")

# 2. catalog in sync
tiles = re.findall(r'<li data-seq="(\d+)">', doc)
if [int(t) for t in tiles] != [c["sequence"] for c in data["cards"]]:
    fails.append("catalog tiles do not match data/cards.json; run tools/build_catalog.py")
blob = re.search(r'<script type="application/json" id="card-data">(.*?)</script>', doc, re.S).group(1)
if json.loads(blob.replace("<\\/", "</")) != data:
    fails.append("inline card data differs from data/cards.json; run tools/build_catalog.py")

# 3. images
for src in set(re.findall(r'src="(cards/[^"]+)"', doc)):
    if not (ROOT / src).exists():
        fails.append(f"missing image {src}")
    m = re.match(r"cards/card-(\d+)\.png", src)
    if not m or not 73 <= int(m.group(1)) <= 80:
        fails.append(f"non-Monochrome card art in page body: {src}")

# 4. house rules
if "\u2014" in doc or "&mdash;" in doc:
    fails.append("em dash found")
if re.search(r'"@type"\s*:\s*"(Product|Offer)"', doc):
    fails.append("Product/Offer structured data found")

# 5. the 2026 Collector Report (/2026/)
rep_dir = ROOT / "2026"
if rep_dir.exists():
    rep = (rep_dir / "index.html").read_text(encoding="utf-8")
    for u in set(re.findall(r"https?://[^\s\"'<>]*shopify[^\s\"'<>]*", rep)):
        if u != SHOP_URL:
            fails.append(f"report: unexpected shop address {u}")
    for ref in set(re.findall(r'(?:src|href|poster)="([^"#:]+)"', rep)):
        if not (rep_dir / ref).exists():
            fails.append(f"report: missing file {ref}")
    for js in ("cards.js", "regions.js", "app.js"):
        for ref in set(re.findall(r"'(assets/[^']+\.(?:webp|jpg|png|mp4))'", (rep_dir / js).read_text(encoding="utf-8"))):
            if not (rep_dir / ref).exists():
                fails.append(f"report: {js} names missing file {ref}")
    if 'href="https://chesstradingcard.com/2026/"' not in rep:
        fails.append("report: canonical should be https://chesstradingcard.com/2026/")
    if doc.count('href="/2026/"') < 2:
        fails.append("home page should link the report near the hero and in the footer")
    print("report: checked")

# 6. analytics: one shared file, one tag, every shop link labelled
ga = (ROOT / "analytics.js").read_text(encoding="utf-8")
pages = {"index.html": doc, "2026/index.html": (rep_dir / "index.html").read_text(encoding="utf-8")}
if ga.count("G-6TPH1R90BQ") != 1:
    fails.append("analytics: measurement ID should appear exactly once in analytics.js")
if "\u2014" in ga:
    fails.append("analytics: em dash found")
for name, page in pages.items():
    if len(re.findall(r'<script[^>]+src="(?:\.\./)?analytics\.js"', page)) != 1:
        fails.append(f"analytics: {name} should load analytics.js exactly once")
    if "googletagmanager" in page or "gtag(" in page:
        fails.append(f"analytics: {name} has its own Google tag, which would count visits twice")
    if "data-privacy-choices" not in page:
        fails.append(f"analytics: {name} is missing the Privacy choices button")
    for a in re.findall(r"<a\b[^>]*myshopify[^>]*>", page):
        if "data-shop-location=" not in a:
            fails.append(f"analytics: {name} shop link has no data-shop-location: {a[:90]}")
print("analytics: checked")

for f in fails:
    print("FAIL", f)
print("OK" if not fails else f"{len(fails)} failure(s)")
sys.exit(1 if fails else 0)
