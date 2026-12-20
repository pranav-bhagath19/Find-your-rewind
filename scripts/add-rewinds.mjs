import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const INCOMING_PATH = path.join(ROOT, 'data', 'incoming.txt');
const REWINDS_PATH = path.join(ROOT, 'src', 'data', 'rewinds.json');

const TIMEOUT_MS = 10000;
const USER_AGENT = 'Mozilla/5.0 (compatible; Find-Your-Rewind-Intake/1.0)';
const GENERIC_HOSTS = ['.github.io', '.vercel.app', '.netlify.app', '.pages.dev'];

const CATEGORY_MAP = {
  'dev tools': 'dev-tools',
  'dev-tools': 'dev-tools',
  devtools: 'dev-tools',
  coding: 'coding',
  platforms: 'platforms',
  community: 'community',
};

function normalizeHostPath(rawUrl) {
  const u = new URL(rawUrl);
  const host = u.hostname.toLowerCase().replace(/^www\./, '');
  const p = u.pathname.replace(/\/+$/, '') || '/';
  return `${host}${p}`;
}

function toKebab(str) {
  return str
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function decodeHtml(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractMeta(html, attrName, attrVal) {
  const re1 = new RegExp(
    `<meta[^>]+${attrName}=["']${attrVal}["'][^>]+content=["']([^"']*)["']`,
    'i',
  );
  const re2 = new RegExp(
    `<meta[^>]+content=["']([^"']*)["'][^>]+${attrName}=["']${attrVal}["']`,
    'i',
  );
  const m = html.match(re1) || html.match(re2);
  return m ? decodeHtml(m[1]) : '';
}

function extractTitle(html) {
  const m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return m ? decodeHtml(m[1]) : '';
}

function isLoginUrl(finalUrl) {
  try {
    const u = new URL(finalUrl);
    const lower = `${u.pathname}${u.search}`.toLowerCase();
    return /\/(login|signin|sign-in|log-in|signup|sign-up|auth|oauth|sso|accounts\/login)(\/|$|\?)/.test(lower);
  } catch {
    return false;
  }
}

function isHomepageUrl(finalUrl) {
  try {
    const u = new URL(finalUrl);
    const p = u.pathname.replace(/\/+$/, '');
    return !p;
  } catch {
    return true;
  }
}

function is2026Recap(text) {
  const lower = text.toLowerCase();
  const has2026 = lower.includes('2026') || lower.includes("'26");
  const hasRecapTerm = /(rewind|wrapped|year in review|year-in-review|replay|recap|wrap-up|wrap up|octoverse|retrospective|state of)/i.test(
    lower,
  );
  return has2026 && hasRecapTerm;
}

function makeFactualTagline(rawDesc, fallbackTitle) {
  let clean = (rawDesc || fallbackTitle || '2026 year-in-review recap.')
    .replace(/[\u{1F300}-\u{1FAFF}]/gu, '')
    .replace(/[!]+/g, '.')
    .replace(/\s+/g, ' ')
    .trim();

  if (clean.length > 70) {
    clean = clean.slice(0, 69).replace(/\s+\S*$/, '').replace(/[.,;:!?-]+$/, '') + '.';
  } else if (!clean.endsWith('.')) {
    clean = clean.replace(/[,;:!?-]+$/, '') + '.';
  }
  return clean;
}

function extractRootDomain(hostname) {
  const clean = hostname.toLowerCase().replace(/^www\./, '');
  if (GENERIC_HOSTS.some((g) => clean.endsWith(g))) return '';
  const parts = clean.split('.');
  if (parts.length <= 2) return clean;
  return parts.slice(-2).join('.');
}

async function fetchPage(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    let res = await fetch(url, {
      method: 'HEAD',
      redirect: 'follow',
      signal: controller.signal,
      headers: { 'User-Agent': USER_AGENT },
    });

    if (res.status === 405 || res.status === 403 || res.status === 404 || res.ok) {
      res = await fetch(url, {
        method: 'GET',
        redirect: 'follow',
        signal: controller.signal,
        headers: { 'User-Agent': USER_AGENT },
      });
    }

    clearTimeout(timer);
    const finalUrl = res.url || url;

    if (res.status === 403 || res.status === 429) {
      return { kind: 'UNVERIFIED', code: res.status, finalUrl, html: '' };
    }
    if (!res.ok) {
      return { kind: 'DEAD', code: res.status, finalUrl, html: '' };
    }

    const html = await res.text();
    return { kind: 'OK', code: res.status, finalUrl, html };
  } catch (err) {
    clearTimeout(timer);
    return {
      kind: 'DEAD',
      code: 0,
      finalUrl: url,
      html: '',
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

async function main() {
  const rawIncoming = await readFile(INCOMING_PATH, 'utf-8');
  const lines = rawIncoming
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'));

  if (lines.length === 0) {
    console.log('data/incoming.txt has no entries to process.');
    return;
  }

  const existing = JSON.parse(await readFile(REWINDS_PATH, 'utf-8'));
  const existingKeys = new Set(existing.map((e) => normalizeHostPath(e.url)));
  const existingIds = new Set(existing.map((e) => e.id));

  const today = new Date().toISOString().slice(0, 10);
  const report = [];
  const addedEntries = [];

  for (const line of lines) {
    const parts = line.split('|').map((p) => p.trim());
    const inputName = parts[0];
    const inputUrl = parts[1];
    const rawCat = parts[2]?.toLowerCase() || '';

    if (!inputName || !inputUrl) {
      report.push({ name: line.slice(0, 32), status: 'REJECTED', reason: 'Malformed line (expected Name | URL | optional category)' });
      continue;
    }

    const fetched = await fetchPage(inputUrl);
    if (fetched.kind === 'UNVERIFIED') {
      report.push({
        name: inputName,
        status: 'UNVERIFIED',
        reason: `HTTP ${fetched.code} at ${fetched.finalUrl}`,
      });
      continue;
    }
    if (fetched.kind === 'DEAD') {
      report.push({
        name: inputName,
        status: 'REJECTED',
        reason: `Dead URL (${fetched.code || fetched.error || 'error'})`,
      });
      continue;
    }

    const { finalUrl, html } = fetched;
    if (isHomepageUrl(finalUrl)) {
      report.push({ name: inputName, status: 'REJECTED', reason: `Homepage URL (${finalUrl})` });
      continue;
    }
    if (isLoginUrl(finalUrl)) {
      report.push({ name: inputName, status: 'REJECTED', reason: `Redirected to login/signup (${finalUrl})` });
      continue;
    }

    const key = normalizeHostPath(finalUrl);
    if (existingKeys.has(key)) {
      report.push({ name: inputName, status: 'REJECTED', reason: `Duplicate of existing entry (${key})` });
      continue;
    }

    const pageTitle = extractTitle(html);
    const metaDesc = extractMeta(html, 'name', 'description') || extractMeta(html, 'property', 'og:description');
    const ogSiteName = extractMeta(html, 'property', 'og:site_name');
    const ogTitle = extractMeta(html, 'property', 'og:title');
    const strippedBody = html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ');
    const combinedText = `${inputName} ${pageTitle} ${ogTitle} ${metaDesc} ${strippedBody.slice(0, 4000)}`;

    if (!is2026Recap(combinedText)) {
      report.push({ name: inputName, status: 'REJECTED', reason: 'Not detected as a 2026 recap / Rewind / Wrapped page' });
      continue;
    }

    let category = CATEGORY_MAP[rawCat] || '';
    const flags = [];
    if (!category) {
      category = 'dev-tools';
      flags.push('category guessed: dev-tools');
    }

    const hostname = new URL(finalUrl).hostname;
    const brand = ogSiteName || inputName.split(/\s+[—-]\s+|\s+/)[0] || hostname.replace(/^www\./, '');
    const title = inputName.toLowerCase().startsWith(brand.toLowerCase())
      ? inputName.slice(brand.length).replace(/^[—:\-\s]+/, '').trim() || inputName
      : inputName;

    const logoDomain = extractRootDomain(hostname);
    let id = toKebab(inputName);
    let suffix = 2;
    while (existingIds.has(id)) {
      id = `${toKebab(inputName)}-${suffix++}`;
    }

    const loginGateDetected = /sign\s*in\s+to\s+(view|continue|see)|log\s*in\s+to\s+(view|continue|see)/i.test(
      strippedBody.slice(0, 3000),
    );
    const requiresLogin = loginGateDetected;
    if (!loginGateDetected) {
      flags.push('login unverified');
    }

    const entry = {
      id,
      name: inputName,
      brand,
      title,
      url: finalUrl,
      ...(logoDomain ? { logoDomain } : {}),
      category,
      tagline: makeFactualTagline(metaDesc, pageTitle || inputName),
      requiresLogin,
      featured: false,
      addedOn: today,
    };

    existingKeys.add(key);
    existingIds.add(id);
    addedEntries.push(entry);

    report.push({
      name: inputName,
      status: 'ADDED',
      reason: flags.length ? `${finalUrl} [${flags.join(', ')}]` : finalUrl,
    });
  }

  if (addedEntries.length > 0) {
    const updated = [...addedEntries, ...existing];
    await writeFile(REWINDS_PATH, JSON.stringify(updated, null, 2) + '\n', 'utf-8');
  }

  console.table(report);
  console.log(`\nSummary: ${addedEntries.length} added, ${report.filter((r) => r.status === 'REJECTED').length} rejected, ${report.filter((r) => r.status === 'UNVERIFIED').length} unverified.`);
}

main();
