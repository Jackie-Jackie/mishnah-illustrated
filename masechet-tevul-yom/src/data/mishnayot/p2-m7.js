import canonical from '../canonical/p2-m7.json' with { type: 'json' };

export const MISHNAH_P2_M7 = {
  id: '2-7',
  compactSheet1: true,
  tractate: 'מסכת טבול יום',
  chapterNum: 'פרק ב׳',
  mishnahNum: 'משנה ז׳',
  title: 'חבית שניקבה והמערה מכלי לכלי — ניצוק וביטול באחד ומאה',
  plateCue: 'ch2-amphora-stew',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'חבית חרס של יין (משמאל) וכלי קולט (מימין) — נקב בדופן החבית מול קילוח המערה מכלי לכלי',
    image: './illustrations/ch2-amphora-stew.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'pasul',
        text: 'חבית שניקבה — כולה פסולה',
        target: { x: 395, y: 340 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'machloket',
        text: 'קילוח בטל באחד ומאה',
        target: { x: 575, y: 380 },
        pos: { x: 755, y: 95 },
      },
    ],
  },
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'חבית יין תרומה שניקבה מפיה, משוליה או מצדדיה ונגע טבול יום ביין שבנקב — לדעת חכמים (וכמותם ההלכה) כולה חיבור ונפסלה. רבי יהודה מטהר בנקב שבצדדים, ואין הלכה כמותו. אולם במערה מכלי לכלי ונגע טבול יום בקילוח הנופל, אף חכמים מודים שניצוק אינו חיבור: רק הקילוח נפסל, ובגלל קולת טבול יום (שפוסל ואינו מטמא משקים) בטל הקילוח ביין הטהור באחד ומאה.',
  categories: [
    {
      id: 'pasul',
      label: 'חבית שניקבה (להלכה)',
      meaning: 'נקב בפיה, בשוליה או בצדדיה',
      rule: 'כולה חיבור ונפסלה · אין הלכה כרבי יהודה\u00A0✕',
    },
    {
      id: 'mashkeh',
      label: 'מגע טבול יום בקילוח',
      meaning: 'המערה מכלי לכלי — ניצוק אינו חיבור',
      rule: 'רק הקילוח נפסל · הכלים טהורים\u00A0✓',
    },
    {
      id: 'machloket',
      label: 'עולה באחד ומאה',
      meaning: 'תרומה פסולה בטלה במאה של טהורה (דווקא בטבול יום)',
      rule: 'בטל באחד ומאה\u00A0✓ · בשאר טומאות חוזר ומטמא',
    },
  ],
  bartenuraGroups: [
    {
      id: 'm2-7-barrel',
      category: 'pasul',
      heading: 'א׳. חבית שניקבה מפיה, משוליה ומצדדיה ומחלוקת רבי יהודה',
      entries: canonical.bartenuraEntries.slice(0, 2),
      noFigure: true,
    },
    {
      id: 'm2-7-stream',
      category: 'machloket',
      heading: 'ב׳. קילוח המערה מכלי לכלי וביטול משקה פסול באחד ומאה',
      entries: canonical.bartenuraEntries.slice(2, 3),
      noFigure: true,
    },
  ],
};
