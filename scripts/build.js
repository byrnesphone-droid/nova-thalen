"use strict";

const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const data = JSON.parse(fs.readFileSync(path.join(root, "data", "catalogue.json"), "utf8"));

const HEAT = "High-heat alien romance with explicit, on-the-page love scenes for adult readers (18+).";
const PINTEREST = '<meta name="p:domain_verify" content="dbd2a5829ba622d18f3f0f6a228bacfb"/>';
const GOOGLE = '<meta name="google-site-verification" content="4rJYakTUr5Buo8Gz2JLIPSJkHgJexrd5lgK71B_ZRfs" />';
const MARK = "Generated from data/catalogue.json by scripts/build.js";

const AUTHOR = {
  uk: "https://www.amazon.co.uk/stores/Nova-Thalen/author/B0G645351C",
  us: "https://www.amazon.com/stores/Nova-Thalen/author/B0G645351C"
};

const SHOP = {
  uk: "https://www.amazon.co.uk/dp/{asin}",
  us: "https://www.amazon.com/dp/{asin}"
};

const COPY = {
  homeTitle: "Nova Thalen · Complete alien romance series",
  homeDescription: "Complete alien romance and sci-fi romance series by Nova Thalen. Fated mates on Kindle+: Starlit Mates and The Exiled Bonds. Read with Kindle+.",
  homeIntro: "Nova Thalen writes alien romance and sci-fi romance series on Kindle+. Both sagas are complete: fated mates, guardians and exiles, in reading order, and every book is high heat for readers 18+.",
  aboutTitle: "About Nova Thalen · Alien romance series",
  aboutDescription: "Nova Thalen writes complete alien romance and sci-fi romance series. Fated mates on Kindle+: Starlit Mates and The Exiled Bonds. Read with Kindle+.",
  series: {
    "starlit-mates-universe": {
      title: "Starlit Mates Universe · Complete alien romance series · Nova Thalen",
      description: "A complete nine-book alien romance series. Fated mates and sci-fi romance, from first capture to the final reckoning. Read with Kindle+.",
      intro: "A complete alien romance series of nine books on Kindle+. It is sci-fi romance built on fated mates, best read from Book 1 through to the final reckoning."
    },
    "the-exiled-bonds": {
      title: "The Exiled Bonds Universe · Fated mates alien romance · Nova Thalen",
      description: "A complete six-book fated-mates alien romance. Sci-fi romance on a hostile world, each couple to a happy ending. Read with Kindle+.",
      intro: "A complete fated-mates alien romance, six books of sci-fi romance on a hostile world. Read them on Kindle+. Every couple reaches a happy ending, and the series closes with no cliffhanger."
    }
  }
};

function esc(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function slugify(title) {
  return String(title || "")
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function booksInOrder(series) {
  return (series.books || []).slice().sort(function (a, b) {
    return Number(a.number) - Number(b.number);
  });
}

function siteUrl() {
  return String(data.site.url || "").replace(/\/$/, "");
}

function prefixFor(depth) {
  return depth > 0 ? "../".repeat(depth) : "";
}

function accentOf(series) {
  return /^#[0-9A-Fa-f]{6}$/.test(series.accent || "") ? series.accent : "#E8C15A";
}

function shortName(series) {
  return String(series.path || "")
    .split("-")
    .filter(Boolean)
    .map(function (word) {
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

function shopHref(kind, asin) {
  const templates = data.site.link_templates || {};
  if (templates[kind] !== SHOP[kind]) return "";
  if (typeof asin !== "string" || !/^[A-Z0-9]{10}$/.test(asin)) return "";
  return SHOP[kind].replace("{asin}", asin);
}

function isLive(book) {
  return !!(book && book.status === "live" && shopHref("uk", book.asin) && shopHref("us", book.asin));
}

function coverAlt(series, book) {
  return book.title + " by Nova Thalen, book " + book.number + " of " + series.name + " cover";
}

function bookMeta(book, series) {
  const text = String(book.blurb || "").replace(/\s+/g, " ").trim();
  if (text.length >= 140 && text.length <= 170) return text;
  const tail = shortName(series) + " book " + book.number + ".";
  const mild = text + " " + tail;
  if (mild.length >= 145 && mild.length <= 170) return mild;
  const fuller = text + " Alien romance, " + tail;
  if (fuller.length >= 145 && fuller.length <= 170) return fuller;
  const heat = text + " A high-heat alien romance, " + tail;
  if (heat.length >= 140 && heat.length <= 170) return heat;
  throw new Error("Meta description length for " + book.title + " is " + heat.length);
}

function overviewParagraphs(series) {
  if (typeof series.series_overview === "string" && series.series_overview) return [series.series_overview];
  return Array.isArray(series.series_blurb) ? series.series_blurb.filter(Boolean) : [];
}

function jsonScript(obj) {
  const json = JSON.stringify(obj, null, 2).replace(/</g, "\\u003c");
  return "  <script type=\"application/ld+json\">\n" + json.replace(/^/gm, "  ") + "\n  </script>";
}

function personLd() {
  const line = String(data.site.reading_line || "Every book can be read with Kindle+");
  const description = /[.!?]$/.test(line)
    ? "Nova Thalen writes alien romance. " + line
    : "Nova Thalen writes alien romance. " + line + ".";
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Nova Thalen",
    url: siteUrl() + "/",
    jobTitle: "Author",
    description: description,
    sameAs: [
      "https://www.youtube.com/@NovaThalenAuthor",
      "https://www.instagram.com/novathalenauthor/",
      AUTHOR.uk,
      AUTHOR.us
    ]
  };
}

function bookLd(series, book) {
  const url = siteUrl() + "/books/" + slugify(book.title) + "/";
  const sameAs = [shopHref("uk", book.asin), shopHref("us", book.asin)].filter(Boolean);
  const entry = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.title,
    author: { "@type": "Person", name: "Nova Thalen" },
    bookFormat: "https://schema.org/EBook",
    inLanguage: data.site.language || "en-GB",
    position: Number(book.number),
    isPartOf: {
      "@type": "BookSeries",
      name: series.name,
      url: siteUrl() + "/" + series.path + "/",
      position: Number(book.number)
    },
    url: url
  };
  if (book.cover) entry.image = siteUrl() + "/" + book.cover;
  if (sameAs.length) entry.sameAs = sameAs;
  return entry;
}

function breadcrumbLd(series, book) {
  const url = siteUrl() + "/books/" + slugify(book.title) + "/";
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Nova Thalen", item: siteUrl() + "/" },
      { "@type": "ListItem", position: 2, name: series.name, item: siteUrl() + "/" + series.path + "/" },
      { "@type": "ListItem", position: 3, name: book.title, item: url }
    ]
  };
}

function seriesLd(series) {
  return {
    "@context": "https://schema.org",
    "@type": "BookSeries",
    name: series.name,
    url: siteUrl() + "/" + series.path + "/",
    author: { "@type": "Person", name: "Nova Thalen" },
    inLanguage: data.site.language || "en-GB",
    hasPart: booksInOrder(series).map(function (book) {
      const part = {
        "@type": "Book",
        position: Number(book.number),
        name: book.title,
        url: siteUrl() + "/books/" + slugify(book.title) + "/"
      };
      if (book.cover) part.image = siteUrl() + "/" + book.cover;
      return part;
    })
  };
}

function coverImg(series, book, prefix, lazy) {
  const lazyAttr = lazy ? " loading=\"lazy\"" : "";
  return "<img src=\"" + esc(prefix + book.cover) + "\" width=\"" + Number(book.cover_width) + "\" height=\"" + Number(book.cover_height) + "\" alt=\"" + esc(coverAlt(series, book)) + "\"" + lazyAttr + " decoding=\"async\">";
}

function storeLinks(book) {
  if (!isLive(book)) return "<p class=\"soon-badge\">Coming soon on Kindle</p>";
  function button(kind, label) {
    const href = shopHref(kind, book.asin);
    const name = label + " for " + book.title + " (opens in a new tab)";
    return "<a class=\"store-link\" href=\"" + esc(href) + "\" target=\"_blank\" rel=\"noopener\" aria-label=\"" + esc(name) + "\">" + esc(label) + "</a>";
  }
  return "<div class=\"store-links\">" + button("uk", "Amazon UK") + button("us", "Amazon US") + "</div>";
}

function nav(prefix, currentPath) {
  const links = data.series.map(function (series) {
    const current = series.path === currentPath ? " aria-current=\"page\"" : "";
    return "        <a href=\"" + esc(prefix + series.path + "/") + "\"" + current + ">" + esc(series.name) + "</a>";
  });
  links.push("        <a href=\"" + esc(prefix + "videos/") + "\">Videos</a>");
  links.push("        <a href=\"" + esc(prefix + "about.html") + "\">About</a>");
  return links.join("\n");
}

function kitForm() {
  return [
    "      <script src=\"https://f.convertkit.com/ckjs/ck.5.js\"></script>",
    "      <form action=\"https://app.kit.com/forms/10325725/subscriptions\" class=\"seva-form formkit-form\" method=\"post\" data-sv-form=\"10325725\" data-uid=\"7e925cb4a5\" data-format=\"inline\" data-version=\"5\" min-width=\"400 500 600 700 800\">",
    "        <div data-style=\"clean\">",
    "          <ul class=\"formkit-alert formkit-alert-error\" data-element=\"errors\" data-group=\"alert\"></ul>",
    "          <div data-element=\"fields\" data-stacked=\"false\" class=\"seva-fields formkit-fields\">",
    "            <div class=\"formkit-field\"><input class=\"formkit-input\" name=\"email_address\" aria-label=\"Email Address\" placeholder=\"Email Address\" required type=\"email\"></div>",
    "            <button data-element=\"submit\" class=\"formkit-submit\"><span>Send Me the Free Spicy Novella</span></button>",
    "          </div>",
    "        </div>",
    "      </form>"
  ].join("\n");
}

function newsletter(prefix) {
  return [
    "    <aside class=\"newsletter newsletter-compact\" id=\"newsletter\" aria-labelledby=\"newsletter-heading\">",
    "      <h2 id=\"newsletter-heading\">Stormbound to the Tidewarden</h2>",
    "      <p>Claim <em>Stormbound to the Tidewarden</em>, Nova Thalen's free exclusive ~100-page high-heat, very spicy standalone alien romance novella. Completely independent of all three universes, never sold on Amazon, delivered straight to your inbox, 18+ with a guaranteed happy ending, plus release updates across Starlit Mates, The Exiled Bonds and The Nocturne Covenant.</p>",
    "      <p class=\"offer-link\"><a href=\"" + esc(prefix + "newsletter/") + "\">Read the full Stormbound to the Tidewarden offer</a></p>",
    kitForm(),
    "      <p class=\"consent\">Your address is never sold, and you can unsubscribe any time with one click. Read the <a href=\"" + esc(prefix + "privacy.html") + "\">privacy page</a>.</p>",
    "    </aside>"
  ].join("\n");
}

function footer(prefix) {
  const line = esc(data.site.reading_line);
  return [
    "  <footer class=\"site-footer\">",
    "    <div class=\"wrap\">",
    "      <p class=\"reading-line\" data-reading-line>" + line + "</p>",
    "      <p class=\"footer-name\">Nova Thalen</p>",
    "      <ul class=\"social\">",
    "        <li><a href=\"https://www.youtube.com/@NovaThalenAuthor\" target=\"_blank\" rel=\"noopener\">YouTube</a></li>",
    "        <li><a href=\"https://www.instagram.com/novathalenauthor/\" target=\"_blank\" rel=\"noopener\">Instagram</a></li>",
    "        <li><a href=\"" + esc(AUTHOR.uk) + "\" target=\"_blank\" rel=\"noopener\">Amazon UK</a></li>",
    "        <li><a href=\"" + esc(AUTHOR.us) + "\" target=\"_blank\" rel=\"noopener\">Amazon US</a></li>",
    "      </ul>",
    "      <p class=\"footer-meta\"><a href=\"#newsletter\">Newsletter</a> · <a href=\"" + esc(prefix + "privacy.html") + "\">Privacy</a></p>",
    "    </div>",
    "  </footer>"
  ].join("\n");
}

function documentHtml(opts) {
  const prefix = opts.prefix;
  const blocks = opts.jsonld.map(jsonScript).join("\n");
  return [
    "<!DOCTYPE html>",
    "<html lang=\"en-GB\">",
    "<head>",
    "  <meta charset=\"utf-8\">",
    "  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">",
    "  " + PINTEREST,
    "  " + GOOGLE,
    "  <title>" + esc(opts.title) + "</title>",
    "  <meta name=\"description\" content=\"" + esc(opts.description) + "\">",
    "  <meta name=\"author\" content=\"Nova Thalen\">",
    "  <meta name=\"theme-color\" content=\"#0A0615\">",
    "  <meta name=\"robots\" content=\"index,follow\">",
    "  <link rel=\"canonical\" href=\"" + esc(opts.canonical) + "\">",
    "  <meta property=\"og:type\" content=\"website\">",
    "  <meta property=\"og:site_name\" content=\"Nova Thalen\">",
    "  <meta property=\"og:locale\" content=\"en_GB\">",
    "  <meta property=\"og:title\" content=\"" + esc(opts.title) + "\">",
    "  <meta property=\"og:description\" content=\"" + esc(opts.description) + "\">",
    "  <meta property=\"og:url\" content=\"" + esc(opts.canonical) + "\">",
    "  <meta property=\"og:image\" content=\"" + esc(opts.image) + "\">",
    "  <meta property=\"og:image:alt\" content=\"" + esc(opts.imageAlt) + "\">",
    "  <meta name=\"twitter:card\" content=\"summary_large_image\">",
    "  <meta name=\"twitter:title\" content=\"" + esc(opts.title) + "\">",
    "  <meta name=\"twitter:description\" content=\"" + esc(opts.description) + "\">",
    "  <meta name=\"twitter:image\" content=\"" + esc(opts.image) + "\">",
    "  <meta name=\"twitter:image:alt\" content=\"" + esc(opts.imageAlt) + "\">",
    "  <link rel=\"icon\" href=\"" + esc(prefix + "brand/favicon.svg") + "\" type=\"image/svg+xml\">",
    "  <link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">",
    "  <link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>",
    "  <link href=\"https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&amp;family=Source+Sans+3:ital,wght@0,400;0,600;0,700;1,400&amp;display=swap\" rel=\"stylesheet\">",
    "  <link rel=\"stylesheet\" href=\"" + esc(prefix + "css/site.css") + "\">",
    "  <script>document.documentElement.classList.add(\"js\");</script>",
    blocks,
    "</head>",
    "<body " + opts.bodyAttr + ">",
    "<!-- " + MARK + ". Edit the catalogue, then run node scripts/build.js. -->",
    "<a class=\"skip\" href=\"#content\">Skip to content</a>",
    "<header class=\"site-header\">",
    "  <div class=\"wrap bar\">",
    "    <a class=\"brand\" href=\"" + esc(prefix + "index.html") + "\">Nova Thalen</a>",
    "    <button class=\"nav-toggle\" type=\"button\" aria-expanded=\"false\" aria-controls=\"site-nav\">Menu</button>",
    "    <nav id=\"site-nav\" class=\"nav-panel\" aria-label=\"Primary\">",
    nav(prefix, opts.currentPath),
    "    </nav>",
    "  </div>",
    "</header>",
    "<main id=\"content\" tabindex=\"-1\">",
    opts.main,
    "</main>",
    footer(prefix),
    "<script src=\"" + esc(prefix + "js/site.js") + "\"></script>",
    "</body>",
    "</html>",
    ""
  ].join("\n");
}

function pager(books, index) {
  const prev = books[index - 1];
  const next = books[index + 1];
  const links = [];
  if (prev) {
    links.push("      <a class=\"book-nav-prev\" href=\"../" + esc(slugify(prev.title)) + "/\"><span class=\"book-nav-kicker\">Previous book</span> " + esc(prev.title) + "</a>");
  }
  if (next) {
    links.push("      <a class=\"book-nav-next\" href=\"../" + esc(slugify(next.title)) + "/\"><span class=\"book-nav-kicker\">Next book</span> " + esc(next.title) + "</a>");
  }
  if (!links.length) return "";
  return "    <nav class=\"book-nav\" aria-label=\"Reading order\">\n" + links.join("\n") + "\n    </nav>";
}

function bookMain(series, book, books) {
  const prefix = prefixFor(2);
  const index = books.indexOf(book);
  const planned = series.book_count_planned || books.length;
  const line = esc(data.site.reading_line);
  const paragraphs = (book.description || []).map(function (paragraph) {
    return "          <p>" + esc(paragraph) + "</p>";
  }).join("\n");
  const who = book.characters ? "        <p class=\"characters\">" + esc(book.characters) + "</p>\n" : "";
  const tagline = book.tagline ? "        <p class=\"book-tagline\">" + esc(book.tagline) + "</p>\n" : "";
  const cta = series.cta ? "        <p class=\"cta-badge\">" + esc(series.cta) + "</p>\n" : "";
  return [
    "  <div class=\"wrap\">",
    "    <header class=\"series-intro\">",
    "      <p class=\"reading-line\" data-reading-line>" + line + "</p>",
    "      <p class=\"back\"><a href=\"" + esc(prefix + "index.html") + "\">All series</a> · <a href=\"" + esc(prefix + series.path + "/") + "\">" + esc(series.name) + "</a></p>",
    "    </header>",
    "    <article class=\"book\">",
    "      <div class=\"book-cover\">",
    "        " + coverImg(series, book, prefix, false),
    "      </div>",
    "      <div class=\"book-copy\">",
    "        <p class=\"book-kicker\">" + esc(series.name) + " · Book " + Number(book.number) + " of " + Number(planned) + "</p>",
    "        <h1>" + esc(book.title) + "</h1>",
    who.trimEnd(),
    tagline.trimEnd(),
    "        <div class=\"description\">",
    paragraphs,
    "        </div>",
    cta.trimEnd(),
    "        " + storeLinks(book),
    "      </div>",
    "    </article>",
    pager(books, index),
    newsletter(prefix),
    "  </div>"
  ].filter(function (line) { return line !== ""; }).join("\n");
}

function seriesBook(series, book, books, index) {
  const prefix = prefixFor(1);
  const planned = series.book_count_planned || books.length;
  const href = "../books/" + slugify(book.title) + "/";
  const who = book.characters ? "        <p class=\"characters\">" + esc(book.characters) + "</p>\n" : "";
  const tagline = book.tagline ? "        <p class=\"book-tagline\">" + esc(book.tagline) + "</p>\n" : "";
  const cta = series.cta ? "        <p class=\"cta-badge\">" + esc(series.cta) + "</p>\n" : "";
  return [
    "      <article class=\"book\" id=\"book-" + Number(book.number) + "\">",
    "        <div class=\"book-cover\"><a href=\"" + esc(href) + "\">" + coverImg(series, book, prefix, index !== 0) + "</a></div>",
    "        <div class=\"book-copy\">",
    "          <p class=\"book-kicker\">Book " + Number(book.number) + " of " + Number(planned) + "</p>",
    "          <h2><a href=\"" + esc(href) + "\">" + esc(book.title) + "</a></h2>",
    who.trimEnd(),
    tagline.trimEnd(),
    cta.trimEnd(),
    "          " + storeLinks(book),
    "        </div>",
    "      </article>"
  ].filter(function (line) { return line !== ""; }).join("\n");
}

function seriesMain(series) {
  const prefix = prefixFor(1);
  const copy = COPY.series[series.id];
  const books = booksInOrder(series);
  const line = esc(data.site.reading_line);
  const blurbs = overviewParagraphs(series).map(function (paragraph) {
    return "        <p>" + esc(paragraph) + "</p>";
  }).join("\n");
  const intro = series.intro ? "      <p class=\"intro\">" + esc(series.intro) + "</p>\n" : "";
  const note = series.reading_note ? "      <p class=\"reading-note\">" + esc(series.reading_note) + "</p>\n" : "";
  const status = series.status_label ? "      <p class=\"status-label\">" + esc(series.status_label) + "</p>\n" : "";
  const booksHtml = books.map(function (book, index) {
    return seriesBook(series, book, books, index);
  }).join("\n");
  return [
    "  <div class=\"wrap\">",
    "    <header class=\"series-intro\">",
    "      <p class=\"reading-line\" data-reading-line>" + line + "</p>",
    "      <p class=\"back\"><a href=\"" + esc(prefix + "index.html") + "\">All series</a></p>",
    status.trimEnd(),
    "      <h1>" + esc(series.name) + "</h1>",
    "      <p class=\"lede\">" + esc(copy.intro) + "</p>",
    intro.trimEnd(),
    "      <div class=\"series-blurb\">",
    blurbs,
    "      </div>",
    note.trimEnd(),
    "      <p class=\"author-links\">Nova Thalen on <a href=\"" + esc(AUTHOR.uk) + "\" target=\"_blank\" rel=\"noopener\">Amazon UK</a> and <a href=\"" + esc(AUTHOR.us) + "\" target=\"_blank\" rel=\"noopener\">Amazon US</a>.</p>",
    "    </header>",
    "    <section class=\"books\" aria-label=\"Books in reading order\">",
    booksHtml,
    "    </section>",
    "    <p class=\"more\"><a class=\"text-link\" href=\"" + esc(prefix + "videos/#" + (series.path || series.id)) + "\">Watch the clips</a></p>",
    newsletter(prefix),
    "  </div>"
  ].filter(function (line) { return line !== ""; }).join("\n");
}

function homeCard(series, state) {
  const books = booksInOrder(series);
  const items = books.map(function (book) {
    const eager = state.eagerLeft > 0;
    if (eager) state.eagerLeft -= 1;
    const href = "books/" + slugify(book.title) + "/";
    const tagline = book.tagline ? "<span class=\"book-card-tagline\">" + esc(book.tagline) + "</span>" : "";
    return [
      "          <li>",
      "            <a class=\"book-card\" href=\"" + esc(href) + "\">",
      "              " + coverImg(series, book, "", !eager),
      "              <span class=\"book-card-title\">" + esc(book.title) + "</span>",
      "              " + tagline,
      "            </a>",
      "          </li>"
    ].filter(function (line) { return line.trim() !== ""; }).join("\n");
  }).join("\n");
  const first = books.filter(function (book) { return Number(book.number) === 1; })[0] || books[0];
  const start = first ? "<a class=\"text-link\" href=\"books/" + esc(slugify(first.title)) + "/\">Start here: Book 1</a>" : "";
  const blurbs = overviewParagraphs(series).map(function (paragraph) {
    return "        <p>" + esc(paragraph) + "</p>";
  }).join("\n");
  return [
    "        <article class=\"series-card\" style=\"--accent:" + accentOf(series) + "\" data-series-id=\"" + esc(series.id) + "\">",
    "          <p class=\"status-label\">" + esc(series.status_label || "") + "</p>",
    "          <h2><a href=\"" + esc(series.path + "/") + "\">" + esc(series.name) + "</a></h2>",
    series.intro ? "          <p class=\"intro\">" + esc(series.intro) + "</p>" : "",
    "          <div class=\"series-blurb\">",
    blurbs,
    "          </div>",
    series.reading_note ? "          <p class=\"reading-note\">" + esc(series.reading_note) + "</p>" : "",
    series.cta ? "          <p class=\"cta-badge\">" + esc(series.cta) + "</p>" : "",
    "          <ul class=\"book-grid\">",
    items,
    "          </ul>",
    "          <p class=\"card-links\">" + start + "<a class=\"text-link\" href=\"" + esc(series.path + "/") + "\">View the series</a></p>",
    "        </article>"
  ].filter(Boolean).join("\n");
}

function homeGrid() {
  const state = { eagerLeft: 4 };
  return data.series.map(function (series) {
    return homeCard(series, state);
  }).join("\n");
}

function write(rel, contents) {
  const file = path.join(root, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, contents.endsWith("\n") ? contents : contents + "\n");
}

function removeGenerated() {
  fs.rmSync(path.join(root, "books"), { recursive: true, force: true });
  fs.readdirSync(root).forEach(function (name) {
    // Printed in the books. Handwritten, so a rebuild must not delete it.
    if (name === "newsletter") return;
    // Handwritten Videos showcase. A rebuild must not delete it.
    if (name === "videos") return;
    const dir = path.join(root, name);
    const index = path.join(dir, "index.html");
    if (!fs.existsSync(index) || !fs.statSync(dir).isDirectory()) return;
    const html = fs.readFileSync(index, "utf8");
    if (html.includes(MARK)) fs.rmSync(dir, { recursive: true, force: true });
  });
}

function replaceMarked(file, start, end, inner) {
  const full = path.join(root, file);
  const html = fs.readFileSync(full, "utf8");
  const pattern = new RegExp(start.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[\\s\\S]*?" + end.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!pattern.test(html)) throw new Error("Missing markers in " + file);
  const next = html.replace(pattern, start + "\n" + inner + "\n        " + end);
  fs.writeFileSync(full, next);
}

function canonicalScript() {
  const pages = {};
  data.series.forEach(function (series) {
    if (series.path) pages[series.id] = siteUrl() + "/" + series.path + "/";
  });
  const body = [
    "  <script>",
    "  (function () {",
    "    var pages = " + JSON.stringify(pages, null, 2).replace(/\n/g, "\n    ") + ";",
    "    var slug = new URLSearchParams(location.search).get(\"s\");",
    "    var href = pages[slug];",
    "    if (!href) return;",
    "    var link = document.getElementById(\"series-canonical\");",
    "    if (link) link.setAttribute(\"href\", href);",
    "  })();",
    "  </script>"
  ].join("\n");
  return body;
}

function xml(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function writeSitemap() {
  const lastmod = new Date().toISOString().slice(0, 10);
  const paths = ["/", "/about.html", "/videos/", "/privacy.html", "/newsletter/"];
  data.series.forEach(function (series) {
    paths.push("/" + series.path + "/");
  });
  data.series.forEach(function (series) {
    booksInOrder(series).forEach(function (book) {
      paths.push("/books/" + slugify(book.title) + "/");
    });
  });
  const urls = paths.map(function (item) {
    return [
      "  <url>",
      "    <loc>" + xml(siteUrl() + item) + "</loc>",
      "    <lastmod>" + lastmod + "</lastmod>",
      "  </url>"
    ].join("\n");
  }).join("\n");
  const body = [
    "<?xml version=\"1.0\" encoding=\"UTF-8\"?>",
    "<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">",
    urls,
    "</urlset>",
    ""
  ].join("\n");
  fs.writeFileSync(path.join(root, "sitemap.xml"), body);
  return paths;
}

function walkHtml(dir, out) {
  fs.readdirSync(dir).forEach(function (name) {
    if (name === ".git" || name === "node_modules") return;
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walkHtml(full, out);
    else if (name.endsWith(".html")) out.push(full);
  });
  return out;
}

function ensureGoogleTag() {
  walkHtml(root, []).forEach(function (file) {
    let html = fs.readFileSync(file, "utf8");
    const count = html.split(GOOGLE).length - 1;
    if (count === 1) return;
    if (count > 1) throw new Error("Google verification tag appears " + count + " times in " + path.relative(root, file));
    const at = html.indexOf(PINTEREST);
    if (at < 0) throw new Error("Pinterest tag missing in " + path.relative(root, file));
    html = html.slice(0, at + PINTEREST.length) + "\n  " + GOOGLE + html.slice(at + PINTEREST.length);
    fs.writeFileSync(file, html);
  });
}

function newsletterBlocks(html) {
  return html.match(/<(?:aside|section)\b[^>]*(?:id="newsletter"|class="[^"]*newsletter[^"]*")[^>]*>[\s\S]*?<\/(?:aside|section)>/gi) || [];
}

function assertOfferWording(html, rel) {
  const banned = [
    /free to read/i,
    /read free/i,
    /free on kindle/i,
    /free with kindle/i,
    /kindle unlimited/i,
    /\bKU\b/
  ];
  banned.forEach(function (pattern) {
    if (pattern.test(html)) throw new Error("Forbidden Kindle+ or pricing wording in " + rel);
  });
  if (/>\s*Subscribe\s*</.test(html)) throw new Error("Old Subscribe button in " + rel);

  const newsletterPage = path.join("newsletter", "index.html");
  const freeRe = new RegExp("\\b" + "fr" + "ee" + "\\b", "gi");
  if (rel === newsletterPage) {
    if (!/Stormbound to the Tidewarden/.test(html)) throw new Error("Stormbound offer missing in " + rel);
    return;
  }

  const blocks = newsletterBlocks(html);
  blocks.forEach(function (block) {
    if (freeRe.test(block) && !/Stormbound to the Tidewarden/.test(block)) {
      throw new Error("Free wording outside the Stormbound offer in " + rel);
    }
    freeRe.lastIndex = 0;
  });

  let scan = html;
  blocks.forEach(function (block) {
    scan = scan.split(block).join("");
  });
  if (freeRe.test(scan)) throw new Error("Unexpected offer wording in " + rel);
}

function assertSite() {
  const files = walkHtml(root, []);
  files.forEach(function (file) {
    const html = fs.readFileSync(file, "utf8");
    const rel = path.relative(root, file);
    if (html.split(GOOGLE).length - 1 !== 1) throw new Error("Google tag count in " + rel);
    if (html.split(PINTEREST).length - 1 !== 1) throw new Error("Pinterest tag count in " + rel);
    // "free" is allowed only inside the Stormbound to the Tidewarden newsletter novella offer.
    assertOfferWording(html, rel);
    const blocked = new RegExp(["Ja", "son"].join("") + "|" + ["Byr", "nes"].join(""), "i");
    if (blocked.test(html)) throw new Error("Forbidden name in " + rel);
    if (/£|\$\s?\d|\bprice\b/i.test(html)) throw new Error("Price string in " + rel);
    if (html.includes("bound-to-the-exile-commander.pdf")) throw new Error("Unlisted PDF linked in " + rel);
    if (/(?:href|src)="\/(?!\/)/.test(html)) throw new Error("Root-absolute path in " + rel);
  });

  const bookFiles = [];
  data.series.forEach(function (series) {
    const seriesFile = path.join(root, series.path, "index.html");
    const seriesHtml = fs.readFileSync(seriesFile, "utf8");
    const copy = COPY.series[series.id];
    if (!seriesHtml.includes("<h1>" + esc(series.name) + "</h1>")) throw new Error("Series h1 missing " + series.path);
    if (!seriesHtml.includes(esc(copy.intro))) throw new Error("Series intro missing " + series.path);
    overviewParagraphs(series).forEach(function (paragraph) {
      if (!seriesHtml.includes(esc(paragraph))) throw new Error("Series overview missing " + series.path);
    });
    const seriesJson = seriesHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g) || [];
    seriesJson.forEach(function (block) {
      JSON.parse(block.replace(/<\/?script[^>]*>/g, ""));
    });
    booksInOrder(series).forEach(function (book) {
      const description = (book.description || []).join(" ");
      if (!description.includes(HEAT)) throw new Error("Heat line missing in catalogue for " + book.title);
      const file = path.join(root, "books", slugify(book.title), "index.html");
      const html = fs.readFileSync(file, "utf8");
      bookFiles.push(file);
      if (!html.includes("<h1>" + esc(book.title) + "</h1>")) throw new Error("h1 missing " + book.title);
      (book.description || []).forEach(function (paragraph) {
        if (!html.includes(esc(paragraph))) throw new Error("Description drifted for " + book.title);
      });
      if (book.tagline && !html.includes(esc(book.tagline))) throw new Error("Tagline missing " + book.title);
      if (!html.includes(HEAT)) throw new Error("Heat line missing on page " + book.title);
      ["uk", "us"].forEach(function (kind) {
        const href = shopHref(kind, book.asin);
        if (href && !html.includes(href)) throw new Error("Shop link missing " + book.title);
      });
      if (!html.includes("data-sv-form=\"10325725\"")) throw new Error("Kit form missing " + book.title);
      if (!html.includes("Send Me the Free Spicy Novella")) throw new Error("Novella button missing " + book.title);
      if (!html.includes("Stormbound to the Tidewarden")) throw new Error("Stormbound offer missing " + book.title);
      const blocks = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g) || [];
      if (blocks.length < 2) throw new Error("JSON-LD missing " + book.title);
      blocks.forEach(function (block) {
        JSON.parse(block.replace(/<\/?script[^>]*>/g, ""));
      });
      const meta = bookMeta(book, series);
      if (!html.includes("content=\"" + esc(meta) + "\"")) throw new Error("Meta missing " + book.title + " (" + meta.length + ")");
    });
  });
  if (bookFiles.length !== 15) throw new Error("Expected 15 book pages, found " + bookFiles.length);

  const sitemap = fs.readFileSync(path.join(root, "sitemap.xml"), "utf8");
  ["series.html?s=", "/tiktok", "/instagram", "/pinterest", "/youtube", "/share/"].forEach(function (banned) {
    if (sitemap.includes(banned)) throw new Error("Sitemap contains " + banned);
  });
  if (!sitemap.includes("<lastmod>")) throw new Error("Sitemap missing lastmod");
  if (!sitemap.includes(siteUrl() + "/newsletter/")) throw new Error("Sitemap missing the permanent newsletter URL");
  if (!sitemap.includes(siteUrl() + "/videos/")) throw new Error("Sitemap missing the Videos showcase URL");
  const videosPage = path.join(root, "videos", "index.html");
  if (!fs.existsSync(videosPage)) throw new Error("Permanent videos page missing");
  const videosHtml = fs.readFileSync(videosPage, "utf8");
  if (videosHtml.includes(MARK)) throw new Error("Videos page must stay handwritten");
  if (!videosHtml.includes(siteUrl() + "/videos/")) throw new Error("Videos canonical missing");
  const newsletterPage = path.join(root, "newsletter", "index.html");
  if (!fs.existsSync(newsletterPage)) throw new Error("Permanent newsletter page missing");
  const newsletterHtml = fs.readFileSync(newsletterPage, "utf8");
  if (newsletterHtml.includes(MARK)) throw new Error("Newsletter page must stay handwritten");
  if (!newsletterHtml.includes(siteUrl() + "/newsletter/")) throw new Error("Newsletter canonical missing");
  if (!newsletterHtml.includes("ck.5.js")) throw new Error("Kit script missing on newsletter page");
  if (!newsletterHtml.includes('data-uid="7e925cb4a5"')) throw new Error("Kit form missing on newsletter page");
  if (!newsletterHtml.includes('data-sv-form="10325725"')) throw new Error("Kit form id missing on newsletter page");
  if (!videosHtml.includes("Stormbound to the Tidewarden")) throw new Error("Stormbound offer missing on videos page");
  if (!videosHtml.includes('data-sv-form="10325725"')) throw new Error("Kit form missing on videos page");
  if (!videosHtml.includes("Send Me the Free Spicy Novella")) throw new Error("Novella button missing on videos page");
}

function checkCopyLengths() {
  [COPY.homeDescription, COPY.aboutDescription].concat(data.series.map(function (series) {
    return COPY.series[series.id].description;
  })).forEach(function (text) {
    if (text.length < 130 || text.length > 170) {
      throw new Error("Editorial meta length " + text.length + ": " + text);
    }
  });
  data.series.forEach(function (series) {
    booksInOrder(series).forEach(function (book) {
      const meta = bookMeta(book, series);
      if (new RegExp("\\b" + "fr" + "ee" + "\\b", "i").test(meta)) throw new Error("Meta contains offer wording: " + book.title);
    });
  });
}

function generate() {
  const links = data.site.author_links || {};
  if (links.uk !== AUTHOR.uk || links.us !== AUTHOR.us) {
    throw new Error("Author links in the catalogue do not match the site footer.");
  }
  if (!data.series.length) throw new Error("No series in the catalogue.");
  checkCopyLengths();
  const slugs = new Set();
  data.series.forEach(function (series) {
    if (!/^[a-z0-9-]+$/.test(series.path || "")) throw new Error("Series path missing for " + series.id);
    if (!COPY.series[series.id]) throw new Error("SEO copy missing for " + series.id);
    booksInOrder(series).forEach(function (book) {
      const slug = slugify(book.title);
      if (!slug || slugs.has(slug)) throw new Error("Bad or duplicate slug for " + book.title);
      slugs.add(slug);
      if (!/^covers\/[a-z0-9._-]+$/i.test(book.cover || "")) throw new Error("Cover path for " + book.title);
      if (!fs.existsSync(path.join(root, book.cover))) throw new Error("Cover file missing for " + book.title);
      if (!(Number(book.cover_width) > 0) || !(Number(book.cover_height) > 0)) throw new Error("Cover size for " + book.title);
    });
  });

  removeGenerated();

  data.series.forEach(function (series) {
    const books = booksInOrder(series);
    const copy = COPY.series[series.id];
    const first = books[0];
    write(series.path + "/index.html", documentHtml({
      prefix: prefixFor(1),
      title: copy.title,
      description: copy.description,
      canonical: siteUrl() + "/" + series.path + "/",
      image: siteUrl() + "/" + first.cover,
      imageAlt: coverAlt(series, first),
      currentPath: series.path,
      bodyAttr: "data-page=\"series-page\" data-base=\"../\" data-series=\"" + esc(series.id) + "\" style=\"--accent:" + accentOf(series) + "\"",
      jsonld: [personLd(), seriesLd(series)],
      main: seriesMain(series)
    }));
    books.forEach(function (book) {
      const slug = slugify(book.title);
      write("books/" + slug + "/index.html", documentHtml({
        prefix: prefixFor(2),
        title: book.title + " · " + shortName(series) + " Book " + book.number + " · Nova Thalen",
        description: bookMeta(book, series),
        canonical: siteUrl() + "/books/" + slug + "/",
        image: siteUrl() + "/" + book.cover,
        imageAlt: coverAlt(series, book),
        currentPath: series.path,
        bodyAttr: "data-page=\"book\" data-base=\"../../\" data-series=\"" + esc(series.id) + "\" style=\"--accent:" + accentOf(series) + "\"",
        jsonld: [personLd(), bookLd(series, book), breadcrumbLd(series, book)],
        main: bookMain(series, book, books)
      }));
    });
  });

  replaceMarked("index.html", "<!-- books:start -->", "<!-- books:end -->", homeGrid());
  replaceMarked("series.html", "<!-- canonical-series:start -->", "<!-- canonical-series:end -->", canonicalScript());
  writeSitemap();
  ensureGoogleTag();
  assertSite();
  console.log("Generated " + slugs.size + " book pages and " + data.series.length + " series pages.");
}

if (require.main === module) generate();

module.exports = { generate };
