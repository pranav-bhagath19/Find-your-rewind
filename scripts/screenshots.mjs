import { chromium } from 'playwright';
import { mkdir } from 'fs/promises';
import { fileURLToPath } from 'url';
import path from 'path';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'screenshots');
await mkdir(dir, { recursive: true });

const pages = [
  { path: '/', name: 'home' },
  { path: '/c/dev-tools', name: 'category' },
  { path: '/submit', name: 'submit' },
];
const widths = [1440, 390];

const browser = await chromium.launch();

for (const page of pages) {
  for (const width of widths) {
    const context = await browser.newContext({
      viewport: { width, height: 900 },
    });
    const pageObj = await context.newPage();
    const errors = [];
    pageObj.on('pageerror', (err) => errors.push(err.message));
    pageObj.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    await pageObj.goto(`http://localhost:5173${page.path}`, {
      waitUntil: 'networkidle',
    });
    await pageObj.waitForTimeout(500);

    const overflow = await pageObj.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      hasOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    }));

    const file = path.join(dir, `${page.name}-${width}w-dark.png`);
    await pageObj.screenshot({ path: file, fullPage: true });
    console.log(`wrote ${file} overflow=${overflow.hasOverflow} errors=${errors.length}`);
    if (errors.length) console.log('Errors:', errors);

    await pageObj.close();
    await context.close();
  }
}

await browser.close();
