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

// 1. Audit Introduction (zero em-dashes, zero invented nikud)
const checkIntroField = (field, str) => {
  if (!str) return;
  if (str.includes('—')) errors.push(`[EM-DASH] intro (${field}): contains forbidden em-dash (—).`);
  if (NIKUD_RE.test(str)) errors.push(`[INVENTED-NIKUD] intro (${field}): should remain unvocalized.`);
};
checkIntroField('heading', CHAPTER_1_INTRO.heading);
checkIntroField('subtitle', CHAPTER_1_INTRO.subtitle);
checkIntroField('authorCredit', CHAPTER_1_INTRO.authorCredit);
for (const p of CHAPTER_1_INTRO.overviewParagraphs || []) checkIntroField('overview', p);
for (const c of CHAPTER_1_INTRO.coreConcepts || []) {
  checkIntroField('concept.title', c.title);
  checkIntroField('concept.text', c.text);
}
for (const b of CHAPTER_1_INTRO.guideBullets || []) {
  checkIntroField('guide.label', b.label);
  checkIntroField('guide.text', b.text);
}

const ALL_MISHNAYOT = [
  ...CHAPTER_1_MISHNAYOT,
  ...CHAPTER_2_MISHNAYOT,
  ...CHAPTER_3_MISHNAYOT,
];
const canon1Te = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'src/data/canonical-te/p1-m1.json'), 'utf-8')
);
const canon1Old = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'src/data/canonical/p1-m1.json'), 'utf-8')
);
let totalBartenura = 0;
let companionCount = 0;

function getAllGroups(m) {
  if (m.bartenuraPages) return m.bartenuraPages.flat();
  return m.bartenuraGroups || [];
}

function getAllCompanionPlates(m) {
  const sheets = m.sheets || [{ plates: m.plates || [] }];
  return sheets.flatMap((s) => s.plates || []);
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

// 2. Audit every Mishnah across all 3 chapters
for (const m of ALL_MISHNAYOT) {
  const [ch, num] = m.id.split('-');
  const oldCanonical = JSON.parse(
    fs.readFileSync(path.join(rootDir, `src/data/canonical/p${ch}-m${num}.json`), 'utf-8')
  );
  const teCanonical = JSON.parse(
    fs.readFileSync(path.join(rootDir, `src/data/canonical-te/p${ch}-m${num}.json`), 'utf-8')
  );

  const expectedMishnah = m.companionMode ? teCanonical.mishnahText : oldCanonical.mishnahText;
  if (m.mishnahText !== expectedMishnah) {
    errors.push(
      `[MISHNAH-DRIFT] ${m.id}: mishnahText differs from official canonical source (${
        m.companionMode ? 'Torat Emet 357' : oldCanonical.sources.mishnah.versionTitle
      }).`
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

  const canonBlob = [
    teCanonical.mishnahText,
    oldCanonical.mishnahText,
    ...oldCanonical.bartenuraEntries.flatMap((e) => [e.dh, e.text]),
    canon1Te.mishnahText,
    canon1Old.mishnahText,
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
    if (str.includes('—') && !(allowCanonicalEmDash && expectedMishnah.includes('—'))) {
      errors.push(`[EM-DASH] ${m.id} (${field}): contains forbidden em-dash (—).`);
    }
    for (const w of str.split(/[\s.,;:()[\]"״׳—·\-־?!✓✕\u00A0/]+/).filter(Boolean)) {
      if (NIKUD_RE.test(w) && !canonWords.has(w)) {
        errors.push(
          `[NON-CANONICAL-NIKUD] ${m.id} (${field}): "${w}" does not match canonical vocalization.`
        );
      }
    }
  };

  if (m.companionMode) {
    companionCount++;
    // Verify verbatim Torat-Emet Bartenura peek entries
    const peekEntries = m.bartenuraEntries || [];
    totalBartenura += peekEntries.length;
    if (peekEntries.length !== oldCanonical.bartenuraEntries.length) {
      errors.push(
        `[BARTENURA-COUNT] ${m.id}: expected ${oldCanonical.bartenuraEntries.length} peek entries, found ${peekEntries.length}.`
      );
    } else {
      for (let i = 0; i < oldCanonical.bartenuraEntries.length; i++) {
        if (
          peekEntries[i].dh !== oldCanonical.bartenuraEntries[i].dh ||
          peekEntries[i].text !== oldCanonical.bartenuraEntries[i].text
        ) {
          errors.push(`[BARTENURA-DRIFT] ${m.id} peek entry #${i + 1} differs from Torat-Emet.`);
        }
      }
    }

    // Verify every anchor.match exists verbatim inside mishnahText
    for (const a of m.anchors || []) {
      if (a.match && m.mishnahText.indexOf(a.match, a.fromIndex || 0) === -1) {
        errors.push(
          `[ANCHOR-MISS] ${m.id} anchor #${a.num}: match "${a.match}" not found in Torat Emet mishnahText.`
        );
      }
      checkEditorialField(`anchor.${a.num}.quote`, a.quote);
      checkEditorialField(`anchor.${a.num}.sources`, a.sources);
      checkEditorialField(`anchor.${a.num}.note`, a.note);
    }

    // Audit companion sheets, plates, callouts, commentatorHelpers, visualBlocks, extraNotes
    const sheets = m.sheets || [
      {
        plates: m.plates || [],
        visualBlock: m.visualBlock,
        secondaryVisualBlock: m.secondaryVisualBlock,
        extraNotes: m.extraNotes,
        commentatorHelpers: m.commentatorHelpers,
      },
    ];
    for (const [si, sh] of sheets.entries()) {
      checkEditorialField(`sheet.${si}.leadNote`, sh.leadNote);
      checkEditorialField(`sheet.${si}.helpersTitle`, sh.helpersTitle);
      for (const pl of sh.plates || []) {
        checkEditorialField(`plate.badge`, pl.badge);
        checkEditorialField(`plate.subtitle`, pl.subtitle);
        checkEditorialField(`plate.caption`, pl.caption);
        for (const co of pl.callouts || []) {
          if (NIKUD_RE.test(co.title || '')) {
            errors.push(`[INVENTED-NIKUD] ${m.id} callout title "${co.title}" should be unvocalized.`);
          }
          if (NIKUD_RE.test(co.sub || '')) {
            errors.push(`[INVENTED-NIKUD] ${m.id} callout sub "${co.sub}" should be unvocalized.`);
          }
          checkEditorialField('callout.title', co.title);
          checkEditorialField('callout.sub', co.sub);
        }
      }
      for (const chHelp of sh.commentatorHelpers || []) {
        checkEditorialField('commentatorHelper.quote', chHelp.quote);
        checkEditorialField('commentatorHelper.sources', chHelp.sources);
        checkEditorialField('commentatorHelper.note', chHelp.note);
      }
      for (const en of sh.extraNotes || []) {
        checkEditorialField('extraNote.label', en.label);
        checkEditorialField('extraNote.text', en.text);
      }
      collectVisualBlockStrings(sh.visualBlock, `sheet.${si}.visualBlock`, checkEditorialField);
      collectVisualBlockStrings(
        sh.secondaryVisualBlock,
        `sheet.${si}.secondaryVisualBlock`,
        checkEditorialField
      );
    }
    checkEditorialField('title', m.title);
    if (m.closingColophon) {
      checkEditorialField('colophon.hadran', m.closingColophon.hadran);
      checkEditorialField('colophon.subtitle', m.closingColophon.subtitle);
    }
  } else {
    const allGroups = getAllGroups(m);
    const flattened = allGroups.flatMap((g) => g.entries);
    totalBartenura += flattened.length;
    if (flattened.length !== oldCanonical.bartenuraEntries.length) {
      errors.push(
        `[BARTENURA-COUNT] ${m.id}: expected ${oldCanonical.bartenuraEntries.length} entries, found ${flattened.length}.`
      );
    } else {
      for (let i = 0; i < oldCanonical.bartenuraEntries.length; i++) {
        const exp = oldCanonical.bartenuraEntries[i];
        const act = flattened[i];
        if (act.dh !== exp.dh || act.text !== exp.text) {
          errors.push(`[BARTENURA-DRIFT] ${m.id} entry #${i + 1}: differs from Torat-Emet.`);
        }
      }
    }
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
        for (const lbl of g.illustration.labels || []) {
          checkEditorialField('specimen.label', lbl.text);
        }
      }
      collectVisualBlockStrings(g.visualBlock, 'group.visualBlock', checkEditorialField);
    }
    collectVisualBlockStrings(m.visualBlock, 'visualBlock', checkEditorialField);
    collectVisualBlockStrings(m.secondaryVisualBlock, 'secondaryVisualBlock', checkEditorialField);
    collectVisualBlockStrings(m.sheet2VisualBlock, 'sheet2VisualBlock', checkEditorialField);
  }
}

// 3. Asset & Index Integrity Check
const referencedImages = new Set([CHAPTER_1_INTRO.emblemImage.replace(/^\.\//, '')]);
for (const m of ALL_MISHNAYOT) {
  if (m.companionMode) {
    for (const pl of getAllCompanionPlates(m)) {
      if (pl.image) referencedImages.add(pl.image.replace(/^\.\//, ''));
    }
  } else {
    if (m.overviewPlate?.image) referencedImages.add(m.overviewPlate.image.replace(/^\.\//, ''));
    for (const g of getAllGroups(m)) {
      if (g.illustration?.image) referencedImages.add(g.illustration.image.replace(/^\.\//, ''));
    }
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

console.log(
  `Full-Tractate Fidelity, Anchor & Asset Audit Complete (${ALL_MISHNAYOT.length} Mishnayot [${companionCount} Visual Companion], ${totalBartenura} Bartenura entries, ${referencedImages.size} illustrations) - Errors: ${errors.length}`
);
if (errors.length === 0) {
  console.log('  ✓ Copyright-free Original Introduction verified (0 em-dashes, 0 invented nikud)');
  console.log(`  ✓ All ${ALL_MISHNAYOT.length} Mishnayot match canonical snapshots verbatim (1:1)`);
  console.log(`  ✓ All ${totalBartenura} Bartenura entries match Torat-Emet (CC-BY-NC) verbatim`);
  console.log('  ✓ All Visual Companion numbered anchors matched verbatim inside Mishnah text');
  console.log('  ✓ Zero non-canonical or invented nikud & zero em-dashes');
  console.log(`  ✓ All ${referencedImages.size} illustrations accounted for (0 missing, 0 orphaned)`);
} else {
  for (const e of errors) console.error('  ERROR:', e);
  process.exit(1);
}
