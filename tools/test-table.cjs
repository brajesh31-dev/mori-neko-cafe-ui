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
      await page.goto(pathToFileURL(path.resolve(__dirname, '../table-plan/index.html')).href);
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
      await page.locator('#name').fill('Three friends');
      await page.locator('#size').fill('3');
      assert.equal(
        await page.getByRole('button', { name: 'Assign Window table 2 seats' }).isDisabled(),
        true
      );
      await page.getByRole('button', { name: 'Assign Corner table 4 seats' }).click();
      assert.equal(await page.locator('#count').textContent(), '3 OCCUPIED / 12 OPEN SEATS');
      assert.equal(
        await page.getByRole('button', { name: 'Assign Corner table 4 seats' }).isDisabled(),
        true
      );
      await page.getByRole('button', { name: 'Release Corner' }).click();
      assert.equal(await page.locator('#count').textContent(), '0 OCCUPIED / 16 OPEN SEATS');
      await page.getByRole('button', { name: 'Undo release' }).click();
      assert.equal(await page.locator('.assignment').count(), 1);
      await page.getByRole('button', { name: 'Clear model' }).click();
      assert.equal(await page.locator('.assignment').count(), 0);
      await page.screenshot({ path: '/tmp/neko-table-' + width + '.png', fullPage: true });
      assert.deepEqual(errors, []);
      await page.close();
      console.log('table-plan pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
