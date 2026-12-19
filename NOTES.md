# Notes

## What was asked

A static author site for the pen name Nova Thalen. Plain HTML, CSS and vanilla JavaScript, with no framework. A local script, `scripts/build.js`, writes the book pages, the series pages, the home grid and the sitemap from `data/catalogue.json`. That HTML is committed. Hosting is a direct upload of the repo, so the server does not run a build. UK English. No prices. Live books link to Amazon UK and Amazon US with plain `/dp/` URLs. A book without a confirmed ASIN has no shop link.

The site states: Every book can be read with Kindle+.

Canonical, Open Graph and sitemap URLs use `https://novathalen.pages.dev/`. Links, styles, scripts and images inside the site are relative, so the same files also work on GitHub Pages under `/nova-thalen/`.

## Decisions

- One data file, `data/catalogue.json`, holds the series, the books, the clips, the accents and the reading line. A new book or series is one JSON entry, then `node scripts/build.js`. `node scripts/sitemap.js` runs the same generator.
- Starlit Mates Universe is complete: 9 books, accent `#7BA3FF` (blue). The Exiled Bonds Universe is complete: 6 books, accent `#E08A4A` (amber). Each series has an intro, a `series_overview` (also stored as `series_blurb`), a status label and a reading note.
- Each book has a tagline, a short blurb and the description paragraphs from the catalogue (three paragraphs each, including the adult heat line for readers 18+). Each book page prints the tagline and every description paragraph. The new series pages list the cover, the title, the tagline and the Amazon buttons. `series.html` still shows the characters and every description paragraph. Wording in `tagline`, `description` and `series_overview` is kept as supplied.
- Each series has its own `cta`. Both are set to "Read with Kindle+". That line is shown on every book, including titles that are not on Kindle yet.
- Live books show Amazon UK and Amazon US buttons. Shop URLs are accepted only when they match `https://www.amazon.co.uk/dp/{asin}` and `https://www.amazon.com/dp/{asin}`.
- All six Exiled Bonds books are live on Kindle, with covers, full descriptions, and Amazon UK and Amazon US buy links: books 1 to 3 (`B0HTXDCPRF`, `B0HTKDJTJX`, `B0HTQKQ9FP`) and books 4 to 6 (`B0HVVLGG8N`, `B0HVWC7BZP`, `B0HTK9LZMY`). The series header still links to the Nova Thalen author pages on Amazon UK and Amazon US.
- Cover sizes stay on each book. Starlit books 1 to 3 are 600×900. Starlit books 4 to 9 and all six Exiled Bonds covers are 600×960.
- The home page names both series and colours them from the catalogue accent. The book grid is real HTML. Each card links to that book's page, and "Start here: Book 1" opens the first book.
- The release-alert form is the Kit form `10325725`. It is on the home page, on the permanent page `newsletter/index.html`, and as a shorter copy on each series page, each book page and the about page. The consent line links to `privacy.html`. Kit (`ck.5.js`) handles the submission. Do not strip the `data-*` attributes or the `formkit-*` classes.
- 19 Dec: every sitewide signup block now offers *Stormbound to the Tidewarden* with Kit form `10325725` and the button “Send Me the Free Spicy Novella”. The word free is allowed only inside that standalone newsletter novella offer.
- `https://novathalen.pages.dev/newsletter/` is printed in the back of the books. That URL must never change, and `newsletter/index.html` must never move. The page is handwritten. `scripts/build.js` does not generate it and does not delete it. The sitemap lists it. The home footer links to it.
- 19 Dec: `/newsletter/` was redesigned as a conversion landing page for the free exclusive 100-page standalone spicy novella, with all three universes on the page. `covers/nocturne-01.jpg`, `covers/nocturne-02.jpg` and `covers/nocturne-03.jpg` were added for The Nocturne Covenant.
- 19 Dec: *Stormbound to the Tidewarden* was added to `/newsletter/` as the locked-in standalone 100-page spicy newsletter novella. The hero, placeholder cover slot, blurb and trope tags name that title. The illustrated cover can replace the typographic placeholder later.
- `privacy.html` is linked from the footer and from the consent line, and it is in the sitemap.
- Display type is Cinzel. Interface type is Source Sans 3.
- The 404 page writes a base of `/nova-thalen/` when the address is under that path, and `/` otherwise, then uses relative asset paths. That keeps a missing address styled on both hosts.
- The sitemap is written by `node scripts/build.js` from the catalogue, plus the handwritten `/newsletter/` URL. `site.url` is `https://novathalen.pages.dev`. Each URL has a `<lastmod>`. The social landing routes, `series.html?s=` and `/share/` are not in the sitemap. `/newsletter/` stays in the sitemap because that address is printed in the books and must never change.
- Cloudflare Web Analytics drops query strings, so TikTok, Instagram, Pinterest and YouTube each have a static copy of the home page. See Social tracking routes.
- `share/bound-to-the-exile-commander.pdf` is an unlisted direct-share PDF for friends (intentionally unlinked from the site). `robots.txt` keeps `Disallow: /nova-thalen/share/` and `Disallow: /share/`.
- `series.html` still fills its share card from the catalogue after the page script runs, so a scraper that reads only the static tags on that legacy URL sees the Starlit cover. The new series pages and book pages put their own cover in the static Open Graph tags.

## Add a series

Append one object to the `series` array in `data/catalogue.json`, add its cover files under `covers/`, then run `node scripts/build.js`. Set `path` to the folder name (`starlit-mates`, `exiled-bonds`). The script writes `/<path>/index.html` and one `/books/<slug>/index.html` per book. The slug is the title in lower case, with apostrophes removed and any other punctuation turned into hyphens.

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

Set that book's `asin` to the ten-character Kindle ASIN and `status` to `live`. Open `https://www.amazon.co.uk/dp/<ASIN>` and `https://www.amazon.com/dp/<ASIN>` and confirm the Kindle edition and the title before changing the status. The Amazon UK and Amazon US buttons then replace "Coming soon on Kindle". Leave `status` as `coming_soon` if the ASIN is not known. Do not guess an ASIN. Run `node scripts/build.js` after the change so the book page, the series page, the home grid and the sitemap match.

Exiled Bonds books 4, 5 and 6 are live: `Claimed by the Broken Sovereign` (`B0HVVLGG8N`), `Promised to the Silent Emperor` (`B0HVWC7BZP`) and `Sealed by the Last Alliance` (`B0HTK9LZMY`).

## Still pending

- The Exiled Bonds Complete Series Boxset (books 1 to 6) launches on 20 Dec. Do not add it to the site until an ASIN is confirmed.

## Pages

Edit the catalogue, then run `node scripts/build.js`. Do not hand-edit files under `books/`, `starlit-mates/` or `exiled-bonds/`. The next run replaces them. `newsletter/index.html` is handwritten and the build leaves it alone. The home grid is the block between `<!-- books:start -->` and `<!-- books:end -->` in `index.html`. The legacy canonical script is the block between `<!-- canonical-series:start -->` and `<!-- canonical-series:end -->` in `series.html`.

- `/` lists both series in reading order. Each book card links to its book page.
- `/starlit-mates/` and `/exiled-bonds/` list that series in reading order. `path` on the series is the folder.
- `/books/<slug>/` is one page per book: the title as the `h1`, the series name and book number, the cover, the tagline, the full description, Amazon UK and Amazon US buttons, previous and next book, and a link back to the series.
- `series.html?s=starlit-mates-universe` and `series.html?s=the-exiled-bonds` still render for old links. The head script points `<link rel="canonical">` at the matching new series page. Site navigation links to the new series pages.
- Links, styles, scripts and images inside the site stay relative (`../../covers/...` from a book page). Canonical and Open Graph URLs stay absolute on `https://novathalen.pages.dev/`.
- `/newsletter/` is the permanent signup page. The address `https://novathalen.pages.dev/newsletter/` is printed in the back of the books and must never change.
- `sitemap.xml` lists `/`, `/about.html`, `/videos.html`, `/privacy.html`, `/newsletter/`, both series folders and every book page.

Book pages set `data-base` to `../../` and series pages set it to `../`, so `js/site.js` can still prefix the catalogue and the navigation.

## Pinterest and Search Console

Every HTML page `<head>` includes the Pinterest tag and the Google Search Console tag. The generator writes both into new pages, and adds the Google tag to any HTML file that does not have it yet.

`<meta name="p:domain_verify" content="dbd2a5829ba622d18f3f0f6a228bacfb"/>`

`<meta name="google-site-verification" content="4rJYakTUr5Buo8Gz2JLIPSJkHgJexrd5lgK71B_ZRfs" />`

## Social tracking routes

Cloudflare Web Analytics is enabled on `novathalen.pages.dev`. It drops query strings, so a visit from a social bio is counted by path. These four files are the home page again. They do not redirect. A redirect would send the visitor on before the beacon logs the path.

- `tiktok/index.html` → `https://novathalen.pages.dev/tiktok`
- `instagram/index.html` → `https://novathalen.pages.dev/instagram`
- `pinterest/index.html` → `https://novathalen.pages.dev/pinterest`
- `youtube/index.html` → `https://novathalen.pages.dev/youtube`

The favicon, stylesheet, script, and links to `index.html`, `videos.html` and `privacy.html` use `../`. Each copy sets `data-base="../"` on `<body>`. `js/site.js` reads that and prefixes `data/catalogue.json`, cover and clip files, and links to the series folders, `videos.html` and `about.html`. In-page links such as `#newsletter` stay as hashes, so they scroll on the landing page. Do not add `<base href="../">`. A `<base>` URL makes `#section` jump to the site root.

The same `../` paths resolve on GitHub Pages at `/nova-thalen/tiktok/`, `/nova-thalen/instagram/`, `/nova-thalen/pinterest/` and `/nova-thalen/youtube/`, and on `novathalen.pages.dev` with or without a trailing slash.

Each copy keeps `<link rel="canonical" href="https://novathalen.pages.dev/">` and the Kit form `10325725`. Each adds `<meta name="robots" content="noindex, follow">`. They are not written into `sitemap.xml`.
