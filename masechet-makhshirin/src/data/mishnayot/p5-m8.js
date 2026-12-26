import canonical from '../canonical/p5-m8.json' with { type: 'json' };

export const MISHNAH_P5_M8 = {
  id: '5-8',
  singlePage: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ה׳',
  mishnahNum: 'משנה ח׳',
  title: 'קסיא של שולחנות ושיפא של לבנים',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch5-nitzok-fleece',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'בדומה לקערה הכפויה על הכותל כדי להגן עליו מפני הגשם (פרק ד׳ משנה ג׳), שני כיסויים המשמשים רק להגנה מפני מים ולכלוך אינם מכשירים: ״קסיא של שולחנות״ (כיסוי המונח על השולחן להגן על המזון) ו״שיפא של לבנים״ (מחצלת גומא המכסה לבנים טריות מפני הגשם) — המים היורדים עליהם אינם בכי יותן; אך אם ניערם במכוון להדיחם, הרי זה בכי יותן.',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'כיסויי הגנה מפני מים וגשם: כל שנועדו רק להגן אינם מכשירים, אלא אם כן ניער להדיחם',
    image: './illustrations/ch5-nitzok-fleece.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'כיסוי להגן ממים — טהור',
        target: { x: 540, y: 530 },
        pos: { x: 755, y: 668 },
      },
      {
        category: 'ki-yutan',
        text: 'ניער להדחה — בכי יותן',
        target: { x: 445, y: 365 },
        pos: { x: 245, y: 95 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm5-8-all',
      category: 'lo-ki-yutan',
      heading: 'פירוש הרע״ב: כיסוי השולחן ומחצלת הלבנים לעומת ניעור להדחה',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
