import canonical from '../canonical/p1-m3.json' with { type: 'json' };

export const MISHNAH_P1_M3 = {
  id: '1-3',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק א׳',
  mishnahNum: 'משנה ג׳',
  title: 'המרעיד את האילן ונפלו פירות על אילן אחר ועל ירקות רטובים',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch1-rain-boughs',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשנה דנה במקרה של הפלת פירות בדרך עקיפה: המנענע אילן או ענף להפיל פירותיו, והפירות נפלו תחילה על אילן או ענף שכן ומהם התגלגלו אל זרעים או ירקות מחוברים שיש עליהם טל או מי השקיה. בית שמאי מחייבים משום שידע שייפלו שם, ובית הלל מטהרים מפני שלא נפלו במישרין ואין כאן כוונה להכשירם. רבי יהושע משם אבא יוסי חולי קופרי איש טבעון מסייע לטעמם של בית הלל ומדגיש שהתורה דרשה כוונה מפורשת של ״וכי יותן״.',
  categories: [
    {
      id: 'safek',
      label: 'דעת בית שמאי',
      meaning: 'ידע שהפירות ייפלו על ירקות רטובים שמתחת',
      rule: 'בכי יותן (הוכשרו)\u00A0✓',
    },
    {
      id: 'lo-ki-yutan',
      label: 'דעת בית הלל (הלכה)',
      meaning: 'נפלו בדרך עקיפה מאילן לאילן ולא במישרין',
      rule: 'אינן בכי יותן\u00A0✕',
    },
    {
      id: 'ki-yutan',
      label: 'יסוד רבי יהושע',
      meaning: 'אין משקה מכשיר מן התורה אלא בכוונה ברורה',
      rule: 'עד שיתכוון וייתן\u00A0✓',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'פירות שנפלו מאילן על אילן אחר ומשם לירקות לחים: לבית הלל אין זו כוונה להכשיר',
    image: './illustrations/ch1-rain-boughs.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'safek',
        text: 'הרעדת האילן העליון',
        target: { x: 420, y: 315 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'lo-ki-yutan',
        text: 'נפילה עקיפה על חברו',
        target: { x: 525, y: 380 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'ki-yutan',
        text: 'לחות טופחת מתחת לאילן',
        target: { x: 430, y: 550 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm1-3-machloket',
      category: 'safek',
      heading: 'נפילה מאילן לאילן על זרעים לחים: בית שמאי ובית הלל',
      entries: canonical.bartenuraEntries.slice(0, 4),
      noFigure: true,
    },
    {
      id: 'm1-3-yehoshua',
      category: 'lo-ki-yutan',
      heading: 'עדות רבי יהושע משם אבא יוסי חולי קופרי איש טבעון',
      entries: canonical.bartenuraEntries.slice(4),
      noFigure: true,
    },
  ],
};
