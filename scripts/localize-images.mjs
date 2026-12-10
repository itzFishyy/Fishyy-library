// Runs after `astro build`. Downloads the HackMD pictures into the built site
// and points the pages at those copies. A failed download only prints a
// warning, so it never stops the site from being published.
import { createHash } from 'node:crypto';
import { glob, mkdir, readFile, writeFile } from 'node:fs/promises';

const HACKMD_IMG = /(<img\b[^>]*?\ssrc=")(https:\/\/hackmd\.io\/_uploads\/[^"]+)(")/g;
const saved = new Map(); // web address -> address on this site (or the original)

async function save(url) {
  try {
    const res = await fetch(url, {
      headers: { 'user-agent': 'Mozilla/5.0 (compatible; blog-build/1.0)', accept: 'image/*' },
      signal: AbortSignal.timeout(20_000),
    });
    const type = res.headers.get('content-type') ?? 'unknown type';
    if (!res.ok) throw new Error(`HTTP ${res.status} from ${res.url}`);
    if (type.startsWith('text/')) throw new Error(`got a web page, not a picture, from ${res.url}`);

    const extension = new URL(url).pathname.split('.').pop();
    const name = `${createHash('sha256').update(url).digest('hex').slice(0, 16)}.${extension}`;
    await mkdir('dist/remote-images', { recursive: true });
    await writeFile(`dist/remote-images/${name}`, Buffer.from(await res.arrayBuffer()));
    console.log(`saved ${url}`);
    return `/remote-images/${name}`;
  } catch (error) {
    console.warn(`COULD NOT SAVE ${url}: ${error.cause?.message ?? error.message}`);
    return url;
  }
}

for await (const page of glob('dist/**/*.html')) {
  const html = await readFile(page, 'utf8');
  const urls = [...new Set([...html.matchAll(HACKMD_IMG)].map((match) => match[2]))];
  if (urls.length === 0) continue;
  for (const url of urls) {
    if (!saved.has(url)) saved.set(url, await save(url));
  }
  await writeFile(page, html.replace(HACKMD_IMG, (_, before, url, after) => before + saved.get(url) + after));
}
