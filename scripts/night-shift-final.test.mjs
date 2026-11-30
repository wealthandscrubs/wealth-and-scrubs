import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { load } from "cheerio";

// Validate the generated article after an Eleventy build.
const route = "/2026/06/23/staying-healthy-on-night-shift/";
const canonical = "https://wealthandscrubs.com" + route;
const $ = load(fs.readFileSync("_site" + route + "index.html", "utf8"));
const meta = (attribute, value) => $(`meta[${attribute}="${value}"]`).attr("content");
const title = "Night Shift Survival Guide for Nurses | Wealth & Scrubs";
const description = "Survive night shift with practical nursing tips, sleep strategies, work essentials, an interactive savings calculator and a night shift survival checklist.";

test("SEO, social metadata, and canonical describe the approved article", () => {
  assert.equal($("title").text(), title);
  assert.equal(meta("name", "description"), description);
  assert.equal($("link[rel=canonical]").attr("href"), canonical);
  assert.equal(meta("property", "og:url"), canonical);
  assert.equal(meta("property", "og:type"), "article");
  for (const [attribute, prefix] of [["property", "og"], ["name", "twitter"]]) {
    assert.equal(meta(attribute, prefix + ":title"), title);
    assert.equal(meta(attribute, prefix + ":description"), description);
    assert.equal(meta(attribute, prefix + ":image"), "https://wealthandscrubs.com/assets/uploads/night-shift-nurse-editorial.webp");
    assert.ok(meta(attribute, prefix + ":image:alt").includes("Nurse in plum scrubs"));
  }
  assert.equal(meta("property", "og:image:width"), "1536");
  assert.equal(meta("property", "og:image:height"), "1024");
  assert.equal(meta("property", "og:image:type"), "image/webp");
  assert.equal(meta("name", "twitter:card"), "summary_large_image");
  assert.equal(meta("name", "robots"), "index, follow");
  assert.equal(meta("name", "googlebot"), "index, follow");
});

test("BlogPosting preserves publication and records the actual review date", () => {
  const schema = JSON.parse($("script[type='application/ld+json']").text());
  const article = schema["@graph"].find(item => item["@type"] === "BlogPosting");
  assert.equal(article.headline, "The Night Shift Survival Guide");
  assert.equal(article.description, description);
  assert.equal(article.datePublished, "2026-06-23T00:00:00.000Z");
  assert.equal(article.dateModified, "2026-11-30T00:00:00.000Z");
  assert.equal(meta("property", "article:published_time"), article.datePublished);
  assert.equal(meta("property", "article:modified_time"), article.dateModified);
  assert.equal(article.mainEntityOfPage, canonical);
  assert.equal(article.image, meta("property", "og:image"));
  assert.ok(article.author.name.includes("Brooke"));
  const sitemap = load(fs.readFileSync("_site/sitemap.xml", "utf8"), { xmlMode: true });
  const entry = sitemap("url").filter((_, el) => sitemap(el).find("loc").text() === canonical);
  assert.equal(entry.find("lastmod").text(), article.dateModified);
});

test("heading hierarchy, image descriptions, and index anchors are intact", () => {
  assert.equal($("h1").length, 1);
  assert.equal($("h1").text(), "The Night Shift Survival Guide");
  const ids = $("[id]").map((_, el) => $(el).attr("id")).get();
  assert.equal(new Set(ids).size, ids.length);
  let previous = 1;
  $(".night-shift-article :is(h1,h2,h3,h4,h5,h6)").each((_, el) => {
    const level = Number(el.tagName.slice(1));
    assert.ok(level <= previous + 1, $(el).text());
    previous = level;
  });
  assert.equal($(".night-shift-index a").length, 10);
  $(".night-shift-index a").each((_, el) => assert.ok(ids.includes($(el).attr("href").slice(1))));
  $(".night-shift-article img").each((_, el) => {
    assert.ok($(el).attr("alt")?.trim());
    assert.ok(Number($(el).attr("width")) > 0);
    assert.ok(Number($(el).attr("height")) > 0);
  });
  assert.equal($(".night-shift-hero img").attr("loading"), "eager");
  assert.equal($(".night-shift-hero img").attr("fetchpriority"), "high");
  $(".night-shift-hero img,.night-shift-photo img").each((_, el) => {
    assert.equal($(el).attr("srcset").split(",").length, 3);
    assert.ok($(el).attr("srcset").includes("480w"));
  });
  $(".night-shift-content img").each((_, el) => assert.equal($(el).attr("loading"), "lazy"));
});

test("only the approved affiliate link appears and disclosure precedes recommendations", () => {
  const links = $(".night-shift-article a[rel~=sponsored]");
  assert.equal(links.length, 1);
  assert.equal(links.attr("href"), "https://uniformadvantage.sjv.io/rEyxQd");
  assert.ok(links.attr("rel").includes("nofollow"));
  assert.ok(links.attr("rel").includes("noopener"));
  assert.equal($(".night-shift-disclosure").length, 1);
  const html = $(".night-shift-article").html();
  assert.ok(html.indexOf("night-shift-disclosure") < html.indexOf('class="night-shift-section night-shift-section--blush night-shift-bag"'));
  assert.equal($(".night-shift-disclosure a").attr("href"), "/affiliate-disclosure/");
  assert.equal($(".night-shift-article a[href]").filter((_, el) => /amzn\.to|amazon\.|ibotta|twopages|cerqular/i.test($(el).attr("href"))).length, 0);
  assert.doesNotMatch($("body").text(), /Amazon Associates|As an Amazon Associate/i);
});
