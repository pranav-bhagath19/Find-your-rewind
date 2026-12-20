import { readFile } from 'fs/promises';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { chromium } from 'playwright';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DATA = path.join(ROOT, 'src', 'data', 'rewinds.json');
const OUT = path.join(ROOT, 'public', 'tiles');

const CATEGORY_COLORS = {
  'dev-tools': '#3B82F6',
  coding: '#22C55E',
  platforms: '#D97706',
  community: '#818CF8',
  other: '#94A3B8',
};

function getDomain(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return null;
  }
}

function getInitial(name) {
  return (name[0] || 'R').toUpperCase();
}

function template(entry) {
  const domain = getDomain(entry.url);
  const catColor = CATEGORY_COLORS[entry.category] || CATEGORY_COLORS.other;
  const initial = getInitial(entry.name);
  const logoUrl = domain ? `https://www.google.com/s2/favicons?domain=${domain}&sz=256` : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1280px; height: 720px; }
  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    background: radial-gradient(circle at 50% 40%, ${catColor}22 0%, transparent 60%),
                radial-gradient(circle at 80% 10%, ${catColor}1a 0%, transparent 45%);
    background-color: #06060A;
    color: #F1F5F9;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  .label {
    font-size: 16px;
    font-weight: 700;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: ${catColor};
    margin-bottom: 10px;
  }
  .logo-wrap {
    width: 240px;
    height: 240px;
    background: #FFFFFF;
    border-radius: 16px;
    padding: 24px;
    box-shadow: 0 20px 40px -10px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 24px;
  }
  .logo-wrap img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    border-radius: 8px;
  }
  .logo-wrap .fallback {
    width: 100%;
    height: 100%;
    border-radius: 16px;
    background: linear-gradient(135deg, ${catColor}, ${catColor}dd);
    color: #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 110px;
    font-weight: 800;
    font-family: 'Geist Mono', ui-monospace, monospace;
  }
  .name {
    font-size: 64px;
    font-weight: 800;
    line-height: 1.05;
    text-align: center;
    letter-spacing: -0.02em;
    max-width: 1160px;
    padding: 0 24px;
  }
</style>
</head>
<body>
  <div class="label">REWIND 2026 · ${entry.category.charAt(0).toUpperCase() + entry.category.slice(1)}</div>
  <div class="logo-wrap">
    ${domain
      ? `<img src="${logoUrl}" alt="${entry.name} logo" onerror="this.style.display='none'; this.parentElement.querySelector('.fallback').style.display='flex';">`
      : ''
    }
    <div class="fallback" style="display: ${domain ? 'none' : 'flex'}">${initial}</div>
  </div>
  <div class="name">${entry.name}</div>
</body>
</html>`;
}

async function main() {
  const rewinds = JSON.parse(await readFile(DATA, 'utf-8'));
  const featured = rewinds.filter((r) => r.featured && !r.tile);

  await mkdir(OUT, { recursive: true });

  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1280, height: 720 });

  for (const entry of featured) {
    const html = template(entry);
    await page.setContent(html, { waitUntil: 'networkidle' });
    const file = path.join(OUT, `${entry.id}.png`);
    await page.screenshot({ path: file, fullPage: true });
    console.log(`generated ${file}`);
  }

  await browser.close();
  console.log(`done: ${featured.length} tile(s) generated`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
