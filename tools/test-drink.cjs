const assert = require('node:assert/strict'),
  path = require('node:path'),
  fs = require('node:fs/promises'),
  { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const width of [930, 390, 320]) {
      const page = await browser.newPage({
        viewport: { width, height: 900 },
        reducedMotion: width === 320 ? 'reduce' : 'no-preference',
        acceptDownloads: true
      });
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto(pathToFileURL(path.resolve(__dirname, '../drink-builder/index.html')).href);
      assert.equal(
        await page.locator('img').evaluate(async (i) => {
          await i.decode();
          return i.naturalWidth > 0;
        }),
        true
      );
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        true
      );
      const download = async (name, filename) => {
        const [dl] = await Promise.all([
          page.waitForEvent('download'),
          page.getByRole('button', { name }).click()
        ]);
        assert.equal(dl.suggestedFilename(), filename);
        return fs.readFile(await dl.path(), 'utf8');
      };
      assert.deepEqual(
        await page.locator('.layer').evaluateAll((ls) => ls.map((l) => Number(l.dataset.ml))),
        [72, 120, 48]
      );
      await page.locator('#size').selectOption('360');
      await page.locator('#mint').fill('4');
      await page.locator('#milk').fill('7');
      await page.locator('#berry').fill('3');
      const counts = await page
        .locator('.layer')
        .evaluateAll((ls) => ls.map((l) => Number(l.dataset.ml)));
      assert.deepEqual(counts, [103, 180, 77]);
      assert.equal(
        counts.reduce((a, b) => a + b),
        360
      );
      const heights = await page
        .locator('.layer')
        .evaluateAll((ls) => ls.map((l) => Number.parseFloat(l.style.flexBasis)));
      assert.ok(Math.abs(heights[0] - (4 / 14) * 100) < 1e-4);
      await page.getByRole('button', { name: 'Equal layers' }).click();
      assert.deepEqual(
        await page.locator('.layer').evaluateAll((ls) => ls.map((l) => Number(l.dataset.ml))),
        [120, 120, 120]
      );
      await page.getByRole('button', { name: 'Restore glass' }).click();
      assert.equal(await page.locator('#size').inputValue(), '240');
      await page.screenshot({ path: '/tmp/neko-drink-' + width + '.png', fullPage: true });
      assert.deepEqual(errors, []);
      await page.close();
      console.log('drink-builder pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
