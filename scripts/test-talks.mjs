// Run against the static export served by a local HTTP server.
import assert from "node:assert/strict";
import puppeteer from "puppeteer";
import { PDFDocument } from "pdf-lib";

const base = process.argv[2] || "http://127.0.0.1:8080";
const path = "/talks/from-engineer-to-student-in-germany/";
const url = base + path;
const pdf = await fetch(url + "Germany-study-guide.pdf");
assert.equal(pdf.status, 200);
assert.equal((await PDFDocument.load(await pdf.arrayBuffer())).getPageCount(), 10);
const browser = await puppeteer.launch({ args: process.env.CI ? ["--no-sandbox"] : [] });
try {
  for (const [width, height] of [[1366, 768], [390, 844], [320, 568]]) {
    const context = await browser.createBrowserContext();
    const page = await context.newPage();
    page.setDefaultTimeout(7500);
    page.on("console", m => { if (m.type() === "error") console.log(m.text().slice(0, 100)); });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("response", r => {
      if (r.url().startsWith(url) && r.status() >= 400) errors.push(r.url());
    });
    console.log("Testing",width);
    await page.setViewport({ width, height, isMobile: width < 700, hasTouch: width < 700 });
    const fits = async () => assert(await page.evaluate(() =>
      document.documentElement.scrollWidth <= innerWidth + 1), "Overflow at " + width + " on " + page.url());
    await page.goto(base + "/", {waitUntil:"networkidle2"});
    if (width < 700) await page.click(".menu-toggle");
    const nav = width < 700 ? ".mobile-nav" : ".desktop-nav";
    await page.locator(nav + ' a[href="/#talks"]').click();
    await page.waitForFunction(() => location.hash === "#talks");
    await page.waitForSelector("#talks .talk-preview");
    await fits();
    assert.equal(await page.$eval("#talks .talk-links a", a => a.href), url);
    const cover = await page.$eval("#talks .talk-preview img", async img => {
      await img.decode();
      return { src: img.currentSrc, ratio: img.width / img.height };
    });
    assert.equal(cover.src, url + "study-guide-cover.jpg");
    assert(Math.abs(cover.ratio - 1672 / 941) < 0.02);
    assert.equal(await page.$eval("#talks .work-summary a", a => a.href), url + "#duration");
    await page.locator("#talks .talk-preview").click();
    await page.waitForSelector('meta[property="og:image"]');
    assert.equal(await page.$eval('meta[property="og:image"]', el => el.content),
      "https://cloud-007.github.io" + path + "study-guide-cover.jpg");
    await page.waitForSelector('[data-slide="welcome"]');
    const seen = new Set();
    for (let i = 0; i < 36; i++) {
      const current = await page.$eval(".page", async slide => {
        await document.fonts.ready;
        await Promise.all([...slide.querySelectorAll("img")].map(img => img.decode()));
        return {id:slide.dataset.slide, text:slide.textContent, x:slide.scrollWidth - slide.clientWidth,
          y:slide.scrollHeight - slide.clientHeight};
      });
      assert(!seen.has(current.id), current.id);
      seen.add(current.id);
      assert(!/undefined|NaN/.test(current.text));
      assert(current.x <= 2 && current.y <= 2, JSON.stringify([width,current.id,current.x,current.y]));
      if (i < 35) {
        await page.keyboard.press("ArrowRight");
        await page.waitForFunction(id => document.querySelector(".page").dataset.slide !== id, {}, current.id);
      }
    }
    assert(await page.$('[data-action="next"]:disabled'));
    await page.click('[data-action="overview"]');
    assert.equal((await page.$$('[data-action="jump"]')).length, 36);
    await page.locator('[data-action="jump"][data-value="duration"]').click();
    await page.waitForSelector('[data-slide="duration"]');
    await page.click('[data-action="save"]');
    await page.click('a[href="guide/"]');
    await page.waitForSelector("#complete");
    await fits();
    assert.equal(await page.$eval(".savedrow a", a => a.href), url + "#duration");
    await page.select("#track", "4");
    await page.select("#intake", "1");
    await page.locator("[data-doc]").click();
    await page.waitForSelector("[data-doc]:checked");
    await page.type('[data-field="programme"]', "Computer Science");
    await page.reload({waitUntil:"load"});
    await page.waitForSelector("[data-doc]:checked");
    assert.equal(await page.$eval("#track", t => t.value), "4");
    assert.equal(await page.$eval("#intake", t => t.value), "1");
    assert.equal(await page.$eval('[data-field="programme"]', t => t.value), "Computer Science");
    await page.evaluate(() => window.dispatchEvent(new Event("beforeprint")));
    assert.match(await page.$eval("#paper", el => el.textContent), /Computer Science/);
    await page.click(".savedrow a");
    await page.waitForSelector('[data-slide="duration"]');
    await page.click('[data-action="save"]');
    await page.click('[data-action="prev"]');
    await page.waitForSelector('[data-slide="arrival"]');
    await page.locator('footer a[href="/#talks"]').click();
    await page.waitForSelector("#talks");
    assert.deepEqual(errors, []);
    console.log(width, height, "passed, 36 slides, deep links, guide, bookmarks and print");
    await context.close();
  }
} finally { await browser.close(); }
