import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';
import { mkdir, writeFile } from 'fs/promises';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
await mkdir(dir, { recursive: true });

const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    @font-face {
      font-family: 'Sora';
      src: url('https://assets.21st.dev/42nd/studio/3d23d1684eb83296c58bbec14128e4caa445d9fc3e0189b579dd2a54bba0d843/assets/sora-regular.woff2') format('woff2');
      font-weight: 400;
      font-display: swap;
    }
    @font-face {
      font-family: 'Sora';
      src: url('https://assets.21st.dev/42nd/studio/3d23d1684eb83296c58bbec14128e4caa445d9fc3e0189b579dd2a54bba0d843/assets/sora-medium.woff2') format('woff2');
      font-weight: 500 700;
      font-display: swap;
    }
    @font-face {
      font-family: 'Rounds';
      src: url('https://assets.21st.dev/42nd/studio/3d23d1684eb83296c58bbec14128e4caa445d9fc3e0189b579dd2a54bba0d843/assets/rounds.ttf') format('truetype');
      font-weight: 500;
      font-display: swap;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: 1200px;
      height: 630px;
      background: linear-gradient(135deg, #9600ff 0%, #ffa8bb 100%);
      font-family: 'Sora', Arial, sans-serif;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 60px;
      color: white;
    }
    .logo {
      width: 80px;
      height: 80px;
      border-radius: 20px;
      background: rgba(255,255,255,0.2);
      backdrop-filter: blur(10px);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 32px;
      border: 1px solid rgba(255,255,255,0.3);
    }
    .logo svg { width: 48px; height: 48px; }
    h1 {
      font-family: 'Sora', Arial, sans-serif;
      font-weight: 300;
      font-size: 56px;
      line-height: 1.15;
      text-align: center;
      letter-spacing: -2px;
      margin-bottom: 16px;
      max-width: 1000px;
    }
    .tagline {
      font-family: 'Sora', Arial, sans-serif;
      font-weight: 300;
      font-size: 24px;
      line-height: 1.4;
      text-align: center;
      opacity: 0.9;
      max-width: 800px;
      margin-bottom: 40px;
    }
    .divider {
      width: 80px;
      height: 3px;
      background: #fff58c;
      border-radius: 2px;
      margin-bottom: 24px;
    }
    .footer {
      display: flex;
      align-items: center;
      gap: 16px;
      opacity: 0.7;
      font-size: 18px;
      font-weight: 300;
    }
    .footer svg { width: 20px; height: 20px; }
  </style>
</head>
<body>
  <div class="logo">
    <svg viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="15" fill="white"/>
      <text x="16" y="22" text-anchor="middle" fill="#9600ff" font-size="16" font-weight="bold">↻</text>
    </svg>
  </div>
  <h1>Find Your Rewind</h1>
  <p class="tagline">Every Rewind 2026, in one place</p>
  <div class="divider"></div>
  <div class="footer">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="12" cy="12" r="10"/>
      <path d="M2 12h20M12 2a10 10 0 0 0 0 20 10 10 0 0 0 0-20"/>
    </svg>
    <span>Year-end Rewind · Wrapped · Year in Review</span>
  </div>
</body>
</html>
`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: 'networkidle' });
await page.waitForTimeout(500);
const buffer = await page.screenshot({ type: 'png', fullPage: false });
await writeFile(path.join(dir, 'og.png'), buffer);
console.log('Generated og.png at', path.join(dir, 'og.png'));
await browser.close();
