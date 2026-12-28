# Notes

## What was asked

A static author site for the pen name Nova Thalen. Plain HTML, CSS and vanilla JavaScript, with no framework. A local script, `scripts/build.js`, writes the book pages, the series pages, the home grid and the sitemap from `data/catalogue.json`. That HTML is committed. Hosting is a direct upload of the repo, so the server does not run a build. UK English. No prices. Live books link to Amazon UK and Amazon US with Amazon Attribution URLs. A book without a confirmed ASIN has no shop link.

The site states: Every book can be read with Kindle+.

Canonical, Open Graph and sitemap URLs use `https://novathalen.com/`. Links, styles, scripts and images inside the site are relative, so the same files also work on GitHub Pages under `/nova-thalen/`. Host-level 301 redirects from `www.novathalen.com` and the Cloudflare Pages hostname to `https://novathalen.com` belong in Cloudflare Redirect Rules or Bulk Redirects. Do not add a `_redirects` file for those host redirects: Cloudflare Pages serves existing static files before `_redirects`, and `301!` is unsupported.

## Decisions

- One data file, `data/catalogue.json`, holds the series, the books, the clips, the accents and the reading line. A new book or series is one JSON entry, then `node scripts/build.js`. `node scripts/sitemap.js` runs the same generator.
- Starlit Mates Universe is complete: 9 books, accent `#7BA3FF` (blue). The Exiled Bonds Universe is complete: 6 books, accent `#E08A4A` (amber). The Nocturne Covenant is Universe 3: 12 books planned, accent `#C45B6A` (crimson). Each series has an intro, a `series_overview` (also stored as `series_blurb`), a status label and a reading note.
- Each series also has a `contentNotes` object. `scripts/build.js` renders one collapsed `<details class="nt-notes">` block after the series blurb on the home page and on each series page. Book pages do not get that block. Social copies and `series.html` render the same notes from `js/site.js`.
- Each book has a tagline, a short blurb and the description paragraphs from the catalogue. Starlit and Exiled Bonds books use three paragraphs, including the adult heat line for readers 18+. Nocturne Covenant books keep the supplied description paragraphs, including “Explicit love scenes, always her choice. For adult readers (18+).” Each book page prints the tagline and every description paragraph. The series pages list the cover, the title, the tagline and the Amazon buttons. `series.html` still shows the characters and every description paragraph. Wording in `tagline`, `description` and `series_overview` is kept as supplied.
- Each series has its own `cta`. All three are set to "Read with Kindle+". That line is shown on every book, including titles that are not on Kindle yet.
- Live books show Amazon UK and Amazon US buttons. Shop URLs are accepted only when they match the book's exact Amazon Attribution URL in `data/catalogue.json` (`amazon_uk` / `amazon_us`), including `maas=maas_adg_`.
- 19 Dec: Amazon Attribution links are live sitewide. Author-page links use `author_page.uk` and `author_page.us`.
- 19 Dec: The Nocturne Covenant series page `/nocturne-covenant/` and Books 1 to 3 are on the site. ASINs are still empty, with `"status": "launching"`. Those pages show “Launching soon on Amazon UK & Amazon US — Read with Kindle+”, a `#newsletter` link and the Amazon UK and Amazon US author pages. Drop the three ASINs and their Amazon Attribution URLs into `data/catalogue.json`, set `status` to `live`, then run `node scripts/build.js` to turn on the Amazon UK and Amazon US Attribution buttons.
- 20 Dec: Nocturne Covenant Book 1, *Claimed by the Ash Lord*, is live on Kindle (`B0HWZJZN5D`) with Amazon UK and Amazon US Attribution URLs. Books 2 and 3 stay `"status": "launching"` with empty ASINs.
- 28 Dec 2026: Books 2 & 3 flipped to live.
- 20 Dec: The Exiled Bonds Complete Series Boxset (Books 1–6) is live on Kindle (`B0HWZF31HL`). It sits on `series.boxset`, not in the six numbered books, so the universe stays a complete 6-book series. Cover: `covers/exiled-boxset.jpg`. Page: `/books/the-exiled-bonds-complete-series-boxset/`.
- All six Exiled Bonds books are live on Kindle, with covers, full descriptions, and Amazon UK and Amazon US buy links: books 1 to 3 (`B0HTXDCPRF`, `B0HTKDJTJX`, `B0HTQKQ9FP`) and books 4 to 6 (`B0HVVLGG8N`, `B0HVWC7BZP`, `B0HTK9LZMY`). The series header still links to the Nova Thalen author pages on Amazon UK and Amazon US.
- Cover sizes stay on each book. Starlit books 1 to 3 are 600×900. Starlit books 4 to 9, all six Exiled Bonds covers and the three Nocturne Covenant covers are 600×960. The Stormbound to the Tidewarden illustrated cover is 800×1280.
- The home page names all three series and colours them from the catalogue accent. The book grid is real HTML. Each card keeps the cover and title linked to that book's page, with Amazon UK and Amazon US links underneath for live books, and "Start here: Book 1" opens the first book. Social copies of the home page render the same cards from `js/site.js`.
- The release-alert form is the Kit form `10325725`. It is on the home page, on the permanent page `newsletter/index.html`, and as a shorter copy on each series page, each book page and the about page. The consent line links to `privacy.html`. Kit (`ck.5.js`) handles the submission. Do not strip the `data-*` attributes or the `formkit-*` classes.
- 19 Dec: every sitewide signup block now offers *Stormbound to the Tidewarden* with Kit form `10325725` and the button “Send Me the Free Spicy Novella”. The word free is allowed only inside that standalone newsletter novella offer.
- 21 Dec: the homepage and social copies put the Stormbound signup above the fold as the single `#newsletter` Kit form. `/newsletter/` uses the landing-page copy, and book pages add a free-novella nudge that jumps to `#newsletter`. Signup buttons now read “Get the FREE novella”.
- 21 Dec: the canonical origin is `https://novathalen.com`. `data/catalogue.json` `site.url` and `SITE_ORIGIN` in `scripts/build.js` must match. After `node scripts/build.js`, every HTML, XML and txt file is checked so the old Pages hostname cannot remain.
- 19 Dec: `about.html` is generated by `scripts/build.js` as an author and reader guide: genre and heat, signature tropes, the three universes, a Reader FAQ with matching `FAQPage` JSON-LD, and the existing Stormbound signup block. Sitewide SEO and GEO now include `/llms.txt`, AI crawler rules in `robots.txt`, and linked `@graph` JSON-LD on indexable pages.
- `https://novathalen.com/newsletter/` is printed in the back of the books. That URL must never change, and `newsletter/index.html` must never move. The page is handwritten. `scripts/build.js` does not generate it and does not delete it. The sitemap lists it. The home footer links to it.
- 19 Dec: `/newsletter/` was redesigned as a conversion landing page for the free exclusive 100-page standalone spicy novella, with all three universes on the page. `covers/nocturne-01.jpg`, `covers/nocturne-02.jpg` and `covers/nocturne-03.jpg` were added for The Nocturne Covenant.
- 19 Dec: *Stormbound to the Tidewarden* was added to `/newsletter/` as the locked-in standalone 100-page spicy newsletter novella. The hero, cover slot, blurb and trope tags name that title.
- 19 Dec: The illustrated standalone cover `covers/stormbound-tidewarden.jpg` (800×1280) now sits in the newsletter hero and on the unlisted gift page. `/newsletter/` Open Graph, Twitter and Book JSON-LD use `https://novathalen.com/covers/stormbound-tidewarden.jpg`. The gift EPUB is cover-embedded and labelled 1.3 MB.
- 19 Dec: The same Stormbound cover now sits in every other sitewide signup block, with relative paths, beside the existing Kit form `10325725`.
- 19 Dec: The unlisted subscriber download lives at `gift/stormbound-to-the-tidewarden/`. Canonical URL: `https://novathalen.com/gift/stormbound-to-the-tidewarden/`. Kit form `10325725` Incentive Email points here. The page is handwritten, `noindex, nofollow`, and must stay unlinked from the nav, footer, home page, `/newsletter/`, `about.html`, `sitemap.xml` and `llms.txt`. `robots.txt` disallows `/gift/` and `/nova-thalen/gift/`. `scripts/build.js` must not overwrite or delete `gift/`. The word free is allowed on that gift page, as on `newsletter/index.html`.
- `privacy.html` is linked from the footer and from the consent line, and it is in the sitemap.
- Optional browser release alerts use Web Push. `sw.js` sits at the site root. `js/push.js` adds a quiet opt-in under Stormbound signup blocks and in the footer. The control is hidden unless the host is `novathalen.com` or `www.novathalen.com`, or the address includes `?pushdebug=1`. On the live host it also stays hidden unless `/api/push-health` reports `ok` and `kv`. Alerts are sent only when a new catalogue book or boxset is released. Every subscriber gets every release alert. Subscriptions live in Cloudflare KV `PUSH_SUBS`. The KV binding and public VAPID vars live in `wrangler.toml`; `VAPID_PRIVATE_KEY` is a Pages secret. See `PUSH.md`. Dashboard zip uploads ignore `functions/`; deploy Functions with Wrangler. The unlisted gift page is unchanged.
- Display type is Cinzel. Interface type is Source Sans 3.
- The 404 page writes a base of `/nova-thalen/` when the address is under that path, and `/` otherwise, then uses relative asset paths. That keeps a missing address styled on both hosts.
- The sitemap is written by `node scripts/build.js` from the catalogue, plus the handwritten `/newsletter/` URL. `site.url` is `https://novathalen.com`. Each URL has a `<lastmod>`. The social landing routes, `series.html?s=`, `/share/` and `/gift/` are not in the sitemap. `/newsletter/` stays in the sitemap because that address is printed in the books and must never change.
- Cloudflare Web Analytics drops query strings, so TikTok, Instagram, Pinterest and YouTube each have a static copy of the home page. See Social tracking routes.
- `share/bound-to-the-exile-commander.pdf` is an unlisted direct-share PDF for friends (intentionally unlinked from the site). `robots.txt` keeps `Disallow: /nova-thalen/share/` and `Disallow: /share/`, including for named search and AI retrieval crawlers.
- `series.html` still fills its share card from the catalogue after the page script runs, so a scraper that reads only the static tags on that legacy URL sees the Starlit cover. The new series pages and book pages put their own cover in the static Open Graph tags.

## Add a series

Append one object to the `series` array in `data/catalogue.json`, add its cover files under `covers/`, then run `node scripts/build.js`. Set `path` to the folder name (`starlit-mates`, `exiled-bonds`, `nocturne-covenant`). The script writes `/<path>/index.html` and one `/books/<slug>/index.html` per book. The slug is the title in lower case, with apostrophes removed and any other punctuation turned into hyphens.

```json
{
  "id": "example-series",
  "path": "example-series",
  "name": "Example Series",
  "accent": "#C9A227",
  "accent_label": "gold",
  "cta": "Read with Kindle+",
  "status_label": "Complete · 1 book",
  "intro": "One sentence on the series.",
  "series_blurb": ["First paragraph.", "Second paragraph."],
  "reading_note": "Start with Book 1 and read in order.",
  "book_count_planned": 1,
  "books": [
    {
      "number": 1,
      "title": "Example Title",
      "asin": null,
      "status": "coming_soon",
      "characters": "Ada and Sol",
      "tagline": "One line.",
      "blurb": "One sentence.",
      "description": ["First paragraph.", "Second paragraph."],
      "cover": null,
      "cover_width": 600,
      "cover_height": 960
    }
  ]
}
```

Clips are optional objects in the `videos` array with a matching `series_id`.

## When a coming soon book goes live

Set that book's `asin` to the ten-character Kindle ASIN, store the matching Amazon Attribution URLs in `amazon_uk` and `amazon_us`, and set `status` to `live`. Open the bare `https://www.amazon.co.uk/dp/<ASIN>` and `https://www.amazon.com/dp/<ASIN>` pages and confirm the Kindle edition and the title before changing the status. The Amazon UK and Amazon US buttons then replace "Launching soon on Amazon UK & Amazon US — Read with Kindle+" or "Coming soon on Kindle". Leave `status` as `launching` or `coming_soon` if the ASIN is not known. Do not guess an ASIN. Run `node scripts/build.js` after the change so the book page, the series page, the home grid and the sitemap match.

The Nocturne Covenant Books 1 to 3 are live: `Claimed by the Ash Lord` (`B0HWZJZN5D`), `Bound to the White Inquisitor` (`B0HXYNNHCV`) and `Oath of the Bone-Eater` (`B0HXY9V8V7`).

Exiled Bonds books 4, 5 and 6 are live: `Claimed by the Broken Sovereign` (`B0HVVLGG8N`), `Promised to the Silent Emperor` (`B0HVWC7BZP`) and `Sealed by the Last Alliance` (`B0HTK9LZMY`).

## Still pending

- Nocturne Covenant Books 4 to 12 still need confirmed ASINs before they can go live. Books 4 and 5 are due Sunday 3 January 2027, and Book 6 is due Sunday 10 January 2027.

## Pages

Edit the catalogue, then run `node scripts/build.js`. Do not hand-edit files under `books/`, `starlit-mates/`, `exiled-bonds/` or `nocturne-covenant/`, and do not hand-edit `about.html`. The next run replaces them. `newsletter/index.html` and `videos/index.html` are handwritten. The build leaves their layout and copy alone, then stamps JSON-LD, described-by links and, on the videos page, the title and description. `gift/stormbound-to-the-tidewarden/index.html` is handwritten and unlisted. The build must not overwrite or delete `gift/`. The home grid is the block between `<!-- books:start -->` and `<!-- books:end -->` in `index.html`. The legacy canonical script is the block between `<!-- canonical-series:start -->` and `<!-- canonical-series:end -->` in `series.html`.

- `/` lists all three series in reading order. Each book card links to its book page from the cover and title, and live books also show Amazon UK and Amazon US links.
- `/starlit-mates/`, `/exiled-bonds/` and `/nocturne-covenant/` list that series in reading order. `path` on the series is the folder.
- `/books/<slug>/` is one page per book: the title as the `h1`, the series name and book number, the cover, the tagline, the full description, Amazon UK and Amazon US buttons, previous and next book, and a link back to the series.
- `/books/the-exiled-bonds-complete-series-boxset/` is the Complete Series Boxset page. It collects Books 1 to 6 and is not numbered as Book 7.
- `series.html?s=starlit-mates-universe`, `series.html?s=the-exiled-bonds` and `series.html?s=the-nocturne-covenant` still render for old links. The head script points `<link rel="canonical">` at the matching new series page. Site navigation links to the new series pages.
- Links, styles, scripts and images inside the site stay relative (`../../covers/...` from a book page). Canonical and Open Graph URLs stay absolute on `https://novathalen.com/`.
- `/newsletter/` is the permanent signup page. The address `https://novathalen.com/newsletter/` is printed in the back of the books and must never change.
- `/gift/stormbound-to-the-tidewarden/` is the unlisted subscriber download for *Stormbound to the Tidewarden*. Do not link it from the site chrome or list it in the sitemap or `llms.txt`.
- The top navigation lists Starlit Mates, The Exiled Bonds and The Nocturne Covenant, then Videos, About and Newsletter. The header brand places the circular portrait `brand/nova-thalen-avatar.jpg` immediately before the name Nova Thalen. The Person JSON-LD uses `brand/nova-thalen-portrait.jpg`.
- `sitemap.xml` lists `/`, `/about.html`, `/videos/`, `/privacy.html`, `/newsletter/`, all three series folders and every book page.
- `/llms.txt` summarises the pen name, heat level, tropes, reading orders and canonical URLs for AI retrieval. It does not mention unlisted share files or the unlisted subscriber gift.

Book pages set `data-base` to `../../` and series pages set it to `../`, so `js/site.js` can still prefix the catalogue and the navigation.

## Pinterest and Search Console

Every HTML page `<head>` includes the Pinterest tag and the Google Search Console tag. The generator writes both into new pages, and adds the Google tag to any HTML file that does not have it yet.

`<meta name="p:domain_verify" content="dbd2a5829ba622d18f3f0f6a228bacfb"/>`

`<meta name="google-site-verification" content="4rJYakTUr5Buo8Gz2JLIPSJkHgJexrd5lgK71B_ZRfs" />`

## Social tracking routes

Cloudflare Web Analytics is enabled on `novathalen.com`. It drops query strings, so a visit from a social bio is counted by path. These four files are the home page again. They do not redirect. A redirect would send the visitor on before the beacon logs the path.

- `tiktok/index.html` → `https://novathalen.com/tiktok`
- `instagram/index.html` → `https://novathalen.com/instagram`
- `pinterest/index.html` → `https://novathalen.com/pinterest`
- `youtube/index.html` → `https://novathalen.com/youtube`

The favicon, stylesheet, script, and links to `index.html`, `videos.html` and `privacy.html` use `../`. Each copy sets `data-base="../"` on `<body>`. `js/site.js` reads that and prefixes `data/catalogue.json`, cover and clip files, and links to the series folders, `videos.html` and `about.html`. In-page links such as `#newsletter` stay as hashes, so they scroll on the landing page. Do not add `<base href="../">`. A `<base>` URL makes `#section` jump to the site root.

The same `../` paths resolve on GitHub Pages at `/nova-thalen/tiktok/`, `/nova-thalen/instagram/`, `/nova-thalen/pinterest/` and `/nova-thalen/youtube/`, and on `novathalen.com` with or without a trailing slash.

Each copy keeps `<link rel="canonical" href="https://novathalen.com/">` and the Kit form `10325725`. Each adds `<meta name="robots" content="noindex, follow">`. They are not written into `sitemap.xml`.
