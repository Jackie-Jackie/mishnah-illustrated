import canonical from '../canonical/p3-m6.json' with { type: 'json' };

export const MISHNAH_P3_M6 = {
  id: '3-6',
  singlePage: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ג׳',
  mishnahNum: 'משנה ו׳',
  title: 'זיתים שנתונים בגג וירדו עליהם גשמים',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch3-wet-sack',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'בדומה לסוף המשנה הקודמת, זיתים שהונחו בגג וירדו עליהם גשמים: לדעת תנא קמא (וכך ההלכה) די בכך שבעל הזיתים שמח בגשם כדי שיוכשרו בכי יותן. רבי יהודה חולק וסובר שאי אפשר שלא לשמוח, ולכן אין המחשבה שבלב מועילה להכשיר עד שיעשה מעשה המגלה את רצונו — כגון שסתם את הצינור שלא ייצאו המים, או שניענע את הזיתים במים; ופוסק הרע״ב שאין הלכה כרבי יהודה.',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'פירות שנרטבו במי גשמים: לתנא קמא די בשמחת הלב, ולרבי יהודה נדרש מעשה בצינור',
    image: './illustrations/ch3-wet-sack.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'ki-yutan',
        text: 'תנא קמא: שמח — בכי יותן',
        target: { x: 565, y: 295 },
        pos: { x: 500, y: 95 },
      },
      {
        category: 'safek',
        text: 'רבי יהודה: פקק או חילחל',
        target: { x: 455, y: 515 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm3-6-bartenura',
      category: 'safek',
      heading: 'פירוש הרע״ב: פקיקת הצינור, חילחול והכרעת ההלכה',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
