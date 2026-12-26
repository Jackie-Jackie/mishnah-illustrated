---
name: mishnah-canonical-sourcing
description: >-
  Canonical Torah text sourcing and 1:1 Nikud fidelity workflow for the illustrated
  Masechet Uktzin edition. Use whenever adding, updating, or auditing Mishnah text,
  Bartenura commentary, or Kehati introductions so every letter and Nikud mark
  matches official Sefaria editions verbatim with zero manual vocalization drift.
---

# Mishnah Canonical Sourcing & Nikud Fidelity Skill

This skill enforces strict, zero-drift textual and Nikud fidelity for Masechet Uktzin and all illustrated Mishnah tractates in this workspace (`masechet-uktzin/`, `masechet-yadayim/`, `masechet-tevul-yom/`, `masechet-makhshirin/`, `masechet-bikkurim/`, and future tractates).

## Non-Negotiable Editorial Policy

1. **Mishnah Text (100% Verbatim):**
   - Official source: **`Kehati Mishna; Jerusalem, 2016`** via Sefaria API (`Mishnah_<Slug>.<chapter>.<mishnah>`).
   - Never manually alter a single letter, dagesh, vowel point, or punctuation mark.
   - Never apply Hebrew Language Academy "corrections" to canonical texts.
2. **Bartenura Commentary (100% Verbatim):**
   - Official source: **`Torat-Emet`** (vocalized Vilna edition) via Sefaria API (`Bartenura_on_Mishnah_<Slug>.<chapter>.<mishnah>`).
   - Strip only non-textual `<i data-commentator="IkkarTosfotYomTov"...></i>` HTML marker tags; preserve all Hebrew text, vocalization, and punctuation verbatim.
3. **Kehati Introduction (100% Verbatim):**
   - Official source: **`Kehati Commentary; Jerusalem, 2016`** (`Kehati_on_Mishnah_<Slug>,_Introduction`).
4. **Editorial Text & Illustration Labels (Zero Invented Nikud):**
   - Modern explanatory introductions, captions, and illustration SVG callout titles must use clean, standard **unvocalized** Hebrew (`כתיב מלא תקני`).
   - Only direct verbatim phrases copied from the canonical Mishnah (such as `מִטַּמֵּא`, `מְטַמֵּא`, `מִצְטָרֵף`, `יָד`, `שׁוֹמֵר`) may carry Nikud — and they must match `Kehati Mishna; Jerusalem, 2016` verbatim.

## Workflow for Adding Any New Mishnah

1. **Fetch the official canonical JSON snapshot** (never hand-transcribe from memory):
   ```powershell
   Set-Location "masechet-uktzin"
   # Single Mishnah:
   node scripts/fetch-canonical.mjs <chapter> <mishnah>
   # Full chapter (recommended — 2 API calls total, avoids Sefaria HTTP 429 rate limits):
   node scripts/fetch-canonical.mjs chapter <chapter>
   ```
   This saves `src/data/canonical/p<chapter>-m<mishnah>.json`.

2. **Encoding & BiDi Hygiene (Windows + Sefaria):**
   - Always write canonical JSON files via Node (`fs.writeFileSync(..., 'utf8')`) — NEVER PowerShell 5.1 `Set-Content -Encoding UTF8`, which emits a UTF-8 BOM (`0xFEFF`) that breaks Node `JSON.parse`.
   - Preserve Sefaria's BiDi RLM control marks (`\u200F`, e.g., `וְגוֹ'‏`) inside `Torat-Emet` Bartenura entries so abbreviations remain anchored properly in RTL.

3. **Safe Nikud Stripping ("ללא ניקוד" Toggle):**
   - Never strip nikud with `/[\u0591-\u05C7]/g` — that range includes Hebrew Maqaf (`־`, `U+05BE`), which collapses hyphenated pairs like `אֶת־עַמּוֹ` into one garbled word (`אתעמו`).
   - Always convert `\u05BE` to a space and strip only cantillation & vowel marks:
     ```js
     const NIKUD_AND_CANTILLATION_RE = /[\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7]/g;
     text.replace(/\u05BE/g, ' ').replace(NIKUD_AND_CANTILLATION_RE, '');
     ```

4. **Import the JSON directly in the Mishnah data module** using native JSON import attributes so manual transcription drift is structurally impossible:
   ```js
   import canonical from '../canonical/p1-m2.json' with { type: 'json' };
   ```
   Reference `canonical.mishnahText` and slices of `canonical.bartenuraEntries` directly.

5. **Run the Full-Scope Fidelity & Review Gate (`scripts/audit-nikud.mjs`):**
   ```powershell
   npm run audit:nikud
   ```
   Confirm **0 errors** across all 6 checks before building or presenting work:
   - 1:1 verbatim match of Kehati Introduction, every Mishnah (`Kehati 2016`), and every Bartenura entry (`Torat-Emet`) against `src/data/canonical/*.json`.
   - Zero nikud on editorial illustration titles and SVG callout/specimen labels.
   - Every vocalized word inside editorial fields (`gentleIntro`, `categories`, `disputeStrip`, `marginNote`, `callouts.sub`, `closingColophon`) matches a canonical word from that Mishnah/Bartenura (or Mishnah 1:1 core terms, allowing stripped leading `וּ`/`וְ`) with exact codepoint order.
   - Maqaf word-boundary preservation verified under `formatHebrew(text, false)`.
   - 1:1 asset and index reconciliation (`0` missing images, `0` orphaned files in `public/illustrations/`, all Mishnayot registered in `tractateIndex.js`).
   - Halachic & semantic review: write full Tanna names when abbreviations are ambiguous (e.g., `רבי ישמעאל` rather than `ר״י`), verify Bartenura's explicit `הלכה כמי` rulings, and confirm every clause in the Mishnah is reflected in `gentleIntro`.

6. **Always print the source colophon** on the Mishnah's closing book page:
   `נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)`
