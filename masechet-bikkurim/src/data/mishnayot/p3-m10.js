import canonical from '../canonical/p3-m10.json' with { type: 'json' };

export const MISHNAH_P3_M10 = {
  id: '3-10',
  tractate: 'מסכת ביכורים',
  chapterNum: 'פרק ג׳',
  mishnahNum: 'משנה י׳',
  title: 'שלוש מידות בביכורים: הביכורים, תוספת הביכורים ועיטורם',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  compactSheet1: true,
  overviewPlate: {
    badge: 'איור למשנה',
    stageSize: 'sm',
    layout: 'top-bottom',
    caption: 'אנטומיית סל תאנים אחד: עיקר הביכורים (בגמי), תוספת הביכורים (מין במינו) ועיטור ענבים סביב הסל (מין בשאינו מינו)',
    image: './illustrations/p3-m10-three-tiers-basket.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'mevi-lo-kore',
        text: '2. תוספת (מין במינו): תאנים בסל',
        fontSize: 16,
        width: 295,
        height: 36,
        target: { x: 385, y: 315 },
        pos: { x: 162, y: 52 },
      },
      {
        category: 'mevi-kore',
        text: '1. הביכורים (עיקר): תאנה בגמי',
        fontSize: 16,
        width: 300,
        height: 36,
        target: { x: 505, y: 155 },
        pos: { x: 500, y: 52 },
      },
      {
        category: 'mikdash',
        text: '3. עיטור (שאינו מינו): ענבים סביב',
        fontSize: 16,
        width: 285,
        height: 36,
        target: { x: 815, y: 270 },
        pos: { x: 840, y: 52 },
      },
    ],
  },
  gentleIntro:
    'רבי שמעון מבחין בין שלוש שכבות הלכתיות ופיזיות באותו סל ביכורים: עיקר הביכורים (הפרי הראשון שביכר בשדה), תוספת הביכורים (פירות נוספים מאותו המין הממלאים את הסל בשעת הלקיטה, שנאכלים בטהרה ופטורים מן הדמאי), ועיטור הביכורים (פירות ממין אחר המקיפים את הסל לנוי — ולהלכה כרבי עקיבא רק משבעת המינים — שחייבים בדמאי).',
  visualBlock: {
    type: 'table',
    badge: 'טבלת השוואה למשנה',
    title: 'שלוש המידות בביכורים: השוואת דיני מין, טהרה ודמאי',
    dense: true,
    compact: true,
    columns: ['קריטריון', 'הביכורים (עיקר)', 'תוספת הביכורים', 'עיטור הביכורים'],
    rows: [
      {
        cells: [
          'מהות ומיקום',
          'הפרי הראשון שביכר בשדה (ג:א)',
          'פירות הנוספים בשעת הלקיטה בתוך הסל',
          'פירות נאים סביב שפת הסל ומבחוץ לנוי',
        ],
      },
      {
        cells: [
          'סוג הפרי',
          'משבעת המינים (מארץ ישראל)',
          { text: 'מין במינו (בארץ, ג:יא)', category: 'mevi-lo-kore' },
          { text: 'מין בשאינו מינו (להלכה: ז׳ המינים)', category: 'mikdash' },
        ],
      },
      {
        cells: [
          'אכילה בטהרה',
          { text: 'בטהרה בלבד', category: 'mevi-kore' },
          { text: 'בטהרה בלבד', category: 'mevi-kore' },
          'לא נתפרש (ספק לתוי״ט ויכין; מהרמב״ם בטהרה)',
        ],
      },
      {
        cells: [
          'דמאי וודאי',
          'פטורים מוודאי ומדמאי',
          { text: 'פטורה מדמאי (ולתוספתא אף מוודאי)', category: 'mevi-kore' },
          { text: 'חייב בדמאי (וכ״ש בוודאי)', category: 'lo-mevi' },
        ],
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'p3-m10-g1',
      category: 'mevi-kore',
      heading: 'א׳. הגדרת שלוש המידות: עיקר, תוספת ועיטור',
      noFigure: true,
      entries: canonical.bartenuraEntries.slice(0, 3),
    },
    {
      id: 'p3-m10-g2',
      category: 'mikdash',
      heading: 'ב׳. מין בשאינו מינו ודין הדמאי',
      noFigure: true,
      entries: canonical.bartenuraEntries.slice(3, 5),
    },
  ],
  marginNote: {
    title: 'דיוקי מפרשים (רמב״ם, ר״ש, תוי״ט, יכין וקהתי)',
    items: [
      {
        authority: 'עיטור בטהרה ומין בשאינו מינו:',
        text: 'לרמב״ם הכל מודים שמעטרים מין משבעת המינים במין אחר משבעת המינים (כתאנים בענבים). באכילת העיטור בטומאה תוי״ט ויכין נשארו בספק, וקהתי מביא הוכחה מהרמב״ם (ב, יח) שבטהרה.',
      },
      {
        authority: 'דמאי מול ודאי בתוספת:',
        text: 'בתוספתא ובירושלמי (ר״ש וקהתי) תוספת הביכורים פטורה אף מוודאי, ונקטה המשנה דמאי אגב עיטור. במשנת א״י מבואר שלפשט המשנה (כב״ה) חייבת בוודאי ופטורה רק מדמאי.',
      },
    ],
  },
};
