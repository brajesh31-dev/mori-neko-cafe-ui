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
      await page.goto(pathToFileURL(path.resolve(__dirname, '../recipe-scale/index.html')).href);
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
      await page.locator('#portions').fill('5');
      assert.equal(await page.locator('#factor').textContent(), '2.5× BASE');
      assert.deepEqual(await page.locator('.ingredient strong').allTextContents(), [
        '5 slices',
        '150 g',
        '75 g'
      ]);
      await page.locator('#card').selectOption('cup');
      await page.getByRole('button', { name: 'Double portions' }).click();
      assert.deepEqual(await page.locator('.ingredient strong').allTextContents(), [
        '400 ml',
        '800 ml',
        '100 ml'
      ]);
      const data = JSON.parse(await download('Download card', 'mori-neko-prep-card.json'));
      assert.equal(data.portions, 10);
      assert.equal(data.factor, 5);
      assert.equal(data.ingredients[1].amount, 800);
      await page.getByRole('button', { name: 'Restore two portions' }).click();
      assert.equal(await page.locator('#portions').inputValue(), '2');
      await page.screenshot({ path: '/tmp/neko-recipe-' + width + '.png', fullPage: true });
      assert.deepEqual(errors, []);
      await page.close();
      console.log('recipe-scale pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
