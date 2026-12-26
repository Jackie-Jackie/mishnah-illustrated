---
name: mishnah-illustrated-book-edition
description: >-
  Editorial design, botanical watercolor illustration prompt standard, SVG callout
  calibration, and strict A4 (210x297mm) PDF book layout workflow for Masechet Uktzin.
  Use whenever designing new illustrated Mishnah pages, generating botanical plates,
  laying out Bartenura beside example illustrations, or verifying print/PDF pagination.
---

# Illustrated Mishnah Book Edition Skill (A4 Print-First)

Use this skill alongside `mishnah-canonical-sourcing` (and the active tractate-specific skill, e.g., `masechet-yadayim-edition`, `masechet-tevul-yom-edition`, `masechet-makhshirin-edition`, `masechet-bikkurim-edition`) to build serene, approachable, print-ready A4 Torah book pages in any `masechet-<slug>/` workspace app.

## Core Pedagogical & Visual Principles

- **Book-first, calm, never crowded:** Design for someone opening the tractate for the first time. No interactive simulators, no noisy dashboards, no hover-only content. Every page on screen is a 1:1 WYSIWYG A4 sheet (`210mm × 297mm`) ready for `Ctrl+P` / Save as PDF.
- **Show Bartenura's exact examples beside the commentary:** Pair each logical section of the verbatim Bartenura commentary (right column) directly beside a clean, simple botanical/natural-history illustration of the example Bartenura mentions (left column), or pair a serene overview plate on Sheet 1 with clean Bartenura columns on Sheet 2.
- **4 Quiet Classical Halachic Colors (Map each tractate's 4 conceptual roles to these exact archival swatches in `halachaCategories.js`):**
  - Green (`#2D6544`, soft bg `#EDF5F0`, border `#BDD9C7`)
  - Indigo (`#224F84`, soft bg `#EDF3FA`, border `#BCD0E8`)
  - Warm Ochre (`#A85A17`, soft bg `#FCF3E8`, border `#E8CAA7`)
  - Archival Slate (`#5A626D`, soft bg `#F3F4F6`, border `#D2D7DE`)
- **Typography:**
  - All vocalized text (Mishnah, Bartenura, quoted Mishnah terms) MUST render in `'Frank Ruhl Libre'` at clean weights (`400` or `700`; never `900` which blurs Nikud dots).
  - Unvocalized modern UI/captions may use `'Assistant'` or `'Frank Ruhl Libre'`.

## Botanical Atlas Illustration Standard (`image-generator`)

Every plate must share this exact art direction so the whole book looks hand-painted by one botanical illustrator:

- **Style:** `19th-century museum botanical atlas illustration, delicate transparent watercolor washes with fine sepia-brown archival dip-pen ink linework and subtle stipple shading, warm natural earthy tones.`
- **Background:** `Completely uniform flat warm ivory paper (#FFFDF9), no border, no frame, no vignette, no cast drop shadow outside the specimen, generous empty margins for vector labels.`
- **Hard Negative Rule:** `ABSOLUTELY NO TEXT, NO LETTERS, NO NUMBERS, NO ARROWS, NO LABELS, NO WATERMARKS anywhere in the generated image.`
- **Integration & Pacing:**
  - **Pace `image-generator` calls (1 at a time, max 2):** Launching 3+ parallel image generators frequently hits transient `HTTP 503 UNAVAILABLE` capacity errors. Pipeline 1 image generator alongside code/data edits each turn.
  - **No unrelated specimens on a Mishnah plate:** Only reuse a combined plate across two Mishnayot when both halves genuinely illustrate both Mishnayot (e.g., beehive + honeycomb on Uktzin 3:10 & 3:11). Otherwise, cleanly crop and center each Mishnah's specimens onto matched flat ivory (`1200×900`) as standalone 4:3 plates and delete the shared source so zero orphaned images remain.
  - Save generated images under `masechet-uktzin/public/illustrations/p<chapter>-m<mishnah>/`.
  - Inspect EVERY generated image via `read_file` before placing SVG label coordinates — explicitly verify visual `(מימין)` / `(משמאל)` captions against raster pixel left/right (never assume RTL order matches image orientation).
  - Render images with `mix-blend-mode: multiply` over `#FFFDF8` paper so edges vanish seamlessly.
  - Overlay crisp Hebrew vector SVG pills (`viewBox="0 0 1000 750"`) with concise unvocalized standard Hebrew labels (≤ ~26 chars) and dotted leader lines landing precisely on each anatomical part without crossing through another specimen's body.

## Page Composition, Multi-Chapter Navigation & Strict A4 Calibration

- **Standard Mishnah Spread (2 A4 pages, or 1–2 pages depending on text length):**
  - **Sheet 1:** Running header (`מסכת עוקצין | פרק X · משנה Y`), vocalized Mishnah box (`Kehati 2016`), brief gentle plain-Hebrew orientation paragraph, color-coded rule summary cards (always use `\u00A0` before `✓`/`✕` icons so symbols never orphan-wrap), main overview botanical plate (or key Tannaitic dispute diagram), and Hebrew page folio footer.
  - **Sheet 2:** Running header (`פירוש רבי עובדיה מברטנורא`), Bartenura entries grouped into 2–3 balanced rows paired side-by-side with simple specimen illustrations of Bartenura's exact examples, optional compact bottom margin note (disputes/halachic summary), and source colophon footer.
  - **Single-page sheets (`singlePage: true`):** When a sheet has a single full-width (`noFigure: true`) Bartenura block below `overviewPlate`, suppress `.single-page-subhead` so `"פירוש רבי עובדיה מברטנורא"` never duplicates back-to-back.
  - **Continuous Hebrew folios:** Generate book-wide folios programmatically via `toHebrewFolio(n)` (handling `ט״ו`/`ט״ז`, `׳`, `״`) rather than hardcoded arrays.
- **Strict A4 Height Gate (Non-Negotiable):**
  - At 96 DPI, `210mm × 297mm` = **`793.70 px × 1122.52 px`**.
  - Every `.book-page` MUST measure **`≤ 1122.52 px`** in rendered desktop height AND pass `scrollHeight <= clientHeight + 1` so `@media print` (`height: 297mm; break-after: page`) produces exact 1:1 PDF pages with **zero clipping and zero stray overflow pages**.
  - For dense medium-length 2-page Mishnayot whose Sheet 1 slightly exceeds `1122.52 px` (e.g., Uktzin `3:6`), set `compactSheet1: true` on the Mishnah module to engage compact spacing cleanly without altering other sheets.

## Mandatory Verification Checklist

Before presenting any completed Mishnah, Chapter, or Full Tractate:
1. Run `npm run audit:nikud` — must pass with **0 errors** (verbatim texts, editorial nikud, Maqaf preservation, and 1:1 image/index reconciliation).
2. Run `npm run build` — must compile cleanly.
3. Inspect in a live browser (`http://localhost:5173/`):
   - **0 console errors**, single-row desktop toolbar (`height < 64 px`), and all illustration `<img>` assets loaded (`HTTP 200`, `naturalWidth > 0`).
   - Measure **every `.book-page` bounding box** and verify every sheet fits **`≤ 1122.52 px`** tall with `scrollHeight <= clientHeight + 1` and running footers cleanly inside the bottom margin.
   - Run an automated DOM bounding-box check over every `<svg class="botanical-svg">` verifying **`0` pill overlaps** and **`0` text-to-pill overflows**.
   - Test the **`"ללא ניקוד"`** toggle: verify `0` nikud marks remain in Mishnah/Bartenura text, Maqaf-separated words retain spaces (e.g., `את עמו` not `אתעמו`), and all sheets remain **`≤ 1122.52 px`**.
   - Visually inspect captured screenshots via `read_file` to verify SVG leader lines land cleanly on each botanical feature without crossing specimen bodies.
