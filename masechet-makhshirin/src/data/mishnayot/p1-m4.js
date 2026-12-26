import canonical from '../canonical/p1-m4.json' with { type: 'json' };

export const MISHNAH_P1_M4 = {
  id: '1-4',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק א׳',
  mishnahNum: 'משנה ד׳',
  title: 'הנוער אגודת ירק והמעלה שקי פירות מן הנהר',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch1-shaken-greens',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשנה מביאה ויכוח בין בית הלל לבית שמאי בניעור אגודת ירק שנרטבה שלא לרצון: כשהמים יורדים מן הצד העליון לתחתון, בית שמאי מחייבים משום שבאגודה קלחים רבים, ובית הלל מטהרים כקלח יחיד וכשק פירות אחד שהועלה מן הנהר. רק בשני שקים זה על גבי זה מודים בית הלל שהתחתון בכי יותן; ורבי יוסי מטהר אף את התחתון.',
  categories: [
    {
      id: 'lo-ki-yutan',
      label: 'אגודת ירק ושק אחד',
      meaning: 'ניעור להוצאת המים (בית הלל, וכך ההלכה)',
      rule: 'אינם בכי יותן\u00A0✕',
    },
    {
      id: 'ki-yutan',
      label: 'שני שקים זה על גב זה',
      meaning: 'המים יורדים בכוונת הוצאה מן העליון לתחתון',
      rule: 'התחתון בכי יותן\u00A0✓',
    },
    {
      id: 'safek',
      label: 'שיטת בית שמאי ורבי יוסי',
      meaning: 'בית שמאי מחמירים באגודה · רבי יוסי מטהר אף בשני שקים',
      rule: 'מחלוקת בגדר גוף אחד מול שניים',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'אגודת ירק רטובה המנוערת ממי גשמים: לבית הלל אין חוששים לירידת המים בתוך האגודה',
    image: './illustrations/ch1-shaken-greens.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'עלי אגודת הירק הרטובה',
        target: { x: 445, y: 315 },
        pos: { x: 500, y: 95 },
      },
      {
        category: 'safek',
        text: 'קשר הקלחים התחתון',
        target: { x: 405, y: 485 },
        pos: { x: 245, y: 668 },
      },
      {
        category: 'ki-yutan',
        text: 'שני שקים — התחתון מוכשר',
        target: { x: 565, y: 485 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm1-4-aguda',
      category: 'lo-ki-yutan',
      heading: 'ניעור אגודת ירק והוויכוח בין בית הלל ובית שמאי',
      entries: canonical.bartenuraEntries.slice(0, 2),
      noFigure: true,
    },
    {
      id: 'm1-4-sacks',
      category: 'safek',
      heading: 'המעלה שק פירות או שני שקים מן הנהר ודעת רבי יוסי',
      entries: canonical.bartenuraEntries.slice(2),
      noFigure: true,
    },
  ],
};
