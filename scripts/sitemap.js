const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const data = JSON.parse(fs.readFileSync(path.join(root, "data", "catalogue.json"), "utf8"));
const base = String(data.site.url || "").replace(/\/$/, "");
const paths = ["/", "/videos.html", "/about.html", "/privacy.html"].concat(
  data.series.map(function (series) {
    return "/series.html?s=" + encodeURIComponent(series.id);
  })
);

function xml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

const body = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  paths.map(function (item) {
    return "  <url><loc>" + xml(base + item) + "</loc></url>";
  }).join("\n"),
  "</urlset>",
  ""
].join("\n");

fs.writeFileSync(path.join(root, "sitemap.xml"), body);
