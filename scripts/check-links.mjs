import { readFile } from 'fs/promises';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rewinds = JSON.parse(await readFile(path.join(__dirname, '..', 'src', 'data', 'rewinds.json'), 'utf-8'));

const TIMEOUT = 9000;
const USER_AGENT = 'Mozilla/5.0 (compatible; Find-Your-Rewind-Link-Checker/2.0)';

function getRootDomain(hostname) {
  const parts = hostname.toLowerCase().replace(/^www\./, '').split('.');
  if (parts.length <= 2) return parts.join('.');
  return parts.slice(-2).join('.');
}

function isHomepageOrLogin(origUrl, finalUrl) {
  try {
    const orig = new URL(origUrl);
    const fin = new URL(finalUrl || origUrl);
    const origPath = orig.pathname.replace(/\/+$/, '');
    const finPath = fin.pathname.replace(/\/+$/, '');

    if (!origPath || !finPath) return 'HOMEPAGE';
    if (getRootDomain(orig.hostname) !== getRootDomain(fin.hostname)) return 'HOMEPAGE';

    const lower = `${fin.pathname}${fin.search}`.toLowerCase();
    if (/\/(login|signin|sign-in|log-in|auth|oauth|sso|accounts\/login)(\/|$|\?)/.test(lower)) {
      return 'HOMEPAGE';
    }
    return '';
  } catch {
    return 'HOMEPAGE';
  }
}

async function checkUrl(url) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT);

  try {
    let response = await fetch(url, {
      method: 'HEAD',
      signal: controller.signal,
      headers: { 'User-Agent': USER_AGENT },
      redirect: 'follow',
    });

    if (response.status === 405 || response.status === 403 || response.status === 404) {
      response = await fetch(url, {
        method: 'GET',
        signal: controller.signal,
        headers: { 'User-Agent': USER_AGENT },
        redirect: 'follow',
      });
    }

    clearTimeout(timeoutId);
    const finalUrl = response.url || url;

    if (response.status === 403 || response.status === 429) {
      return { status: 'UNVERIFIED', code: response.status, finalUrl };
    }
    if (response.ok) {
      return { status: 'OK', code: response.status, finalUrl };
    }
    return { status: 'DEAD', code: response.status, finalUrl };
  } catch (e) {
    clearTimeout(timeoutId);
    if (e instanceof Error && e.name === 'AbortError') {
      return { status: 'TIMEOUT', finalUrl: url, error: 'Timeout' };
    }
    return { status: 'DEAD', finalUrl: url, error: e instanceof Error ? e.message : String(e) };
  }
}

async function main() {
  const results = [];
  for (const r of rewinds) {
    if (r.url === '#') {
      results.push({ id: r.id, name: r.name, status: 'SKIPPED', finalUrl: '#', flag: 'HOMEPAGE' });
      continue;
    }
    const res = await checkUrl(r.url);
    const flag = isHomepageOrLogin(r.url, res.finalUrl);
    results.push({
      id: r.id,
      name: r.name,
      status: res.status,
      finalUrl: res.finalUrl,
      flag,
      code: res.code,
    });
  }

  console.table(
    results.map((r) => ({
      id: r.id,
      name: r.name.slice(0, 34),
      status: r.code ? `${r.status}(${r.code})` : r.status,
      finalUrl: r.finalUrl,
      flag: r.flag || '-',
    })),
  );
}

main();
