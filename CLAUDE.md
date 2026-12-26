# Chess Trading Cards site

Single-page marketing site for a chess trading card set. One file,
`index.html`, ~1200 lines: inline CSS, inline JS, no build step, no
dependencies except three.js from a CDN and Google Fonts.

Deployed by GitHub Pages from `main` at
https://storiesnyc.github.io/chess-card-site/

---

## Writing rules (the owner cares about these a lot)

**Never use an em dash.** Not in copy, not in code comments, not anywhere.
Use a hyphen, a comma, a colon, or a new sentence. The owner's own printed
copy uses hyphens, so if you are moving a sentence across from a source
document, keep its punctuation exactly as printed.

**Do not write marketing copy.** Every title, subtitle and description on
this site must come from the owner's own documents (see Source documents
below). Do not invent a headline, a section intro, a product blurb or a
tagline, and do not paraphrase or shorten the owner's sentences to make
them fit a layout. Change the layout instead. If a slot needs words and no
source covers it, leave the slot empty and ask.

Interface microcopy is the one exception: button labels, filter names, the
pack gate prompt, alt text and aria-labels. Those may be written plainly
because no source document describes interface mechanics.

**No periods on any title.** Headings carry no trailing period. This now
includes the hero `<h1>` and the footer line, which an earlier version of
this file wrongly exempted as "the owner's own sentence". The owner
corrected that on 2026-08-15: no title anywhere ends in a period.

**Do not invent badges, eyebrows or spec strips.** The hero had a
"First Edition &middot; 80 cards &middot; Printing 001" pill above the
headline. The owner cut it: that kind of manufactured metadata chip reads
as generated filler. Numbers belong where the owner put them, such as the
tally under the hero, not decorating a headline.

**The Kickstarter is backstory, not a campaign.** It funded in spring 2026
and is over. On 2026-08-15 the owner asked for a short "How we got started"
note at the end of the Art section: ran a Kickstarter in spring 2026, raised
almost $7,000, which secured enough interest to illustrate and print a
complete run of the first set. That is the whole of it. Still no thresholds,
no timelines, no "back this project", no fundraising framing, and no live
campaign language anywhere else on the page.

**Do not name other card brands.** The Art section once read "handling
Pokémon and Yu-Gi-Oh! cards"; the owner changed it to "handling our
favorite trading cards". Keep other people's trademarks off the page.

**Only Monochrome card art appears on the page itself.** Cards #73 to #80
are the only ones whose art is published in the page body. Do not add art
for Commons, Uncommons, Rares or Secret Rares to the page, and do not commit
their image files: anything in the repo is publicly downloadable from Pages.

The 3D pack interior is a deliberate exception the owner asked for. It holds
eight `cards/pack-card-*.png` textures, published knowingly:

| Card | Rarity | File |
|---|---|---|
| #1 Pawn (Black) | Common | `pack-card-common.png` |
| #4 Knight (White) | Common | `pack-card-004.png` |
| #11 Queen (White) | Common | `pack-card-011.png` |
| #21 Sicilian Defense | Common | `pack-card-021.png` |
| #32 Blitz Chess | Common | `pack-card-032.png` |
| #43 Zugzwang | Uncommon | `pack-card-043.png` |
| #47 Fork | Uncommon | `pack-card-047.png` |
| #78 The Gold Coin Game | Monochrome | `pack-card-078.png` |

Adding any further tier to that list is the owner's call, not a judgement
call. `cards/stack-back.png` is the old card back, no longer referenced.

These are a separate set from the `cards/card-0NN.png` the page body uses.
The page builds those paths in `imgSrc()`, so do not repoint it at a
`pack-card-` file: the two sets are cut differently. Regenerate the pack set
with the script in this file's history, which crops the print PDF's bleed
down to the drawn card and resizes to 384x536, the real 63x88 mm trim ratio.
Keep them RGB palette PNGs. Alpha corners were tried and cost 3x the bytes
on this halftone-heavy art, so the rounding is done in geometry instead.

---

## Source documents

Both are untracked in the repo root, deliberately. They are large and
should not be published.

**`First Edition Checklist/` (16 PNG page scans) is authoritative** for
anything about the set. Page 4 "The Opening Move!" holds the brand copy,
page 5 the rarity specs, pages 6/9/12/13 the per-tier intros, page 16 the
site link. Read the images directly.

**`kickstarter copy.pages`** holds backstory and process: the artist, the
immersion session, the goal. Use it for narrative, never for set facts.
Extract its text by decompressing the IWA streams:

```bash
python3 -c "
import zipfile,cramjam,re
z=zipfile.ZipFile('kickstarter copy.pages'); raw=z.read('Index/Document.iwa')
out=bytearray(); i=0
while i<len(raw)-4:
    ln=raw[i+1]|(raw[i+2]<<8)|(raw[i+3]<<16)
    try: out+=bytes(cramjam.snappy.decompress_raw(raw[i+4:i+4+ln]))
    except Exception: pass
    i+=4+ln
print(out.decode('utf-8','ignore'))" | strings
```

**Where they disagree, the checklist wins.** The Kickstarter describes a
64+8 set with no Monochromes; the real set is 80 cards.

Card art PDFs (`common (1).pdf`, `uncommon (1).pdf`, `rare (1).pdf`,
`one_of_one (1).pdf`, `card_back.pdf`) carry live text, so card names,
category labels and card descriptions can be extracted with PyMuPDF rather
than retyped. Page order is card order: page N of `common (1).pdf` is card
#N, and page N of `uncommon (1).pdf` is card #(32+N). Titles are not the
first text block on a page, so sort blocks by y before reading them.

---

## The set

80 numbered cards. Each card's rarity is shown by a chess piece symbol.

| Rarity | Numbers | Count | Symbol |
|---|---|---|---|
| Common | #1-32 | 32 | Pawn |
| Uncommon | #33-51 | 19 | Knight |
| Rare | #52-64 | 13 | Rook |
| Secret Rare | #65-72 | 8 | Queen |
| Monochrome | #73-80 | 8 | King |

Secret Rares are full art versions of eight cards already in the core set,
and Monochromes are versions of those same eight. That mapping is `CHAINS`
in the JS. Monochromes are one of each per print run.

**Known conflict:** the printed cards and the print production file
(`common (1).pdf`, pages 15 and 16) say **#15 = e4** and **#16 = d4**;
the printed First Edition Checklist booklet (page 7) has them the other
way round. The site follows the cards. Worth fixing in the booklet before
the next print run.

---

## index.html layout

Redesigned 2026-12-17 from the owner's implementation brief: an
editorial home plus a collector's catalog. Still one static file, no
build step for the page itself.

- **Shop links.** Every Shop action points at exactly
  `https://chess-trading-cards.myshopify.com/`. Each one carries
  `data-shop-link`, the script constant `SHOP_URL` re-points them on load,
  and `tools/check_site.py` fails if any drifts or if any other Shopify,
  cart or checkout address appears. No on-site cart, prices or product
  pages.
- **Card data.** `data/cards.json` is the one reviewed source for all 80
  cards (sequence, printed fraction, title, rarity, category, text, image,
  variant family). After editing it run `python3 tools/build_catalog.py`,
  which rewrites only the regions between the `catalog`, `families`,
  `chase` and `data` marker comments. Then run `python3 tools/check_site.py`.
- **Sections:** header (Cards, Rarity, The Art, Shop), hero, facts strip,
  01 catalog (`#cards`: search by name or number, rarity filter, List and
  optional Board #1-64 view, card details dialog with an identification
  summary), 02 rarity, 03 variant families, 04 Monochromes, 05 art and
  makers (`#art`), 06 identify your card, the optional pack, shop close,
  footer.
- **Palette:** paper `--paper`, ink `--ink`, coral `--coral` for Shop only,
  cobalt and yellow as small accents. Rarity colours are never the only
  signal: badges always name the tier.
- **The pack (`#gate`) is optional now.** It no longer blocks the site on
  arrival. The "Open a pack" button loads three.js on demand and shows it;
  Skip or Escape closes it and returns focus. A torn pack reopens by
  reloading. Everything in the 3D notes above still applies to `boot()`.
- Card tiles are in the HTML, so the catalog reads and indexes without
  JavaScript; the script only filters and opens details.

---

## The 2026 Collector Report (`/2026/`)

Added 2026-12-22 from the owner's supplied bundle (`CLAUDE-HANDOFF.md`).
It is a self-contained static page in `2026/` with its own `styles.css`,
`cards.js`, `regions.js` and `app.js`. The one file shared with
  the home page is `/analytics.js`, so its styles cannot leak. GitHub Pages redirects `/2026` to
`/2026/`, and all of its asset paths are relative.

- Keep the supplied design, first-person copy, photos and order bands as
  they are. The one local change is a 359px rule at the end of
  `2026/styles.css` that stops the cover link overlapping "Read the
  report" on the narrowest phones.
- **Owner decision:** the report shows art for all 84 cards (1-64 base,
  65-72 Secret Rares, 73-80 Monochromes, 81-84 Halloween promos). That
  supersedes the "Monochromes only" rule above for `2026/` only; the home
  page catalog still shows only Monochrome art.
- The PDF is the one PDF allowed in git (see the `!2026/...pdf` line in
  `.gitignore`). It is about 37 MB, under GitHub's 100 MB file limit.
- Never add exact order counts, transaction values, addresses or source
  exports. `regions.js` holds relative bands only.
- The browser key `ctc:2026:collection:v1` holds readers' checklists:
  keep it, and keep the card array order stable.
- The home page links it from under the hero buttons and from the footer.
  `tools/check_site.py` checks those links, the report's shop link and
  that every file the report names exists.

---

## Analytics

Google Analytics 4, property `G-6TPH1R90BQ`, added 2026-12-25. Everything
lives in `analytics.js`, which both pages load once. Never paste a second
Google tag into a page: visits would count twice.

- **Consent.** Owner decision, 2026-12-25: visitors on a United States time
  zone are counted automatically and can opt out; everyone else sees the
  question first, and Google's tag is not requested until they pick Allow.
  An unclear time zone counts as outside the US. A saved no, or Global
  Privacy Control, sends nothing anywhere. The choice is kept in the browser
  key `ctc:analytics-consent:v1`, and the footer's Privacy choices button
  changes it. Ad consent stays denied; only analytics is ever granted.
- **Live domain only.** Local previews send nothing.
- **Attribution.** `utm_*` and ad click IDs in the address are carried onto
  shop links and links between our own pages. Click IDs are dropped for a
  visitor who said no.
- **Cross-domain.** The linker names chesstradingcard.com and
  chess-trading-cards.myshopify.com. Shopify needs the same measurement ID
  before journeys join up.

| Event | Parameters |
|---|---|
| `card_view` | `card_name`, `card_number`, `card_category`, `card_rarity` |
| `shop_click` | `button_location`, `shop_destination` |
| `pack_open` | `pack_name` (sent when the pack tears, not on the button) |
| `rarity_filter` | `rarity` |
| `card_search` | `search_type` (number or text), `results_count`, `has_results`. Never the text |
| `checklist_update` | `checklist_action` (added or removed), the four card parameters, `checklist_total` |
| `collector_report_view` | `report_year` |

A new shop link needs a `data-shop-location`; `tools/check_site.py` fails
without one.

---

## Working here

Push to `main` publishes to the live site within about a minute. There is
no staging. If a change should not be public yet, branch it.

This repo needs a raised post buffer or multi-file pushes fail with
HTTP 400 (`send-pack: unexpected disconnect`). Already configured locally:

```bash
git config http.postBuffer 524288000
```

To preview locally, serve over HTTP rather than opening the file. WebGL
refuses to load textures from `file://`:

```bash
python3 -m http.server 8765
```

The in-app browser pane does not repaint reliably at scroll offsets. To
screenshot a section, hide its siblings so it sits at the top of the
document instead of scrolling to it. Avoid CSS `zoom` to fit more in frame:
it shifts media query breakpoints and will show you the mobile layout while
you think you are looking at desktop.
