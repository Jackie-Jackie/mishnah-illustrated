import canonical from '../canonical/p1-m7.json' with { type: 'json' };

export const MISHNAH_P1_M7 = {
  id: '1-7',
  tractate: 'מסכת ביכורים',
  chapterNum: 'פרק א׳',
  mishnahNum: 'משנה ז׳',
  title: 'הפריש ביכוריו ומכר שדהו',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  singlePage: true,
  compactSheet1: true,
  gentleIntro:
    'מי שהפריש ביכוריו ולאחר מכן מכר את שדהו חייב להביא את הפירות שהפריש, אך אינו קורא משום שהשדה אינה עוד שלו. הקונה (״השני״) אינו מביא מאותו המין שכבר הופרש באותה שנה מן השדה, אך ממין אחר הוא מביא וקורא. רבי יהודה מתיר לקונה להביא ולקרוא אף מאותו המין, ואין הלכה כמותו.',
  visualBlock: {
    type: 'table',
    compact: true,
    badge: 'רצף מאורעות וטבלת דינים',
    title: 'הראשון (המוכר) מול השני (הלוקח) במכירת שדה אחר הפרשה',
    flowStrip: ['הפרשת ביכורים', 'מכירת השדה', 'הבאה למקדש'],
    columns: ['המביא', 'מין הפרי', 'ת״ק (הלכה)', 'רבי יהודה'],
    rows: [
      {
        cells: [
          { text: 'הראשון (המוכר)', strong: true },
          'הביכורים שהפריש לפני המכירה',
          { text: 'מביא\u00A0✓ · אינו קורא\u00A0✕', category: 'mevi-lo-kore', pill: true },
          { text: 'מביא\u00A0✓ · אינו קורא\u00A0✕', category: 'mevi-lo-kore', pill: true },
        ],
      },
      {
        cells: [
          { text: 'השני (הלוקח)', strong: true },
          'מאותו המין שהביא הראשון',
          { text: 'אינו מביא\u00A0✕', category: 'lo-mevi', pill: true },
          { text: 'מביא וקורא\u00A0✓', category: 'mevi-kore', pill: true },
        ],
      },
      {
        cells: [
          { text: 'השני (הלוקח)', strong: true },
          'ממין אחר מאותה שדה',
          { text: 'מביא וקורא\u00A0✓', category: 'mevi-kore', pill: true },
          { text: 'מביא וקורא\u00A0✓', category: 'mevi-kore', pill: true },
        ],
      },
    ],
    footnote:
      'הערות מפרשים: לפי הירושלמי (תוי״ט, יכין וקהתי) מדובר שנתן המוכר דעתו למכור משעה ראשונה בשעת ההפרשה (שאחרת נראו לקריאה ונדחו ויירקבו). בתרגום הנפוץ לפירוש המשנה לרמב״ם נדפס בטעות ״שהביא הראשון וקורא״, והתוי״ט תיקן שתיבת ״וקורא״ משובשת שכן המוכר אינו קורא. (״השני״ כאן הוא הלוקח, להבדיל מ״השניים״ במ״ח שהם הפירות החלופיים.)',
  },
  bartenuraGroups: [
    {
      id: 'p1-m7-g1',
      category: 'mevi-lo-kore',
      heading: 'דרשת ״הגדתי היום״ ומחלוקת רבי יהודה',
      noFigure: true,
      entries: canonical.bartenuraEntries.slice(0, 2),
    },
  ],
};
