/* Catalogue-driven pages. A new series is one object in data/catalogue.json. */
(function () {
  "use strict";

  var AUTHOR = {
    uk: "https://www.amazon.co.uk/stores/Nova-Thalen/author/B0G645351C?maas=maas_adg_C3FBB777977FA1781438AC08582E6F33_afap_abs&ref_=aa_maas&tag=maas",
    us: "https://www.amazon.com/stores/Nova-Thalen/author/B0G645351C?maas=maas_adg_19099BBD6B39248608DC4DE913A08021_afap_abs&ref_=aa_maas&tag=maas"
  };

  var SOON = "Coming soon on Kindle";
  var LAUNCH = "Launching soon on Amazon UK & Amazon US — Read with Kindle+";

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[ch];
    });
  }

  function safeAsset(path) {
    if (typeof path !== "string") return "";
    if (!/^(covers|videos)\/[a-z0-9._-]+$/i.test(path)) return "";
    return path;
  }

  /* Social landing copies set data-base="../". Root pages leave it unset.
     Do not use a <base> element: it sends #section links to the site root. */
  function rootRel(path) {
    var raw = (document.body && document.body.getAttribute("data-base")) || "";
    if (!/^(?:\.\.\/)+$/.test(raw)) return path;
    return raw + path;
  }

  function assetSrc(path) {
    var safe = safeAsset(path);
    return safe ? rootRel(safe) : "";
  }

  function validAccent(value) {
    return /^#[0-9A-Fa-f]{6}$/.test(value || "") ? value : "#E8C15A";
  }

  function accentStyle(value) {
    return "--accent:" + validAccent(value);
  }

  function px(value, fallback) {
    var n = Number(value);
    if (!isFinite(n) || n <= 0 || n > 4000) return fallback;
    return Math.round(n);
  }

  function attributionShopPattern(kind, asin) {
    if (kind === "uk") return new RegExp("^https://www\\.amazon\\.co\\.uk/dp/" + asin + "\\?maas=maas_adg_");
    if (kind === "us") return new RegExp("^https://www\\.amazon\\.com/dp/" + asin + "\\?maas=maas_adg_");
    return null;
  }

  function shopHref(book, kind) {
    if (!book) return "";
    var asin = book.asin;
    if (typeof asin !== "string" || !/^[A-Z0-9]{10}$/.test(asin)) return "";
    var href = kind === "uk" ? book.amazon_uk : kind === "us" ? book.amazon_us : "";
    var pattern = attributionShopPattern(kind, asin);
    if (typeof href !== "string" || !pattern || !pattern.test(href)) return "";
    if (href.indexOf("maas=maas_adg_") === -1) return "";
    return href;
  }

  function isLive(site, book) {
    return !!(book && book.status === "live" && shopHref(book, "uk") && shopHref(book, "us"));
  }

  function authorHref(site, kind) {
    var page = (site && site.author_page) || {};
    var links = (site && site.author_links) || {};
    var href = page[kind] || links[kind] || "";
    if (href !== AUTHOR[kind]) return "";
    return AUTHOR[kind];
  }

  function authorLinks(site) {
    var parts = [];
    var uk = authorHref(site, "uk");
    var us = authorHref(site, "us");
    if (uk) parts.push('<a href="' + esc(uk) + '" target="_blank" rel="noopener">Amazon UK</a>');
    if (us) parts.push('<a href="' + esc(us) + '" target="_blank" rel="noopener">Amazon US</a>');
    if (!parts.length) return "";
    var joined = parts.length === 2 ? parts[0] + " and " + parts[1] : parts[0];
    return '<p class="author-links">Nova Thalen on ' + joined + ".</p>";
  }

  function authorPageLinks(site) {
    var uk = authorHref(site, "uk");
    var us = authorHref(site, "us");
    var html = "";
    if (uk) {
      html += '<a class="store-link" href="' + esc(uk) + '" target="_blank" rel="noopener">Amazon UK author page</a>';
    }
    if (us) {
      html += '<a class="store-link" href="' + esc(us) + '" target="_blank" rel="noopener">Amazon US author page</a>';
    }
    return html ? '<div class="store-links">' + html + "</div>" : "";
  }

  function seriesOverview(series) {
    if (typeof series.series_overview === "string" && series.series_overview) {
      return paragraphs([series.series_overview], "series-blurb");
    }
    return paragraphs(series.series_blurb, "series-blurb");
  }

  function notesModifier(series) {
    var notes = series && series.contentNotes ? series.contentNotes : {};
    if (notes.modifier === "starlit" || notes.modifier === "exiled" || notes.modifier === "nocturne") {
      return notes.modifier;
    }
    if (series && series.id === "starlit-mates-universe") return "starlit";
    if (series && series.id === "the-exiled-bonds") return "exiled";
    if (series && series.id === "the-nocturne-covenant") return "nocturne";
    return "";
  }

  function notesLinkTarget(series, key) {
    if (key === "book1") {
      var books = booksInOrder(series);
      var first = null;
      books.forEach(function (book) {
        if (!first && Number(book.number) === 1) first = book;
      });
      if (!first) first = books[0];
      return first ? { href: bookHref(first), title: first.title } : null;
    }
    if (key === "boxset") {
      var boxset = seriesBoxset(series);
      return boxset ? { href: bookHref(boxset), title: "Books 1–6 Complete Series Boxset" } : null;
    }
    return null;
  }

  function renderNotesPart(series, part) {
    if (typeof part === "string") return esc(part);
    if (part && part.link) {
      var target = notesLinkTarget(series, part.link);
      if (!target) return "";
      var linked = '<a href="' + esc(target.href) + '">' + esc(part.label || target.title) + "</a>";
      return part.em ? "<em>" + linked + "</em>" : linked;
    }
    var text = esc(part && part.text ? part.text : "");
    return part && part.em ? "<em>" + text + "</em>" : text;
  }

  function contentNotesHtml(series) {
    var notes = series && series.contentNotes;
    var modifier = notesModifier(series);
    if (!notes || !Array.isArray(notes.items) || !notes.items.length || !modifier) return "";
    var items = notes.items.map(function (item) {
      var body = Array.isArray(item.parts)
        ? item.parts.map(function (part) { return renderNotesPart(series, part); }).join("")
        : esc(item.text || "");
      return "<li><strong>" + esc(item.label) + ":</strong> " + body + "</li>";
    }).join("");
    return '<details class="nt-notes nt-notes--' + modifier + '">'
      + "<summary>" + esc(notes.summary) + "</summary>"
      + '<div class="nt-notes__body"><ul>' + items + "</ul></div>"
      + "</details>";
  }

  function paragraphs(items, className) {
    if (!Array.isArray(items)) return "";
    var html = items.filter(function (item) { return item; }).map(function (item) {
      return "<p>" + esc(item) + "</p>";
    }).join("");
    if (!html) return "";
    return '<div class="' + className + '">' + html + "</div>";
  }

  function statusMarkup(site, series) {
    var line = series.status_label || countLine(site, series);
    var cls = series.status_label ? "status-label" : "count";
    return '<p class="' + cls + '">' + esc(line) + "</p>";
  }

  function startHref(series) {
    var books = booksInOrder(series);
    var first = null;
    books.forEach(function (book) {
      if (!first && Number(book.number) === 1) first = book;
    });
    if (!first) first = books[0];
    if (!first) return "";
    return "#" + bookAnchor(first);
  }

  function seriesFolder(series) {
    if (series && /^[a-z0-9-]+$/.test(series.path || "")) return series.path;
    return "";
  }

  function seriesHref(series) {
    var folder = seriesFolder(series);
    if (folder) return rootRel(folder + "/");
    return rootRel("series.html?s=" + encodeURIComponent(series && series.id ? series.id : ""));
  }

  /* Keep in step with slugify() in scripts/build.js. */
  function bookSlug(title) {
    return String(title || "")
      .toLowerCase()
      .replace(/['’]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function itemSlug(item) {
    if (item && typeof item.slug === "string" && /^[a-z0-9-]+$/.test(item.slug)) return item.slug;
    return bookSlug(item && item.title);
  }

  function isBoxset(item) {
    return !!(item && item.kind === "boxset");
  }

  function seriesBoxset(series) {
    return series && series.boxset && isBoxset(series.boxset) ? series.boxset : null;
  }

  function bookHref(book) {
    return rootRel("books/" + itemSlug(book) + "/");
  }

  function bookAnchor(book) {
    var n = Number(book.number);
    if (!isFinite(n) || Math.round(n) !== n || n < 1) return "book";
    return "book-" + n;
  }

  function booksInOrder(series) {
    return (series.books || []).slice().sort(function (a, b) {
      return Number(a.number) - Number(b.number);
    });
  }

  function coverAlt(series, book) {
    if (isBoxset(book)) {
      return book.title + " by Nova Thalen, complete series boxset of " + series.name + " cover";
    }
    return book.title + " by Nova Thalen, book " + book.number + " of " + series.name + " cover";
  }

  function countLine(site, series) {
    var books = series.books || [];
    var planned = series.book_count_planned || books.length;
    var live = books.filter(function (book) { return isLive(site, book); }).length;
    var total = planned === 1 ? "1 book" : planned + " books";
    if (live === planned) return total;
    var onKindle = live === 1 ? "1 on Kindle" : live + " on Kindle";
    return total + " · " + onKindle;
  }

  function formatDuration(seconds) {
    if (typeof seconds !== "number" || !isFinite(seconds)) return "";
    var rounded = Math.round(seconds);
    return rounded === 1 ? "1 second" : rounded + " seconds";
  }

  function setMeta(attr, key, value) {
    var el = document.head.querySelector("meta[" + attr + '="' + key + '"]');
    if (el && value) el.setAttribute("content", value);
  }

  function loadCatalogue() {
    var url = new URL(rootRel("data/catalogue.json"), document.baseURI);
    return fetch(url.href).then(function (response) {
      if (!response.ok) throw new Error("catalogue");
      return response.json();
    });
  }

  function showError(message) {
    var slot = document.getElementById("series-root")
      || document.getElementById("series-list")
      || document.getElementById("video-list");
    if (slot && slot.getAttribute("data-static") === "true") return;
    var page = document.body && document.body.dataset.page;
    if (!slot && (page === "book" || page === "series-page")) return;
    var p = document.createElement("p");
    p.className = "notice";
    p.textContent = message;
    if (slot) {
      slot.textContent = "";
      slot.appendChild(p);
      return;
    }
    var main = document.getElementById("content");
    if (main) main.appendChild(p);
  }

  function syncReadingLine(data) {
    var line = data.site && data.site.reading_line;
    if (!line) return;
    document.querySelectorAll("[data-reading-line]").forEach(function (el) {
      el.textContent = line;
    });
  }

  function initNavToggle() {
    var toggle = document.querySelector(".nav-toggle");
    var panel = document.getElementById("site-nav");
    if (!toggle || !panel) return;
    var mq = window.matchMedia("(min-width: 1100px)");

    function sync() {
      if (mq.matches) {
        panel.classList.remove("is-open");
        toggle.hidden = true;
        toggle.textContent = "Menu";
        toggle.setAttribute("aria-expanded", "false");
      } else {
        toggle.hidden = false;
        var open = panel.classList.contains("is-open");
        toggle.textContent = open ? "Close" : "Menu";
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      }
    }

    toggle.addEventListener("click", function () {
      if (mq.matches) return;
      var open = panel.classList.toggle("is-open");
      toggle.textContent = open ? "Close" : "Menu";
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    panel.addEventListener("click", function (event) {
      if (!mq.matches && event.target.closest("a")) {
        panel.classList.remove("is-open");
        toggle.textContent = "Menu";
        toggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && panel.classList.contains("is-open")) {
        panel.classList.remove("is-open");
        toggle.textContent = "Menu";
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });

    if (typeof mq.addEventListener === "function") mq.addEventListener("change", sync);
    sync();
  }

  function renderNav(data) {
    var nav = document.getElementById("site-nav");
    if (!nav) return;
    var page = document.body.dataset.page;
    var slug = new URLSearchParams(location.search).get("s");
    var seriesKey = document.body.dataset.series || "";
    var pathName = location.pathname.replace(/index\.html$/i, "");
    var html = data.series.map(function (series) {
      var folder = seriesFolder(series);
      var current = (page === "series" && slug === series.id)
        || seriesKey === series.id
        || (folder && pathName.indexOf("/" + folder + "/") !== -1);
      var label = series.name;
      if (folder === "starlit-mates") label = "Starlit Mates";
      else if (folder === "exiled-bonds") label = "The Exiled Bonds";
      return '<a href="' + esc(seriesHref(series)) + '"' + (current ? ' aria-current="page"' : "") + ">" + esc(label) + "</a>";
    }).join("");
    html += '<a href="' + esc(rootRel("videos/")) + '"' + (page === "videos" ? ' aria-current="page"' : "") + ">Videos</a>";
    html += '<a href="' + esc(rootRel("about.html")) + '"' + (page === "about" ? ' aria-current="page"' : "") + ">About</a>";
    html += '<a href="' + esc(rootRel("newsletter/")) + '"' + (page === "newsletter" ? ' aria-current="page"' : "") + ">Newsletter</a>";
    nav.innerHTML = html;
    var brand = document.querySelector(".brand");
    if (brand && page === "home") brand.setAttribute("aria-current", "page");
  }

  function placeholder(book, soon) {
    return '<div class="placeholder" aria-hidden="true">'
      + '<span class="placeholder-ring"></span>'
      + '<p class="placeholder-kicker">Book ' + Number(book.number) + "</p>"
      + '<p class="placeholder-title">' + esc(book.title) + "</p>"
      + (soon ? '<p class="placeholder-soon">' + esc(SOON) + "</p>" : "")
      + "</div>";
  }

  function storeAria(book, label) {
    return "Read " + book.title + " on " + label + " (Kindle+)";
  }

  function cardStoreButton(site, book, kind, label) {
    var href = shopHref(book, kind);
    return '<a class="book-card-store" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(storeAria(book, label)) + '">' + esc(label) + "</a>";
  }

  function cardStoreLinks(site, book) {
    if (!isLive(site, book)) return "";
    return '<p class="book-card-kindle">Read with Kindle+</p>'
      + '<div class="book-card-actions">'
      + cardStoreButton(site, book, "uk", "Amazon UK")
      + cardStoreButton(site, book, "us", "Amazon US")
      + "</div>";
  }

  function bookCard(site, series, book, eager) {
    var src = assetSrc(book.cover);
    var live = isLive(site, book);
    var visual = src
      ? '<img src="' + esc(src) + '" width="' + px(book.cover_width, 600) + '" height="' + px(book.cover_height, 960) + '" alt="' + esc(coverAlt(series, book)) + '"' + (eager ? "" : ' loading="lazy"') + ' decoding="async">'
      : placeholder(book, !live);
    var tagline = book.tagline ? '<span class="book-card-tagline">' + esc(book.tagline) + "</span>" : "";
    return '<li><article class="book-card">'
      + '<a class="book-card-link" href="' + esc(bookHref(book)) + '">'
      + visual
      + '<span class="book-card-title">' + esc(book.title) + "</span>"
      + tagline
      + "</a>"
      + cardStoreLinks(site, book)
      + "</article></li>";
  }

  function boxsetFeature(site, series, headingTag) {
    var boxset = seriesBoxset(series);
    if (!boxset || !isLive(site, boxset)) return "";
    var src = assetSrc(boxset.cover);
    var href = bookHref(boxset);
    var heading = headingTag || "h2";
    var visual = src
      ? '<a href="' + esc(href) + '"><img src="' + esc(src) + '" width="' + px(boxset.cover_width, 600) + '" height="' + px(boxset.cover_height, 960) + '" alt="' + esc(coverAlt(series, boxset)) + '" decoding="async"></a>'
      : "";
    var tagline = boxset.tagline ? '<p class="book-tagline">' + esc(boxset.tagline) + "</p>" : "";
    var blurb = boxset.blurb ? '<p class="blurb">' + esc(boxset.blurb) + "</p>" : "";
    var heat = '<p class="boxset-heat">High-heat alien romance with explicit, on-the-page love scenes for adult readers (18+). Every couple reaches a guaranteed happy ending.</p>';
    var cta = series.cta ? '<p class="cta-badge">' + esc(series.cta) + "</p>" : "";
    return '<section class="boxset-feature" aria-labelledby="boxset-heading">'
      + '<article class="book boxset-banner">'
      + '<div class="book-cover">' + visual + "</div>"
      + '<div class="book-copy">'
      + '<p class="book-kicker">Complete Series Boxset · Books 1 to 6</p>'
      + "<" + heading + ' id="boxset-heading"><a href="' + esc(href) + '">' + esc(boxset.title) + "</a></" + heading + ">"
      + tagline
      + blurb
      + heat
      + cta
      + '<div class="store-links">'
      + storeLink(shopHref(boxset, "uk"), "Amazon UK", boxset)
      + storeLink(shopHref(boxset, "us"), "Amazon US", boxset)
      + "</div>"
      + "</div></article></section>";
  }

  function seriesCard(site, series, seriesIndex) {
    var books = booksInOrder(series);
    var cta = series.cta ? '<p class="cta-badge">' + esc(series.cta) + "</p>" : "";
    var intro = series.intro ? '<p class="intro">' + esc(series.intro) + "</p>" : "";
    var note = series.reading_note ? '<p class="reading-note">' + esc(series.reading_note) + "</p>" : "";
    var first = null;
    books.forEach(function (book) {
      if (!first && Number(book.number) === 1) first = book;
    });
    if (!first) first = books[0];
    var links = '<p class="card-links">'
      + (first ? '<a class="text-link" href="' + esc(bookHref(first)) + '">Start here: Book 1</a>' : "")
      + '<a class="text-link" href="' + esc(seriesHref(series)) + '">View the series</a></p>';
    return '<article class="series-card" style="' + accentStyle(series.accent) + '" data-series-id="' + esc(series.id) + '">'
      + statusMarkup(site, series)
      + '<h2><a href="' + esc(seriesHref(series)) + '">' + esc(series.name) + "</a></h2>"
      + intro
      + seriesOverview(series)
      + contentNotesHtml(series)
      + note
      + cta
      + boxsetFeature(site, series, "h3")
      + '<ul class="book-grid">'
      + books.map(function (book, index) {
        return bookCard(site, series, book, seriesIndex === 0 && index < 4);
      }).join("")
      + "</ul>"
      + links
      + "</article>";
  }

  function storeLink(href, label, book) {
    return '<a class="store-link" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(storeAria(book, label)) + '">' + esc(label) + "</a>";
  }

  function renderBook(site, series, book) {
    var live = isLive(site, book);
    var src = assetSrc(book.cover);
    var pageHref = bookHref(book);
    var visual = src
      ? '<a href="' + esc(pageHref) + '"><img src="' + esc(src) + '" width="' + px(book.cover_width, 600) + '" height="' + px(book.cover_height, 960) + '" alt="' + esc(coverAlt(series, book)) + '" loading="lazy" decoding="async"></a>'
      : placeholder(book, !live);
    var planned = series.book_count_planned || (series.books || []).length;
    var cta = series.cta ? '<p class="cta-badge">' + esc(series.cta) + "</p>" : "";
    var badge = book && book.status === "launching" ? LAUNCH : SOON;
    var actions = live
      ? cta + '<div class="store-links">'
        + storeLink(shopHref(book, "uk"), "Amazon UK", book)
        + storeLink(shopHref(book, "us"), "Amazon US", book)
        + "</div>"
      : cta + '<div class="launch-note"><p class="soon-badge">' + esc(badge) + '</p>'
        + '<p class="card-links"><a class="text-link" href="#newsletter">Join the newsletter</a></p>'
        + authorPageLinks(site) + "</div>";
    var copy = paragraphs(book.description, "description");
    if (!copy && book.blurb) copy = '<p class="blurb">' + esc(book.blurb) + "</p>";
    var who = book.characters ? '<p class="characters">' + esc(book.characters) + "</p>" : "";
    var tagline = book.tagline ? '<p class="book-tagline">' + esc(book.tagline) + "</p>" : "";
    return '<article class="book' + (live ? "" : " is-soon") + '" id="' + bookAnchor(book) + '">'
      + '<div class="book-cover">' + visual + "</div>"
      + '<div class="book-copy">'
      + '<p class="book-kicker">Book ' + Number(book.number) + " of " + Number(planned) + "</p>"
      + '<h2><a href="' + esc(pageHref) + '">' + esc(book.title) + "</a></h2>"
      + who
      + tagline
      + copy
      + actions
      + "</div></article>";
  }

  function videoFigure(video) {
    var file = assetSrc(video.file);
    if (!file) return "";
    var poster = assetSrc(video.poster);
    var caption = video.caption || "Clip";
    var bits = [];
    if (video.book) bits.push(video.book);
    var duration = formatDuration(video.duration_seconds);
    if (duration) bits.push(duration);
    return '<figure class="clip">'
      + '<video controls preload="none" muted playsinline'
      + (poster ? ' poster="' + esc(poster) + '"' : "")
      + ' width="' + px(video.width, 406) + '" height="' + px(video.height, 720) + '"'
      + ' aria-label="' + esc(caption) + '">'
      + '<source src="' + esc(file) + '" type="video/mp4">'
      + "</video>"
      + "<figcaption><p class=\"clip-caption\">" + esc(video.caption || "") + "</p>"
      + (bits.length ? '<p class="clip-meta">' + esc(bits.join(" · ")) + "</p>" : "")
      + "</figcaption></figure>";
  }

  function renderLegend(data) {
    var el = document.getElementById("series-legend");
    var heading = document.getElementById("series-heading");
    var series = Array.isArray(data.series) ? data.series : [];
    if (heading) {
      var n = series.length;
      var complete = series.filter(function (item) {
        return /complete/i.test(item.status_label || "");
      }).length;
      if (n === 1) heading.textContent = complete === 1 ? "One complete series" : "One series";
      else if (complete === n && n === 2) heading.textContent = "Two complete series";
      else if (complete === 2 && n === 3) heading.textContent = "Two complete series and one in progress";
      else heading.textContent = "Series in reading order";
    }
    if (!el) return;
    var bits = series.map(function (item) {
      if (item.accent_label) return item.name + " is marked in " + item.accent_label;
      return item.name;
    });
    if (!bits.length) return;
    el.textContent = bits.join(". ") + ".";
  }

  function renderHome(data) {
    var host = document.getElementById("series-list");
    if (!host) return;
    renderLegend(data);
    if (host.getAttribute("data-static") === "true") return;
    host.innerHTML = data.series.map(function (series, index) {
      return seriesCard(data.site, series, index);
    }).join("");
  }

  function renderSeries(data) {
    var host = document.getElementById("series-root");
    if (!host) return;
    var slug = new URLSearchParams(location.search).get("s");
    var series = data.series.find(function (item) { return item.id === slug; });
    if (!series) {
      document.title = "Series not found · Nova Thalen";
      setMeta("property", "og:title", document.title);
      setMeta("name", "twitter:title", document.title);
      setMeta("name", "robots", "noindex");
      var items = data.series.map(function (item) {
        return '<li><a href="' + esc(seriesHref(item)) + '">' + esc(item.name) + "</a></li>";
      }).join("");
      host.innerHTML = '<div class="notice"><h1>This series is not in the catalogue</h1>'
        + "<p>Choose a series from the list, or return to the home page.</p>"
        + '<ul class="series-choices">' + items + "</ul>"
        + '<p><a href="' + esc(rootRel("index.html")) + '">All series</a></p></div>';
      return;
    }

    document.body.style.setProperty("--accent", validAccent(series.accent));
    var title = series.name + " · Nova Thalen";
    var description = series.name + " by Nova Thalen. " + (series.intro || "In reading order.") + " " + (data.site.reading_line || "");
    document.title = title;
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    var root = String(data.site.url || "").replace(/\/$/, "");
    var folder = seriesFolder(series);
    var pageUrl = folder
      ? root + "/" + folder + "/"
      : root + "/series.html?s=" + encodeURIComponent(series.id);
    setMeta("property", "og:url", pageUrl);
    var canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", pageUrl);
    var ordered = booksInOrder(series);
    var first = ordered.filter(function (book) { return safeAsset(book.cover); })[0];
    if (first && root) {
      var image = root + "/" + safeAsset(first.cover);
      setMeta("property", "og:image", image);
      setMeta("name", "twitter:image", image);
      var alt = coverAlt(series, first);
      setMeta("property", "og:image:alt", alt);
      setMeta("name", "twitter:image:alt", alt);
    }

    var clips = (data.videos || []).filter(function (video) { return video.series_id === series.id; });
    var clipBlock = clips.length
      ? '<section class="clip-group" aria-labelledby="clips-heading"><h2 id="clips-heading">Clips</h2><div class="clip-list">'
        + clips.map(videoFigure).join("") + "</div></section>"
      : "";
    var intro = series.intro ? '<p class="intro">' + esc(series.intro) + "</p>" : "";
    var note = series.reading_note ? '<p class="reading-note">' + esc(series.reading_note) + "</p>" : "";
    var start = startHref(series);
    var startLink = start ? '<p class="card-links"><a class="text-link" href="' + esc(start) + '">Start here: Book 1</a></p>' : "";
    host.innerHTML = '<header class="series-intro"><p class="back"><a href="' + esc(rootRel("index.html")) + '">All series</a></p>'
      + statusMarkup(data.site, series)
      + "<h1>" + esc(series.name) + "</h1>"
      + intro
      + seriesOverview(series)
      + contentNotesHtml(series)
      + note
      + startLink
      + authorLinks(data.site)
      + "</header>"
      + boxsetFeature(data.site, series, "h2")
      + '<section class="books" aria-label="Books in reading order">'
      + ordered.map(function (book) { return renderBook(data.site, series, book); }).join("")
      + "</section>"
      + clipBlock;
  }

  function renderVideos(data) {
    var host = document.getElementById("video-list");
    if (!host) return;
    var groups = data.series.map(function (series) {
      var list = (data.videos || []).filter(function (video) { return video.series_id === series.id; });
      if (!list.length) return "";
      var safe = /^[a-z0-9-]+$/i.test(series.id || "") ? ' id="' + esc(series.id) + '"' : "";
      return "<section" + safe + ' class="clip-group" style="' + accentStyle(series.accent) + '">'
        + '<h2><a href="' + esc(seriesHref(series)) + '">' + esc(series.name) + "</a></h2>"
        + '<div class="clip-list">' + list.map(videoFigure).join("") + "</div></section>";
    }).join("");
    host.innerHTML = groups || '<p class="notice">No clips are in the catalogue yet.</p>';
  }

  function revealHash() {
    if (!location.hash) return;
    var id = "";
    try {
      id = decodeURIComponent(location.hash.slice(1));
    } catch (error) {
      return;
    }
    if (!/^[A-Za-z0-9_-]+$/.test(id)) return;
    var el = document.getElementById(id);
    if (!el) return;
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }

  function boot() {
    initNavToggle();
    loadCatalogue().then(function (data) {
      if (!data || !Array.isArray(data.series)) {
        showError("The catalogue could not be loaded.");
        return;
      }
      try {
        syncReadingLine(data);
        renderNav(data);
        var page = document.body.dataset.page;
        if (page === "home") renderHome(data);
        else if (page === "series") renderSeries(data);
        else if (page === "videos") renderVideos(data);
        revealHash();
      } catch (error) {
        showError("The catalogue could not be shown.");
      }
    }).catch(function () {
      showError("The catalogue could not be loaded.");
    });
  }

  boot();
})();
