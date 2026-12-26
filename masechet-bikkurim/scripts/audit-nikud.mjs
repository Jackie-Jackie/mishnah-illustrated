import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TRACTATE_META, TRACTATE_INTRO, ALL_CHAPTERS } from '../src/data/tractateData.js';
import { TRACTATE_INDEX } from '../src/data/tractateIndex.js';
import { formatHebrew } from '../src/utils/hebrew.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const NIKUD_RE = /[\u05B0-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7]/;
const errors = [];

// 1. Audit Kehati Introduction (1:1 verbatim match)
{
  const canonicalIntro = JSON.parse(
    fs.readFileSync(path.join(rootDir, 'src/data/canonical/intro-kehati.json'), 'utf-8')
  );
  if (JSON.stringify(TRACTATE_INTRO.paragraphs) !== JSON.stringify(canonicalIntro.paragraphs)) {
    errors.push('[INTRO-DRIFT] Kehati introduction paragraphs differ from canonical snapshot.');
  }
}

const ALL_MISHNAYOT = ALL_CHAPTERS.flatMap((c) => c.mishnayot);
const canon1 = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'src/data/canonical/p1-m1.json'), 'utf-8')
);
let totalBartenura = 0;

// 2. Audit every Mishnah across all chapters
for (const m of ALL_MISHNAYOT) {
  const [ch, num] = m.id.split('-');
  const canonicalPath = path.join(rootDir, `src/data/canonical/p${ch}-m${num}.json`);
  const canonical = JSON.parse(fs.readFileSync(canonicalPath, 'utf-8'));

  if (m.mishnahText !== canonical.mishnahText) {
    errors.push(`[MISHNAH-DRIFT] ${m.id}: mishnahText differs from ${canonical.sources.mishnah.versionTitle}.`);
  }

  if (/\u05BE/.test(m.mishnahText)) {
    const stripped = formatHebrew(m.mishnahText, false);
    const maqafPairs = m.mishnahText.match(/\S+\u05BE\S+/g) || [];
    for (const pair of maqafPairs) {
      const mergedBad = pair.replace(/[\u0591-\u05C7]/g, '');
      if (stripped.includes(mergedBad)) {
        errors.push(`[MAQAF-MERGE] ${m.id}: formatHebrew(false) merged "${pair}" into "${mergedBad}".`);
      }
    }
  }

  const allGroups = m.bartenuraPages ? m.bartenuraPages.flat() : m.bartenuraGroups || [];
  const flattened = allGroups.flatMap((g) => g.entries || []);
  totalBartenura += flattened.length;

  if (flattened.length !== canonical.bartenuraEntries.length) {
    errors.push(
      `[BARTENURA-COUNT] ${m.id}: expected ${canonical.bartenuraEntries.length} entries, found ${flattened.length}.`
    );
  } else {
    for (let i = 0; i < canonical.bartenuraEntries.length; i++) {
      const exp = canonical.bartenuraEntries[i];
      const act = flattened[i];
      if (act.dh !== exp.dh || act.text !== exp.text) {
        errors.push(`[BARTENURA-DRIFT] ${m.id} entry #${i + 1}: differs from Torat-Emet.`);
      }
    }
  }

  // Zero invented nikud on editorial illustration labels / titles
  for (const g of allGroups) {
    if (g.illustration) {
      if (NIKUD_RE.test(g.illustration.title || '')) {
        errors.push(`[INVENTED-NIKUD] ${m.id} specimen title "${g.illustration.title}" should remain unvocalized.`);
      }
      for (const lbl of g.illustration.labels || []) {
        if (NIKUD_RE.test(lbl.text)) {
          errors.push(`[INVENTED-NIKUD] ${m.id} specimen label "${lbl.text}" should remain unvocalized.`);
        }
      }
    }
  }
  for (const co of m.overviewPlate?.callouts || []) {
    if (NIKUD_RE.test(co.title)) {
      errors.push(`[INVENTED-NIKUD] ${m.id} overview title "${co.title}" should remain unvocalized.`);
    }
  }
  for (const lbl of m.overviewPlate?.labels || []) {
    if (NIKUD_RE.test(lbl.text)) {
      errors.push(`[INVENTED-NIKUD] ${m.id} overview label "${lbl.text}" should remain unvocalized.`);
    }
  }

  // Any vocalized word inside editorial fields must match canonical text verbatim
  const canonBlob = [
    canonical.mishnahText,
    ...canonical.bartenuraEntries.flatMap((e) => [e.dh, e.text]),
    canon1.mishnahText,
  ].join(' ');
  const canonWords = new Set();
  for (const rawWord of canonBlob.split(/[\s.,;:()[\]"״׳—·\-־?!]+/).filter(Boolean)) {
    canonWords.add(rawWord);
    if (rawWord.startsWith('וּ') || rawWord.startsWith('וְ')) {
      canonWords.add(rawWord.slice(2));
    }
  }
  const checkEditorial = (field, str) => {
    if (!str) return;
    for (const w of str.split(/[\s.,;:()[\]"״׳—·\-־?!✓✕\u00A0/]+/).filter(Boolean)) {
      if (NIKUD_RE.test(w) && !canonWords.has(w)) {
        errors.push(`[NON-CANONICAL-NIKUD] ${m.id} (${field}): "${w}" does not match canonical vocalization.`);
      }
    }
  };
  checkEditorial('title', m.title);
  checkEditorial('gentleIntro', m.gentleIntro);
  for (const c of m.categories || []) {
    checkEditorial('cat.label', c.label);
    checkEditorial('cat.meaning', c.meaning);
    checkEditorial('cat.rule', c.rule);
  }
  for (const d of m.disputeStrip || []) {
    checkEditorial('dispute.label', d.label);
    checkEditorial('dispute.text', d.text);
  }
  if (m.marginNote) {
    checkEditorial('marginNote.title', m.marginNote.title);
    for (const it of m.marginNote.items || []) checkEditorial('marginNote.item', it.text);
  }
  for (const co of m.overviewPlate?.callouts || []) checkEditorial('callout.sub', co.sub);
  if (m.closingColophon) {
    checkEditorial('colophon.hadran', m.closingColophon.hadran);
    checkEditorial('colophon.subtitle', m.closingColophon.subtitle);
  }
  const checkVisualBlock = (prefix, vb) => {
    if (!vb) return;
    checkEditorial(`${prefix}.title`, vb.title);
    checkEditorial(`${prefix}.footnote`, vb.footnote);
    for (const s of vb.flowStrip || []) checkEditorial(`${prefix}.flow`, s);
    for (const c of vb.columns || []) checkEditorial(`${prefix}.col`, c);
    for (const row of vb.rows || []) {
      if (row.sectionBanner) checkEditorial(`${prefix}.banner`, row.sectionBanner);
      const cells = Array.isArray(row) ? row : row.cells || [];
      for (const cell of cells) {
        if (typeof cell === 'string') checkEditorial(`${prefix}.cell`, cell);
        else if (cell) {
          checkEditorial(`${prefix}.cell.text`, cell.text);
          checkEditorial(`${prefix}.cell.sub`, cell.sub);
        }
      }
    }
    for (const st of vb.steps || []) {
      checkEditorial(`${prefix}.tl.title`, st.title);
      checkEditorial(`${prefix}.tl.detail`, st.detail);
      checkEditorial(`${prefix}.tl.rule`, st.rule);
    }
    for (const mr of vb.matrixRows || []) {
      checkEditorial(`${prefix}.mx.row`, mr.rowHeader);
      for (const c of mr.cells || []) {
        checkEditorial(`${prefix}.mx.title`, c.title);
        checkEditorial(`${prefix}.mx.body`, c.body);
      }
    }
    for (const col of vb.columnsData || []) {
      checkEditorial(`${prefix}.br.title`, col.title);
      checkEditorial(`${prefix}.br.sub`, col.subtitle);
      for (const it of col.items || []) checkEditorial(`${prefix}.br.item`, it);
    }
    for (const it of vb.items || []) {
      checkEditorial(`${prefix}.card.title`, it.title);
      checkEditorial(`${prefix}.card.body`, it.body);
    }
  };
  checkVisualBlock('visualBlock', m.visualBlock);
  checkVisualBlock('secondaryVisualBlock', m.secondaryVisualBlock);
  for (const g of allGroups) {
    checkVisualBlock(`group.${g.id}.visualBlock`, g.visualBlock);
    if (g.illustration?.centerMedallion) {
      checkEditorial('medallion.title', g.illustration.centerMedallion.title);
      checkEditorial('medallion.sub1', g.illustration.centerMedallion.sub1);
      checkEditorial('medallion.sub2', g.illustration.centerMedallion.sub2);
    }
    for (const lr of g.illustration?.legendRows || []) {
      checkEditorial('legendRow.text', lr.text);
    }
  }
}

// 3. Asset & Index Integrity Check
const referencedImages = new Set();
if (TRACTATE_INTRO.emblemImage) {
  referencedImages.add(TRACTATE_INTRO.emblemImage.replace(/^\.\//, ''));
}
for (const m of ALL_MISHNAYOT) {
  if (m.overviewPlate?.image) referencedImages.add(m.overviewPlate.image.replace(/^\.\//, ''));
  const allGroups = m.bartenuraPages ? m.bartenuraPages.flat() : m.bartenuraGroups || [];
  for (const g of allGroups) {
    if (g.illustration?.image) referencedImages.add(g.illustration.image.replace(/^\.\//, ''));
  }
}
const illDir = path.join(rootDir, 'public/illustrations');
const walk = (dir) => {
  if (!fs.existsSync(dir)) return [];
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out = out.concat(walk(full));
    else out.push(path.relative(path.join(rootDir, 'public'), full).replace(/\\/g, '/'));
  }
  return out;
};
const onDiskImages = walk(illDir);
for (const f of onDiskImages) {
  if (!referencedImages.has(f)) errors.push(`[ORPHAN-IMAGE] Unused illustration on disk: ${f}`);
}
for (const r of referencedImages) {
  if (!onDiskImages.includes(r)) errors.push(`[MISSING-IMAGE] Referenced illustration missing on disk: ${r}`);
}

const indexIds = new Set(TRACTATE_INDEX.chapters.flatMap((c) => c.mishnayot.map((x) => x.id)));
const canonicalFiles = fs
  .readdirSync(path.join(rootDir, 'src/data/canonical'))
  .filter((f) => f.startsWith('p') && f.endsWith('.json'));
if (ALL_MISHNAYOT.length !== canonicalFiles.length) {
  errors.push(`[MISHNAH-COUNT] Expected ${canonicalFiles.length} Mishnayot, registered ${ALL_MISHNAYOT.length}.`);
}
for (const m of ALL_MISHNAYOT) {
  if (!indexIds.has(m.id)) errors.push(`[INDEX-MISSING] ${m.id} missing in tractateIndex.js`);
}

console.log(
  `${TRACTATE_META.title} Canonical Fidelity, Nikud & Asset Audit (${ALL_MISHNAYOT.length} Mishnayot, ${totalBartenura} Bartenura entries, ${referencedImages.size} illustrations) — Errors: ${errors.length}`
);
if (errors.length === 0) {
  console.log('  ✓ Kehati Introduction matches official Sefaria Kehati verbatim (1:1)');
  console.log(`  ✓ All ${ALL_MISHNAYOT.length} Mishnayot match Kehati 2016 verbatim (1:1)`);
  console.log(`  ✓ All ${totalBartenura} Bartenura entries match Torat-Emet (Vilna) verbatim (1:1)`);
  console.log('  ✓ Zero non-canonical or invented nikud in any editorial or illustration field');
  console.log('  ✓ Maqaf word-boundary preservation verified when stripping nikud');
  console.log(`  ✓ All ${referencedImages.size} illustrations accounted for (0 missing, 0 orphaned)`);
} else {
  for (const e of errors) console.error('  ERROR:', e);
  process.exit(1);
}
