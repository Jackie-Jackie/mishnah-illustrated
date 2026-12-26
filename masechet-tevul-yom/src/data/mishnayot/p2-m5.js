import canonical from '../canonical/p2-m5.json' with { type: 'json' };

export const MISHNAH_P2_M5 = {
  id: '2-5',
  compactSheet1: true,
  tractate: 'מסכת טבול יום',
  chapterNum: 'פרק ב׳',
  mishnahNum: 'משנה ה׳',
  title: 'בשר הקודש וקיפה, מעשה קדרה בקטניות ושמן הצף על יין',
  plateCue: 'ch2-oil-on-wine',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'שמן זהוב הצף על גבי יין אדום בקערת חרס — מגע טבול יום בשמן אינו פוסל את היין (להלכה כתנא קמא)',
    image: './illustrations/ch2-oil-on-wine.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'mashkeh',
        text: 'שמן צף על יין — פסול לבדו',
        target: { x: 505, y: 330 },
        pos: { x: 500, y: 95 },
      },
      {
        category: 'tahor',
        text: 'היין שמתחת — טהור להלכה',
        target: { x: 505, y: 425 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'ארבע דוגמאות של קרום, גוש ושכבת נוזל בתבשיל: בשר קודש שנקרשה עליו קיפה (קרום תבלינים ושומן) — מגע טבול יום בקיפה אינו פוסל את החתיכות, ומגע בחתיכה פוסל רק אותה ואת העולה עמה, וכך בקטניות שקרמו על פרוסות לחם; בקטניות מבושלות בקדרה, כשהן פרודות אינן חיבור, בגוש הן חיבור, ובגושים הרבה מונים ראשון ושני ושלישי; ובשמן תרומה הצף על יין, מגע בשמן פוסל את השמן בלבד. רבי יוחנן בן נורי מחמיר ורואה בשניהם חיבור, ואין הלכה כמותו.',
  categories: [
    {
      id: 'tahor',
      label: 'קיפה ושמן צף (להלכה)',
      meaning: 'קרום תבלינים על בשר או שמן צף על יין',
      rule: 'אינם חיבור · החתיכות והיין טהורים\u00A0✓',
    },
    {
      id: 'pasul',
      label: 'חתיכה וגוש קטניות',
      meaning: 'חתיכה והעולים עמה או קטניות שנדבקו לגוש',
      rule: 'חיבור גמור · בגושים הרבה מונים מדרגות',
    },
    {
      id: 'machloket',
      label: 'רבי יוחנן בן נורי',
      meaning: 'מחמיר שקיפה ובשר ושמן ויין חיבור זה לזה',
      rule: 'אין הלכה כרבי יוחנן בן נורי\u00A0✕ · הלכה כתנא קמא\u00A0✓',
    },
  ],
  bartenuraGroups: [
    {
      id: 'm2-5-meat',
      category: 'mashkeh',
      heading: 'א׳. בשר הקודש שקרם עליו הקיפה ומחלוקת רבי יוחנן בן נורי',
      entries: canonical.bartenuraEntries.slice(0, 4),
      noFigure: true,
    },
    {
      id: 'm2-5-legumes',
      category: 'pasul',
      heading: 'ב׳. קטניות על פרוסות ומעשה קדרה בקטניות — פרודות וגושים',
      entries: canonical.bartenuraEntries.slice(4, 7),
      noFigure: true,
    },
    {
      id: 'm2-5-oil-wine',
      category: 'tahor',
      heading: 'ג׳. שמן הצף על גבי היין והכרעת ההלכה',
      entries: canonical.bartenuraEntries.slice(7, 8),
      noFigure: true,
    },
  ],
};
