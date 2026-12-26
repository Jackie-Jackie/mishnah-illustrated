import canonical from '../canonical/p4-m3.json' with { type: 'json' };

export const MISHNAH_P4_M3 = {
  id: '4-3',
  singlePage: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ד׳',
  mishnahNum: 'משנה ג׳',
  title: 'הכופה קערה על הכותל: להדחת הקערה או להגנת הכותל',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch4-marzev-spout',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'משנה קצרה ומדויקת זו מציגה את אותו מעשה ממש בשתי כוונות מנוגדות: הכופה (הופך) קערה על גבי כותל בשעת גשם — אם כוונתו הייתה שהגשם ידיח וישטוף את הקערה, יש כאן רצון במים והם בכי יותן; אך אם כפה את הקערה רק כדי לסכך על הכותל שלא יינזק מן הגשם (״שלא ילקה הכותל״), אין לו שום רצון במים, ולכן המים אינם בכי יותן.',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'כותל האבן בגשם: אם כפה קערה כדי שתידוח — בכי יותן; ואם להגן על הכותל — אינן בכי יותן',
    image: './illustrations/ch4-marzev-spout.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'הגנה על הכותל — טהור',
        target: { x: 405, y: 195 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'ki-yutan',
        text: 'שטיפת הקערה — בכי יותן',
        target: { x: 540, y: 375 },
        pos: { x: 755, y: 95 },
      },
    ],
  },
  bartenuraGroups: [],
};
