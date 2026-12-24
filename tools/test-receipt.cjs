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
      await page.goto(pathToFileURL(path.resolve(__dirname, '../receipt-counter/index.html')).href);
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
      await page.getByRole('button', { name: 'Add Mint milk' }).focus();
      await page.keyboard.press('Enter');
      await page.getByRole('button', { name: 'Add Berry toast' }).click();
      await page.getByRole('button', { name: 'Add Mint milk' }).click();
      assert.equal(await page.locator('#total').textContent(), '14');
      await page.getByRole('button', { name: 'Remove one Mint milk' }).click();
      assert.equal(await page.locator('#total').textContent(), '10');
      await page.getByRole('button', { name: 'Undo last change' }).click();
      assert.equal(await page.locator('#total').textContent(), '14');
      const data = await download('Download receipt', 'mori-neko-receipt.txt');
      assert.match(data, /2 × Mint milk = 8 points/);
      assert.match(data, /TOTAL 14 POINTS/);
      await page.screenshot({ path: '/tmp/neko-receipt-active-' + width + '.png', fullPage: true });
      await page.getByRole('button', { name: 'Clear order' }).click();
      assert.equal(await page.locator('#total').textContent(), '0');
      await page.screenshot({ path: '/tmp/neko-receipt-' + width + '.png', fullPage: true });
      assert.deepEqual(errors, []);
      await page.close();
      console.log('receipt-counter pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
