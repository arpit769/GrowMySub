import assert from "node:assert/strict";
import { chromium } from "playwright";
import axe from "axe-core";

const base = "http://127.0.0.1:" + Number(process.env.TEST_PORT || 3210);
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const page = await browser.newPage({ reducedMotion: "reduce", viewport: {width:1440, height:960} });
  const errors = [];
  const violations = new Set();
  page.on("pageerror", error => errors.push(error.message));
  const attempts = [];
  let respond;
  await page.route("**/*", route => {
    const request = route.request();
    if (new URL(request.url()).origin !== base) return route.abort();
    // Never let the browser send an application to a configured server.
    if (request.method() === "POST" && new URL(request.url()).pathname === "/api/applications") {
      attempts.push(request);
      return respond ? respond(route) : route.abort();
    }
    return route.continue();
  });
  await page.goto(base, {waitUntil: "networkidle"});
  const click = name => page.getByRole("button", {name,exact:true}).first().click({timeout:4000});
  const field = name => page.locator('[name="' + name + '"]');
  async function scan() {
    await page.addScriptTag({content: axe.source});
    const issues = await page.evaluate(async () => (await window.axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a","wcag2aa","wcag21a","wcag21aa"] }
    })).violations.map(v=>v.id+" "+v.nodes.map(n=>n.target+" "+n.failureSummary).join(" ")));
    for (const issue of issues) violations.add(issue);
  }
  assert.match(await page.title(), /GrowMySub/);
  await scan();
  await click("Switch to dark mode");
  await page.reload({waitUntil:"networkidle"});
  assert.equal(await page.locator("html").getAttribute("data-theme"),"dark");
  await scan();
  await click("Switch to light mode");
  const slider = page.getByRole("slider", {name:"Illustrative daily visits"});
  const dailyReadout = () => page.locator(".readout").innerText();
  assert.equal(await dailyReadout(), "Thu · 73,100");
  const plot = await page.locator(".chart").boundingBox();
  for (const [fraction, label] of [
    [.001, "Mon"], [1/7-.01, "Mon"], [1/7+.01, "Tue"], [2.5/7, "Wed"],
    [.5, "Thu"], [4.5/7, "Fri"], [5.5/7, "Sat"], [.999, "Sun"], [.5, "Thu"]
  ]) {
    await page.mouse.move(plot.x + fraction * plot.width, plot.y + plot.height/2);
    assert.equal((await dailyReadout()).slice(0,3),label);
  }
  await slider.press("ArrowLeft");
  assert.equal(await dailyReadout(), "Wed · 48,700");
  await click("Bar chart");
  assert.equal(await page.locator(".chart rect").count(), 7);
  assert.equal(await page.getByRole("button", {name:"Bar chart"}).getAttribute("aria-pressed"), "true");
  await click("Next report");
  assert.match(await page.locator(".report").innerText(),/Smart shopping/);
  assert.equal(await page.locator(".chart-intro strong").innerText(), "82,000");
  assert.equal(await dailyReadout(), "Wed · 11,500");
  await click("Previous report");
  await click("Line chart");
  assert.equal(await page.locator(".chart rect").count(), 0);
  assert.equal(await page.locator(".chart-intro strong").innerText(), "487,000");
  await slider.press("End");
  assert.equal(await dailyReadout(), "Sun · 109,600");
  await slider.press("Home");
  assert.equal(await dailyReadout(), "Mon · 44,600");
  const touch = await browser.newPage({ hasTouch: true, viewport: {width: 375, height: 820} });
  await touch.route("**/*", route => new URL(route.request().url()).origin === base ? route.continue() : route.abort());
  await touch.goto(base, {waitUntil:"networkidle"});
  const graph = await touch.locator(".chart").boundingBox();
  for (const [index, day] of ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].entries()) {
    await touch.touchscreen.tap(graph.x + (index + 0.5) * graph.width / 7, graph.y + graph.height / 2);
    assert.equal((await touch.locator(".readout").innerText()).slice(0,3),day);
  }
  await touch.close();
  const mainNav = page.getByRole("navigation",{name:"Main navigation"});
  const contactNav = mainNav.getByRole("link",{name:"Contact"});
  const navItems = [
    ["Growth plans", "/#pricing"], ["Contact", "/contact"], ["How it works", "/#how"],
    ["Results", "/#results"], ["FAQ", "/#faq"], ["Blog", "/blog"]
  ];
  async function checkHeader(width) {
    const mobile = width < 640;
    const header = await page.locator("header").boundingBox();
    assert.equal(header.y, 0);
    assert.ok(header.height <= 80);
    const controls = await page.locator("header .brand, header button:visible").evaluateAll(items =>
      items.map(el => {
        const {left, right, top, height} = el.getBoundingClientRect();
        return {left, right, center:top+height/2};
      }));
    assert.equal(controls.length, mobile ? 4 : 3);
    for (const [i,item] of controls.entries()) {
      assert.ok(Math.abs(item.center - header.height/2) <= 1, "Header controls at " + width);
      assert.ok(item.left >= (i ? controls[i-1].right : 0) && item.right <= width);
    }
    if (mobile) {
      assert.ok(await mainNav.isHidden());
      await click("Open menu");
      assert.equal(await page.locator("#primary a:focus").innerText(),"Growth plans");
    }
    const links = await mainNav.getByRole("link").evaluateAll(items => items.map(a => {
      const {left, right, top, height} = a.getBoundingClientRect();
      return {label:a.innerText, href:a.getAttribute("href"), left, right, top, height};
    }));
    assert.deepEqual(links.map(link => [link.label,link.href]),navItems);
    for (const [i,link] of links.entries()) {
      assert.ok(link.height >= 44 && link.left >= 0 && link.right <= width);
      if (mobile) {
        assert.ok(link.top >= (i ? links[i-1].top + links[i-1].height : header.height));
      } else {
        assert.ok(Math.abs(link.top + link.height/2 - controls[0].center) <= 1,
          link.label + " must be in the logo row at " + width);
        assert.ok(link.left >= (i ? links[i-1].right : controls[0].right) + 8 && link.right <= controls[1].left - 8,
          link.label + " must fit between logo and theme toggle at " + width);
      }
    }
    if (mobile) {
      await page.keyboard.press("Escape");
      assert.ok(await mainNav.isHidden());
      assert.ok(await page.locator(".menu:focus").isVisible());
    }
    assert.equal(await page.evaluate(() => document.body.scrollWidth),width);
    assert.ok(await page.locator(".navbar .btn").evaluate(btn => btn.scrollWidth <= btn.clientWidth));
  }
  async function checkSection(id, path = "/") {
    await page.waitForURL(base + path + "#" + id);
    await page.waitForFunction(id => {
      const section = document.getElementById(id);
      if (!section) return false;
      const header = document.querySelector("header").getBoundingClientRect();
      const title = section.querySelector("h2").getBoundingClientRect();
      return header.top === 0 && title.top >= header.bottom && title.bottom < innerHeight;
    },id,{timeout:4000});
  }
  await checkHeader(1440);
  assert.equal(await page.locator(".hero + section").getAttribute("id"),"pricing");
  await page.locator(".hero").getByRole("button",{name:"Start growing"}).click();
  assert.ok(await page.getByRole("dialog").isVisible());
  await page.keyboard.press("Escape");
  await page.locator(".hero").getByRole("link",{name:"Growth plans"}).click();
  await checkSection("pricing");
  const visitContact = async (link) => {
    await link.click();
    await page.waitForURL(base+"/contact");
    await page.getByRole("heading",{level:1,name:"Contact GrowMySub"}).waitFor({timeout:5000});
    assert.equal(await page.locator('#primary a[href="/contact"]').getAttribute("aria-current"),"page");
  };
  await visitContact(contactNav);
  await checkHeader(1440);
  await scan();
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'),"https://growmysub.com/contact");
  const channels = page.locator("main address a");
  assert.equal(await channels.count(),3);
  // Inspect keyboard activation without opening messaging apps or an email client.
  await page.locator("main address").evaluate(address => address.addEventListener("click", event => {
    event.preventDefault();
    address.dataset.activated = event.target.closest("a").href;
  }));
  for (const [channel, text, href] of [
    ["Telegram","@arpit152","https://t.me/arpit152"],
    ["WhatsApp","+91 78002 00982","https://wa.me/917800200982"],
    ["Email","arpit@growmysub.com","mailto:arpit@growmysub.com"]
  ]) {
    const link = channels.filter({hasText:channel});
    assert.ok((await link.innerText()).includes(text));
    assert.equal(await link.getAttribute("href"),href);
    await link.press("Enter");
    assert.equal(await page.locator("main address").getAttribute("data-activated"),href);
  }
  await click("Apply now");
  await field("subreddit").fill("r/SampleTest");
  const drawer = await page.locator("dialog").boundingBox();
  await page.mouse.click(drawer.x + 24, drawer.y + drawer.height - 12);
  assert.ok(await page.locator("dialog").isVisible());
  assert.equal(await field("subreddit").inputValue(),"r/SampleTest");
  await page.keyboard.press("Escape");
  await page.getByRole("link",{name:"View growth plans"}).click();
  await checkSection("pricing");
  await visitContact(page.locator("footer").getByRole("link",{name:"Contact"}));
  await mainNav.getByRole("link", {name:"Results"}).click();
  await checkSection("results");
  await visitContact(contactNav);
  await page.locator("header .brand").click();
  await page.waitForURL(base+"/#top");
  await visitContact(page.getByRole("link",{name:"Contact us"}));
  await click("Switch to dark mode");
  const widths = [1440,1280,1151,1024,931,930,820,814,800,799,768,761,760,741,740,700,699,680,641,640,639,480,412,390,375,360,320];
  for (const width of widths) {
    await page.setViewportSize({width,height:825});
    await checkHeader(width);
  }
  await scan();
  await click("Switch to light mode");
  await click("Open menu");
  await scan();
  await mainNav.getByRole("link",{name:"FAQ"}).click();
  await checkSection("faq");
  await click("Open menu");
  await visitContact(contactNav);
  await click("Open menu");
  await mainNav.getByRole("link",{name:"How it works"}).press("Enter");
  await checkSection("how");
  console.log("Contact page, keyboard links, mobile navigation and Apply drawer checks passed.");
  await page.locator("summary").first().click();
  assert.equal(await page.locator("details[open]").count(),1);
  for (const width of widths) {
    await page.setViewportSize({width, height:825});
    await checkHeader(width);
  }
  await page.setViewportSize({width:814, height:764});
  const blogNav = mainNav.getByRole("link",{name:"Blog"});
  await blogNav.click();
  await page.waitForURL(base+"/blog");
  await page.locator(".guide-index").waitFor();
  await checkHeader(814);
  assert.equal(await blogNav.getAttribute("aria-current"), "page");
  const cards = page.locator(".guide-entry");
  const total = await cards.count();
  assert.ok(total >= 56);
  const search = page.getByRole("searchbox",{name:"Search guides"});
  await search.fill("open source project");
  assert.equal(await cards.count(),1);
  await page.getByLabel("Filter by topic").selectOption("Analytics");
  assert.equal(await cards.count(),0);
  await click("Clear filters");
  assert.equal(await cards.count(),total);
  await page.getByLabel("Filter by topic").selectOption("New members");
  await search.fill("first 100");
  await cards.getByRole("link",{name:/first 100 subreddit members/}).click();
  await page.waitForURL(base+"/blog/first-100-subreddit-members");
  await page.locator("img.feature-image").waitFor();
  await page.locator(".in-guide").click();
  await page.waitForURL(base+"/blog/member-led-content");
  await blogNav.click();
  await page.waitForURL(base+"/blog");
  await page.locator(".guide-index").waitFor();
  const checklist = page.locator(".launch-checklist");
  await checklist.getByRole("checkbox").first().check();
  assert.equal(await checklist.locator("progress").getAttribute("value"), "1");
  await scan();
  await page.getByRole("link",{name:"Read the 30-day plan"}).click();
  await page.waitForURL(base+"/blog/how-to-grow-a-subreddit");
  await page.locator(".guide-text").waitFor();
  await checkHeader(814);
  assert.equal(await blogNav.getAttribute("aria-current"), "location");
  await page.getByRole("navigation",{name:"On this page"}).getByRole("link").nth(1).click();
  await checkSection("first-posts", "/blog/how-to-grow-a-subreddit");
  await click("Apply now");
  await page.getByRole("dialog").waitFor();
  await page.keyboard.press("Escape");
  await page.setViewportSize({width:390, height:844});
  await click("Switch to dark mode");
  await scan();
  await click("Open menu");
  await blogNav.click();
  await page.waitForURL(base+"/blog");
  await page.locator(".guide-index").waitFor();
  await scan();
  await click("Switch to light mode");
  await page.setViewportSize({width:814, height:764});
  await visitContact(contactNav);
  await checkHeader(814);
  await mainNav.getByRole("link",{name:"Growth plans"}).click();
  await checkSection("pricing");
  await page.setViewportSize({width:320, height:825});
  await click("Open menu");
  await visitContact(contactNav);
  await click("Open menu");
  await mainNav.getByRole("link",{name:"Growth plans"}).click();
  await checkSection("pricing");
  await page.locator(".plan-picker select").selectOption("tech");
  assert.match(await page.locator(".plan-price").innerText(), /\$179/);
  await click("Apply for this plan");
  assert.equal(await field("plan").inputValue(),"tech");
  await page.keyboard.press("Escape");
  await click("Apply now");
  assert.equal(await field("plan").inputValue(),"tech");
  await page.keyboard.press("Escape");
  await page.setViewportSize({width:1280,height:900});
  assert.equal(await page.locator(".plan-list button").count(),11);
  for (const button of await page.locator(".plan-list button").all()) {
    await button.click();
    assert.equal(await button.getAttribute("aria-pressed"),"true");
  }
  await page.locator(".plan-list button").filter({hasText:"Education"}).click();
  await click("Apply for this plan");
  assert.equal(await field("plan").inputValue(),"education");
  const displayedPrice = () => page.locator("dialog .summary:visible strong").innerText();
  assert.equal(await displayedPrice(), "$149/week");
  await scan();
  await page.setViewportSize({width:390,height:844});
  await field("subreddit").fill("https://example.com/");
  await field("members").fill("25");
  await field("visitors").fill("100");
  await click("Continue");
  const dialog = page.getByRole("dialog");
  const alert = dialog.getByRole("alert");
  assert.match(await alert.innerText(),/subreddit/);
  await field("subreddit").fill("https://reddit.com/r/SampleTest/");
  await field("goals").fill("More weekend discussions");
  await field("moderation").check();
  assert.equal(await displayedPrice(), "$199/week");
  await field("plan").selectOption("moderation");
  assert.equal(await displayedPrice(), "$50/week");
  await field("plan").selectOption("education");
  assert.equal(await displayedPrice(), "$149/week");
  await field("moderation").check();
  await click("Continue");
  assert.equal(await displayedPrice(), "$199/week");
  await field("email").fill("invalid");
  await click("Back");
  assert.equal(await field("goals").inputValue(), "More weekend discussions");
  await click("Continue");
  assert.equal(await field("email").inputValue(), "invalid");
  const local = await dialog.getByText(/Local preview/).isVisible();
  const submit = local ? "Save locally" : "Submit application";
  await field("name").fill("Local Preview");
  await field("email").fill("preview@example.com");
  await field("channel").selectOption("WhatsApp");
  await field("contact").fill("bad-number");
  await click(submit);
  assert.equal(await field("modConfirmed").evaluate(el => el.validity.valueMissing), true);
  await field("modConfirmed").check();
  await click(submit);
  assert.match(await alert.innerText(), /WhatsApp/);
  assert.equal(attempts.length, 0);
  await field("channel").selectOption("Telegram");
  await field("contact").fill("preview-test");
  await scan();
  const endpoint = base + "/api/applications";
  const received = page.waitForRequest(r => r.url() === endpoint, {timeout:4000});
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  respond = async route => {
    await gate;
    return route.fulfill({status:429, json:{error:"Too many applications. Please wait a minute and try again."}});
  };
  await click(submit);
  const first = await received;
  assert.equal(first.method(), "POST");
  const mode = first.headers()["x-application-mode"];
  assert.ok(["formspree", "local", "postgres"].includes(mode));
  if (mode === "formspree") assert.ok(await dialog.getByText(/via Formspree/).isVisible());
  const data = first.postDataJSON();
  assert.match(data.requestId, /^[a-f0-9-]{36}$/);
  assert.deepEqual(data, {
    requestId:data.requestId, subreddit:"r/SampleTest", plan:"education", members:25, visitors:100,
    goals:"More weekend discussions", moderation:true, name:"Local Preview", email:"preview@example.com",
    channel:"Telegram", contact:"preview-test", modConfirmed:true, website:""
  });
  assert.ok(await dialog.getByRole("button", {name:local ? "Saving…" : "Submitting…"}).isDisabled());
  assert.ok(await dialog.getByRole("button", {name:"Back"}).isDisabled());
  assert.ok(await field("email").isDisabled());
  await page.keyboard.press("Escape");
  assert.ok(await dialog.isVisible());
  assert.equal(attempts.length, 1);
  release();
  await alert.filter({hasText:/wait a minute/}).waitFor({timeout:4000});
  assert.equal(await field("email").inputValue(),data.email);
  assert.equal(await field("contact").inputValue(),data.contact);
  assert.equal(await field("modConfirmed").isChecked(),true);
  await page.setViewportSize({width:320,height:700});
  assert.ok(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth));
  await scan();
  respond = route => route.abort("failed");
  await click(submit);
  await alert.filter({hasText:/check your connection/i}).waitFor({timeout:4000});
  await click("Back");
  assert.equal(await field("members").inputValue(),"25");
  assert.equal(await field("moderation").isChecked(),true);
  await click("Continue");
  const reference = "GMS-" + data.requestId.slice(0,8).toUpperCase();
  respond = route => route.fulfill({status:201,json:{reference}});
  await click(submit);
  await dialog.getByRole("heading",{name:local ? "Saved locally" : "Application received"}).waitFor({timeout:4000});
  assert.equal(await dialog.locator(".ref").innerText(), "Reference " + reference);
  if (!local) assert.match(await dialog.innerText(), /Telegram/);
  assert.equal(attempts.length, 3);
  for (const request of attempts) assert.deepEqual(request.postDataJSON(),data);
  await scan();
  await click("Done");
  assert.equal(await dialog.count(),0);
  // Exercise the real route only with requests that cannot pass validation.
  assert.equal((await page.request.get(endpoint)).status(),405);
  for (const [origin, invalid, status] of [["https://example.com",{},403],[base,{},422],[base,{message:"a".repeat(17000)},413]]) {
    const res = await page.request.post(endpoint, {headers:{Origin:origin},data:invalid});
    assert.equal(res.status(),status);
  }
  console.log(mode + " mode passed validation, busy state, retry and receipt checks. All browser submissions intercepted.");
  assert.deepEqual(errors,[]);
  assert.deepEqual([...violations],[]);
  console.log("Layout, navigation, plan selection, FAQ, reports, theme and automated accessibility checks passed.");
} finally {
  await browser.close();
}
