import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = "http://127.0.0.1:" + Number(process.env.TEST_PORT || 3210);
const site = "https://growmysub.com";
const browser = await chromium.launch({channel:"chrome", headless:true});
try {
  const page = await browser.newPage({javaScriptEnabled:false, viewport:{width:814,height:764}});
  await page.route("**/*", route => new URL(route.request().url()).origin === base ? route.continue() : route.abort());
  const robots = await page.request.get(base + "/robots.txt");
  assert.equal(robots.status(),200);
  assert.match(robots.headers()["content-type"],/text\/plain/);
  const rules = await robots.text();
  assert.ok(rules.includes("Sitemap: " + site + "/sitemap.xml"));
  assert.match(rules,/User-Agent: \*\s+Allow: \/\s+Disallow: \/api\//i);
  assert.deepEqual(rules.match(/^Disallow: .+$/gmi),["Disallow: /api/"]);

  const iconRequest = {headers: {"User-Agent": "Googlebot-Image/1.0"}, maxRedirects: 0};
  const png = await page.request.get(base + "/favicon.png", iconRequest);
  assert.equal(png.status(), 200);
  assert.match(png.headers()["content-type"], /^image\/png/);
  const logo = await png.body();
  assert.deepEqual([logo.readUInt32BE(16), logo.readUInt32BE(20)], [192, 192]);
  const ico = await page.request.get(base + "/favicon.ico", iconRequest);
  assert.equal(ico.status(), 200);
  assert.match(ico.headers()["content-type"], /^image\/(x-icon|vnd\.microsoft\.icon)/);
  const directory = await ico.body();
  assert.equal(directory.readUInt16LE(2), 1);
  const sizes = Array.from({length: directory.readUInt16LE(4)}, (_, i) => directory[6 + 16 * i]);
  assert.deepEqual(sizes, [16, 32, 48, 96, 192]);

  const xml = await page.request.get(base + "/sitemap.xml");
  assert.equal(xml.status(),200);
  assert.match(xml.headers()["content-type"], /xml/);
  const entries = await page.evaluate(text => {
    const sitemap = new DOMParser().parseFromString(text,"application/xml");
    return Array.from(sitemap.querySelectorAll("url"), entry=>({
      url: entry.querySelector(":scope > loc").textContent,
      image: entry.getElementsByTagNameNS("http://www.google.com/schemas/sitemap-image/1.1","loc")[0]?.textContent
    }));
  },await xml.text());
  const urls = entries.map(entry=>entry.url);
  const posts = urls.filter(url=>url.startsWith(site + "/blog/"));
  assert.ok(posts.length >= 56);
  const keywords = new Set(), illustrated = new Set();
  const incoming = new Map(posts.map(post=>[new URL(post).pathname,0]));
  assert.deepEqual(urls,[site+"/",site+"/contact",site+"/blog",...posts]);
  assert.equal(new Set(urls).size,urls.length);
  const titles = new Set();
  const descriptions = new Set();
  const ids = new Map();
  const links = [];
  for (const url of urls) {
    const path = new URL(url).pathname;
    assert.equal(url,site + path);
    const response = await page.goto(base + path, {waitUntil:"load"});
    assert.equal(response.status(),200,path);
    assert.equal(response.url(),base+path);
    assert.doesNotMatch(response.headers()["x-robots-tag"] ?? "",/noindex/i);
    const info = await page.evaluate(() => ({
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.content,
      robots: [...document.querySelectorAll('meta[name="robots"]')].map(m=>m.content),
      canonical: [...document.querySelectorAll('link[rel="canonical"]')].map(a=>a.href),
      icons: [...document.head.querySelectorAll('link[rel~="icon"]')].map(link=>link.href),
      og: document.querySelector('meta[property="og:url"]')?.content,
      image: document.querySelector('meta[property="og:image"]')?.content,
      headings: [...document.querySelectorAll("h1")].map(h=>h.textContent),
      json: [...document.querySelectorAll('script[type="application/ld+json"]')].map(s=>JSON.parse(s.textContent)),
      links: [...document.links].map(a=>a.href),
      ids: [...document.querySelectorAll("[id]")].map(el=>el.id)
    }));
    ids.set(path,new Set(info.ids));
    assert.equal(info.headings.length,1,path);
    assert.deepEqual(info.canonical,[url]);
    assert.ok(info.icons.includes(base + "/favicon.png"), path);
    assert.ok(info.icons.includes(base + "/favicon.ico"), path);
    assert.equal(new URL(info.og).href,url);
    assert.equal(info.robots.length,1);
    assert.doesNotMatch(info.robots[0],/noindex|nofollow|nosnippet/);
    assert.ok(info.title && info.description);
    titles.add(info.title);
    descriptions.add(info.description);
    for (const href of info.links) {
      const target = new URL(href);
      if (target.origin === base) links.push(target);
    }
    if (path === "/blog") {
      assert.equal(info.json[0]["@type"],"Blog");
      assert.deepEqual(info.json[0].blogPost.map(post=>post.url),posts);
      for (const post of posts) assert.ok(info.links.includes(base + new URL(post).pathname));
      assert.equal(await page.locator(".guide-entry img").count(),posts.length);
    }
    if (posts.includes(url)) {
      const [article,crumbs] = info.json[0]["@graph"];
      assert.equal(article["@type"],"BlogPosting");
      assert.equal(article.headline,info.headings[0]);
      assert.equal(article.url,url);
      assert.equal(article.image,info.image);
      assert.equal(article.image,entries.find(e=>e.url===url).image);
      assert.ok(article.keywords?.trim());
      keywords.add(article.keywords.toLowerCase());
      const feature = await page.locator("img.feature-image").evaluate(el=>[el.getAttribute("src"),el.alt,el.naturalWidth,el.naturalHeight]);
      assert.equal(feature[0],new URL(info.image).pathname);
      assert.ok(feature[1].length>10);
      assert.deepEqual(feature.slice(2),[1200,630]);
      illustrated.add(feature[0]);
      const linked = new Set(info.links.map(h=>new URL(h)).filter(u=>u.origin===base && u.pathname.startsWith("/blog/") && u.pathname!==path).map(u=>u.pathname));
      assert.ok(linked.size >= 3,path);
      for (const destination of linked) incoming.set(destination,incoming.get(destination)+1);
      assert.equal(article.dateModified,await page.locator("time").getAttribute("datetime"));
      assert.equal(crumbs["@type"],"BreadcrumbList");
      assert.equal(crumbs.itemListElement.at(-1).item,url);
      assert.ok(await page.locator(".guide-text section").count() >= 4);
      assert.ok(info.links.some(link=>link.startsWith("https://support.reddithelp.com/")));
      const cover = await page.request.get(base + new URL(info.image).pathname);
      assert.equal(cover.status(),200,path);
      assert.match(cover.headers()["content-type"],/image\/png/);
      const bytes = await cover.body();
      assert.deepEqual([bytes.readUInt32BE(16),bytes.readUInt32BE(20)],[1200,630]);
    }
    if (path.startsWith("/blog")) {
      for (const width of [320,390,640,760,761,814,1024,1440]) {
        await page.setViewportSize({width,height:844});
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width,path + " at " + width);
      }
    }
  }
  assert.equal(titles.size,urls.length);
  assert.equal(descriptions.size,urls.length);
  assert.equal(keywords.size,posts.length);
  assert.equal(illustrated.size,posts.length);
  for (const [slug,count] of incoming) assert.ok(count>=1,"No inbound article link to "+slug);
  console.log([...incoming.values()].reduce((sum,count)=>sum+count,0)+" distinct article-to-article links and "+keywords.size+" primary queries checked.");
  for (const link of links) {
    assert.ok(ids.has(link.pathname),link.href);
    if (link.hash) assert.ok(ids.get(link.pathname).has(link.hash.slice(1)),link.href);
  }
  const missing = await page.goto(base+"/blog/no-such-article");
  assert.equal(missing.status(),404);
  assert.ok(await page.locator('meta[name="robots"][content*="noindex"]').count());
  console.log(urls.length+" pages passed HTML, canonical, sitemap, internal link and metadata checks without JavaScript.");
  console.log(posts.length+" guides passed structured data, cover image, responsive layout and missing article checks.");
} finally {
  await browser.close();
}
