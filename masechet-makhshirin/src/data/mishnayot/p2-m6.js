import canonical from '../canonical/p2-m6.json' with { type: 'json' };

export const MISHNAH_P2_M6 = {
  id: '2-6',
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ב׳',
  mishnahNum: 'משנה ו׳',
  title: 'ירק שנמכר במוצאי שבת בעיר מעורבת',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch2-roof-market',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'בדומה לדין המרחץ, המשנה דנה בירק שנתלש בשבת בידי נכרים ונמכר בשוק במוצאי שבת בעיר שגרים בה ישראל וגויים. אם רוב העיר גויים, מותר לישראל לקנותו מיד מפני שנתלש על דעת גויים; ואם רוב העיר ישראל או מחצה למחצה, חייב להמתין כשיעור הזמן שבו אפשר ללקוט ולהביא ירק מן המקום הקרוב ביותר. וכאשר יש בעיר אדם חשוב (״רשות״), מותר לקנות מיד מפני שרגילים להביא ירק טרי תמיד לכבודו.',
  categories: [
    {
      id: 'lo-ki-yutan',
      label: 'רוב גויים בעיר',
      meaning: 'הירק נתלש בשבת לצורך רוב תושבי העיר הגויים',
      rule: 'לוקח מיד במוצאי שבת\u00A0✓',
    },
    {
      id: 'safek',
      label: 'רוב ישראל או מחצה למחצה',
      meaning: 'גזירה שמא יאמר ישראל לנכרי להביא בשבת',
      rule: 'ימתין כדי שיבואו ממקום קרוב\u00A0✓',
    },
    {
      id: 'mashkeh',
      label: 'יש בה רשות',
      meaning: 'אדם חשוב שרגילים להביא בעבורו ירק טרי',
      rule: 'לוקח מיד\u00A0✓',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'סל ירקות טריים בשוק בעיר מעורבת: קנייה במוצאי שבת תלויה ברוב התושבים או בנוכחות רשות',
    image: './illustrations/ch2-roof-market.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'ירק בשוק — רוב גויים מיד',
        target: { x: 635, y: 430 },
        pos: { x: 755, y: 668 },
      },
      {
        category: 'safek',
        text: 'רוב ישראל — המתנה קצרה',
        target: { x: 475, y: 415 },
        pos: { x: 245, y: 668 },
      },
      {
        category: 'mashkeh',
        text: 'גג השוק והעיר המעורבת',
        target: { x: 525, y: 250 },
        pos: { x: 500, y: 95 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm2-6-rov',
      category: 'safek',
      heading: 'קניית ירק שנתלש בשבת וטעם שיעור ״ממקום קרוב״',
      entries: canonical.bartenuraEntries.slice(0, 3),
      noFigure: true,
    },
    {
      id: 'm2-6-reshut',
      category: 'mashkeh',
      heading: 'היתר מיידי כשיש בעיר רשות',
      entries: canonical.bartenuraEntries.slice(3),
      noFigure: true,
    },
  ],
};
