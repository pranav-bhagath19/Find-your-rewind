import { readFile } from 'fs/promises';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rewinds = JSON.parse(await readFile(path.join(__dirname, '..', 'src', 'data', 'rewinds.json'), 'utf-8'));

const TIMEOUT = 8000;
const USER_AGENT = 'All-Rewinds-Link-Checker/1.0';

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

    clearTimeout(timeoutId);

    if (response.ok) {
      return { status: 'OK', code: response.status };
    }

    if (response.status === 405 || response.status === 403) {
      response = await fetch(url, {
        method: 'GET',
        signal: controller.signal,
        headers: { 'User-Agent': USER_AGENT },
        redirect: 'follow',
      });
      if (response.ok) {
        return { status: 'OK', code: response.status };
      }
    }

    return { status: 'DEAD', code: response.status };
  } catch (e) {
    clearTimeout(timeoutId);
    if (e instanceof Error && e.name === 'AbortError') {
      return { status: 'TIMEOUT', error: 'Request timeout' };
    }
    return { status: 'ERROR', error: e instanceof Error ? e.message : String(e) };
  }
}

function getStatusEmoji(status) {
  switch (status) {
    case 'OK': return '✅';
    case 'DEAD': return '❌';
    case 'TIMEOUT': return '⏱️';
    case 'UNVERIFIED': return '⚠️';
    case 'SKIPPED': return '⏭️';
    default: return '❓';
  }
}

async function main() {
  const allRewinds = rewinds;
  const results = [];

  console.log(`Checking ${allRewinds.length} rewinds...\n`);

  for (const r of allRewinds) {
    if (r.url === '#') {
      results.push({ ...r, status: 'SKIPPED' });
      continue;
    }

    const result = await checkUrl(r.url);
    let status = result.status;

    if (result.code === 403 || result.code === 429) {
      status = 'UNVERIFIED';
    }

    results.push({ ...r, status, code: result.code, error: result.error });
  }

  const colWidths = {
    name: Math.max(4, ...results.map(r => r.name.length)),
    category: Math.max(8, ...results.map(r => r.category.length)),
    status: 12,
    code: 5,
  };

  const header = `  ${'Name'.padEnd(colWidths.name)}  ${'Category'.padEnd(colWidths.category)}  ${'Status'.padEnd(colWidths.status)}  ${'Code'.padStart(colWidths.code)}`;
  const sep = '  ' + '-'.repeat(colWidths.name) + '  ' + '-'.repeat(colWidths.category) + '  ' + '-'.repeat(colWidths.status) + '  ' + '-'.repeat(colWidths.code);

  console.log(header);
  console.log(sep);

  for (const r of results) {
    const emoji = getStatusEmoji(r.status);
    const statusStr = `${emoji} ${r.status}`;
    const codeStr = r.code ? String(r.code).padStart(colWidths.code) : ' '.repeat(colWidths.code);
    console.log(`  ${r.name.padEnd(colWidths.name)}  ${r.category.padEnd(colWidths.category)}  ${statusStr.padEnd(colWidths.status)}  ${codeStr}`);
  }

  console.log(sep);

  const counts = results.reduce((acc, r) => {
    acc[r.status] = (acc[r.status] || 0) + 1;
    return acc;
  }, {});

  console.log('\nSummary:');
  for (const [status, count] of Object.entries(counts)) {
    console.log(`  ${getStatusEmoji(status)} ${status}: ${count}`);
  }

  const deadCount = counts.DEAD || 0;
  if (deadCount > 0) {
    console.log(`\n⚠️  ${deadCount} dead link(s) found`);
    process.exit(1);
  } else {
    console.log('\n✅ All links OK or unverified');
    process.exit(0);
  }
}

main().catch(e => {
  console.error('Fatal error:', e);
  process.exit(1);
});
