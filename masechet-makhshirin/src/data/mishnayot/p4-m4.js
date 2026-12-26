import canonical from '../canonical/p4-m4.json' with { type: 'json' };

export const MISHNAH_P4_M4 = {
  id: '4-4',
  singlePage: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ד׳',
  mishnahNum: 'משנה ד׳',
  title: 'חבית פירות שירד הדלף לתוכה: ישבר או יערה',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch4-marzev-spout',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'חבית מלאה פירות שירד לתוכה דלף גשם שלא לרצון, והבעלים מבקש להציל את הפירות מהכשר לטומאה: בית שמאי מחמירים וסוברים שאם ישפוך ויערה את המים מתוכה הרי הוא מעביר את המים לרצון ומכשיר את הפירות, ולכן עליו לשבור את החבית כדי שיישפכו המים מאליהם. בית הלל (וכך ההלכה) מקלים ואומרים שיכול לערות את המים כדרכו. ושוות שתי השיטות שהוא רשאי להושיט את ידו וליטול פירות מתוכה, והפירות טהורים ולא הוכשרו.',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'דלף היורד לכלי פירות: בית שמאי אומרים ישבר, ובית הלל אומרים יערה והפירות טהורים',
    image: './illustrations/ch4-marzev-spout.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'דלף שירד שלא לרצון',
        target: { x: 540, y: 375 },
        pos: { x: 500, y: 95 },
      },
      {
        category: 'safek',
        text: 'עירוי המים (בית הלל)',
        target: { x: 550, y: 505 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm4-4-all',
      category: 'safek',
      heading: 'פירוש הרע״ב: הצלת פירות מדלף בחבית — בית שמאי ובית הלל',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
