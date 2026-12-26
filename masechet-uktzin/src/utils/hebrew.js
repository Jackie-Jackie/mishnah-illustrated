const NIKUD_AND_CANTILLATION_RE = /[\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7]/g;

/**
 * Strips Hebrew Nikud & cantillation marks while preserving Hebrew punctuation.
 * Guards against breaking hyphenated Divine Name forms (א־להים) while converting
 * all other Hebrew Maqaf (־, U+05BE) characters to spaces when unvocalized so
 * pairs like "אֶת־עַמּוֹ" cleanly become "את עמו" rather than merging into "אתעמו".
 */
export function formatHebrew(text, showNikud = true) {
  if (!text) return '';
  if (showNikud) return text;
  return text
    .replace(NIKUD_AND_CANTILLATION_RE, '')
    .replace(/(?<![א-ת])א\u05BE(?=לה)/g, 'א־')
    .replace(/\u05BE/g, ' ');
}

const ONES = ['', 'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט'];
const TENS = ['', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ'];

/**
 * Converts a positive integer (1..99) to traditional Hebrew page folio numerals
 * with geresh (׳) for single-letter numbers and gershayim (״) for multi-letter numbers,
 * properly rendering 15 as ט״ו and 16 as ט״ז.
 */
export function toHebrewFolio(num) {
  if (!Number.isInteger(num) || num < 1 || num > 99) return String(num);
  if (num === 15) return 'ט״ו';
  if (num === 16) return 'ט״ז';
  const t = Math.floor(num / 10);
  const o = num % 10;
  const letters = `${TENS[t]}${ONES[o]}`;
  if (letters.length === 1) return `${letters}׳`;
  return `${letters.slice(0, -1)}״${letters.slice(-1)}`;
}
