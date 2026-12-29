import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import sharp from "sharp";
import { guides, getGuide, source } from "../lib/guides";
import { featured } from "../lib/featured";

test("each guide has a distinct focus, original sections and links to other guides", () => {
  assert.ok(guides.length >= 56);
  const bodies = new Set();
  const links = new Set();
  for (const field of ["keyword","slug","answer","title","description"] as const) {
    assert.equal(new Set(guides.map(g=>g[field].trim().toLowerCase())).size,guides.length,field);
  }
  for (const g of guides) {
    assert.match(g.slug,/^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(g.sections.length >= 4);
    assert.equal(new Set(g.sections.map(s=>s.id)).size,g.sections.length);
    const destinations = [...g.related];
    for (const section of g.sections) {
      assert.ok(!bodies.has(section.body),g.slug);
      bodies.add(section.body);
      if (section.reference) assert.match(source(section.reference).href,/^https:\/\/(support\.reddithelp\.com|developers\.google\.com)\//);
      if (section.link) destinations.push(section.link.slug);
    }
    assert.equal(new Set(destinations).size,destinations.length,g.slug);
    for (const slug of destinations) {
      assert.notEqual(g.slug,slug);
      assert.ok(getGuide(slug),slug);
      links.add(slug);
    }
  }
  assert.equal(links.size,guides.length);
});

test("every article has unique art, alt text and a working small thumbnail",async()=>{
  const art = new Set();
  const alt = new Set();
  for (const g of guides) {
    const {image,alt: description} = featured(g.slug);
    alt.add(description);
    const bytes = await readFile("public" + image);
    const large = await sharp(bytes).metadata();
    const thumb = await sharp("public/guides/" + g.slug + ".webp").metadata();
    assert.deepEqual([large.width,large.height,thumb.width,thumb.height],[1200,630,480,252]);
    art.add(bytes.toString("base64"));
  }
  assert.equal(art.size,guides.length);
  assert.equal(alt.size,guides.length);
});
