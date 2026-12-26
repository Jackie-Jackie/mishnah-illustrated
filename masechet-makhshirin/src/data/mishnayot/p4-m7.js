import canonical from '../canonical/p4-m7.json' with { type: 'json' };

export const MISHNAH_P4_M7 = {
  id: '4-7',
  singlePage: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ד׳',
  mishnahNum: 'משנה ז׳',
  title: 'פירות שנפלו לאמת המים ונטלם מי שידיו טמאות',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch4-washing-trough',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'פירות שנפלו מאליהם לתוך אמת מים (הכשרה לטבילה), והושיט אדם שידיו טמאות ונטלם מן המים: מאחר שאין צורך בכוונה לטבילת ידיים לחולין, ידיו נטהרו במי האמה, והפירות טהורים כי נפילתם לא הייתה לרצון. אולם אם התכוון בשעת הנטילה שיידוחו ידיו אגב הגבהת הפירות — ידיו טהורות, והפירות הוכשרו בכי יותן (מדין משקה שסופו לרצון, ככלל הפותח של המסכת).',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'אמת המים: ללא כוונת הדחה הידיים והפירות טהורים; בחשב שיידוחו ידיו הפירות בכי יותן',
    image: './illustrations/ch4-washing-trough.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'מי האמה מטהרים ידיים',
        target: { x: 525, y: 350 },
        pos: { x: 500, y: 95 },
      },
      {
        category: 'ki-yutan',
        text: 'כוונת הדחה — סופו לרצון',
        target: { x: 390, y: 465 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm4-7-all',
      category: 'ki-yutan',
      heading: 'פירוש הרע״ב: טהרת הידיים לחולין מול תרומה, וכוונת הדחה',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
