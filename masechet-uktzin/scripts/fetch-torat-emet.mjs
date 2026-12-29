import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../src/data/canonical-te');
fs.mkdirSync(outDir, { recursive: true });

const CHAPTERS = [
  { ch: 1, count: 6 },
  { ch: 2, count: 10 },
  { ch: 3, count: 12 },
];

function cleanText(raw) {
  return String(raw || '')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

for (const { ch, count } of CHAPTERS) {
  const url = `https://www.sefaria.org/api/v3/texts/Mishnah_Oktzin.${ch}?version=${encodeURIComponent('hebrew|Torat Emet 357')}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ch ${ch}`);
  const data = await res.json();
  const ver = data.versions?.[0];
  if (!ver || !Array.isArray(ver.text)) {
    throw new Error(`Unexpected Torat Emet response for ch ${ch}`);
  }
  if (ver.text.length !== count) {
    throw new Error(`Ch ${ch}: expected ${count} mishnayot, got ${ver.text.length}`);
  }

  for (let i = 0; i < count; i++) {
    const m = i + 1;
    const text = cleanText(ver.text[i]);
    const payload = {
      ref: `Mishnah Oktzin ${ch}:${m}`,
      chapter: ch,
      mishnah: m,
      versionTitle: ver.versionTitle || 'Torat Emet 357',
      license: ver.license || 'CC-BY-NC',
      versionSource: ver.versionSource || 'http://www.toratemetfreeware.com/index.html?downloads',
      mishnahText: text,
    };
    const file = path.join(outDir, `p${ch}-m${m}.json`);
    fs.writeFileSync(file, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  }
  console.log(`Fetched Ch ${ch}: ${count} Mishnayot (${ver.versionTitle}, license=${ver.license})`);
}
console.log('Done! Saved all 28 copyright-clean Torat Emet 357 snapshots.');
