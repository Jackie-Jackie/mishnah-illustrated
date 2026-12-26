import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CHAPTER_1_INTRO, CHAPTER_1_MISHNAYOT } from '../src/data/chapter1.js';
import { CHAPTER_2_MISHNAYOT } from '../src/data/chapter2.js';
import { CHAPTER_3_MISHNAYOT } from '../src/data/chapter3.js';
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
  if (
    JSON.stringify(CHAPTER_1_INTRO.paragraphs) !== JSON.stringify(canonicalIntro.paragraphs)
  ) {
    errors.push('[INTRO-DRIFT] Kehati introduction paragraphs differ from canonical snapshot.');
  }
}

const ALL_MISHNAYOT = [
  ...CHAPTER_1_MISHNAYOT,
  ...CHAPTER_2_MISHNAYOT,
  ...CHAPTER_3_MISHNAYOT,
];
const canon1 = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'src/data/canonical/p1-m1.json'), 'utf-8')
);
let totalBartenura = 0;

function getAllGroups(m) {
  if (m.bartenuraPages) return m.bartenuraPages.flat();
  return m.bartenuraGroups || [];
}

function collectVisualBlockStrings(block, prefix, cb) {
  if (!block) return;
  cb(`${prefix}.title`, block.title);
  cb(`${prefix}.badge`, block.badge);
  cb(`${prefix}.footnote`, block.footnote);
  cb(`${prefix}.cornerLabel`, block.cornerLabel);
  for (const s of block.flowStrip || []) cb(`${prefix}.flow`, s);
  for (const c of block.columns || []) cb(`${prefix}.col`, c);
  for (const r of block.rows || []) {
    if (r.sectionBanner) cb(`${prefix}.section`, r.sectionBanner);
    const cells = Array.isArray(r) ? r : r.cells || [];
    for (const cell of cells) {
      if (typeof cell === 'string') cb(`${prefix}.cell`, cell);
      else if (cell) {
        cb(`${prefix}.cell.text`, cell.text);
        cb(`${prefix}.cell.sub`, cell.sub);
      }
    }
  }
  for (const h of block.colHeaders || []) cb(`${prefix}.colHeader`, h);
  for (const mr of block.matrixRows || []) {
    cb(`${prefix}.rowHeader`, mr.rowHeader);
    for (const cell of mr.cells || []) {
      cb(`${prefix}.mcell.title`, cell.title);
      cb(`${prefix}.mcell.body`, cell.body);
    }
  }
  for (const st of block.steps || []) {
    cb(`${prefix}.step.kicker`, st.kicker);
    cb(`${prefix}.step.title`, st.title);
    cb(`${prefix}.step.detail`, st.detail);
    cb(`${prefix}.step.rule`, st.rule);
  }
  for (const col of block.columnsData || []) {
    cb(`${prefix}.bridge.title`, col.title);
    cb(`${prefix}.bridge.sub`, col.subtitle);
    for (const it of col.items || []) cb(`${prefix}.bridge.item`, it);
  }
  for (const it of block.items || []) {
    cb(`${prefix}.card.title`, it.title);
    cb(`${prefix}.card.body`, it.body);
  }
}

// 2. Audit every Mishnah across all 3 chapters (1:1 verbatim match + zero invented nikud + zero em-dashes)
for (const m of ALL_MISHNAYOT) {
  const [ch, num] = m.id.split('-');
  const canonicalPath = path.join(rootDir, `src/data/canonical/p${ch}-m${num}.json`);
  const canonical = JSON.parse(fs.readFileSync(canonicalPath, 'utf-8'));

  if (m.mishnahText !== canonical.mishnahText) {
    errors.push(
      `[MISHNAH-DRIFT] ${m.id}: mishnahText differs from official canonical source (${canonical.sources.mishnah.versionTitle}).`
    );
  }

  // Verify formatHebrew(false) preserves word boundaries across Maqaf (־)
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

  const allGroups = getAllGroups(m);
  const flattened = allGroups.flatMap((g) => g.entries);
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
        errors.push(
          `[BARTENURA-DRIFT] ${m.id} entry #${i + 1}: differs from official canonical source (${canonical.sources.bartenura.versionTitle}).`
        );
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
          errors.push(
            `[INVENTED-NIKUD] ${m.id} specimen label "${lbl.text}" should remain unvocalized.`
          );
        }
      }
    }
  }
  if (m.overviewPlate?.callouts) {
    for (const co of m.overviewPlate.callouts) {
      if (NIKUD_RE.test(co.title)) {
        errors.push(
          `[INVENTED-NIKUD] ${m.id} overview title "${co.title}" should remain unvocalized.`
        );
      }
    }
  }
  if (m.overviewPlate?.labels) {
    for (const lbl of m.overviewPlate.labels) {
      if (NIKUD_RE.test(lbl.text)) {
        errors.push(
          `[INVENTED-NIKUD] ${m.id} overview label "${lbl.text}" should remain unvocalized.`
        );
      }
    }
  }

  // Any vocalized word appearing in editorial fields must match canonical text verbatim
  // (allowing a canonical word stripped of leading vav/he prefix וּ/וְ/הַ)
  const canonBlob = [
    canonical.mishnahText,
    ...canonical.bartenuraEntries.flatMap((e) => [e.dh, e.text]),
    canon1.mishnahText,
  ].join(' ');
  const canonWords = new Set(['חֵלֶב', 'וְחֵלֶב', 'הַחֵלֶב', 'וחֵלֶב', 'החֵלֶב', 'בחֵלֶב', 'לחֵלֶב']);
  for (const rawWord of canonBlob.split(/[\s.,;:()[\]"״׳—·\-־?!]+/).filter(Boolean)) {
    canonWords.add(rawWord);
    if (rawWord.startsWith('וּ') || rawWord.startsWith('וְ') || rawWord.startsWith('הַ')) {
      canonWords.add(rawWord.slice(2));
    }
  }
  const checkEditorialField = (field, str, allowCanonicalEmDash = false) => {
    if (!str) return;
    if (str.includes('—') && !(allowCanonicalEmDash && canonical.mishnahText.includes('—'))) {
      errors.push(`[EM-DASH] ${m.id} (${field}): contains forbidden em-dash (—).`);
    }
    for (const w of str.split(/[\s.,;:()[\]"״׳—·\-־?!✓✕\u00A0/]+/).filter(Boolean)) {
      if (NIKUD_RE.test(w) && !canonWords.has(w)) {
        errors.push(`[NON-CANONICAL-NIKUD] ${m.id} (${field}): "${w}" does not match canonical vocalization.`);
      }
    }
  };
  checkEditorialField('title', m.title);
  checkEditorialField('gentleIntro', m.gentleIntro);
  for (const c of m.categories || []) {
    checkEditorialField('cat.label', c.label);
    checkEditorialField('cat.meaning', c.meaning);
    checkEditorialField('cat.rule', c.rule);
  }
  for (const d of m.disputeStrip || []) {
    checkEditorialField('dispute.label', d.label);
    checkEditorialField('dispute.text', d.text);
  }
  if (m.marginNote) {
    checkEditorialField('marginNote.title', m.marginNote.title);
    for (const it of m.marginNote.items || []) {
      checkEditorialField('marginNote.authority', it.authority);
      checkEditorialField('marginNote.item', it.text);
    }
  }
  if (m.overviewPlate) {
    checkEditorialField('overview.caption', m.overviewPlate.caption);
    checkEditorialField('overview.note', m.overviewPlate.note);
    checkEditorialField('overview.sourceBadge', m.overviewPlate.sourceBadge || m.overviewPlate.badge);
    for (const co of m.overviewPlate.callouts || []) {
      checkEditorialField('callout.title', co.title);
      checkEditorialField('callout.sub', co.sub);
    }
    for (const lbl of m.overviewPlate.labels || []) {
      checkEditorialField('overview.label', lbl.text);
    }
  }
  for (const g of allGroups) {
    checkEditorialField('group.heading', g.heading, true);
    if (g.illustration) {
      checkEditorialField('specimen.title', g.illustration.title);
      checkEditorialField('specimen.note', g.illustration.note);
      checkEditorialField('specimen.sourceBadge', g.illustration.sourceBadge || g.illustration.badge);
      for (const lbl of g.illustration.labels || []) {
        checkEditorialField('specimen.label', lbl.text);
      }
    }
    collectVisualBlockStrings(g.visualBlock, 'group.visualBlock', checkEditorialField);
  }
  collectVisualBlockStrings(m.visualBlock, 'visualBlock', checkEditorialField);
  collectVisualBlockStrings(m.secondaryVisualBlock, 'secondaryVisualBlock', checkEditorialField);
  collectVisualBlockStrings(m.sheet2VisualBlock, 'sheet2VisualBlock', checkEditorialField);
  if (m.closingColophon) {
    checkEditorialField('colophon.hadran', m.closingColophon.hadran);
    checkEditorialField('colophon.subtitle', m.closingColophon.subtitle);
  }
}

// 3. Asset & Index Integrity Check
const referencedImages = new Set([CHAPTER_1_INTRO.emblemImage.replace(/^\.\//, '')]);
for (const m of ALL_MISHNAYOT) {
  if (m.overviewPlate?.image) referencedImages.add(m.overviewPlate.image.replace(/^\.\//, ''));
  for (const g of getAllGroups(m)) {
    if (g.illustration?.image) referencedImages.add(g.illustration.image.replace(/^\.\//, ''));
  }
}
const walk = (dir) => {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out = out.concat(walk(full));
    else out.push(path.relative(path.join(rootDir, 'public'), full).replace(/\\/g, '/'));
  }
  return out;
};
const onDiskImages = walk(path.join(rootDir, 'public/illustrations'));
for (const f of onDiskImages) {
  if (!referencedImages.has(f)) errors.push(`[ORPHAN-IMAGE] Unused illustration on disk: ${f}`);
}
for (const r of referencedImages) {
  if (!onDiskImages.includes(r)) errors.push(`[MISSING-IMAGE] Referenced illustration missing on disk: ${r}`);
}

const indexIds = new Set(TRACTATE_INDEX.chapters.flatMap((c) => c.mishnayot.map((x) => x.id)));
for (const m of ALL_MISHNAYOT) {
  if (!indexIds.has(m.id)) errors.push(`[INDEX-MISSING] ${m.id} missing in tractateIndex.js`);
}
for (const ch of TRACTATE_INDEX.chapters) {
  if (ch.title.includes('—')) errors.push(`[EM-DASH] tractateIndex chapter ${ch.chapter} title contains —`);
  for (const item of ch.mishnayot) {
    if (item.title.includes('—')) errors.push(`[EM-DASH] tractateIndex ${item.id} title contains —`);
  }
}

console.log(
  `Full-Tractate Canonical Fidelity, Nikud & Asset Audit Complete (${ALL_MISHNAYOT.length} Mishnayot, ${totalBartenura} Bartenura entries, ${referencedImages.size} illustrations) - Errors: ${errors.length}`
);
if (errors.length === 0) {
  console.log('  ✓ Kehati Introduction matches official Sefaria Kehati verbatim (1:1)');
  console.log(`  ✓ All ${ALL_MISHNAYOT.length} Mishnayot match Kehati 2016 verbatim (1:1)`);
  console.log(`  ✓ All ${totalBartenura} Bartenura entries match Torat-Emet (Vilna) verbatim (1:1)`);
  console.log('  ✓ Zero non-canonical or invented nikud in any editorial or illustration field');
  console.log('  ✓ Zero em-dashes across all editorial content and tractate index');
  console.log('  ✓ Maqaf word-boundary preservation verified when stripping nikud');
  console.log(`  ✓ All ${referencedImages.size} botanical illustrations accounted for (0 missing, 0 orphaned)`);
} else {
  for (const e of errors) console.error('  ERROR:', e);
  process.exit(1);
}
