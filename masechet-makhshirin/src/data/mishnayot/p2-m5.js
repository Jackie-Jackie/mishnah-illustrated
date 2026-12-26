import canonical from '../canonical/p2-m5.json' with { type: 'json' };

export const MISHNAH_P2_M5 = {
  id: '2-5',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ב׳',
  mishnahNum: 'משנה ה׳',
  title: 'עיר מעורבת ומרחץ שחיממו בשבת: דיני רוב והמתנה',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch2-cistern-sweat',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'אגב דיני הרוב ומחצה למחצה, המשנה מרחיבה לסדרה מפורסמת של הלכות ״עיר שישראל ונכרים דרים בה״. אם יש בעיר מרחץ שחיממו נכרים בשבת: כאשר רוב תושבי העיר נכרים, מותר לישראל לרחוץ בו מיד במוצאי שבת משום שהוחם לדעת נכרים; אך אם רוב העיר ישראל או מחצה למחצה, צריך להמתין במוצאי שבת בכדי שייחמו המים. רבי יהודה מוסיף שבאמבטי קטנה, אם יש בעיר אדם חשוב (״רשות״), מותר לרחוץ מיד משום שתולים שהוחמה לכבודו.',
  categories: [
    {
      id: 'lo-ki-yutan',
      label: 'רוב נכרים בעיר',
      meaning: 'תולים שחימום המרחץ בשבת נעשה לצורך הנכרים',
      rule: 'רוחץ מיד במוצאי שבת\u00A0✓',
    },
    {
      id: 'safek',
      label: 'רוב ישראל או מחצה למחצה',
      meaning: 'חוששים שהוחם בשביל ישראל בשבת',
      rule: 'ימתין בכדי שייחמו החמין\u00A0✓',
    },
    {
      id: 'mashkeh',
      label: 'אמבטי קטנה ויש רשות',
      meaning: 'דברי רבי יהודה: כשיש מלך או אדם חשוב בעיר',
      rule: 'רוחץ בה מיד\u00A0✓',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'בית מרחץ מקומר של אבן בעיר מעורבת: היתר רחצה במוצאי שבת נקבע לפי רוב תושבי העיר',
    image: './illustrations/ch2-cistern-sweat.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'קמרון המרחץ — רוב נכרים',
        target: { x: 445, y: 260 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'mashkeh',
        text: 'קומקום חמין לאדם חשוב',
        target: { x: 625, y: 420 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'safek',
        text: 'רוב ישראל — ימתין בכדי',
        target: { x: 455, y: 525 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm2-5-bartenura',
      category: 'safek',
      heading: 'דין המרחץ במוצאי שבת וגדר ״רשות״ בדברי רבי יהודה',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
