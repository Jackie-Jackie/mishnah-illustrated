const NIKUD_AND_CANTILLATION_RE = /[\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7]/g;

/**
 * Strips Hebrew Nikud & cantillation marks while preserving Hebrew punctuation.
 * Converts Hebrew Maqaf (־, U+05BE) to a space when unvocalized so words never merge.
 */
export function formatHebrew(text, showNikud = true) {
  if (!text) return '';
  if (showNikud) return text;
  return text
    .replace(NIKUD_AND_CANTILLATION_RE, '')
    .replace(/(?<![א-ת])א\u05BE(?=לה)/g, 'א\u2011')
    .replace(/\u05BE/g, ' ')
    .replace(/\u2011/g, '\u05BE');
}

const ONES = ['', 'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט'];
const TENS = ['', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ'];
const HUNDREDS = ['', 'ק', 'ר', 'ש'];

/**
 * Converts a positive integer (1..399) to traditional Hebrew page folio numerals
 * with geresh (׳) for single-letter numbers and gershayim (״) for multi-letter numbers,
 * properly rendering *15 as ט״ו and *16 as ט״ז.
 */
export function toHebrewFolio(num) {
  if (!Number.isInteger(num) || num < 1 || num > 399) return String(num);
  const h = Math.floor(num / 100);
  const rem = num % 100;
  let tail = '';
  if (rem === 15) tail = 'טו';
  else if (rem === 16) tail = 'טז';
  else tail = `${TENS[Math.floor(rem / 10)]}${ONES[rem % 10]}`;
  const letters = `${HUNDREDS[h]}${tail}`;
  if (letters.length === 1) return `${letters}׳`;
  return `${letters.slice(0, -1)}״${letters.slice(-1)}`;
}
