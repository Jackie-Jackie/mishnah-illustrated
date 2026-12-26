import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const MISHNAH_VERSION = 'Kehati Mishna; Jerusalem, 2016';
const BARTENURA_VERSION = 'Torat-Emet';

function parseBartenuraEntries(rawEntries) {
  return rawEntries.map((raw) => {
    const withoutMarkers = raw.replace(/<i\b[^>]*><\/i>/g, '');
    const match = withoutMarkers.match(/^<b>(.*?)<\/b>\s*(.*)$/s);
    if (match) {
      return {
        dh: match[1].trim(),
        text: match[2].replace(/<[^>]+>/g, '').trim(),
      };
    }
    return {
      dh: '',
      text: withoutMarkers.replace(/<[^>]+>/g, '').trim(),
    };
  });
}

async function fetchSefaria(ref, versionTitle) {
  const url = `https://www.sefaria.org/api/v3/texts/${encodeURIComponent(ref)}?version=${encodeURIComponent(
    `hebrew|${versionTitle}`
  )}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed fetching ${url}: HTTP ${res.status}`);
  }
  const data = await res.json();
  const ver = (data.versions || []).find((v) => v.language === 'he');
  if (!ver || !ver.text) {
    throw new Error(`No Hebrew text found for ${ref} (${versionTitle})`);
  }
  return ver;
}

function writeCanonicalFile(chapter, mishnah, mVerTitle, bVerTitle, mishnahText, bartenuraRaw) {
  const mRef = `Mishnah_Oktzin.${chapter}.${mishnah}`;
  const bRef = `Bartenura_on_Mishnah_Oktzin.${chapter}.${mishnah}`;
  const bartenuraEntries = parseBartenuraEntries(
    Array.isArray(bartenuraRaw) ? bartenuraRaw : [String(bartenuraRaw)]
  );

  const payload = {
    ref: mRef,
    chapter,
    mishnah,
    sources: {
      mishnah: { versionTitle: mVerTitle, ref: mRef },
      bartenura: { versionTitle: bVerTitle, ref: bRef },
    },
    mishnahText: Array.isArray(mishnahText)
      ? mishnahText.join(' ').trim()
      : String(mishnahText).trim(),
    bartenuraEntries,
  };

  const outDir = path.join(rootDir, 'src', 'data', 'canonical');
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, `p${chapter}-m${mishnah}.json`);
  fs.writeFileSync(outPath, JSON.stringify(payload, null, 2) + '\n', 'utf-8');
  console.log(
    `Saved p${chapter}-m${mishnah}.json | Bartenura: ${bartenuraEntries.length} | ${payload.mishnahText.slice(0, 58)}...`
  );
}

async function main() {
  const [arg1, arg2] = process.argv.slice(2);

  if (arg1 === 'chapter') {
    const chapter = Number(arg2);
    const mVer = await fetchSefaria(`Mishnah_Oktzin.${chapter}`, MISHNAH_VERSION);
    const bVer = await fetchSefaria(`Bartenura_on_Mishnah_Oktzin.${chapter}`, BARTENURA_VERSION);
    const mArr = mVer.text;
    const bArr = bVer.text;
    for (let i = 0; i < mArr.length; i++) {
      writeCanonicalFile(
        chapter,
        i + 1,
        mVer.versionTitle,
        bVer.versionTitle,
        mArr[i],
        bArr[i] || []
      );
    }
    return;
  }

  const chapter = Number(arg1 || 1);
  const mishnah = Number(arg2 || 1);
  const mVer = await fetchSefaria(`Mishnah_Oktzin.${chapter}.${mishnah}`, MISHNAH_VERSION);
  const bVer = await fetchSefaria(`Bartenura_on_Mishnah_Oktzin.${chapter}.${mishnah}`, BARTENURA_VERSION);
  writeCanonicalFile(chapter, mishnah, mVer.versionTitle, bVer.versionTitle, mVer.text, bVer.text);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
