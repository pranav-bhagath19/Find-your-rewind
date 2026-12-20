import { chromium } from 'playwright';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const SCREENSHOTS = path.join(ROOT, 'screenshots');

const BROWSER_URL = 'http://localhost:5173/';

async function main() {
  const browser = await chromium.launch();
  for (const [name, width] of [['desktop', 1440], ['mobile', 390]]) {
    const page = await browser.newPage({
      viewport: { width, height: width < 640 ? 844 : 900 },
    });
    await page.goto(BROWSER_URL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1500); // let animations/layout settle
    const file = path.join(SCREENSHOTS, `home-${name}.png`);
    await page.screenshot({ path: file, fullPage: true });
    console.log(`saved ${file}`);
    await page.close();
  }
  await browser.close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
