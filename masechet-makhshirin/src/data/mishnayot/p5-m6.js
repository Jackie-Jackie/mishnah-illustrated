import canonical from '../canonical/p5-m6.json' with { type: 'json' };

export const MISHNAH_P5_M6 = {
  id: '5-6',
  singlePage: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ה׳',
  mishnahNum: 'משנה ו׳',
  title: 'החובט על השלח (העור) חוץ למים או לתוך המים',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch5-nitzok-fleece',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המכה (״חובט״) בעור שהופשט מן הבהמה (״שלח״) לאחר רחיצתו כדי לנערו מן המים: אם חבט עליו מחוץ למים, המים היוצאים ממנו לרצון הרי הם בכי יותן; אך אם חבט עליו בעודו בתוך המים, הטיפות הניתזות אינן בכי יותן. רבי יוסי חולק ומחייב אף בתוך המים, מפני שלדעתו הוא מתכוון שהמים ייצאו עם הלכלוך שבעור; אך הרע״ב פוסק שאין הלכה כרבי יוסי.',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'גיזת עור רטובה (שלח) ליד אגן מים: חביטה מחוץ למים בכי יותן, ובתוך המים אינה מכשירה',
    image: './illustrations/ch5-nitzok-fleece.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'בתוך המים — טהור',
        target: { x: 415, y: 475 },
        pos: { x: 245, y: 668 },
      },
      {
        category: 'ki-yutan',
        text: 'השלח — חוץ למים מוכשר',
        target: { x: 540, y: 530 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm5-6-all',
      category: 'safek',
      heading: 'פירוש הרע״ב: מהו שלח ומחלוקת תנא קמא ורבי יוסי',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
