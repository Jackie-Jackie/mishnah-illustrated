import canonical from '../canonical/p5-m3.json' with { type: 'json' };

export const MISHNAH_P5_M3 = {
  id: '5-3',
  singlePage: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ה׳',
  mishnahNum: 'משנה ג׳',
  title: 'פירות שירד הדלף לתוכן ובללן כדי שייגובו',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch5-riverboat',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'פירות שירד עליהם דלף גשם שלא לרצון, ובעל הפירות עירבב (״בלל״) את הפירות יחד כדי שהמים יתפזרו על שטח רחב ויתייבשו במהירות: רבי שמעון סובר שהפעולה המכוונת של פיזור המים על שאר הפירות מכשירה אותם בכי יותן, ואילו חכמים (וכך פוסק הרע״ב להלכה) מטהרים מפני שכל כוונתו היא ייבוש המים וסילוקם ולא הרטבת הפירות.',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'סל פירות רטובים מדלף: לחכמים ערבוב הפירות כדי שיתייבשו במהרה אינו נחשב הכשר לרצון',
    image: './illustrations/ch5-riverboat.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'חכמים: לייבוש — טהור',
        target: { x: 565, y: 375 },
        pos: { x: 500, y: 95 },
      },
      {
        category: 'safek',
        text: 'רבי שמעון: העביר מדעת',
        target: { x: 525, y: 455 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm5-3-all',
      category: 'lo-ki-yutan',
      heading: 'פירוש הרע״ב: בלילת הפירות לשם ייבוש והכרעת ההלכה',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
