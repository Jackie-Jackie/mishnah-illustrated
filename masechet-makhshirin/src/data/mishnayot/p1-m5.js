import canonical from '../canonical/p1-m5.json' with { type: 'json' };

export const MISHNAH_P1_M5 = {
  id: '1-5',
  singlePage: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק א׳',
  mishnahNum: 'משנה ה׳',
  title: 'הממחק את הכרישה והסוחט שערו בכסותו',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch1-shaken-greens',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'רבי יוסי מיישם את עקרון בית הלל שבמשנה ב׳ לשתי דוגמאות יומיומיות: אדם הדוחק ומועך כרישה להוציא ממנה את הטל, או אדם שהלך בגשם וסוחט את שערו או כסותו כדי להוציא מהם את המים. המשקים שיצאו מחמת פעולתו היזומה הרי הם בכי יותן, אך המשקים שנותרו בפנים ונפלו אחר כך אינם מכשירים, מפני שכל כוונתו הייתה שייצאו המים מכולו.',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'דחיקת כרישה להוציא את הטל: היוצאין בכי יותן, והנשארים אינם מכשירים',
    image: './illustrations/ch1-shaken-greens.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'הטל שנשאר בעלים',
        target: { x: 445, y: 315 },
        pos: { x: 500, y: 95 },
      },
      {
        category: 'ki-yutan',
        text: 'היוצאין בדחיקה בכי יותן',
        target: { x: 405, y: 485 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm1-5-all',
      category: 'ki-yutan',
      heading: 'פירוש הרע״ב: הממחק כרישה והסוחט שערו וכסותו',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
