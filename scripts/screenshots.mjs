import { chromium } from 'playwright';
import { mkdir } from 'fs/promises';
import { fileURLToPath } from 'url';
import path from 'path';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'screenshots');
await mkdir(dir, { recursive: true });

const pages = [
  { path: '/', name: 'home' },
  { path: '/submit', name: 'submit' },
  { path: '/about', name: 'about' },
];
const widths = [390, 1440];
const modes = ['light', 'dark'];

const browser = await chromium.launch();

for (const page of pages) {
  for (const width of widths) {
    for (const mode of modes) {
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        storageState: {
          cookies: [],
          origins: [
            {
              origin: 'http://localhost:5173',
              localStorage: [
                { name: 'all-rewinds-theme', value: mode },
              ],
            },
          ],
        },
      });
      const pageObj = await context.newPage();
      await pageObj.goto(`http://localhost:5173${page.path}`, {
        waitUntil: 'networkidle',
      });
      await pageObj.evaluate((m) => {
        document.documentElement.classList.toggle('dark', m === 'dark');
        document.documentElement.classList.toggle('light', m === 'light');
      }, mode);
      await pageObj.waitForTimeout(500);
      const file = path.join(dir, `${page.name}-${width}w-${mode}.png`);
      // Home page is very long; use viewport-only for it to avoid "clip too large" error
      const fullPage = page.name !== 'home';
      await pageObj.screenshot({ path: file, fullPage });
      console.log(`wrote ${file}`);
      await pageObj.close();
      await context.close();
    }
  }
}

await browser.close();
