---
name: masechet-bikkurim-edition
description: >-
  Tractate-specific editorial, halachic color taxonomy, and commentator-verified
  visual guide for Masechet Bikkurim (מסכת ביכורים, Seder Zeraim) in
  masechet-bikkurim/. Always pair with mishnah-canonical-sourcing and
  mishnah-illustrated-book-edition.
---

# Masechet Bikkurim — Illustrated Edition Skill

## Canonical Metadata
- **Folder:** `masechet-bikkurim/`
- **Hebrew Title:** `מסכת ביכורים` (`סדר זרעים`)
- **Sefaria Slug:** `Bikkurim` (`Mishnah_Bikkurim`, `Bartenura_on_Mishnah_Bikkurim`, `Kehati_on_Mishnah_Bikkurim,_Introduction`)
- **Structure:** Chapters 1–3 (34 canonical Mishnayot: `1:11`, `2:11`, `3:12`) + Chapter 4 appended from Tosefta (`4:5`, Androgynos, Gra recension) + Kehati Introduction

## Editorial Policy: Zero Forced Illustrations & Explicit Commentary Attribution
- **Never recycle generic plates across unrelated Mishnayot.** Every watercolor plate must be bespoke to one Mishnah (`איור למשנה`) or one specific Bartenura dibbur hamatchil (`איור לפירוש הרע״ב`).
- **Use 4 distinct page modes honestly:**
  1. Bespoke archival watercolor plate (`איור למשנה`) only for concrete botanical, agricultural, geographic, architectural, or ritual realia.
  2. Dedicated inline watercolor plate (`איור לפירוש הרע״ב`) anchored beside a specific Bartenura entry when Bartenura introduces a physical mechanism or example not explicit in the Mishnah.
  3. Clean printed typographic tables, timelines, and schematics (zero watercolors) for comparative taxonomies (Chapter 2, Chapter 4, timelines like `1:6`, lists like `1:2`, `1:7`, `3:2`, `3:12`).
  4. Pure classic text pages (no illustration, no table) when abstract legal/verbal rules are clearest unadorned (`1:4`, `1:5`, `1:9`, `3:7`, `3:11`).
- **Chapter 4 Attribution Rule (Mandatory):** Rav Ovadia of Bartenura, Rambam, and Tosafot Yom Tov did NOT author commentary on Chapter 4 (Tosefta Bikkurim 2:3–7). Render the commentary header on `4:1`–`4:5` strictly as `פירוש על נוסחת הגר״א (במקום הרע״ב)` — never attribute Chapter 4's commentary to Bartenura.

## 4 Canonical Halachic Colors (Map to `halachaCategories.js`)
- `mevi-kore` (`#2D6544`, bg `#EDF5F0`, border `#BDD9C7`): מביא וקורא (חייב בהבאת ביכורים ובקריאת מקרא ביכורים)
- `mevi-lo-kore` (`#224F84`, bg `#EDF3FA`, border `#BCD0E8`): מביא ואינו קורא (מביא למקדש אך אינו קורא ״ארמי אובד אבי״)
- `mikdash` (`#A85A17`, bg `#FCF3E8`, border `#E8CAA7`): שבעת המינים ותהלוכת המקדש (הפרשה, קשירת הגמי, עיטור, תנופה ושירה)
- `lo-mevi` (`#5A626D`, bg `#F3F4F6`, border `#D2D7DE`): אינו מביא / השוואה לתרומה ומעשר (וכן סייגים והלכות נלוות)

## Commentator-Verified Realia Guardrails (19th-Century Archival Watercolor + Sepia Ink on `#FFFDF9`)
1. **פרק א׳ (`1:1`–`1:11`):**
   - `1:1` (`המבריך`): **Vine layering (`הברכה`)** — a continuous live vine shoot bent underground across a property line or under a rural dirt road while still attached to the mother vine (NEVER grafting and NEVER a detached cutting).
   - `1:3`: Seven Species (whole date cluster for `דבש` — NEVER bees or honey jars; NEVER draw pomegranates or grain in valley poor-quality fruit) + Bartenura `ד״ה 3` (`זית אגורי` retaining oil in rain vs ordinary olive shedding oil).
   - `1:8` (`נופץ`): An **intact** woven wicker basket tilted to shake out impure fruit onto courtyard flagstones (NEVER draw a broken/smashed basket).
   - `1:10`: Top-down archival relief map of Eretz Yisrael, Jordan Valley, Jordan River, and Jewish Transjordan (`עבר הירדן`); no Hanukkah motifs (seasonal timeline belongs on `1:6`).
   - `1:11` Bartenura `ד״ה 2`: Three wide-canopy fig trees in an open neighbor's field (no stone fence, no `"16 אמה"`) showing `תחתיהן` (under full canopy), `ביניהן`, and `חוצה להן כמלא אורה וסלו` + secondary dashed pair for R. Meir.
2. **פרק ב׳ (`2:1`–`2:11`):**
   - `2:1`–`2:4`, `2:7`, `2:9`–`2:11`: Printed typographic comparison tables and schematics only (zero watercolors; zero blood/slaughter/organs).
   - `2:5` Bartenura `ד״ה 1`: `מוקף` (two grain vessels touching rim-to-rim, risk of contact) vs `שלא מן המוקף` (far apart).
   - `2:6`: Single authentic Israeli etrog branch (*Citrus medica*) showing blossoms + tiny newly-set fruit (`חנטה`) alongside ripe ribbed yellow etrog (`לקיטה`) — NEVER draw lulav/Sukkot.
   - `2:8` Bartenura `ד״ה 1` (`כוי`): Never invent/draw a third animal as "Koy"; depict only a calm domestic sheep (`שה ביתי — בהמה`) vs an Israeli gazelle (`צבי — חיה`) flanking an empty center for the vector `? כוי` medallion.
3. **פרק ג׳ (`3:1`–`3:12`):**
   - `3:1`: Three attached live branches right-to-left in natural ripening order (`תאנה ← אשכול ענבים ← רימון`) tied with natural green-gold `גמי` rush stems (never picked fruit, never red ribbon).
   - `3:3`: Dignified ox with delicate gold-plated horns and a **fresh leafy olive-branch wreath** (`עטרה של זית` — never gold crown or flowers) + ancient reed flute + fresh vs dried figs/grapes; Bartenura `ד״ה 6`: dried figs (`גרוגרות`) topped with fresh figs, raisins (`צימוקים`) topped with fresh grapes.
   - `3:4`: Wide architectural ascent from Temple Mount gate to Nicanor Gate/Azarah with King Agrippa viewed respectfully from behind/three-quarter distance carrying a basket on his shoulder (no close-up portrait, no Roman armor, flute ends before Temple Mount).
   - `3:5`: **CRITICAL HALACHIC RULE:** Turtledoves/young pigeons (`תורים ובני יונה`) are gently hung **OUTSIDE the outer wall of the basket below the rim** so they cannot soil the fruit (unanimous across all 7 commentators & Yerushalmi — NEVER perched on top of or above the fruit!).
   - `3:6`: Focused study of hands and basket ONLY (owner's hands on the upper rim `בשפתותיו`, ordinary Kohen's white-linen-sleeved hands **directly underneath the basket floor**, never under the owner's hands); Bartenura `ד״ה 3`: top-down architectural courtyard plan with Heichal on West, Ramp on South, and basket placed on the **courtyard floor south of the Southwest Corner** (never on top of the Altar).
   - `3:8`: Deep woven/wood baskets (`קלתות`) **banded and overlaid** with silver & gold (not solid cast bowls) vs bright peeled-white willow basket (`ערבה קלופה / קליף חיור`) + half-peeled willow twig; ONE Seven-Species fruit per basket.
   - `3:9` Bartenura `ד״ה 1`: Compact standalone botanical vignette (NO basket) of authentic golden fuzzy quince (`פריש`, *Cydonia oblonga*, NOT peach) and etrog, labeled as R. Shimon ben Nanas's non-halachic example.
   - `3:10`: Elevated 3/4 anatomy of ONE fig basket (`עיקר` fig with thin `גמי`, `תוספת` additional figs, `עיטור` grape clusters draped around outer rim — all Seven Species per halachah).
   - `3:12`: Printed comparative table + `הדרן עלך פרק כיצד מפרישין`.
4. **פרק ד׳ (`4:1`–`4:5` — אנדרוגינוס):**
   - **Zero watercolors, zero emblems/medallions, zero human/anatomical imagery.** Clean typographic halachic taxonomy tables, 2×2 matrix (`4:1`), Yoledet 1–81 day axis (`4:4`), and celebratory `הדרן עלך מסכת ביכורים וסליקא לה מסכת ביכורים` colophon (`4:5`).
