# Notes

## What was asked

A static author site for the pen name Nova Thalen. Plain HTML, CSS and vanilla JavaScript, with no framework and no build step. The catalogue drives the home series list, the navigation, the series page and the sitemap. UK English. No prices. Live books link to Amazon UK and Amazon US with plain `/dp/` URLs. A book without a confirmed ASIN has no shop link. Pages: home, one series page, videos, about, privacy and a 404.

The site states: Every book is free to read with Kindle+.

Canonical, Open Graph and sitemap URLs use `https://novathalen.pages.dev/`. Links, styles, scripts and images inside the site are relative, so the same files also work on GitHub Pages under `/nova-thalen/`.

## Decisions

- One data file, `data/catalogue.json`, holds the series, the books, the clips, the accents and the reading line. A new book or series is one JSON entry, then `node scripts/sitemap.js`.
- Starlit Mates Universe is complete: 9 books, accent `#7BA3FF` (blue). The Exiled Bonds Universe is complete: 6 books, accent `#E08A4A` (amber). Each series has an intro, a `series_overview` (also stored as `series_blurb`), a status label and a reading note.
- Each book has a tagline, a short blurb and the description paragraphs from the catalogue (three paragraphs each, including the adult heat line for readers 18+). The series page shows the tagline, the characters and every description paragraph. Wording in `tagline`, `description` and `series_overview` is kept as supplied.
- Each series has its own `cta`. Both are set to "Free to read with Kindle+". That line is shown on every book, including titles that are not on Kindle yet.
- Live books show Amazon UK and Amazon US buttons. Shop URLs are accepted only when they match `https://www.amazon.co.uk/dp/{asin}` and `https://www.amazon.com/dp/{asin}`.
- All six Exiled Bonds books are live on Kindle, with covers, full descriptions, and Amazon UK and Amazon US buy links: books 1 to 3 (`B0HTXDCPRF`, `B0HTKDJTJX`, `B0HTQKQ9FP`) and books 4 to 6 (`B0HVVLGG8N`, `B0HVWC7BZP`, `B0HTK9LZMY`). The series header still links to the Nova Thalen author pages on Amazon UK and Amazon US.
- Cover sizes stay on each book. Starlit books 1 to 3 are 600×900. Starlit books 4 to 9 and all six Exiled Bonds covers are 600×960.
- The home page names both series and colours them from the catalogue accent. Each card links to "Start here: Book 1".
- The release-alert form is the Kit form `10325725`. It is on the home page, with a shorter copy of the same form on the series page and the about page. The consent line links to `privacy.html`. Kit (`ck.5.js`) handles the submission. Do not strip the `data-*` attributes or the `formkit-*` classes.
- `privacy.html` is linked from the footer and from the consent line, and it is in the sitemap.
- Display type is Cinzel. Interface type is Source Sans 3.
- The 404 page writes a base of `/nova-thalen/` when the address is under that path, and `/` otherwise, then uses relative asset paths. That keeps a missing address styled on both hosts.
- The sitemap is written by `node scripts/sitemap.js` from the catalogue. `site.url` is `https://novathalen.pages.dev`. The social landing routes are not in the sitemap.
- Cloudflare Web Analytics drops query strings, so TikTok, Instagram, Pinterest and YouTube each have a static copy of the home page. See Social tracking routes.
- `share/bound-to-the-exile-commander.pdf` is an unlisted direct-share PDF for friends (intentionally unlinked from the site). `robots.txt` keeps `Disallow: /nova-thalen/share/` and `Disallow: /share/`.
- Share cards on the series page use that series' first cover after the page script runs. A scraper that reads only the static tags sees the Starlit cover on `series.html`.

## Add a series

Append one object to the `series` array in `data/catalogue.json`, add its cover files under `covers/`, then run `node scripts/sitemap.js`.

```json
{
  "id": "example-series",
  "name": "Example Series",
  "accent": "#C9A227",
  "accent_label": "gold",
  "cta": "Free to read with Kindle+",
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

Set that book's `asin` to the ten-character Kindle ASIN and `status` to `live`. Open `https://www.amazon.co.uk/dp/<ASIN>` and `https://www.amazon.com/dp/<ASIN>` and confirm the Kindle edition and the title before changing the status. The Amazon UK and Amazon US buttons then replace "Coming soon on Kindle". Leave `status` as `coming_soon` if the ASIN is not known. Do not guess an ASIN.

Exiled Bonds books 4, 5 and 6 are live: `Claimed by the Broken Sovereign` (`B0HVVLGG8N`), `Promised to the Silent Emperor` (`B0HVWC7BZP`) and `Sealed by the Last Alliance` (`B0HTK9LZMY`).

## Still pending

- The Exiled Bonds Complete Series Boxset (books 1 to 6) launches on 20 Dec. Do not add it to the site until an ASIN is confirmed.

## Pinterest

The Pinterest domain verification tag is live. Every page `<head>` (`index.html`, `series.html`, `videos.html`, `about.html`, `privacy.html`, `404.html`, and the four social landing pages) includes:

`<meta name="p:domain_verify" content="dbd2a5829ba622d18f3f0f6a228bacfb"/>`

## Social tracking routes

Cloudflare Web Analytics is enabled on `novathalen.pages.dev`. It drops query strings, so a visit from a social bio is counted by path. These four files are the home page again. They do not redirect. A redirect would send the visitor on before the beacon logs the path.

- `tiktok/index.html` → `https://novathalen.pages.dev/tiktok`
- `instagram/index.html` → `https://novathalen.pages.dev/instagram`
- `pinterest/index.html` → `https://novathalen.pages.dev/pinterest`
- `youtube/index.html` → `https://novathalen.pages.dev/youtube`

The favicon, stylesheet, script, and links to `index.html`, `videos.html` and `privacy.html` use `../`. Each copy sets `data-base="../"` on `<body>`. `js/site.js` reads that and prefixes `data/catalogue.json`, cover and clip files, and links to `series.html`, `videos.html` and `about.html`. In-page links such as `#newsletter` stay as hashes, so they scroll on the landing page. Do not add `<base href="../">`. A `<base>` URL makes `#section` jump to the site root.

The same `../` paths resolve on GitHub Pages at `/nova-thalen/tiktok/`, `/nova-thalen/instagram/`, `/nova-thalen/pinterest/` and `/nova-thalen/youtube/`, and on `novathalen.pages.dev` with or without a trailing slash.

Each copy keeps `<link rel="canonical" href="https://novathalen.pages.dev/">` and the Kit form `10325725`. Each adds `<meta name="robots" content="noindex, follow">`. They are not written into `sitemap.xml`.
