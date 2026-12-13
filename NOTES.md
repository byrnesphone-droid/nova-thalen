# Notes

## What was asked

A static author site for the pen name Nova Thalen, hosted from the repository root on GitHub Pages under the project path `/nova-thalen/`. Plain HTML, CSS and vanilla JavaScript, with no framework and no build step. The catalogue drives the home series list, the navigation, the series page and the sitemap. UK English. No prices. Live books link to Amazon UK and Amazon US with plain `/dp/` URLs. A book marked coming soon has no shop link. A book with no cover uses a typographic placeholder. Pages: home, one series page, videos, about and a 404.

The owner later confirmed Exiled Bonds book 2 and book 3 as live Kindle editions, and asked both series to use Kindle+. The site states: Every book is free to read with Kindle+.

## Decisions

- One data file, `data/catalogue.json`, holds the series, the books, the clips, the accents and the reading line.
- Each series has its own `cta`. Both are set to "Free to read with Kindle+".
- The home hero, each series page, the videos page, the about page and the footer state: "Every book is free to read with Kindle+".
- Live books show that series CTA and two buttons, Amazon UK and Amazon US. Coming soon books show Coming soon and no button.
- Exiled Bonds book 2 (`B0HTKDJTJX`, Taken by the Outcast Warlord) and book 3 (`B0HTQKQ9FP`, Chosen by the Rogue King) are live. Books 4–6 stay coming soon, with a placeholder because they have no cover.
- Shop URLs are accepted only when they match `https://www.amazon.co.uk/dp/{asin}` and `https://www.amazon.com/dp/{asin}`. Anything else is not linked.
- A generic `series.html?s=<id>` page reads the slug from the query. An unknown slug says the series is not in the catalogue and links to the series that are.
- Accent colours are sampled from the covers and lightened so they stay readable on the dark ground. Starlit uses cobalt `#7BA3FF`. Exiled Bonds uses rust `#E08A4A`. The optional `accent` field is set as a CSS variable, so a new series needs no CSS edit.
- Display type is Cinzel. Interface type is Source Sans 3.
- Paths are page-relative so the site works under `/nova-thalen/`. The 404 page uses a base of `/nova-thalen/` and root-relative addresses for its stylesheet, script and icon, so a nested missing address still loads the page.
- The sitemap is written by `node scripts/sitemap.js` from the catalogue.
- `share/bound-to-the-exile-commander.pdf` is an unlisted direct-share PDF for friends (intentionally unlinked from the site).
- Share cards on the series page use that series' first cover after the page script runs. A scraper that reads only the static tags sees the Starlit cover on `series.html`.

## Add a series

Append one object to the `series` array in `data/catalogue.json`, add its cover files under `covers/`, then run `node scripts/sitemap.js`.

Example (not a real series):

```json
{
  "id": "example-series",
  "name": "Example Series",
  "accent": "#C9A227",
  "cta": "Free to read with Kindle+",
  "intro": "One sentence on the series.",
  "book_count_planned": 1,
  "books": [
    {
      "number": 1,
      "title": "Example Title",
      "asin": null,
      "status": "coming_soon",
      "cover": null,
      "blurb": "One sentence."
    }
  ]
}
```

Clips are optional objects in the `videos` array with a matching `series_id`.

## When a coming soon book goes live

Set that book's `asin` to the ten-character Kindle ASIN and `status` to `live`. Open `https://www.amazon.co.uk/dp/<ASIN>` and `https://www.amazon.com/dp/<ASIN>` and confirm the Kindle edition and the title before changing the status. The Amazon UK and Amazon US buttons then replace Coming soon. Leave `status` as `coming_soon` if the ASIN is not known. Do not guess an ASIN.

## Pinterest

Every page `<head>` has this placeholder:

`<!-- PINTEREST-CLAIM: replace with <meta name="p:domain_verify" content="..."/> -->`

Replace that comment in `index.html`, `series.html`, `videos.html`, `about.html` and `404.html` with the meta tag from Pinterest. Do not invent the content value.
