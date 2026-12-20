import { chromium } from 'playwright';
import { mkdir, readFile } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outDir = path.join(rootDir, 'public', 'tiles');
await mkdir(outDir, { recursive: true });

const raw = await readFile(path.join(rootDir, 'src', 'data', 'rewinds.json'), 'utf8');
const rewinds = JSON.parse(raw);

const CATEGORY_COLORS = {
  'dev-tools': '#3B82F6',
  coding: '#22C55E',
  platforms: '#D97706',
  community: '#818CF8',
  other: '#94A3B8',
};

const CATEGORY_LABELS = {
  'dev-tools': 'DEV TOOLS',
  coding: 'CODING',
  platforms: 'PLATFORMS',
  community: 'COMMUNITY',
  other: 'OTHER',
};

function getDomain(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return null;
  }
}

function getInitial(name) {
  return (name.trim()[0] || 'R').toUpperCase();
}

async function resolveLogoDataUrl(entry) {
  // Check local /public/logos/... file first if present
  if (entry.logo) {
    const localPath = path.join(rootDir, 'public', entry.logo.replace(/^\//, ''));
    if (existsSync(localPath)) {
      const buf = await readFile(localPath);
      const ext = path.extname(localPath).toLowerCase();
      const mime = ext === '.svg' ? 'image/svg+xml' : ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' : 'image/png';
      return `data:${mime};base64,${buf.toString('base64')}`;
    }
  }
  // Fallback to Google s2 favicon sz=256
  const domain = getDomain(entry.url);
  if (!domain || entry.url === '#') return null;
  try {
    const res = await fetch(`https://www.google.com/s2/favicons?domain=${domain}&sz=256`);
    if (!res.ok) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    const contentType = res.headers.get('content-type') || 'image/png';
    return `data:${contentType};base64,${buf.toString('base64')}`;
  } catch {
    return null;
  }
}

const featured = rewinds.filter((r) => r.featured && !r.tile);
if (featured.length === 0) {
  console.log('No featured entries needing tile generation.');
  process.exit(0);
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });

for (const entry of featured) {
  const color = CATEGORY_COLORS[entry.category] || '#818CF8';
  const catLabel = CATEGORY_LABELS[entry.category] || 'REWIND';
  const logoUrl = await resolveLogoDataUrl(entry);
  const initial = getInitial(entry.name);
  const fontSize = entry.name.length > 26 ? 48 : entry.name.length > 18 ? 56 : 64;

  const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<link href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@500;600&family=Inter:wght@600;700&display=swap" rel="stylesheet" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1280px;
    height: 720px;
    background: #06060A;
    color: #F1F5F9;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
  }
  .bg-grad {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 75% 65% at 50% 25%, ${color}33, transparent 70%),
      radial-gradient(ellipse 50% 50% at 50% 90%, ${color}18, transparent 70%);
  }
  .grid {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px);
    background-size: 40px 40px;
  }
  .card {
    position: relative;
    z-index: 1;
    width: 1160px;
    height: 600px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 20px;
    background: rgba(12, 13, 20, 0.85);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 24px 64px rgba(0, 0, 0, 0.6);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 48px 64px;
    text-align: center;
    gap: 28px;
  }
  .meta {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    font-family: 'Geist Mono', monospace;
    font-size: 20px;
    font-weight: 600;
    letter-spacing: 0.08em;
    color: #94A3B8;
    padding: 8px 20px;
    border-radius: 9999px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    background: rgba(255, 255, 255, 0.04);
  }
  .dot {
    width: 10px;
    height: 10px;
    border-radius: 9999px;
    background: ${color};
  }
  .logo-tile {
    width: 240px;
    height: 240px;
    border-radius: 28px;
    background: #FFFFFF;
    padding: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid rgba(255, 255, 255, 0.2);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
  }
  .logo-tile img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  .logo-fallback {
    width: 240px;
    height: 240px;
    border-radius: 28px;
    background: linear-gradient(135deg, ${color}, #1E1B4B);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 112px;
    font-weight: 700;
    color: #FFFFFF;
    border: 1px solid rgba(255, 255, 255, 0.2);
  }
  h1 {
    font-size: ${fontSize}px;
    font-weight: 700;
    line-height: 1.12;
    letter-spacing: -0.03em;
    color: #F1F5F9;
    max-width: 1000px;
  }
</style>
</head>
<body>
  <div class="bg-grad"></div>
  <div class="grid"></div>
  <div class="card">
    <div class="meta">
      <span class="dot"></span>
      <span>REWIND 2026 · ${catLabel}</span>
    </div>
    ${
      logoUrl
        ? `<div class="logo-tile"><img src="${logoUrl}" alt="" /></div>`
        : `<div class="logo-fallback">${initial}</div>`
    }
    <h1>${entry.name.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</h1>
  </div>
</body>
</html>`;

  await page.setContent(html, { waitUntil: 'networkidle' });
  const outPath = path.join(outDir, `${entry.id}.png`);
  await page.screenshot({ path: outPath });
  console.log(`Generated ${path.relative(rootDir, outPath)}`);
}

await browser.close();
