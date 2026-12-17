#!/usr/bin/env python3
"""Regenerate the card catalog in index.html from data/cards.json.

data/cards.json is the one reviewed source for every card's number,
printed fraction, title, rarity, text, image and variant family. This
script writes the parts of index.html that come from it, between these
marker pairs, and leaves everything else alone:

  <!-- catalog:start ... -->  <!-- catalog:end -->    the 80 card tiles
  <!-- families:start ... --> <!-- families:end -->   variant families
  <!-- chase:start ... -->    <!-- chase:end -->      Monochrome strip
  <!-- data:start ... -->     <!-- data:end -->       inline JSON copy

Run it from the repo root after editing data/cards.json:

    python3 tools/build_catalog.py
"""
import html
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = json.loads((ROOT / "data" / "cards.json").read_text(encoding="utf-8"))
CARDS = DATA["cards"]
BY = {c["sequence"]: c for c in CARDS}

TIER = {"Common": "common", "Uncommon": "uncommon", "Rare": "rare",
        "Secret Rare": "secret", "Monochrome": "mono"}
GLYPH = {"Common": "&#9823;", "Uncommon": "&#9822;", "Rare": "&#9820;",
         "Secret Rare": "&#9819;", "Monochrome": "&#9818;"}
e = html.escape


def badge(c):
    return (f'<span class="badge b-{TIER[c["rarity"]]}"><i aria-hidden="true">'
            f'{GLYPH[c["rarity"]]}</i>{e(c["rarity"])}</span>')


def thumb(c):
    if c["frontImage"]:
        return (f'<span class="thumb"><img src="{e(c["frontImage"])}" width="399" height="544" '
                f'loading="lazy" decoding="async" alt="{e(c["alt"])}"></span>')
    # No art is published online for this card (owner's rule, CLAUDE.md):
    # a rarity marker stands in, and the row says so in words.
    return (f'<span class="thumb thumb--none t-{TIER[c["rarity"]]}" aria-hidden="true">'
            f'{GLYPH[c["rarity"]]}</span>')


def tiles():
    out = ['<ul class="cat" id="catalog" aria-label="All 80 numbered cards">']
    for c in CARDS:
        art = "" if c["frontImage"] else '<span class="sr">, card art not published online</span>'
        out.append(
            f'<li data-seq="{c["sequence"]}"><button type="button" class="tile" data-seq="{c["sequence"]}">'
            f'{thumb(c)}<span class="meta"><span class="no mono">#{c["printedNumber"]}</span>'
            f'<b>{e(c["title"])}</b><span class="sub">{badge(c)}<span class="cat-label">{e(c["category"])}</span>{art}</span></span>'
            f'</button></li>')
    out.append("</ul>")
    return "\n".join(out)


def families():
    seen, rows = set(), ['<ul class="fams">']
    for c in CARDS:
        if not c["relatedSequences"] or c["rarity"] in ("Secret Rare", "Monochrome"):
            continue
        chain = sorted([c["sequence"]] + c["relatedSequences"])
        if tuple(chain) in seen:
            continue
        seen.add(tuple(chain))
        steps = []
        for n in chain:
            x = BY[n]
            steps.append(f'<button type="button" class="step" data-open-card="{n}">'
                         f'#{x["printedNumber"]}<span class="sr"> {e(x["title"])}</span> {x["rarity"] if x["rarity"] in ("Secret Rare", "Monochrome") else "Base"}</button>')
        rows.append(f'<li class="fam"><strong>{e(BY[chain[0]]["title"])}</strong>'
                    + '<span class="arrow" aria-hidden="true">&rarr;</span>'.join(steps) + "</li>")
    rows.append("</ul>")
    return "\n".join(rows)


def chase():
    out = ['<ul class="chase-row">']
    for c in CARDS:
        if c["rarity"] != "Monochrome":
            continue
        out.append(f'<li><figure><img src="{e(c["frontImage"])}" width="399" height="544" loading="lazy" '
                   f'decoding="async" alt="{e(c["alt"])}"><figcaption>{e(c["title"])}'
                   f'<span>{c["printedNumber"]}</span></figcaption></figure></li>')
    out.append("</ul>")
    return "\n".join(out)


def data():
    blob = json.dumps(DATA, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    return f'<script type="application/json" id="card-data">{blob}</script>'


def fill(doc, name, body):
    pat = re.compile(rf"(<!-- {name}:start[^>]*-->)(.*?)(<!-- {name}:end -->)", re.S)
    if not pat.search(doc):
        raise SystemExit(f"marker {name} not found in index.html")
    return pat.sub(lambda m: m.group(1) + "\n" + body + "\n" + m.group(3), doc, count=1)


if __name__ == "__main__":
    p = ROOT / "index.html"
    doc = p.read_text(encoding="utf-8")
    for name, fn in (("catalog", tiles), ("families", families), ("chase", chase), ("data", data)):
        doc = fill(doc, name, fn())
    p.write_text(doc, encoding="utf-8")
    print(f"index.html: {len(CARDS)} cards written")
