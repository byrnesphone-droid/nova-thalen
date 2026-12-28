"use strict";

const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const data = JSON.parse(fs.readFileSync(path.join(root, "data", "catalogue.json"), "utf8"));

const HEAT = "High-heat alien romance with explicit, on-the-page love scenes for adult readers (18+).";
const PINTEREST = '<meta name="p:domain_verify" content="dbd2a5829ba622d18f3f0f6a228bacfb"/>';
const GOOGLE = '<meta name="google-site-verification" content="4rJYakTUr5Buo8Gz2JLIPSJkHgJexrd5lgK71B_ZRfs" />';
const MARK = "Generated from data/catalogue.json by scripts/build.js";
const SITE_ORIGIN = "https://novathalen.com";
const LEGACY_ORIGIN_HOST = ["novathalen", "pages", "dev"].join(".");

const AUTHOR = {
  uk: "https://www.amazon.co.uk/stores/Nova-Thalen/author/B0G645351C?maas=maas_adg_C3FBB777977FA1781438AC08582E6F33_afap_abs&ref_=aa_maas&tag=maas",
  us: "https://www.amazon.com/stores/Nova-Thalen/author/B0G645351C?maas=maas_adg_19099BBD6B39248608DC4DE913A08021_afap_abs&ref_=aa_maas&tag=maas"
};

const SEND_TO_KINDLE = {
  uk: "https://www.amazon.co.uk/sendtokindle",
  us: "https://www.amazon.com/sendtokindle"
};

const COPY = {
  homeTitle: "Nova Thalen · High-heat spicy alien romance",
  homeDescription: "Nova Thalen writes high-heat, very spicy alien romance for readers 18+. Complete series, fated mates, HEA endings. Read with Kindle+.",
  homeIntro: "Nova Thalen writes high-heat, very spicy alien romance and sci-fi romance for adult readers (18+). Expect explicit love scenes, fierce alien heroes, off-world stakes, complete bingeable series and a guaranteed happily-ever-after. Starlit Mates Universe and The Exiled Bonds Universe are complete. The Nocturne Covenant is Universe 3, a 12-book dark gothic alien romance. Books 1 to 3 are live on Kindle. Every published book can be read with Kindle+.",
  aboutTitle: "About Nova Thalen · Spicy alien romance reader guide",
  aboutDescription: "Nova Thalen writes high-heat spicy alien romance for readers 18+. Tropes, heat level, three universes and where to start. Read with Kindle+.",
  series: {
    "starlit-mates-universe": {
      title: "Starlit Mates Universe · High-heat alien romance · Nova Thalen",
      description: "Starlit Mates Universe by Nova Thalen: a complete nine-book high-heat alien romance of fated mates, guardians and princes. Read with Kindle+.",
      intro: "Starlit Mates Universe is Nova Thalen's complete nine-book high-heat alien romance. It is sci-fi romance built on fated mates, guardians, princes, warlords and commanders, best read from Book 1 through to the final reckoning. Every book is written for adult readers (18+) and can be read with Kindle+."
    },
    "the-exiled-bonds": {
      title: "The Exiled Bonds Universe · Spicy fated-mates romance · Nova Thalen",
      description: "The Exiled Bonds Universe by Nova Thalen: a complete six-book high-heat fated-mates alien romance of exile and survival. Read with Kindle+.",
      intro: "The Exiled Bonds Universe is Nova Thalen's complete six-book high-heat fated-mates alien romance on a hostile world. Exiled commanders, outcast warlords, rogue kings, broken sovereigns and silent emperors, each couple to a guaranteed happy ending, with no cliffhanger. Every book is written for adult readers (18+) and can be read with Kindle+."
    },
    "the-nocturne-covenant": {
      title: "The Nocturne Covenant · Dark gothic alien romance · Nova Thalen",
      description: "The Nocturne Covenant by Nova Thalen: a 12-book dark gothic alien romance. Books 1 to 3 are live. Each is a new couple. Read with Kindle+.",
      intro: "The Nocturne Covenant is Nova Thalen's Universe 3: a 12-book dark gothic alien romance of ash lords, white inquisitors and bone-eaters. Books 1 to 3 are live on Kindle, each with a new couple and a guaranteed happy ending. Every book is written for adult readers (18+) and can be read with Kindle+."
    }
  }
};

const ABOUT_FAQ = [
  {
    q: "What kind of books does Nova Thalen write?",
    a: "Nova Thalen writes high-heat, very spicy alien romance and sci-fi romance for adult readers (18+). The books feature explicit love scenes, fierce alien heroes, high-stakes off-world adventure, complete bingeable series and guaranteed happily-ever-after endings."
  },
  {
    q: "How spicy are the books, and who are they for?",
    a: "The heat level is high. Every Nova Thalen novel includes explicit, on-the-page love scenes and is written for adult readers aged 18 and over."
  },
  {
    q: "Where should a new reader start, and what is the reading order?",
    a: "Start with Book 1 of a series and read in order. For Starlit Mates Universe, begin with Claimed by The Alien Guardian. For The Exiled Bonds Universe, begin with Bound to the Exile Commander. For The Nocturne Covenant, begin with Claimed by the Ash Lord."
  },
  {
    q: "Where can the books be read?",
    a: "Published Nova Thalen books are available on Amazon UK and Amazon US. Every published book can be read with Kindle+."
  },
  {
    q: "Are the series complete?",
    a: "Starlit Mates Universe is complete at nine books. The Exiled Bonds Universe is complete at six books. The Nocturne Covenant is a 12-book dark gothic alien romance. Books 1 to 3 are live on Kindle."
  },
  {
    q: "What is Stormbound to the Tidewarden?",
    a: "Stormbound to the Tidewarden is Nova Thalen's exclusive standalone newsletter novella: a high-heat, very spicy alien romance of about 100 pages for readers 18+, independent of all three universes, never sold on Amazon, with a guaranteed happy ending. Join the list on the newsletter page to receive it."
  }
];

const TROPES = [
  {
    title: "High-heat explicit spice (18+)",
    text: "Passionate, steamy love scenes written on the page for adult readers."
  },
  {
    title: "Fated mates and soul-deep bonds",
    text: "Recognition, marks and bonds that change the heroine and the alien hero."
  },
  {
    title: "Possessive, protective alien heroes",
    text: "Guardians, warlords, princes, commanders, emperors and dark lords."
  },
  {
    title: "Enemies-to-lovers and forced proximity",
    text: "Captive and claimed dynamics, uneasy alliances and dangerous nearness."
  },
  {
    title: "Off-world rescue and survival",
    text: "Intergalactic stakes, hostile worlds and rescues that change everything."
  },
  {
    title: "Scarred, exiled, morally grey heroes",
    text: "Outcasts and broken sovereigns devoted only to their mate."
  },
  {
    title: "Guaranteed HEA and complete reading orders",
    text: "Every published series finishes, with a clear place to start."
  }
];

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

function itemSlug(item) {
  if (item && typeof item.slug === "string" && /^[a-z0-9-]+$/.test(item.slug)) return item.slug;
  return slugify(item && item.title);
}

function isBoxset(item) {
  return !!(item && item.kind === "boxset");
}

function seriesBoxset(series) {
  return series && series.boxset && isBoxset(series.boxset) ? series.boxset : null;
}

function booksInOrder(series) {
  return (series.books || []).slice().sort(function (a, b) {
    return Number(a.number) - Number(b.number);
  });
}

function liveShopItems(series) {
  const items = booksInOrder(series).slice();
  const boxset = seriesBoxset(series);
  if (boxset) items.push(boxset);
  return items;
}

function siteUrl() {
  const url = String(data.site.url || "").replace(/\/$/, "");
  if (url !== SITE_ORIGIN) throw new Error("site.url must be " + SITE_ORIGIN);
  return SITE_ORIGIN;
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

function attributionShopPattern(kind, asin) {
  if (kind === "uk") return new RegExp("^https://www\\.amazon\\.co\\.uk/dp/" + asin + "\\?maas=maas_adg_");
  if (kind === "us") return new RegExp("^https://www\\.amazon\\.com/dp/" + asin + "\\?maas=maas_adg_");
  return null;
}

function shopHref(book, kind) {
  if (!book) return "";
  const asin = book.asin;
  if (typeof asin !== "string" || !/^[A-Z0-9]{10}$/.test(asin)) return "";
  const href = kind === "uk" ? book.amazon_uk : kind === "us" ? book.amazon_us : "";
  const pattern = attributionShopPattern(kind, asin);
  if (typeof href !== "string" || !pattern || !pattern.test(href)) return "";
  if (!href.includes("maas=maas_adg_")) return "";
  return href;
}

function isLive(book) {
  return !!(book && book.status === "live" && shopHref(book, "uk") && shopHref(book, "us"));
}

function amazonUrlsIn(text) {
  const decoded = String(text || "").replace(/&amp;/g, "&");
  return decoded.match(/https?:\/\/(?:www\.)?amazon\.(?:com|co\.uk)\/[^\s"'<>]*/gi) || [];
}

function isSendToKindle(url) {
  return url === SEND_TO_KINDLE.uk || url === SEND_TO_KINDLE.us;
}

function assertTaggedAmazonUrls(text, rel) {
  amazonUrlsIn(text).forEach(function (url) {
    if (isSendToKindle(url)) return;
    if (!url.includes("maas=maas_adg_")) {
      throw new Error("Untagged Amazon URL in " + rel + ": " + url);
    }
  });
}

const LAUNCH_BADGE = "Launching soon on Amazon UK & Amazon US — Read with Kindle+";
const NOCTURNE_HEAT = "Explicit love scenes, always her choice. For adult readers (18+).";

function hasHeatLine(text) {
  const value = String(text || "");
  return value.includes(HEAT) || value.includes(NOCTURNE_HEAT);
}

function coverAlt(series, book) {
  if (isBoxset(book)) {
    return book.title + " by Nova Thalen, complete series boxset of " + series.name + " cover";
  }
  return book.title + " by Nova Thalen, book " + book.number + " of " + series.name + " cover";
}

function fitMeta(candidates, label) {
  for (let i = 0; i < candidates.length; i += 1) {
    const text = String(candidates[i] || "").replace(/\s+/g, " ").trim();
    if (text.length >= 140 && text.length <= 170) return text;
  }
  const last = String(candidates[candidates.length - 1] || "").replace(/\s+/g, " ").trim();
  throw new Error("Meta description length for " + label + " is " + last.length + ": " + last);
}

function clipMeta(text) {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  if (clean.length <= 170) return clean;
  const cut = clean.slice(0, 167);
  const at = cut.lastIndexOf(" ");
  return (at > 120 ? cut.slice(0, at) : cut).replace(/[.,;:]+$/, "") + "…";
}

function bookMeta(book, series) {
  if (isBoxset(book)) {
    return fitMeta([
      "The Exiled Bonds: Complete Series Boxset (Books 1-6) by Nova Thalen. All six novels in one volume. High-heat spicy alien romance. Read with Kindle+."
    ], book.title);
  }
  const blurb = String(book.blurb || "").replace(/\s+/g, " ").trim();
  const seriesBit = series.name + " book " + book.number + ".";
  const heatTail = " High-heat spicy alien romance. Read with Kindle+.";
  const candidates = [
    blurb + heatTail,
    blurb + " High-heat alien romance, book " + book.number + ". Read with Kindle+.",
    book.title + " by Nova Thalen. High-heat spicy alien romance, " + seriesBit + " Read with Kindle+.",
    book.title + " by Nova Thalen, " + seriesBit + " High-heat spicy alien romance for readers 18+. Read with Kindle+.",
    blurb,
    blurb + " " + seriesBit,
    clipMeta(blurb + heatTail),
    clipMeta(blurb + " High-heat spicy alien romance, " + seriesBit + " Read with Kindle+.")
  ];
  return fitMeta(candidates, book.title);
}

function overviewParagraphs(series) {
  if (typeof series.series_overview === "string" && series.series_overview) return [series.series_overview];
  return Array.isArray(series.series_blurb) ? series.series_blurb.filter(Boolean) : [];
}

const NOTES_MODIFIER = {
  "starlit-mates-universe": "starlit",
  "the-exiled-bonds": "exiled",
  "the-nocturne-covenant": "nocturne"
};

function notesModifier(series) {
  const notes = series && series.contentNotes ? series.contentNotes : {};
  const modifier = notes.modifier || NOTES_MODIFIER[series && series.id];
  if (!/^(starlit|exiled|nocturne)$/.test(modifier || "")) {
    throw new Error("Content notes modifier missing for " + (series && series.id));
  }
  return modifier;
}

function notesLinkTarget(series, key) {
  if (key === "book1") {
    const books = booksInOrder(series);
    const first = books.filter(function (book) { return Number(book.number) === 1; })[0] || books[0];
    return first ? { slug: itemSlug(first), title: first.title } : null;
  }
  if (key === "boxset") {
    const boxset = seriesBoxset(series);
    return boxset ? { slug: itemSlug(boxset), title: "Books 1–6 Complete Series Boxset" } : null;
  }
  return null;
}

function notesPartText(series, part) {
  if (typeof part === "string") return part;
  if (part && part.link) {
    const target = notesLinkTarget(series, part.link);
    if (!target) throw new Error("Content notes link missing " + part.link + " for " + series.id);
    return part.label || target.title;
  }
  return part && part.text ? String(part.text) : "";
}

function notesItemText(series, item) {
  if (Array.isArray(item.parts)) {
    return item.parts.map(function (part) { return notesPartText(series, part); }).join("");
  }
  return String(item.text || "");
}

function contentNotesPlain(series) {
  const notes = series && series.contentNotes;
  if (!notes || !Array.isArray(notes.items)) return "";
  return notes.items.map(function (item) {
    return item.label + ": " + notesItemText(series, item);
  }).join(" ");
}

function renderNotesPart(series, part, prefix) {
  if (typeof part === "string") return esc(part);
  if (part && part.link) {
    const target = notesLinkTarget(series, part.link);
    if (!target) throw new Error("Content notes link missing " + part.link + " for " + series.id);
    const label = esc(part.label || target.title);
    const href = esc((prefix || "") + "books/" + target.slug + "/");
    const linked = "<a href=\"" + href + "\">" + label + "</a>";
    return part.em ? "<em>" + linked + "</em>" : linked;
  }
  const text = esc(part && part.text ? part.text : "");
  return part && part.em ? "<em>" + text + "</em>" : text;
}

function contentNotesHtml(series, prefix, indent) {
  const notes = series && series.contentNotes;
  if (!notes || !Array.isArray(notes.items) || !notes.items.length) return "";
  const pad = indent || "";
  const items = notes.items.map(function (item) {
    const body = Array.isArray(item.parts)
      ? item.parts.map(function (part) { return renderNotesPart(series, part, prefix); }).join("")
      : esc(item.text || "");
    return pad + "    <li><strong>" + esc(item.label) + ":</strong> " + body + "</li>";
  }).join("\n");
  return [
    pad + "<details class=\"nt-notes nt-notes--" + notesModifier(series) + "\">",
    pad + "  <summary>" + esc(notes.summary) + "</summary>",
    pad + "  <div class=\"nt-notes__body\">",
    pad + "    <ul>",
    items,
    pad + "    </ul>",
    pad + "  </div>",
    pad + "</details>"
  ].join("\n");
}

function jsonScript(obj) {
  const json = JSON.stringify(obj, null, 2).replace(/</g, "\\u003c");
  return "  <script type=\"application/ld+json\">\n" + json.replace(/^/gm, "  ") + "\n  </script>";
}

function authorId() {
  return siteUrl() + "/#author";
}

function websiteId() {
  return siteUrl() + "/#website";
}

function seriesId(series) {
  return siteUrl() + "/" + series.path + "/#series";
}

function bookUrl(book) {
  return siteUrl() + "/books/" + itemSlug(book) + "/";
}

function bookId(book) {
  return bookUrl(book) + "#book";
}

function personNode() {
  return {
    "@type": "Person",
    "@id": authorId(),
    name: "Nova Thalen",
    url: siteUrl() + "/",
    image: siteUrl() + "/brand/nova-thalen-portrait.jpg",
    jobTitle: "Author",
    description: "Nova Thalen writes high-heat, very spicy alien romance and sci-fi romance for adult readers (18+). Every published book can be read with Kindle+.",
    sameAs: [
      "https://www.youtube.com/@NovaThalenAuthor",
      "https://www.instagram.com/novathalenauthor/",
      AUTHOR.uk,
      AUTHOR.us
    ],
    knowsAbout: [
      "alien romance",
      "sci-fi romance",
      "fated mates romance",
      "dark gothic alien romance"
    ]
  };
}

function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": websiteId(),
    name: "Nova Thalen",
    url: siteUrl() + "/",
    inLanguage: data.site.language || "en-GB",
    description: COPY.homeDescription,
    publisher: { "@id": authorId() },
    author: { "@id": authorId() }
  };
}

function adultAudience() {
  return {
    "@type": "PeopleAudience",
    suggestedMinAge: 18,
    audienceType: "Adult readers (18+)"
  };
}

function bookNode(series, book) {
  const sameAs = [shopHref(book, "uk"), shopHref(book, "us")].filter(Boolean);
  const entry = {
    "@type": "Book",
    "@id": bookId(book),
    name: book.title,
    author: { "@id": authorId() },
    bookFormat: "https://schema.org/EBook",
    inLanguage: data.site.language || "en-GB",
    position: Number(book.number),
    genre: ["Alien romance", "Science fiction romance", "Romance"],
    description: String(book.blurb || book.tagline || book.title) + " " + HEAT,
    audience: adultAudience(),
    isPartOf: { "@id": seriesId(series) },
    url: bookUrl(book)
  };
  if (isBoxset(book)) delete entry.position;
  if (book.cover) entry.image = siteUrl() + "/" + book.cover;
  if (sameAs.length) entry.sameAs = sameAs;
  return entry;
}

function seriesNode(series, withNotes) {
  const node = {
    "@type": "BookSeries",
    "@id": seriesId(series),
    name: series.name,
    url: siteUrl() + "/" + series.path + "/",
    author: { "@id": authorId() },
    inLanguage: data.site.language || "en-GB",
    description: overviewParagraphs(series)[0] || series.intro || series.name,
    genre: ["Alien romance", "Science fiction romance"],
    audience: adultAudience(),
    hasPart: booksInOrder(series).map(function (book) {
      return { "@id": bookId(book) };
    })
  };
  if (withNotes && series.contentNotes) {
    const plain = contentNotesPlain(series);
    if (plain) node.description = String(node.description || "") + " " + plain;
    node.contentRating = "Adult (18+)";
  }
  return node;
}

function seriesParts(series) {
  const parts = booksInOrder(series).map(function (book) {
    return bookNode(series, book);
  });
  const boxset = seriesBoxset(series);
  if (boxset) parts.push(bookNode(series, boxset));
  return parts;
}

function breadcrumbNode(id, items) {
  return {
    "@type": "BreadcrumbList",
    "@id": id,
    itemListElement: items.map(function (item, index) {
      return {
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: item.item
      };
    })
  };
}

function graphLd(nodes) {
  return {
    "@context": "https://schema.org",
    "@graph": [personNode(), websiteNode()].concat(nodes)
  };
}

function homeLd() {
  const seriesNodes = [];
  data.series.forEach(function (series) {
    seriesNodes.push(seriesNode(series));
    seriesParts(series).forEach(function (part) {
      seriesNodes.push(part);
    });
  });
  return graphLd([
    {
      "@type": "WebPage",
      "@id": siteUrl() + "/#webpage",
      url: siteUrl() + "/",
      name: COPY.homeTitle,
      description: COPY.homeDescription,
      isPartOf: { "@id": websiteId() },
      about: { "@id": authorId() },
      inLanguage: data.site.language || "en-GB"
    },
    {
      "@type": "ItemList",
      "@id": siteUrl() + "/#universes",
      name: "Nova Thalen alien romance universes",
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      numberOfItems: data.series.length,
      itemListElement: data.series.map(function (series, index) {
        return {
          "@type": "ListItem",
          position: index + 1,
          name: series.name,
          url: siteUrl() + "/" + series.path + "/",
          item: { "@id": seriesId(series) }
        };
      })
    }
  ].concat(seriesNodes));
}

function aboutLd() {
  return graphLd([
    {
      "@type": "AboutPage",
      "@id": siteUrl() + "/about.html#webpage",
      url: siteUrl() + "/about.html",
      name: COPY.aboutTitle,
      description: COPY.aboutDescription,
      isPartOf: { "@id": websiteId() },
      about: { "@id": authorId() },
      inLanguage: data.site.language || "en-GB",
      mainEntity: { "@id": siteUrl() + "/about.html#faq" }
    },
    {
      "@type": "FAQPage",
      "@id": siteUrl() + "/about.html#faq",
      url: siteUrl() + "/about.html",
      isPartOf: { "@id": websiteId() },
      mainEntity: ABOUT_FAQ.map(function (item) {
        return {
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a
          }
        };
      })
    },
    breadcrumbNode(siteUrl() + "/about.html#breadcrumb", [
      { name: "Nova Thalen", item: siteUrl() + "/" },
      { name: "About", item: siteUrl() + "/about.html" }
    ])
  ]);
}

function seriesPageLd(series) {
  const url = siteUrl() + "/" + series.path + "/";
  return graphLd([
    {
      "@type": "CollectionPage",
      "@id": url + "#webpage",
      url: url,
      name: COPY.series[series.id].title,
      description: COPY.series[series.id].description,
      isPartOf: { "@id": websiteId() },
      about: { "@id": seriesId(series) },
      inLanguage: data.site.language || "en-GB",
      breadcrumb: { "@id": url + "#breadcrumb" }
    },
    seriesNode(series, true)
  ].concat(seriesParts(series)).concat([
    breadcrumbNode(url + "#breadcrumb", [
      { name: "Nova Thalen", item: siteUrl() + "/" },
      { name: series.name, item: url }
    ])
  ]));
}

function bookPageLd(series, book) {
  const url = bookUrl(book);
  return graphLd([
    bookNode(series, book),
    seriesNode(series),
    breadcrumbNode(url + "#breadcrumb", [
      { name: "Nova Thalen", item: siteUrl() + "/" },
      { name: series.name, item: siteUrl() + "/" + series.path + "/" },
      { name: book.title, item: url }
    ])
  ]);
}

function coverImg(series, book, prefix, lazy) {
  const lazyAttr = lazy ? " loading=\"lazy\"" : "";
  return "<img src=\"" + esc(prefix + book.cover) + "\" width=\"" + Number(book.cover_width) + "\" height=\"" + Number(book.cover_height) + "\" alt=\"" + esc(coverAlt(series, book)) + "\"" + lazyAttr + " decoding=\"async\">";
}

function storeAria(book, label) {
  return "Read " + book.title + " on " + label + " (Kindle+)";
}

function storeButton(book, kind, label, className) {
  const href = shopHref(book, kind);
  return "<a class=\"" + className + "\" href=\"" + esc(href) + "\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"" + esc(storeAria(book, label)) + "\">" + esc(label) + "</a>";
}

function storeLinks(book) {
  if (!isLive(book)) {
    const badge = book && book.status === "launching" ? LAUNCH_BADGE : "Coming soon on Kindle";
    return [
      "<div class=\"launch-note\">",
      "<p class=\"soon-badge\">" + esc(badge) + "</p>",
      "<p class=\"card-links\"><a class=\"text-link\" href=\"#newsletter\">Join the newsletter</a></p>",
      "<div class=\"store-links\">",
      "<a class=\"store-link\" href=\"" + esc(AUTHOR.uk) + "\" target=\"_blank\" rel=\"noopener\">Amazon UK author page</a>",
      "<a class=\"store-link\" href=\"" + esc(AUTHOR.us) + "\" target=\"_blank\" rel=\"noopener\">Amazon US author page</a>",
      "</div>",
      "</div>"
    ].join("");
  }
  return "<div class=\"store-links\">" + storeButton(book, "uk", "Amazon UK", "store-link") + storeButton(book, "us", "Amazon US", "store-link") + "</div>";
}

function cardStoreLinks(book) {
  if (!isLive(book)) return "";
  return [
    "<p class=\"book-card-kindle\">Read with Kindle+</p>",
    "<div class=\"book-card-actions\">" + storeButton(book, "uk", "Amazon UK", "book-card-store") + storeButton(book, "us", "Amazon US", "book-card-store") + "</div>"
  ].join("\n              ");
}

function navLabel(series) {
  if (series.path === "starlit-mates") return "Starlit Mates";
  if (series.path === "exiled-bonds") return "The Exiled Bonds";
  return series.name;
}

function brandLink(prefix) {
  return "<a class=\"brand\" href=\"" + esc(prefix + "index.html") + "\"><img class=\"brand-avatar\" src=\"" + esc(prefix + "brand/nova-thalen-avatar.jpg") + "\" width=\"36\" height=\"36\" alt=\"\" aria-hidden=\"true\"> Nova Thalen</a>";
}

function nav(prefix, currentPath, currentPage) {
  const links = data.series.map(function (series) {
    const current = series.path === currentPath ? " aria-current=\"page\"" : "";
    return "        <a href=\"" + esc(prefix + series.path + "/") + "\"" + current + ">" + esc(navLabel(series)) + "</a>";
  });
  links.push("        <a href=\"" + esc(prefix + "videos/") + "\"" + (currentPage === "videos" ? " aria-current=\"page\"" : "") + ">Videos</a>");
  links.push("        <a href=\"" + esc(prefix + "about.html") + "\"" + (currentPage === "about" ? " aria-current=\"page\"" : "") + ">About</a>");
  links.push("        <a href=\"" + esc(prefix + "newsletter/") + "\"" + (currentPage === "newsletter" ? " aria-current=\"page\"" : "") + ">Newsletter</a>");
  return links.join("\n");
}

const STORMBOUND_COVER = "covers/stormbound-tidewarden.jpg";
const STORMBOUND_ALT = "Stormbound to the Tidewarden by Nova Thalen, exclusive standalone alien romance novella cover";

function kitForm() {
  return [
    "      <script src=\"https://f.convertkit.com/ckjs/ck.5.js\"></script>",
    "      <form action=\"https://app.kit.com/forms/10325725/subscriptions\" class=\"seva-form formkit-form\" method=\"post\" data-sv-form=\"10325725\" data-uid=\"7e925cb4a5\" data-format=\"inline\" data-version=\"5\" min-width=\"400 500 600 700 800\">",
    "        <div data-style=\"clean\">",
    "          <ul class=\"formkit-alert formkit-alert-error\" data-element=\"errors\" data-group=\"alert\"></ul>",
    "          <div data-element=\"fields\" data-stacked=\"false\" class=\"seva-fields formkit-fields\">",
    "            <div class=\"formkit-field\"><input class=\"formkit-input\" name=\"email_address\" aria-label=\"Email Address\" placeholder=\"Email Address\" required type=\"email\"></div>",
    "            <button data-element=\"submit\" class=\"formkit-submit\"><span>Get the FREE novella</span></button>",
    "          </div>",
    "        </div>",
    "      </form>"
  ].join("\n");
}

function stormboundCover(prefix) {
  return "<img class=\"newsletter-cover\" src=\"" + esc(prefix + STORMBOUND_COVER) + "\" width=\"800\" height=\"1280\" alt=\"" + esc(STORMBOUND_ALT) + "\" loading=\"lazy\" decoding=\"async\">";
}

function newsletter(prefix) {
  return [
    "    <aside class=\"newsletter newsletter-compact\" id=\"newsletter\" aria-labelledby=\"newsletter-heading\">",
    "      " + stormboundCover(prefix),
    "      <h2 id=\"newsletter-heading\">Stormbound to the Tidewarden</h2>",
    "      <p>Claim <em>Stormbound to the Tidewarden</em>, Nova Thalen's free exclusive ~100-page high-heat, very spicy standalone alien romance novella. Completely independent of all three universes, never sold on Amazon, delivered straight to your inbox, 18+ with a guaranteed happy ending, plus release updates across Starlit Mates, The Exiled Bonds and The Nocturne Covenant.</p>",
    "      <p class=\"offer-link\"><a href=\"" + esc(prefix + "newsletter/") + "\">Read the full Stormbound to the Tidewarden offer</a></p>",
    kitForm(),
    "      <p class=\"consent\">Your address is never sold, and you can unsubscribe any time with one click. Read the <a href=\"" + esc(prefix + "privacy.html") + "\">privacy page</a>.</p>",
    "    </aside>"
  ].join("\n");
}

const NOVELLA_NUDGE_HEADING = "Want a FREE high-heat alien romance novella?";
const NOVELLA_NUDGE_COPY = "Join Nova Thalen’s newsletter and get <em>Stormbound to the Tidewarden</em>—a steamy, storm-locked forced-proximity standalone starring a fierce aquatic alien guardian—sent straight to your inbox.";
const NOVELLA_CTA = "Get the FREE novella";

function novellaNudge() {
  return [
    "    <section class=\"novella-nudge\" aria-labelledby=\"novella-nudge-heading\">",
    "      <h2 id=\"novella-nudge-heading\">" + NOVELLA_NUDGE_HEADING + "</h2>",
    "      <p>" + NOVELLA_NUDGE_COPY + "</p>",
    "      <a class=\"novella-nudge-cta\" href=\"#newsletter\">" + NOVELLA_CTA + "</a>",
    "    </section>"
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
    "  <link rel=\"describedby\" href=\"" + esc(prefix + "llms.txt") + "\">",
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
    "    " + brandLink(prefix),
    "    <button class=\"nav-toggle\" type=\"button\" aria-expanded=\"false\" aria-controls=\"site-nav\">Menu</button>",
    "    <nav id=\"site-nav\" class=\"nav-panel\" aria-label=\"Primary\">",
    nav(prefix, opts.currentPath, opts.currentPage),
    "    </nav>",
    "  </div>",
    "</header>",
    "<main id=\"content\" tabindex=\"-1\">",
    opts.main,
    "</main>",
    footer(prefix),
    "<script src=\"" + esc(prefix + "js/site.js") + "\"></script>",
    "<script src=\"" + esc(prefix + "js/push.js") + "\"></script>",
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
    links.push("      <a class=\"book-nav-prev\" href=\"../" + esc(itemSlug(prev)) + "/\"><span class=\"book-nav-kicker\">Previous book</span> " + esc(prev.title) + "</a>");
  }
  if (next) {
    links.push("      <a class=\"book-nav-next\" href=\"../" + esc(itemSlug(next)) + "/\"><span class=\"book-nav-kicker\">Next book</span> " + esc(next.title) + "</a>");
  }
  if (!links.length) return "";
  return "    <nav class=\"book-nav\" aria-label=\"Reading order\">\n" + links.join("\n") + "\n    </nav>";
}

function boxsetPager(series, books) {
  const first = books[0];
  const links = [];
  if (first) {
    links.push("      <a class=\"book-nav-prev\" href=\"../" + esc(itemSlug(first)) + "/\"><span class=\"book-nav-kicker\">Start here</span> Book 1: " + esc(first.title) + "</a>");
  }
  links.push("      <a class=\"book-nav-next\" href=\"../../" + esc(series.path) + "/\"><span class=\"book-nav-kicker\">Series</span> " + esc(series.name) + "</a>");
  return "    <nav class=\"book-nav\" aria-label=\"Reading order\">\n" + links.join("\n") + "\n    </nav>";
}

function boxsetFeature(series, boxset, prefix, headingTag) {
  const href = prefix + "books/" + itemSlug(boxset) + "/";
  const heading = headingTag || "h2";
  const heat = "High-heat alien romance with explicit, on-the-page love scenes for adult readers (18+). Every couple reaches a guaranteed happy ending.";
  return [
    "    <section class=\"boxset-feature\" aria-labelledby=\"boxset-heading\">",
    "      <article class=\"book boxset-banner\">",
    "        <div class=\"book-cover\"><a href=\"" + esc(href) + "\">" + coverImg(series, boxset, prefix, false) + "</a></div>",
    "        <div class=\"book-copy\">",
    "          <p class=\"book-kicker\">Complete Series Boxset · Books 1 to 6</p>",
    "          <" + heading + " id=\"boxset-heading\"><a href=\"" + esc(href) + "\">" + esc(boxset.title) + "</a></" + heading + ">",
    boxset.tagline ? "          <p class=\"book-tagline\">" + esc(boxset.tagline) + "</p>" : "",
    boxset.blurb ? "          <p class=\"blurb\">" + esc(boxset.blurb) + "</p>" : "",
    "          <p class=\"boxset-heat\">" + esc(heat) + "</p>",
    series.cta ? "          <p class=\"cta-badge\">" + esc(series.cta) + "</p>" : "",
    "          " + storeLinks(boxset),
    "        </div>",
    "      </article>",
    "    </section>"
  ].filter(function (line) { return line !== ""; }).join("\n");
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
  const boxset = isBoxset(book);
  const kicker = boxset
    ? esc(series.name) + " · Complete Series Boxset · Books 1 to 6"
    : esc(series.name) + " · Book " + Number(book.number) + " of " + Number(planned);
  const cite = boxset
    ? esc(book.title) + " is a high-heat spicy alien romance boxset by Nova Thalen, collecting Books 1 to 6 of " + (/^The\s/.test(series.name) ? esc(series.name) : "the " + esc(series.name)) + " in one volume, written for adult readers (18+). Every published book can be read with Kindle+."
    : esc(book.title) + " is a " + (series.id === "the-nocturne-covenant" ? "dark gothic alien romance" : "high-heat spicy alien romance") + " by Nova Thalen, Book " + Number(book.number) + " of " + Number(planned) + " in " + (/^The\s/.test(series.name) ? esc(series.name) : "the " + esc(series.name)) + ", written for adult readers (18+). Every published book can be read with Kindle+.";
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
    "        <p class=\"book-kicker\">" + kicker + "</p>",
    "        <h1>" + esc(book.title) + "</h1>",
    "        <p class=\"book-cite\">" + cite + "</p>",
    who.trimEnd(),
    tagline.trimEnd(),
    "        <div class=\"description\">",
    paragraphs,
    "        </div>",
    cta.trimEnd(),
    "        " + storeLinks(book),
    "      </div>",
    "    </article>",
    novellaNudge(),
    boxset ? boxsetPager(series, books) : pager(books, index),
    newsletter(prefix),
    "  </div>"
  ].filter(function (line) { return line !== ""; }).join("\n");
}

function seriesBook(series, book, books, index) {
  const prefix = prefixFor(1);
  const planned = series.book_count_planned || books.length;
  const href = "../books/" + itemSlug(book) + "/";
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
  const boxset = seriesBoxset(series);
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
    contentNotesHtml(series, prefix, "      "),
    note.trimEnd(),
    "      <p class=\"author-links\">Nova Thalen on <a href=\"" + esc(AUTHOR.uk) + "\" target=\"_blank\" rel=\"noopener\">Amazon UK</a> and <a href=\"" + esc(AUTHOR.us) + "\" target=\"_blank\" rel=\"noopener\">Amazon US</a>.</p>",
    "    </header>",
    boxset ? boxsetFeature(series, boxset, prefix, "h2") : "",
    "    <section class=\"books\" aria-label=\"Books in reading order\">",
    booksHtml,
    "    </section>",
    "    <p class=\"more\"><a class=\"text-link\" href=\"" + esc(prefix + "videos/#" + (series.path || series.id)) + "\">Watch the clips</a></p>",
    newsletter(prefix),
    "  </div>"
  ].filter(function (line) { return line !== ""; }).join("\n");
}

function aboutMain() {
  const starlit = data.series.filter(function (series) { return series.id === "starlit-mates-universe"; })[0];
  const exiled = data.series.filter(function (series) { return series.id === "the-exiled-bonds"; })[0];
  const nocturne = data.series.filter(function (series) { return series.id === "the-nocturne-covenant"; })[0];
  const starlitFirst = booksInOrder(starlit)[0];
  const exiledFirst = booksInOrder(exiled)[0];
  const nocturneFirst = booksInOrder(nocturne)[0];
  const tropes = TROPES.map(function (trope) {
    return [
      "        <li class=\"trope-card\">",
      "          <h3>" + esc(trope.title) + "</h3>",
      "          <p>" + esc(trope.text) + "</p>",
      "        </li>"
    ].join("\n");
  }).join("\n");
  const faq = ABOUT_FAQ.map(function (item) {
    return [
      "        <div class=\"faq-item\">",
      "          <h3>" + esc(item.q) + "</h3>",
      "          <p>" + esc(item.a) + "</p>",
      "        </div>"
    ].join("\n");
  }).join("\n");
  return [
    "  <div class=\"wrap about-page\">",
    "    <header class=\"about-hero\">",
    "      <p class=\"kicker\">Author and reader guide</p>",
    "      <h1>About Nova Thalen</h1>",
    "      <p class=\"reading-line\" data-reading-line>" + esc(data.site.reading_line) + "</p>",
    "      <p class=\"lede\">Nova Thalen writes high-heat, very spicy alien romance and sci-fi romance for adult readers (18+). The books feature explicit love scenes, fierce alien heroes, high-stakes off-world adventure, complete bingeable series and a guaranteed happily-ever-after.</p>",
    "    </header>",
    "    <section class=\"about-section\" aria-labelledby=\"overview-heading\">",
    "      <h2 id=\"overview-heading\">Author and genre overview</h2>",
    "      <p>Nova Thalen is the author of high-heat alien romance. Each novel is written for adult readers aged 18 and over, with passionate, explicit love scenes on the page. The heroes are alien guardians, warlords, princes, commanders, emperors and dark lords. The stories move through rescue, survival and intergalactic stakes, then close on a guaranteed happily-ever-after.</p>",
    "      <p>Two universes are complete and listed in reading order on this site: the nine-book Starlit Mates Universe and the six-book The Exiled Bonds Universe. The Nocturne Covenant is Universe 3, a 12-book dark gothic alien romance. Books 1 to 3 are live on Kindle. Published books are available on Amazon UK and Amazon US, and every published book can be read with Kindle+.</p>",
    "      <p class=\"author-links\">Nova Thalen on <a href=\"" + esc(AUTHOR.uk) + "\" target=\"_blank\" rel=\"noopener\">Amazon UK</a> and <a href=\"" + esc(AUTHOR.us) + "\" target=\"_blank\" rel=\"noopener\">Amazon US</a>.</p>",
    "    </section>",
    "    <section class=\"about-section\" aria-labelledby=\"tropes-heading\">",
    "      <h2 id=\"tropes-heading\">Signature tropes and heat level</h2>",
    "      <p>Readers come to Nova Thalen for high-heat spice, fated bonds and possessive alien heroes who choose one mate.</p>",
    "      <ul class=\"trope-grid\">",
    tropes,
    "      </ul>",
    "    </section>",
    "    <section class=\"about-section\" aria-labelledby=\"universes-heading\">",
    "      <h2 id=\"universes-heading\">The three universes: where to start</h2>",
    "      <p>Each universe stands alone. Start with Book 1 of a series and read in order.</p>",
    "      <article class=\"universe-card universe-starlit\">",
    "        <p class=\"universe-kicker\">Universe 1 · 9 books · complete</p>",
    "        <h3>Starlit Mates Universe</h3>",
    "        <p>Cosmic fated-mates alien romance across distant stars. Human women taken from Earth meet alien guardians, princes, warlords and commanders. Start with Book 1, <a href=\"books/" + esc(itemSlug(starlitFirst)) + "/\">" + esc(starlitFirst.title) + "</a>, and read in order.</p>",
    "        <p><img src=\"" + esc(starlitFirst.cover) + "\" width=\"" + Number(starlitFirst.cover_width) + "\" height=\"" + Number(starlitFirst.cover_height) + "\" alt=\"" + esc(coverAlt(starlit, starlitFirst)) + "\" loading=\"lazy\" decoding=\"async\"></p>",
    "        <p class=\"card-links\"><a class=\"text-link\" href=\"starlit-mates/\">Open Starlit Mates Universe</a><a class=\"text-link\" href=\"books/" + esc(itemSlug(starlitFirst)) + "/\">Start here: Book 1</a></p>",
    "      </article>",
    "      <article class=\"universe-card universe-exiled\">",
    "        <p class=\"universe-kicker\">Universe 2 · 6 books · complete</p>",
    "        <h3>The Exiled Bonds Universe</h3>",
    "        <p>Darker, grittier alien romance following exiled commanders, outcast warlords, rogue kings, broken sovereigns and silent emperors. A gold bond mark wakes on each heroine's wrist. Start with Book 1, <a href=\"books/" + esc(itemSlug(exiledFirst)) + "/\">" + esc(exiledFirst.title) + "</a>, and read in order. The Complete Series Boxset collects Books 1 to 6 in one volume.</p>",
    "        <p><img src=\"" + esc(exiledFirst.cover) + "\" width=\"" + Number(exiledFirst.cover_width) + "\" height=\"" + Number(exiledFirst.cover_height) + "\" alt=\"" + esc(coverAlt(exiled, exiledFirst)) + "\" loading=\"lazy\" decoding=\"async\"></p>",
    "        <p class=\"card-links\"><a class=\"text-link\" href=\"exiled-bonds/\">Open The Exiled Bonds Universe</a><a class=\"text-link\" href=\"books/" + esc(itemSlug(exiledFirst)) + "/\">Start here: Book 1</a><a class=\"text-link\" href=\"books/the-exiled-bonds-complete-series-boxset/\">Complete Series Boxset</a></p>",
    "      </article>",
    "      <article class=\"universe-card universe-nocturne\">",
    "        <p class=\"universe-kicker\">Universe 3 · 12 books · Books 1–3 live</p>",
    "        <h3>The Nocturne Covenant</h3>",
    "        <p>Dark gothic alien romance of ash lords, white inquisitors and bone-eaters. Each book follows a new couple. Start with Book 1, <a href=\"books/" + esc(itemSlug(nocturneFirst)) + "/\">" + esc(nocturneFirst.title) + "</a>, then continue with <a href=\"books/bound-to-the-white-inquisitor/\">Bound to the White Inquisitor</a> and <a href=\"books/oath-of-the-bone-eater/\">Oath of the Bone-Eater</a>. Books 1 to 3 are live on Kindle and Kindle+.</p>",
    "        <p><img src=\"" + esc(nocturneFirst.cover) + "\" width=\"" + Number(nocturneFirst.cover_width) + "\" height=\"" + Number(nocturneFirst.cover_height) + "\" alt=\"" + esc(coverAlt(nocturne, nocturneFirst)) + "\" loading=\"lazy\" decoding=\"async\"></p>",
    "        <p class=\"card-links\"><a class=\"text-link\" href=\"nocturne-covenant/\">Open The Nocturne Covenant</a><a class=\"text-link\" href=\"books/" + esc(itemSlug(nocturneFirst)) + "/\">Start here: Book 1</a></p>",
    "      </article>",
    "    </section>",
    "    <section class=\"about-section about-faq\" aria-labelledby=\"faq-heading\">",
    "      <h2 id=\"faq-heading\">Reader FAQ</h2>",
    faq,
    "    </section>",
    newsletter(""),
    "  </div>"
  ].join("\n");
}

function homeCard(series, state) {
  const books = booksInOrder(series);
  const items = books.map(function (book) {
    const eager = state.eagerLeft > 0;
    if (eager) state.eagerLeft -= 1;
    const href = "books/" + itemSlug(book) + "/";
    const tagline = book.tagline ? "<span class=\"book-card-tagline\">" + esc(book.tagline) + "</span>" : "";
    const stores = cardStoreLinks(book);
    return [
      "          <li>",
      "            <article class=\"book-card\">",
      "              <a class=\"book-card-link\" href=\"" + esc(href) + "\">",
      "                " + coverImg(series, book, "", !eager),
      "                <span class=\"book-card-title\">" + esc(book.title) + "</span>",
      "                " + tagline,
      "              </a>",
      stores ? "              " + stores : "",
      "            </article>",
      "          </li>"
    ].filter(function (line) { return line.trim() !== ""; }).join("\n");
  }).join("\n");
  const first = books.filter(function (book) { return Number(book.number) === 1; })[0] || books[0];
  const start = first ? "<a class=\"text-link\" href=\"books/" + esc(itemSlug(first)) + "/\">Start here: Book 1</a>" : "";
  const blurbs = overviewParagraphs(series).map(function (paragraph) {
    return "        <p>" + esc(paragraph) + "</p>";
  }).join("\n");
  const boxset = seriesBoxset(series);
  return [
    "        <article class=\"series-card\" style=\"--accent:" + accentOf(series) + "\" data-series-id=\"" + esc(series.id) + "\">",
    "          <p class=\"status-label\">" + esc(series.status_label || "") + "</p>",
    "          <h2><a href=\"" + esc(series.path + "/") + "\">" + esc(series.name) + "</a></h2>",
    series.intro ? "          <p class=\"intro\">" + esc(series.intro) + "</p>" : "",
    "          <div class=\"series-blurb\">",
    blurbs,
    "          </div>",
    contentNotesHtml(series, "", "          "),
    series.reading_note ? "          <p class=\"reading-note\">" + esc(series.reading_note) + "</p>" : "",
    series.cta ? "          <p class=\"cta-badge\">" + esc(series.cta) + "</p>" : "",
    boxset ? boxsetFeature(series, boxset, "", "h3") : "",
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
    // Unlisted subscriber download. Handwritten, so a rebuild must not delete or overwrite it.
    if (name === "gift") return;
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
      paths.push("/books/" + itemSlug(book) + "/");
    });
    const boxset = seriesBoxset(series);
    if (boxset) paths.push("/books/" + itemSlug(boxset) + "/");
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

function walkServedText(dir, out) {
  fs.readdirSync(dir).forEach(function (name) {
    if (name === ".git" || name === "node_modules") return;
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walkServedText(full, out);
    else if (/\.(html|xml|txt)$/i.test(name)) out.push(full);
  });
  return out;
}

function assertCanonicalOrigin() {
  ["robots.txt", "sitemap.xml", "llms.txt"].forEach(function (name) {
    if (!fs.existsSync(path.join(root, name))) throw new Error(name + " missing");
  });
  walkServedText(root, []).forEach(function (file) {
    const text = fs.readFileSync(file, "utf8");
    const rel = path.relative(root, file);
    if (text.includes(LEGACY_ORIGIN_HOST)) {
      throw new Error("Legacy Pages origin in " + rel);
    }
  });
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

function isGiftPage(rel) {
  return rel === path.join("gift", "stormbound-to-the-tidewarden", "index.html");
}

function pushScriptSrc(rel) {
  const depth = rel.split(/[\\/]/).length - 1;
  return (depth > 0 ? "../".repeat(depth) : "") + "js/push.js";
}

function ensurePushScript() {
  walkHtml(root, []).forEach(function (file) {
    const rel = path.relative(root, file);
    if (isGiftPage(rel)) return;
    let html = fs.readFileSync(file, "utf8");
    const src = pushScriptSrc(rel);
    if (html.includes('src="' + src + '"')) return;
    const siteTag = html.match(/<script src="(?:\.\.\/)*js\/site\.js"><\/script>/);
    if (!siteTag) throw new Error("site.js missing while adding push.js in " + rel);
    html = html.replace(siteTag[0], siteTag[0] + "\n<script src=\"" + src + "\"></script>");
    fs.writeFileSync(file, html.endsWith("\n") ? html : html + "\n");
  });
}

function newsletterBlocks(html) {
  return html.match(/<(?:aside|section)\b[^>]*(?:id="newsletter"|class="[^"]*newsletter[^"]*")[^>]*>[\s\S]*?<\/(?:aside|section)>/gi) || [];
}

function novellaNudgeBlocks(html) {
  return html.match(/<section\b[^>]*class="[^"]*novella-nudge[^"]*"[^>]*>[\s\S]*?<\/section>/gi) || [];
}

function isHomeOfferPage(rel) {
  return rel === "index.html"
    || rel === path.join("tiktok", "index.html")
    || rel === path.join("instagram", "index.html")
    || rel === path.join("pinterest", "index.html")
    || rel === path.join("youtube", "index.html");
}

function stormboundCoverSrc(rel) {
  const depth = rel.split(/[\\/]/).length - 1;
  return (depth > 0 ? "../".repeat(depth) : "") + STORMBOUND_COVER;
}

function assertSignupCover(html, rel) {
  const newsletterPage = path.join("newsletter", "index.html");
  const giftPage = path.join("gift", "stormbound-to-the-tidewarden", "index.html");
  if (rel === newsletterPage || rel === giftPage) return;
  const blocks = newsletterBlocks(html);
  if (!blocks.length) return;
  const src = stormboundCoverSrc(rel);
  blocks.forEach(function (block) {
    if (!block.includes('src="' + src + '"')) throw new Error("Stormbound cover missing from signup block in " + rel);
    if (!block.includes('width="800"') || !block.includes('height="1280"')) throw new Error("Stormbound cover size missing in " + rel);
    if (!block.includes(STORMBOUND_ALT)) throw new Error("Stormbound cover alt missing in " + rel);
    if (!block.includes('decoding="async"')) throw new Error("Stormbound cover loading attributes missing in " + rel);
    if (!isHomeOfferPage(rel) && !block.includes('loading="lazy"')) throw new Error("Stormbound cover loading attributes missing in " + rel);
  });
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
  const giftPage = path.join("gift", "stormbound-to-the-tidewarden", "index.html");
  const freeRe = new RegExp("\\b" + "fr" + "ee" + "\\b", "gi");
  if (rel === newsletterPage || rel === giftPage) {
    if (!/Stormbound to the Tidewarden/.test(html)) throw new Error("Stormbound offer missing in " + rel);
    return;
  }

  const blocks = newsletterBlocks(html).concat(novellaNudgeBlocks(html));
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

function assertNoNestedAnchors(html, rel) {
  const tags = html.match(/<\/?a\b[^>]*>/gi) || [];
  let depth = 0;
  tags.forEach(function (tag) {
    if (/^<\/a/i.test(tag)) {
      depth = Math.max(0, depth - 1);
      return;
    }
    if (/\/>$/.test(tag)) return;
    if (depth > 0) throw new Error("Nested anchor in " + rel);
    depth += 1;
  });
}

function notesBlocks(html) {
  return html.match(/<details class="nt-notes[^"]*"[\s\S]*?<\/details>/g) || [];
}

function seriesCardHtml(html, seriesId) {
  const marker = "data-series-id=\"" + seriesId + "\"";
  const start = html.indexOf(marker);
  if (start < 0) return "";
  const from = html.lastIndexOf("<article", start);
  const next = html.indexOf("<article class=\"series-card\"", start + marker.length);
  return html.slice(from < 0 ? start : from, next < 0 ? html.length : next);
}

function assertNotesBlock(html, series, rel) {
  const blocks = notesBlocks(html);
  if (blocks.length !== 1) throw new Error("Expected one nt-notes block in " + rel + ", found " + blocks.length);
  const modifier = notesModifier(series);
  if (!blocks[0].includes("nt-notes--" + modifier)) {
    throw new Error("nt-notes modifier missing in " + rel);
  }
  if (!blocks[0].includes("18+")) throw new Error("nt-notes missing 18+ in " + rel);
  if (!blocks[0].includes(esc(series.contentNotes.summary))) {
    throw new Error("nt-notes summary missing in " + rel);
  }
  if (/<details[\s\S]*<details/i.test(blocks[0])) throw new Error("Nested details in " + rel);
  if (/<p\b[^>]*>[\s\S]*<ul\b/i.test(blocks[0])) throw new Error("ul nested in p in " + rel);
}

function assertContentNotes() {
  const homeHtml = fs.readFileSync(path.join(root, "index.html"), "utf8");
  data.series.forEach(function (series) {
    const card = seriesCardHtml(homeHtml, series.id);
    if (!card) throw new Error("Home series card missing " + series.id);
    assertNotesBlock(card, series, "index.html " + series.id);
    const seriesHtml = fs.readFileSync(path.join(root, series.path, "index.html"), "utf8");
    assertNotesBlock(seriesHtml, series, series.path + "/index.html");
    if (!seriesHtml.includes("\"contentRating\": \"Adult (18+)\"")) {
      throw new Error("Series JSON-LD contentRating missing " + series.path);
    }
    const plain = contentNotesPlain(series);
    if (!seriesHtml.includes(plain.replace(/</g, "\\u003c"))) {
      throw new Error("Series JSON-LD content notes missing " + series.path);
    }
    booksInOrder(series).forEach(function (book) {
      const html = fs.readFileSync(path.join(root, "books", itemSlug(book), "index.html"), "utf8");
      if (html.includes("nt-notes")) throw new Error("nt-notes must not appear on book page " + book.title);
    });
    const boxset = seriesBoxset(series);
    if (boxset) {
      const html = fs.readFileSync(path.join(root, "books", itemSlug(boxset), "index.html"), "utf8");
      if (html.includes("nt-notes")) throw new Error("nt-notes must not appear on boxset page");
    }
  });
  const llms = fs.readFileSync(path.join(root, "llms.txt"), "utf8");
  data.series.forEach(function (series) {
    series.contentNotes.items.forEach(function (item) {
      const line = item.label + ": " + notesItemText(series, item);
      if (!llms.includes(line) && !llms.includes(item.label + ":")) {
        throw new Error("llms.txt missing content notes for " + series.name);
      }
    });
  });
}

function assertSite() {
  const files = walkHtml(root, []);
  files.forEach(function (file) {
    const html = fs.readFileSync(file, "utf8");
    const rel = path.relative(root, file);
    assertNoNestedAnchors(html, rel);
    if (html.split(GOOGLE).length - 1 !== 1) throw new Error("Google tag count in " + rel);
    if (html.split(PINTEREST).length - 1 !== 1) throw new Error("Pinterest tag count in " + rel);
    assertSignupCover(html, rel);
    // "free" is allowed only for the Stormbound to the Tidewarden newsletter offer and the unlisted subscriber gift page.
    assertOfferWording(html, rel);
    if (rel !== path.join("gift", "stormbound-to-the-tidewarden", "index.html") && /(?:href|src)="[^"]*gift\/stormbound-to-the-tidewarden/.test(html)) {
      throw new Error("Unlisted gift page linked in " + rel);
    }
    const blocked = new RegExp(["Ja", "son"].join("") + "|" + ["Byr", "nes"].join(""), "i");
    if (blocked.test(html)) throw new Error("Forbidden name in " + rel);
    if (/£|\$\s?\d|\bprice\b/i.test(html)) throw new Error("Price string in " + rel);
    if (html.includes("bound-to-the-exile-commander.pdf")) throw new Error("Unlisted PDF linked in " + rel);
    if (/(?:href|src)="\/(?!\/)/.test(html)) throw new Error("Root-absolute path in " + rel);
    const brand = html.match(/<a class="brand"[^>]*>[\s\S]*?<\/a>/);
    if (!brand) throw new Error("Brand link missing in " + rel);
    if (!/<img class="brand-avatar"[^>]*>\s*Nova Thalen/.test(brand[0])) {
      throw new Error("Portrait missing before Nova Thalen in " + rel);
    }
    if (!/src="(?:\.\.\/)*brand\/nova-thalen-avatar\.jpg"/.test(brand[0])) {
      throw new Error("Avatar path missing in " + rel);
    }
    const navBlock = html.match(/<nav id="site-nav"[^>]*>[\s\S]*?<\/nav>/);
    if (!navBlock) throw new Error("Primary nav missing in " + rel);
    if (!/href="(?:\.\.\/)*nocturne-covenant\/"/.test(navBlock[0])) {
      throw new Error("Nocturne Covenant nav link missing in " + rel);
    }
    if (!html.includes("\"image\": \"" + siteUrl() + "/brand/nova-thalen-portrait.jpg\"")) {
      throw new Error("Person portrait missing in JSON-LD for " + rel);
    }
    assertTaggedAmazonUrls(html, rel);
    if (!html.includes(AUTHOR.uk) && !html.includes(esc(AUTHOR.uk))) {
      throw new Error("Amazon UK author Attribution URL missing in " + rel);
    }
    if (!html.includes(AUTHOR.us) && !html.includes(esc(AUTHOR.us))) {
      throw new Error("Amazon US author Attribution URL missing in " + rel);
    }
    const jsonBlocks = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g) || [];
    jsonBlocks.forEach(function (block) {
      JSON.parse(block.replace(/<\/?script[^>]*>/g, ""));
    });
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
      if (!hasHeatLine(description)) throw new Error("Heat line missing in catalogue for " + book.title);
      const file = path.join(root, "books", itemSlug(book), "index.html");
      const html = fs.readFileSync(file, "utf8");
      bookFiles.push(file);
      if (!html.includes("<h1>" + esc(book.title) + "</h1>")) throw new Error("h1 missing " + book.title);
      (book.description || []).forEach(function (paragraph) {
        if (!html.includes(esc(paragraph))) throw new Error("Description drifted for " + book.title);
      });
      if (book.tagline && !html.includes(esc(book.tagline))) throw new Error("Tagline missing " + book.title);
      if (!hasHeatLine(html)) throw new Error("Heat line missing on page " + book.title);
      if (!isLive(book) && !html.includes(esc(LAUNCH_BADGE))) throw new Error("Launch badge missing " + book.title);
      if (!isLive(book) && !html.includes("href=\"#newsletter\"")) throw new Error("Newsletter launch link missing " + book.title);
      ["uk", "us"].forEach(function (kind) {
        const href = shopHref(book, kind);
        const catalogueHref = kind === "uk" ? book.amazon_uk : book.amazon_us;
        if (isLive(book)) {
          if (!href || href !== catalogueHref) throw new Error("Catalogue Attribution URL mismatch " + book.title + " " + kind);
          if (!href.includes(book.asin)) throw new Error("Shop URL ASIN mismatch " + book.title + " " + kind);
          if (!html.includes("href=\"" + esc(href) + "\"")) throw new Error("Shop button missing " + book.title + " " + kind);
          if (!html.includes(href)) throw new Error("JSON-LD shop link missing " + book.title + " " + kind);
          if (!seriesHtml.includes("href=\"" + esc(href) + "\"")) throw new Error("Series shop button missing " + book.title + " " + kind);
          if (!seriesHtml.includes(href)) throw new Error("Series JSON-LD shop link missing " + book.title + " " + kind);
        } else if (href || catalogueHref) {
          throw new Error("Launching book must not have a shop URL " + book.title);
        }
      });
      if (!isLive(book)) {
        if (!html.includes("href=\"" + esc(AUTHOR.uk) + "\"")) throw new Error("Launching UK author page missing " + book.title);
        if (!html.includes("href=\"" + esc(AUTHOR.us) + "\"")) throw new Error("Launching US author page missing " + book.title);
      }
      if (!html.includes("data-sv-form=\"10325725\"")) throw new Error("Kit form missing " + book.title);
      if (!html.includes("Get the FREE novella")) throw new Error("Novella button missing " + book.title);
      if (!html.includes("Stormbound to the Tidewarden")) throw new Error("Stormbound offer missing " + book.title);
      if (!html.includes("src=\"../../" + STORMBOUND_COVER + "\"")) throw new Error("Stormbound cover missing " + book.title);
      if (!html.includes(NOVELLA_NUDGE_HEADING)) throw new Error("Novella nudge heading missing " + book.title);
      if (!html.includes("Join Nova Thalen’s newsletter and get <em>Stormbound to the Tidewarden</em>")) throw new Error("Novella nudge copy missing " + book.title);
      if (!html.includes("href=\"#newsletter\"")) throw new Error("Novella nudge jump missing " + book.title);
      if ((html.match(/data-sv-form="10325725"/g) || []).length !== 1) throw new Error("Duplicate Kit form on " + book.title);
      const blocks = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g) || [];
      if (blocks.length < 1) throw new Error("JSON-LD missing " + book.title);
      if (!html.includes("\"@graph\"")) throw new Error("JSON-LD graph missing " + book.title);
      if (!html.includes(authorId())) throw new Error("Author @id missing " + book.title);
      blocks.forEach(function (block) {
        JSON.parse(block.replace(/<\/?script[^>]*>/g, ""));
      });
      const meta = bookMeta(book, series);
      if (!html.includes("content=\"" + esc(meta) + "\"")) throw new Error("Meta missing " + book.title + " (" + meta.length + ")");
    });
  });
  if (bookFiles.length !== 18) throw new Error("Expected 18 book pages, found " + bookFiles.length);

  const boxsetSeries = data.series.filter(function (series) { return series.id === "the-exiled-bonds"; })[0];
  const liveBoxset = seriesBoxset(boxsetSeries);
  const boxsetFile = path.join(root, "books", "the-exiled-bonds-complete-series-boxset", "index.html");
  if (!fs.existsSync(boxsetFile)) throw new Error("Boxset page missing");
  const boxsetHtml = fs.readFileSync(boxsetFile, "utf8");
  if (!boxsetHtml.includes("<h1>" + esc(liveBoxset.title) + "</h1>")) throw new Error("Boxset h1 missing");
  if (/Book 7/.test(boxsetHtml)) throw new Error("Boxset page must not label the boxset as Book 7");
  if (!boxsetHtml.includes("Complete Series Boxset")) throw new Error("Boxset kicker missing");
  if (!boxsetHtml.includes("covers/exiled-boxset.jpg") && !boxsetHtml.includes("../../covers/exiled-boxset.jpg")) {
    throw new Error("Boxset cover missing on boxset page");
  }
  (liveBoxset.description || []).forEach(function (paragraph) {
    if (!boxsetHtml.includes(esc(paragraph))) throw new Error("Boxset description drifted");
  });
  if (!hasHeatLine(boxsetHtml)) throw new Error("Heat line missing on boxset page");
  if (!boxsetHtml.includes("guaranteed happy ending")) throw new Error("Boxset happy-ending notice missing");
  if (!boxsetHtml.includes("Read with Kindle+")) throw new Error("Boxset Kindle+ line missing");
  ["uk", "us"].forEach(function (kind) {
    const href = shopHref(liveBoxset, kind);
    if (!href || href !== (kind === "uk" ? liveBoxset.amazon_uk : liveBoxset.amazon_us)) {
      throw new Error("Boxset Attribution URL mismatch " + kind);
    }
    if (!href.includes("B0HWZF31HL")) throw new Error("Boxset shop URL ASIN mismatch " + kind);
    if (!boxsetHtml.includes("href=\"" + esc(href) + "\"")) throw new Error("Boxset shop button missing " + kind);
    if (!boxsetHtml.includes(href)) throw new Error("Boxset JSON-LD shop link missing " + kind);
  });
  if (!boxsetHtml.includes("\"sameAs\"")) throw new Error("Boxset JSON-LD sameAs missing");
  if (!boxsetHtml.includes("data-sv-form=\"10325725\"")) throw new Error("Kit form missing on boxset page");
  if (!boxsetHtml.includes("Get the FREE novella")) throw new Error("Novella button missing on boxset page");
  if (!boxsetHtml.includes(NOVELLA_NUDGE_HEADING)) throw new Error("Novella nudge heading missing on boxset page");
  if (!boxsetHtml.includes("Stormbound to the Tidewarden")) throw new Error("Stormbound offer missing on boxset page");
  if (!boxsetHtml.includes("src=\"../../covers/stormbound-tidewarden.jpg\"")) throw new Error("Stormbound cover missing on boxset page");
  const boxsetMeta = bookMeta(liveBoxset, boxsetSeries);
  if (!boxsetHtml.includes("content=\"" + esc(boxsetMeta) + "\"")) throw new Error("Boxset meta missing");

  const exiledHtml = fs.readFileSync(path.join(root, "exiled-bonds", "index.html"), "utf8");
  if (!exiledHtml.includes("Complete · 6 books")) throw new Error("Exiled Bonds series must stay labelled as 6 books");
  if (/Book 7/.test(exiledHtml) || /7 books/.test(exiledHtml)) throw new Error("Exiled Bonds series page miscounts the boxset");
  if (!exiledHtml.includes("covers/exiled-boxset.jpg") && !exiledHtml.includes("../covers/exiled-boxset.jpg")) {
    throw new Error("Boxset cover missing on Exiled Bonds series page");
  }
  if (!exiledHtml.includes("href=\"../books/the-exiled-bonds-complete-series-boxset/\"")) {
    throw new Error("Boxset page link missing on Exiled Bonds series page");
  }
  ["uk", "us"].forEach(function (kind) {
    const href = shopHref(liveBoxset, kind);
    if (!exiledHtml.includes("href=\"" + esc(href) + "\"")) throw new Error("Series boxset shop button missing " + kind);
  });

  const homeHtml = fs.readFileSync(path.join(root, "index.html"), "utf8");
  data.series.forEach(function (series) {
    booksInOrder(series).forEach(function (book) {
      if (!isLive(book)) return;
      const slug = itemSlug(book);
      if (!homeHtml.includes("href=\"books/" + slug + "/\"")) throw new Error("Home book page link missing " + book.title);
      ["uk", "us"].forEach(function (kind) {
        const href = shopHref(book, kind);
        const label = kind === "uk" ? "Amazon UK" : "Amazon US";
        const aria = "Read " + book.title + " on " + label + " (Kindle+)";
        if (!homeHtml.includes("href=\"" + esc(href) + "\"")) throw new Error("Home Amazon link missing " + book.title + " " + kind);
        if (!href.includes(book.asin)) throw new Error("Home Amazon ASIN mismatch " + book.title + " " + kind);
        if (!homeHtml.includes(aria) && !homeHtml.includes(esc(aria))) throw new Error("Home Amazon aria-label missing " + book.title + " " + kind);
      });
    });
  });
  if (!homeHtml.includes("href=\"books/the-exiled-bonds-complete-series-boxset/\"")) {
    throw new Error("Home boxset page link missing");
  }
  if (!homeHtml.includes("covers/exiled-boxset.jpg")) throw new Error("Home boxset cover missing");
  if (!homeHtml.includes("Complete · 6 books")) throw new Error("Home Exiled Bonds status must stay 6 books");
  [
    "FREE SUBSCRIBER-EXCLUSIVE ALIEN ROMANCE NOVELLA",
    "Trapped in a glowing sea cavern with a fierce alien guardian—and he refuses to let her drown.",
    "When a violent storm splits marine scientist Imogen Beckett’s survey boat off the Glassmere reef, a seven-foot bioluminescent Tidewarden drags her from the wreck into his hidden sea cave. Now they are stormbound together in the dark—and the guarded alien protector who swore to keep humans out is discovering she is the one storm he cannot outlast.",
    "High-heat standalone alien romance • Forced proximity • Fierce alien protector • Bioluminescent ocean world • Guaranteed HEA",
    "Get the FREE novella",
    "Instant download by email. Exclusive to Nova Thalen’s newsletter—not sold anywhere else. Unsubscribe any time.",
    "covers/stormbound-tidewarden.jpg",
    "data-sv-form=\"10325725\"",
    "https://app.kit.com/forms/10325725/subscriptions",
    "data-uid=\"7e925cb4a5\"",
    "https://f.convertkit.com/ckjs/ck.5.js",
    "name=\"email_address\""
  ].forEach(function (needle) {
    if (!homeHtml.includes(needle)) throw new Error("Home novella offer missing: " + needle);
  });
  if ((homeHtml.match(/data-sv-form="10325725"/g) || []).length !== 1) throw new Error("Home page must keep a single Kit form");
  if (!homeHtml.includes("id=\"newsletter\"")) throw new Error("Home #newsletter missing");
  ["tiktok/index.html", "instagram/index.html", "pinterest/index.html", "youtube/index.html"].forEach(function (rel) {
    const html = fs.readFileSync(path.join(root, rel), "utf8");
    if (!html.includes("FREE SUBSCRIBER-EXCLUSIVE ALIEN ROMANCE NOVELLA")) throw new Error("Social copy novella kicker missing " + rel);
    if (!html.includes("Get the FREE novella")) throw new Error("Social copy CTA missing " + rel);
    if (!html.includes("../covers/stormbound-tidewarden.jpg")) throw new Error("Social copy cover missing " + rel);
    if ((html.match(/data-sv-form="10325725"/g) || []).length !== 1) throw new Error("Social copy must keep a single Kit form " + rel);
  });
  ["uk", "us"].forEach(function (kind) {
    const href = shopHref(liveBoxset, kind);
    if (!homeHtml.includes("href=\"" + esc(href) + "\"")) throw new Error("Home boxset Amazon link missing " + kind);
    if (!href.includes("B0HWZF31HL")) throw new Error("Home boxset ASIN mismatch " + kind);
  });
  const ashHtml = fs.readFileSync(path.join(root, "books", "claimed-by-the-ash-lord", "index.html"), "utf8");
  if (!ashHtml.includes("B0HWZJZN5D")) throw new Error("Claimed by the Ash Lord page missing live ASIN");
  if (ashHtml.includes(esc(LAUNCH_BADGE))) throw new Error("Claimed by the Ash Lord still shows the launch badge");
  const inquisitorHtml = fs.readFileSync(path.join(root, "books", "bound-to-the-white-inquisitor", "index.html"), "utf8");
  if (!inquisitorHtml.includes("B0HXYNNHCV")) throw new Error("Bound to the White Inquisitor page missing live ASIN");
  if (inquisitorHtml.includes(esc(LAUNCH_BADGE))) throw new Error("Bound to the White Inquisitor still shows the launch badge");
  const boneHtml = fs.readFileSync(path.join(root, "books", "oath-of-the-bone-eater", "index.html"), "utf8");
  if (!boneHtml.includes("B0HXY9V8V7")) throw new Error("Oath of the Bone-Eater page missing live ASIN");
  if (boneHtml.includes(esc(LAUNCH_BADGE))) throw new Error("Oath of the Bone-Eater still shows the launch badge");
  if (/<a class="book-card"/.test(homeHtml)) throw new Error("Home book cards still wrap the whole card in a link");

  const sitemap = fs.readFileSync(path.join(root, "sitemap.xml"), "utf8");
  ["series.html?s=", "/tiktok", "/instagram", "/pinterest", "/youtube", "/share/", "/gift/"].forEach(function (banned) {
    if (sitemap.includes(banned)) throw new Error("Sitemap contains " + banned);
  });
  if (sitemap.includes("/api/") || sitemap.includes("sw.js")) throw new Error("Sitemap must not list /api/ or sw.js");
  if (!sitemap.includes("<lastmod>")) throw new Error("Sitemap missing lastmod");
  if (!sitemap.includes(siteUrl() + "/newsletter/")) throw new Error("Sitemap missing the permanent newsletter URL");
  if (!sitemap.includes(siteUrl() + "/videos/")) throw new Error("Sitemap missing the Videos showcase URL");
  if (!sitemap.includes(siteUrl() + "/nocturne-covenant/")) throw new Error("Sitemap missing The Nocturne Covenant");
  if (!sitemap.includes(siteUrl() + "/books/claimed-by-the-ash-lord/")) throw new Error("Sitemap missing Claimed by the Ash Lord");
  if (!sitemap.includes(siteUrl() + "/books/bound-to-the-white-inquisitor/")) throw new Error("Sitemap missing Bound to the White Inquisitor");
  if (!sitemap.includes(siteUrl() + "/books/oath-of-the-bone-eater/")) throw new Error("Sitemap missing Oath of the Bone-Eater");
  if (!sitemap.includes(siteUrl() + "/books/the-exiled-bonds-complete-series-boxset/")) throw new Error("Sitemap missing The Exiled Bonds Complete Series Boxset");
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
  if (!newsletterHtml.includes("https://app.kit.com/forms/10325725/subscriptions")) throw new Error("Kit action missing on newsletter page");
  if (!newsletterHtml.includes('name="email_address"')) throw new Error("Kit email field missing on newsletter page");
  [
    "FREE NEWSLETTER-EXCLUSIVE NOVELLA BY NOVA THALEN",
    "Claim <em>Stormbound to the Tidewarden</em> FREE when you join Nova Thalen’s reader list",
    "Shipwrecked in an alien storm, human researcher Imogen Beckett wakes inside a warm, coral-lit cavern at the mercy of Malkai—a scarred, fiercely protective Tidewarden whose skin glows in the dark. With the sea raging outside for two days, their wary truce burns straight into something neither of them can walk away from.",
    "Storm-locked forced proximity:",
    "One shipwrecked marine scientist, one guarded alien guardian, and two days trapped together in a bioluminescent sea cave.",
    "Fierce, touch-starved alien protector:",
    "Seven feet of lethal reef warrior with glowing lumenlines—and an unexpected devotion once she earns his trust.",
    "High-heat standalone with a guaranteed HEA:",
    "Steamy, emotional alien romance you can devour in one sitting, written exclusively for subscribers.",
    "Enter your email for instant delivery of your FREE copy. Expect new-release alerts and subscriber extras from Nova Thalen—zero spam, and you can unsubscribe any time with one click.",
    "Get the FREE novella",
    "../covers/stormbound-tidewarden.jpg"
  ].forEach(function (needle) {
    if (!newsletterHtml.includes(needle)) throw new Error("Newsletter landing copy missing: " + needle);
  });
  const giftDir = path.join(root, "gift", "stormbound-to-the-tidewarden");
  const giftPage = path.join(giftDir, "index.html");
  if (!fs.existsSync(giftPage)) throw new Error("Unlisted subscriber gift page missing");
  const giftHtml = fs.readFileSync(giftPage, "utf8");
  if (giftHtml.includes(MARK)) throw new Error("Gift page must stay handwritten");
  if (!giftHtml.includes(siteUrl() + "/gift/stormbound-to-the-tidewarden/")) throw new Error("Gift canonical missing");
  if (!giftHtml.includes('<meta name="robots" content="noindex, nofollow">')) throw new Error("Gift page must stay noindex, nofollow");
  if (!giftHtml.includes("<!-- NOVELLA_COVER_SLOT_START -->") || !giftHtml.includes("<!-- NOVELLA_COVER_SLOT_END -->")) {
    throw new Error("Gift cover slot missing");
  }
  if (!giftHtml.includes('href="Stormbound_to_the_Tidewarden.epub" download')) throw new Error("Gift EPUB download missing");
  if (!giftHtml.includes('href="Stormbound_to_the_Tidewarden_A5.pdf" download')) throw new Error("Gift PDF download missing");
  if (!fs.existsSync(path.join(giftDir, "Stormbound_to_the_Tidewarden.epub"))) throw new Error("Gift EPUB file missing");
  if (!fs.existsSync(path.join(giftDir, "Stormbound_to_the_Tidewarden_A5.pdf"))) throw new Error("Gift PDF file missing");
  ["index.html", "about.html", path.join("newsletter", "index.html")].forEach(function (rel) {
    const html = fs.readFileSync(path.join(root, rel), "utf8");
    if (html.includes("gift/stormbound-to-the-tidewarden")) throw new Error("Unlisted gift page linked in " + rel);
  });
  if (!videosHtml.includes("Stormbound to the Tidewarden")) throw new Error("Stormbound offer missing on videos page");
  if (!videosHtml.includes('data-sv-form="10325725"')) throw new Error("Kit form missing on videos page");
  if (!videosHtml.includes("Get the FREE novella")) throw new Error("Novella button missing on videos page");
  if (!videosHtml.includes('src="../' + STORMBOUND_COVER + '"')) throw new Error("Stormbound cover missing on videos page");

  const aboutHtml = fs.readFileSync(path.join(root, "about.html"), "utf8");
  if (!aboutHtml.includes(MARK)) throw new Error("About page must be generated");
  if (!aboutHtml.includes("<h1>About Nova Thalen</h1>")) throw new Error("About h1 missing");
  if (!aboutHtml.includes("Signature tropes and heat level")) throw new Error("About tropes missing");
  if (!aboutHtml.includes("The Nocturne Covenant")) throw new Error("About Nocturne section missing");
  if (!aboutHtml.includes("href=\"nocturne-covenant/\"")) throw new Error("About Nocturne series link missing");
  if (!aboutHtml.includes("href=\"books/claimed-by-the-ash-lord/\"")) throw new Error("About Nocturne book link missing");
  if (!aboutHtml.includes("href=\"books/bound-to-the-white-inquisitor/\"")) throw new Error("About Nocturne Book 2 link missing");
  if (!aboutHtml.includes("href=\"books/oath-of-the-bone-eater/\"")) throw new Error("About Nocturne Book 3 link missing");
  if (!aboutHtml.includes("Reader FAQ")) throw new Error("About FAQ missing");
  if (!aboutHtml.includes("FAQPage")) throw new Error("About FAQ JSON-LD missing");
  if (!aboutHtml.includes("data-sv-form=\"10325725\"")) throw new Error("Kit form missing on about page");
  if (!aboutHtml.includes("Get the FREE novella")) throw new Error("Novella button missing on about page");
  if (!aboutHtml.includes("src=\"" + STORMBOUND_COVER + "\"")) throw new Error("Stormbound cover missing on about page");
  ABOUT_FAQ.forEach(function (item) {
    if (!aboutHtml.includes(esc(item.q))) throw new Error("About FAQ question missing: " + item.q);
    if (!aboutHtml.includes(esc(item.a))) throw new Error("About FAQ answer missing: " + item.q);
  });

  const llms = fs.readFileSync(path.join(root, "llms.txt"), "utf8");
  if (!/^# Nova Thalen/m.test(llms)) throw new Error("llms.txt missing H1");
  if (llms.includes("share/") || llms.includes("bound-to-the-exile-commander.pdf") || llms.includes("gift/")) {
    throw new Error("llms.txt mentions unlisted share material");
  }
  if (llms.includes("/api/") || llms.includes("sw.js")) throw new Error("llms.txt must not list /api/ or sw.js");
  if (/kindle unlimited|\bKU\b/i.test(llms)) throw new Error("llms.txt uses forbidden Kindle wording");
  const blockedName = new RegExp(["Ja", "son"].join("") + "|" + ["Byr", "nes"].join(""), "i");
  if (blockedName.test(llms)) throw new Error("Forbidden name in llms.txt");
  [
    siteUrl() + "/nocturne-covenant/",
    siteUrl() + "/books/claimed-by-the-ash-lord/",
    siteUrl() + "/books/bound-to-the-white-inquisitor/",
    siteUrl() + "/books/oath-of-the-bone-eater/",
    siteUrl() + "/books/the-exiled-bonds-complete-series-boxset/"
  ].forEach(function (url) {
    if (!llms.includes(url)) throw new Error("llms.txt missing " + url);
  });
  assertTaggedAmazonUrls(llms, "llms.txt");
  if (!llms.includes(AUTHOR.uk) || !llms.includes(AUTHOR.us)) {
    throw new Error("llms.txt missing Amazon Attribution author pages");
  }
  assertTaggedAmazonUrls(fs.readFileSync(path.join(root, "js", "site.js"), "utf8"), "js/site.js");
  assertTaggedAmazonUrls(fs.readFileSync(path.join(root, "data", "catalogue.json"), "utf8"), "data/catalogue.json");

  const robots = fs.readFileSync(path.join(root, "robots.txt"), "utf8");
  if (!robots.includes("Disallow: /share/")) throw new Error("robots.txt must disallow /share/");
  if (!robots.includes("Disallow: /gift/")) throw new Error("robots.txt must disallow /gift/");
  if (!robots.includes("Disallow: /nova-thalen/gift/")) throw new Error("robots.txt must disallow /nova-thalen/gift/");
  if (!robots.includes("Sitemap: " + siteUrl() + "/sitemap.xml")) throw new Error("robots.txt sitemap missing");
  assertCanonicalOrigin();
  ["*", "GPTBot", "ChatGPT-User", "OAI-SearchBot", "PerplexityBot", "ClaudeBot", "anthropic-ai", "Google-Extended", "Applebot-Extended", "GrokBot", "xAI-Grok"].forEach(function (agent) {
    if (!robots.includes("User-agent: " + agent)) throw new Error("robots.txt missing " + agent);
    const block = robots.split("User-agent: " + agent)[1] || "";
    const next = block.split("User-agent:")[0];
    if (!next.includes("Disallow: /share/") || !next.includes("Disallow: /nova-thalen/share/")) {
      throw new Error("robots.txt share disallow missing for " + agent);
    }
    if (!next.includes("Disallow: /gift/") || !next.includes("Disallow: /nova-thalen/gift/")) {
      throw new Error("robots.txt gift disallow missing for " + agent);
    }
    if (!next.includes("Disallow: /api/")) throw new Error("robots.txt api disallow missing for " + agent);
  });

  if (!fs.existsSync(path.join(root, "sw.js"))) throw new Error("sw.js missing at repo root");
  const sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
  if (!sw.includes("Nova Thalen — New Release")) throw new Error("sw.js default title missing");
  if (!sw.includes("/brand/nova-thalen-avatar.jpg")) throw new Error("sw.js icon missing");
  if (!fs.existsSync(path.join(root, "js", "push.js"))) throw new Error("js/push.js missing");
  assertContentNotes();

  const privateKeyHint = /BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY|VAPID_PRIVATE_KEY\s*[:=]\s*['\"]?[A-Za-z0-9_\-]{20,}/;
  function walkAll(dir, out) {
    fs.readdirSync(dir).forEach(function (name) {
      if (name === ".git" || name === "node_modules") return;
      const full = path.join(dir, name);
      const stat = fs.statSync(full);
      if (stat.isDirectory()) walkAll(full, out);
      else out.push(full);
    });
    return out;
  }
  walkAll(root, []).forEach(function (file) {
    const rel = path.relative(root, file);
    if (/\.(?:jpg|jpeg|png|gif|webp|mp4|epub|pdf|woff2?)$/i.test(rel)) return;
    const text = fs.readFileSync(file, "utf8");
    if (privateKeyHint.test(text)) throw new Error("Private-key-looking string in " + rel);
  });

  walkHtml(root, []).forEach(function (file) {
    const rel = path.relative(root, file);
    if (isGiftPage(rel)) return;
    const html = fs.readFileSync(file, "utf8");
    const src = pushScriptSrc(rel);
    if (!html.includes('src="' + src + '"')) throw new Error("push.js missing in " + rel);
  });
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
    liveShopItems(series).forEach(function (book) {
      const meta = bookMeta(book, series);
      if (new RegExp("\\b" + "fr" + "ee" + "\\b", "i").test(meta)) throw new Error("Meta contains offer wording: " + book.title);
    });
  });
}

const SHOWCASE_VIDEOS = [
  { id: "sm-01", name: "Why does he guard her?", file: "videos/media/sm-01.mp4", poster: "videos/media/sm-01-poster.jpg", duration: "PT10S", book: "Claimed by The Alien Guardian" },
  { id: "sm-02", name: "What is he hiding?", file: "videos/media/sm-02.mp4", poster: "videos/media/sm-02-poster.jpg", duration: "PT10S", book: "Claimed by The Alien Guardian" },
  { id: "sm-03", name: "They came for you, and he holds on", file: "videos/media/sm-03.mp4", poster: "videos/media/sm-03-poster.jpg", duration: "PT8S", book: "Claimed by The Alien Guardian" },
  { id: "sm-04", name: "You're locked away, and he watches you", file: "videos/media/sm-04.mp4", poster: "videos/media/sm-04-poster.jpg", duration: "PT8S", book: "Claimed by The Alien Guardian" },
  { id: "eb-01", name: "An exiled commander saves her", file: "videos/media/eb-01.mp4", poster: "videos/media/eb-01-poster.jpg", duration: "PT8S", book: "Bound to the Exile Commander" },
  { id: "eb-02", name: "The crash wasn't an accident", file: "videos/media/eb-02.mp4", poster: "videos/media/eb-02-poster.jpg", duration: "PT8S", book: "Bound to the Exile Commander" },
  { id: "eb-03", name: "A gold mark ignites", file: "videos/media/eb-03.mp4", poster: "videos/media/eb-03-poster.jpg", duration: "PT8S", book: "Bound to the Exile Commander" },
  { id: "eb-04", name: "You like ice planets. He finds you.", file: "videos/media/eb-04.mp4", poster: "videos/media/eb-04-poster.jpg", duration: "PT8S", book: "Bound to the Exile Commander" }
];

function newsletterLd() {
  const url = siteUrl() + "/newsletter/";
  return graphLd([
    {
      "@type": "WebPage",
      "@id": url + "#webpage",
      url: url,
      name: "Stormbound to the Tidewarden · Exclusive spicy novella · Nova Thalen",
      description: "Claim Stormbound to the Tidewarden, Nova Thalen's exclusive standalone spicy alien romance novella. About 100 pages, never sold on Amazon, sent to newsletter subscribers. 18+.",
      isPartOf: { "@id": websiteId() },
      about: { "@id": url + "#novella" },
      inLanguage: data.site.language || "en-GB",
      breadcrumb: { "@id": url + "#breadcrumb" }
    },
    {
      "@type": "Book",
      "@id": url + "#novella",
      name: "Stormbound to the Tidewarden",
      author: { "@id": authorId() },
      bookFormat: "https://schema.org/EBook",
      inLanguage: data.site.language || "en-GB",
      genre: ["Alien romance", "Science fiction romance", "Romance"],
      description: "Stormbound to the Tidewarden is Nova Thalen's exclusive standalone newsletter novella: a high-heat, very spicy alien romance of about 100 pages for readers 18+, independent of all three universes, never sold on Amazon, with a guaranteed happy ending.",
      audience: adultAudience(),
      image: siteUrl() + "/covers/stormbound-tidewarden.jpg",
      url: url
    },
    breadcrumbNode(url + "#breadcrumb", [
      { name: "Nova Thalen", item: siteUrl() + "/" },
      { name: "Newsletter", item: url }
    ])
  ]);
}

function videosLd() {
  const url = siteUrl() + "/videos/";
  return graphLd([
    {
      "@type": "CollectionPage",
      "@id": url + "#webpage",
      url: url,
      name: "Videos · High-heat alien romance clips · Nova Thalen",
      description: "Book trailers and promo clips from Nova Thalen's high-heat alien romance universes. Every published book can be read with Kindle+.",
      isPartOf: { "@id": websiteId() },
      about: { "@id": authorId() },
      inLanguage: data.site.language || "en-GB",
      breadcrumb: { "@id": url + "#breadcrumb" }
    }
  ].concat(SHOWCASE_VIDEOS.map(function (clip) {
    return {
      "@type": "VideoObject",
      "@id": url + "#" + clip.id,
      name: clip.name,
      description: clip.name + " A Nova Thalen promo clip for " + clip.book + ", from the author's high-heat alien romance universes.",
      thumbnailUrl: siteUrl() + "/" + clip.poster,
      contentUrl: siteUrl() + "/" + clip.file,
      embedUrl: url,
      duration: clip.duration,
      uploadDate: "2026-12-19",
      inLanguage: data.site.language || "en-GB",
      isFamilyFriendly: false,
      publisher: { "@id": authorId() }
    };
  })).concat([
    breadcrumbNode(url + "#breadcrumb", [
      { name: "Nova Thalen", item: siteUrl() + "/" },
      { name: "Videos", item: url }
    ])
  ]));
}

function simplePageLd(opts) {
  return graphLd([
    {
      "@type": opts.type || "WebPage",
      "@id": opts.url + "#webpage",
      url: opts.url,
      name: opts.name,
      description: opts.description,
      isPartOf: { "@id": websiteId() },
      about: { "@id": authorId() },
      inLanguage: data.site.language || "en-GB"
    },
    breadcrumbNode(opts.url + "#breadcrumb", opts.crumbs)
  ]);
}

function setMetaContent(html, attr, key, value) {
  const pattern = new RegExp("(<meta " + attr + "=\"" + key + "\" content=\")[^\"]*(\")");
  if (!pattern.test(html)) return html;
  return html.replace(pattern, "$1" + esc(value) + "$2");
}

function replaceJsonLd(html, obj) {
  const stripped = html.replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "");
  return stripped.replace("</head>", jsonScript(obj) + "\n</head>");
}

function ensureDescribedBy(html, href) {
  if (html.includes('rel="describedby"')) return html;
  return html.replace(
    /<link rel="canonical" href="[^"]+">/,
    function (match) {
      return match + "\n  <link rel=\"describedby\" href=\"" + href + "\">";
    }
  );
}

function stampChrome(html, prefix, currentPath, currentPage) {
  const brandPattern = /<a class="brand" href="[^"]*">[\s\S]*?<\/a>/;
  if (!brandPattern.test(html)) throw new Error("Brand link missing while stamping chrome");
  html = html.replace(brandPattern, brandLink(prefix));
  const navPattern = /<nav id="site-nav" class="nav-panel" aria-label="Primary">[\s\S]*?<\/nav>/;
  if (!navPattern.test(html)) throw new Error("Primary nav missing while stamping chrome");
  return html.replace(
    navPattern,
    "<nav id=\"site-nav\" class=\"nav-panel\" aria-label=\"Primary\">\n" + nav(prefix, currentPath, currentPage) + "\n    </nav>"
  );
}

function stampPage(rel, opts) {
  const file = path.join(root, rel);
  let html = fs.readFileSync(file, "utf8");
  if (opts.title) {
    html = html.replace(/<title>[^<]*<\/title>/, "<title>" + esc(opts.title) + "</title>");
    html = setMetaContent(html, "property", "og:title", opts.title);
    html = setMetaContent(html, "name", "twitter:title", opts.title);
  }
  if (opts.description) {
    html = setMetaContent(html, "name", "description", opts.description);
    html = setMetaContent(html, "property", "og:description", opts.description);
    html = setMetaContent(html, "name", "twitter:description", opts.description);
  }
  html = ensureDescribedBy(html, opts.describedby);
  html = replaceJsonLd(html, opts.jsonld);
  if (opts.chrome) html = stampChrome(html, opts.chrome.prefix, opts.chrome.currentPath, opts.chrome.currentPage);
  fs.writeFileSync(file, html.endsWith("\n") ? html : html + "\n");
}

function stampHandwritten() {
  const home = {
    title: COPY.homeTitle,
    description: COPY.homeDescription,
    jsonld: homeLd()
  };
  stampPage("index.html", Object.assign({ describedby: "llms.txt", chrome: { prefix: "", currentPath: "", currentPage: "home" } }, home));
  ["tiktok/index.html", "instagram/index.html", "pinterest/index.html", "youtube/index.html"].forEach(function (rel) {
    stampPage(rel, Object.assign({ describedby: "../llms.txt", chrome: { prefix: "../", currentPath: "", currentPage: "home" } }, home));
  });
  stampPage("newsletter/index.html", {
    describedby: "../llms.txt",
    jsonld: newsletterLd(),
    chrome: { prefix: "../", currentPath: "", currentPage: "newsletter" }
  });
  stampPage("videos/index.html", {
    title: "Videos · High-heat alien romance clips · Nova Thalen",
    description: "Book trailers and promo clips from Nova Thalen's high-heat spicy alien romance universes. Every published book can be read with Kindle+.",
    describedby: "../llms.txt",
    jsonld: videosLd(),
    chrome: { prefix: "../", currentPath: "", currentPage: "videos" }
  });
  stampPage("privacy.html", {
    title: "Privacy · Nova Thalen email list",
    description: "How Nova Thalen uses Kit for the reader email list. Addresses are never sold, and you can unsubscribe with one click.",
    describedby: "llms.txt",
    jsonld: simplePageLd({
      url: siteUrl() + "/privacy.html",
      name: "Privacy · Nova Thalen email list",
      description: "How Nova Thalen uses Kit for the reader email list. Addresses are never sold, and you can unsubscribe with one click.",
      crumbs: [
        { name: "Nova Thalen", item: siteUrl() + "/" },
        { name: "Privacy", item: siteUrl() + "/privacy.html" }
      ]
    }),
    chrome: { prefix: "", currentPath: "", currentPage: "privacy" }
  });
  stampPage("series.html", {
    describedby: "llms.txt",
    jsonld: simplePageLd({
      url: siteUrl() + "/series.html",
      name: "Series · Nova Thalen",
      description: "A Nova Thalen series in reading order. Every book can be read with Kindle+.",
      crumbs: [
        { name: "Nova Thalen", item: siteUrl() + "/" },
        { name: "Series", item: siteUrl() + "/series.html" }
      ]
    }),
    chrome: { prefix: "", currentPath: "", currentPage: "series" }
  });
  stampPage("videos.html", {
    describedby: "llms.txt",
    jsonld: videosLd(),
    chrome: { prefix: "", currentPath: "", currentPage: "videos" }
  });
  stampPage("404.html", {
    describedby: "llms.txt",
    jsonld: simplePageLd({
      url: siteUrl() + "/",
      name: "Page not found · Nova Thalen",
      description: "That page is not on the Nova Thalen site.",
      crumbs: [
        { name: "Nova Thalen", item: siteUrl() + "/" }
      ]
    }),
    chrome: { prefix: "", currentPath: "", currentPage: "missing" }
  });
}

function generate() {
  const links = data.site.author_links || {};
  const authorPage = data.site.author_page || {};
  if (authorPage.uk !== AUTHOR.uk || authorPage.us !== AUTHOR.us) {
    throw new Error("Author page Attribution URLs in the catalogue do not match the site footer.");
  }
  if (links.uk !== AUTHOR.uk || links.us !== AUTHOR.us) {
    throw new Error("Author links in the catalogue do not match the site footer.");
  }
  if (!AUTHOR.uk.includes("maas=maas_adg_") || !AUTHOR.us.includes("maas=maas_adg_")) {
    throw new Error("Author Attribution URLs must include maas=maas_adg_.");
  }
  if (!data.series.length) throw new Error("No series in the catalogue.");
  const seenAsins = new Set();
  const seenShop = new Set();
  data.series.forEach(function (series) {
    liveShopItems(series).forEach(function (book) {
      if (book.status === "live") {
        if (typeof book.asin !== "string" || !/^[A-Z0-9]{10}$/.test(book.asin)) {
          throw new Error("Live book ASIN missing for " + book.title);
        }
        if (seenAsins.has(book.asin)) throw new Error("Duplicate ASIN " + book.asin);
        seenAsins.add(book.asin);
        ["uk", "us"].forEach(function (kind) {
          const href = shopHref(book, kind);
          const catalogueHref = kind === "uk" ? book.amazon_uk : book.amazon_us;
          if (!href || href !== catalogueHref) {
            throw new Error("Attribution shop URL invalid for " + book.title + " " + kind);
          }
          if (seenShop.has(href)) throw new Error("Duplicate Attribution shop URL " + href);
          seenShop.add(href);
        });
      } else if (book.status === "launching") {
        if (book.asin) throw new Error("Launching book must keep an empty ASIN: " + book.title);
        if (book.amazon_uk || book.amazon_us) throw new Error("Launching book must not have shop URLs: " + book.title);
      }
    });
  });
  if (seenAsins.size !== 19) throw new Error("Expected 19 live Attribution ASINs, found " + seenAsins.size);
  const ashLord = booksInOrder(data.series.filter(function (series) { return series.id === "the-nocturne-covenant"; })[0]).filter(function (book) { return book.title === "Claimed by the Ash Lord"; })[0];
  if (!ashLord || ashLord.status !== "live" || ashLord.asin !== "B0HWZJZN5D") throw new Error("Claimed by the Ash Lord must be live with ASIN B0HWZJZN5D");
  if (ashLord.amazon_us !== "https://www.amazon.com/dp/B0HWZJZN5D?maas=maas_adg_BC4B86FD724AECE45725CFC605D6BCC3_afap_abs&ref_=aa_maas&tag=maas") {
    throw new Error("Claimed by the Ash Lord US Attribution URL mismatch");
  }
  if (ashLord.amazon_uk !== "https://www.amazon.co.uk/dp/B0HWZJZN5D?maas=maas_adg_5E368E791EC70D9EF9EC67418D0257C3_afap_abs&ref_=aa_maas&tag=maas") {
    throw new Error("Claimed by the Ash Lord UK Attribution URL mismatch");
  }
  const nocturneSeries = data.series.filter(function (series) { return series.id === "the-nocturne-covenant"; })[0];
  const inquisitor = booksInOrder(nocturneSeries).filter(function (book) { return book.title === "Bound to the White Inquisitor"; })[0];
  if (!inquisitor || inquisitor.status !== "live" || inquisitor.asin !== "B0HXYNNHCV") throw new Error("Bound to the White Inquisitor must be live with ASIN B0HXYNNHCV");
  if (inquisitor.amazon_us !== "https://www.amazon.com/dp/B0HXYNNHCV?maas=maas_adg_FCA79613246A9FB978F07BEB45B21324_afap_abs&ref_=aa_maas&tag=maas") {
    throw new Error("Bound to the White Inquisitor US Attribution URL mismatch");
  }
  if (inquisitor.amazon_uk !== "https://www.amazon.co.uk/dp/B0HXYNNHCV?maas=maas_adg_11F4244FDDE18454078FB8F872322501_afap_abs&ref_=aa_maas&tag=maas") {
    throw new Error("Bound to the White Inquisitor UK Attribution URL mismatch");
  }
  const boneEater = booksInOrder(nocturneSeries).filter(function (book) { return book.title === "Oath of the Bone-Eater"; })[0];
  if (!boneEater || boneEater.status !== "live" || boneEater.asin !== "B0HXY9V8V7") throw new Error("Oath of the Bone-Eater must be live with ASIN B0HXY9V8V7");
  if (boneEater.amazon_us !== "https://www.amazon.com/dp/B0HXY9V8V7?maas=maas_adg_78F6F2E0FDE75FB59A3FEBFC161D6AFB_afap_abs&ref_=aa_maas&tag=maas") {
    throw new Error("Oath of the Bone-Eater US Attribution URL mismatch");
  }
  if (boneEater.amazon_uk !== "https://www.amazon.co.uk/dp/B0HXY9V8V7?maas=maas_adg_B4AFC9B4A8F8D368408CFD23E9F08DAA_afap_abs&ref_=aa_maas&tag=maas") {
    throw new Error("Oath of the Bone-Eater UK Attribution URL mismatch");
  }
  const exiledSeries = data.series.filter(function (series) { return series.id === "the-exiled-bonds"; })[0];
  if (!exiledSeries || booksInOrder(exiledSeries).length !== 6) throw new Error("The Exiled Bonds Universe must stay a complete 6-book series");
  if (exiledSeries.book_count_planned !== 6) throw new Error("The Exiled Bonds Universe planned count must stay 6");
  const boxset = seriesBoxset(exiledSeries);
  if (!boxset) throw new Error("Exiled Bonds boxset missing from the catalogue");
  if (boxset.asin !== "B0HWZF31HL") throw new Error("Boxset ASIN mismatch");
  if (boxset.amazon_us !== "https://www.amazon.com/dp/B0HWZF31HL?maas=maas_adg_71C4EA6CF902EDE9FCA8B5649BE47D65_afap_abs&ref_=aa_maas&tag=maas") {
    throw new Error("Boxset US Attribution URL mismatch");
  }
  if (boxset.amazon_uk !== "https://www.amazon.co.uk/dp/B0HWZF31HL?maas=maas_adg_5DE46179294D9407A79871809339B2C7_afap_abs&ref_=aa_maas&tag=maas") {
    throw new Error("Boxset UK Attribution URL mismatch");
  }
  if (itemSlug(boxset) !== "the-exiled-bonds-complete-series-boxset") throw new Error("Boxset slug mismatch");
  if (boxset.cover !== "covers/exiled-boxset.jpg") throw new Error("Boxset cover path mismatch");
  if (!fs.existsSync(path.join(root, STORMBOUND_COVER))) throw new Error("Stormbound cover file missing");
  checkCopyLengths();
  const slugs = new Set();
  data.series.forEach(function (series) {
    if (!/^[a-z0-9-]+$/.test(series.path || "")) throw new Error("Series path missing for " + series.id);
    if (!COPY.series[series.id]) throw new Error("SEO copy missing for " + series.id);
    if (!series.contentNotes || !Array.isArray(series.contentNotes.items) || series.contentNotes.items.length !== 4) {
      throw new Error("contentNotes missing for " + series.id);
    }
    notesModifier(series);
    contentNotesPlain(series);
    liveShopItems(series).forEach(function (book) {
      const slug = itemSlug(book);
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
      jsonld: [seriesPageLd(series)],
      main: seriesMain(series)
    }));
    books.forEach(function (book) {
      const slug = itemSlug(book);
      write("books/" + slug + "/index.html", documentHtml({
        prefix: prefixFor(2),
        title: book.title + " · " + shortName(series) + " Book " + book.number + " · Nova Thalen",
        description: bookMeta(book, series),
        canonical: siteUrl() + "/books/" + slug + "/",
        image: siteUrl() + "/" + book.cover,
        imageAlt: coverAlt(series, book),
        currentPath: series.path,
        bodyAttr: "data-page=\"book\" data-base=\"../../\" data-series=\"" + esc(series.id) + "\" style=\"--accent:" + accentOf(series) + "\"",
        jsonld: [bookPageLd(series, book)],
        main: bookMain(series, book, books)
      }));
    });
    const boxset = seriesBoxset(series);
    if (boxset) {
      const slug = itemSlug(boxset);
      write("books/" + slug + "/index.html", documentHtml({
        prefix: prefixFor(2),
        title: boxset.title + " · Nova Thalen",
        description: bookMeta(boxset, series),
        canonical: siteUrl() + "/books/" + slug + "/",
        image: siteUrl() + "/" + boxset.cover,
        imageAlt: coverAlt(series, boxset),
        currentPath: series.path,
        bodyAttr: "data-page=\"book\" data-base=\"../../\" data-series=\"" + esc(series.id) + "\" style=\"--accent:" + accentOf(series) + "\"",
        jsonld: [bookPageLd(series, boxset)],
        main: bookMain(series, boxset, books)
      }));
    }
  });

  write("about.html", documentHtml({
    prefix: "",
    title: COPY.aboutTitle,
    description: COPY.aboutDescription,
    canonical: siteUrl() + "/about.html",
    image: siteUrl() + "/covers/starlit-01.jpg",
    imageAlt: "Claimed by The Alien Guardian by Nova Thalen, book 1 of Starlit Mates Universe cover",
    currentPath: "",
    currentPage: "about",
    bodyAttr: "data-page=\"about\"",
    jsonld: [aboutLd()],
    main: aboutMain()
  }));

  replaceMarked("index.html", "<!-- books:start -->", "<!-- books:end -->", homeGrid());
  replaceMarked("series.html", "<!-- canonical-series:start -->", "<!-- canonical-series:end -->", canonicalScript());
  stampHandwritten();
  writeSitemap();
  ensureGoogleTag();
  ensurePushScript();
  assertSite();
  console.log("Generated " + slugs.size + " book and boxset pages and " + data.series.length + " series pages.");
}

if (require.main === module) generate();

module.exports = { generate };
