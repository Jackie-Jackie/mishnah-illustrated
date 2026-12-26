import canonical from '../canonical/p1-m8.json' with { type: 'json' };

export const MISHNAH_P1_M8 = {
  id: '1-8',
  tractate: 'מסכת ביכורים',
  chapterNum: 'פרק א׳',
  mishnahNum: 'משנה ח׳',
  title: 'ביכורים שאבדו או נטמאו בדרך ובעזרה (דין נופץ)',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  compactSheet1: true,
  overviewPlate: {
    badge: 'איור למשנה',
    layout: 'top-bottom',
    caption: 'תקלה בדרך קודם הר הבית (מביא סל שני) לעומת טומאה בעזרה: נופץ ומריק את הטנא השלם',
    note: '״נופץ״ פירושו מנער ומריק את הפירות הטמאים מן הסל (ולא שובר את הסל).',
    image: './illustrations/p1-m8-nofetz.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'mevi-lo-kore',
        text: 'בדרך: מביא אחרים תחתיהם ואינו קורא',
        fontSize: 17,
        width: 345,
        height: 40,
        target: { x: 665, y: 245 },
        pos: { x: 740, y: 102 },
      },
      {
        category: 'lo-mevi',
        text: 'נמקו, נבזזו, נגנבו, אבדו או נטמאו',
        fontSize: 17,
        width: 335,
        height: 40,
        target: { x: 830, y: 495 },
        pos: { x: 745, y: 655 },
      },
      {
        category: 'mikdash',
        text: 'בעזרה: נופץ ומריק את הטנא השלם',
        fontSize: 17,
        width: 325,
        height: 40,
        target: { x: 300, y: 248 },
        pos: { x: 258, y: 102 },
      },
      {
        category: 'mevi-lo-kore',
        text: 'פטור מלהביא אחרים · ואינו קורא',
        fontSize: 17,
        width: 325,
        height: 40,
        target: { x: 205, y: 505 },
        pos: { x: 258, y: 655 },
      },
    ],
  },
  gentleIntro:
    'המשנה קובעת את גבול האחריות של המביא על ביכוריו: אם לאחר שהפריש אותם אירעה להם תקלה בדרך (נגזלו, נרקבו, נגנבו, אבדו או נטמאו), עליו להביא פירות אחרים תחתיהם אך אינו קורא עליהם (כי אינם ראשית). אך אם הגיעו בשלום להר הבית ונטמאו בעזרה, הוא פטור מאחריות: מנער ומריק את הפירות מן הסל (נופץ) ואינו קורא.',
  categories: [
    {
      id: 'mevi-lo-kore',
      label: 'תקלה בדרך (קודם המקדש)',
      meaning: 'נבזזו, נמקו, נגנבו, אבדו או נטמאו בדרך',
      rule: 'מביא אחרים\u00A0✓ · אינו קורא\u00A0✕',
    },
    {
      id: 'mikdash',
      label: 'נטמאו בעזרה (נופץ)',
      meaning: 'מנער ומריק את הטנא השלם מן הפירות הטמאים',
      rule: 'פטור מאחרים\u00A0✕ · אינו קורא\u00A0✕',
    },
    {
      id: 'lo-mevi',
      label: 'דין חומש בפירות השניים',
      meaning: 'במשנה פטורים מחומש (לרמב״ם הלכה, ולרע״ב חייבים)',
      rule: 'מחלוקת פוסקים בזר האוכלם',
    },
  ],
  bartenuraGroups: [
    {
      id: 'p1-m8-g1',
      category: 'mevi-lo-kore',
      heading: 'א׳. ביאור ״נמקו״ ו״נבזזו״ ודין החומש בשניים',
      noFigure: true,
      entries: canonical.bartenuraEntries.slice(0, 3),
    },
    {
      id: 'p1-m8-g2',
      category: 'mikdash',
      heading: 'ב׳. פירוש ״נופץ״, גורל הסל והפטור מאחריות',
      noFigure: true,
      entries: canonical.bartenuraEntries.slice(3, 4),
    },
  ],
  marginNote: {
    title: 'מחלוקות מפרשים (רע״ב, ר״ש, רמב״ם וראב״ד)',
    items: [
      {
        authority: 'הטנא הריק לאחר הניפוץ:',
        text: 'לרע״ב, ר״ש ויכין הסל הריק ניתן לכהן (״פעמים שאין הכהן לוקח אלא הטנא״). לרמב״ם (הל׳ ביכורים ג, ה) משנטמאו הביכורים אף הטנא אינו ניתן לכהן, ולראב״ד מניחם עד שירקבו.',
      },
      {
        authority: 'דין חומש ומקור השניים:',
        text: 'לרע״ב ור״ש ההלכה שחייבים חומש על השניים, ואילו הרמב״ם (פ״ד ה״י) פוסק כסתם משנה שפטורים. בירושלמי מבואר שמותר לקנות את הפירות השניים אפילו מן השוק.',
      },
    ],
  },
};
