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
      await page.goto(pathToFileURL(path.resolve(__dirname, '../visit-card/index.html')).href);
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
      await page.locator('#duration').selectOption('5');
      assert.equal(await page.locator('#clock').textContent(), '00:05');
      await page.getByRole('button', { name: 'Start timer' }).click();
      await page.waitForFunction(() => document.querySelector('#progress').value < 0.9);
      await page.getByRole('button', { name: 'Pause timer' }).click();
      const p = await page.locator('#progress').evaluate((x) => x.value);
      assert.ok(p < 1 && p > 0);
      await page.waitForTimeout(200);
      assert.equal(await page.locator('#progress').evaluate((x) => x.value), p);
      await page.getByRole('button', { name: 'Resume timer' }).click();
      await page.waitForFunction(
        () => document.querySelector('#state').textContent === 'COMPLETE',
        {},
        { timeout: 7000 }
      );
      assert.equal(await page.locator('#clock').textContent(), '00:00');
      assert.equal(await page.locator('#progress').evaluate((x) => x.value), 0);
      await page.getByRole('button', { name: 'Restore timer' }).click();
      assert.equal(await page.locator('#clock').textContent(), '00:05');
      await page.screenshot({ path: '/tmp/neko-timer-' + width + '.png', fullPage: true });
      assert.deepEqual(errors, []);
      await page.close();
      console.log('visit-card pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
