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
      await page.goto(pathToFileURL(path.resolve(__dirname, '../snack-stock/index.html')).href);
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
      assert.equal(await page.locator('.treat').count(), 12);
      await page.getByRole('button', { name: 'Serve Cat cookie' }).click();
      assert.equal(await page.locator('[data-kind=cookie].treat').count(), 4);
      await page.getByRole('button', { name: 'Restock Berry bun' }).click();
      assert.equal(await page.locator('.treat').count(), 12);
      await page.getByRole('button', { name: 'Undo change' }).click();
      assert.equal(await page.locator('.treat').count(), 11);
      const data = JSON.parse(await download('Download stock', 'mori-neko-stock.json'));
      assert.equal(data.total, 11);
      assert.deepEqual(
        data.items.map((i) => i.count),
        [4, 4, 3]
      );
      await page.getByRole('button', { name: 'Restore samples' }).click();
      assert.equal(await page.locator('.treat').count(), 12);
      await page.screenshot({ path: '/tmp/neko-stock-' + width + '.png', fullPage: true });
      assert.deepEqual(errors, []);
      await page.close();
      console.log('snack-stock pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
