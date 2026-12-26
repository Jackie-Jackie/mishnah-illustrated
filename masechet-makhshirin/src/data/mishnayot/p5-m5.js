import canonical from '../canonical/p5-m5.json' with { type: 'json' };

export const MISHNAH_P5_M5 = {
  id: '5-5',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ה׳',
  mishnahNum: 'משנה ה׳',
  title: 'בדיקת מים בבור ביד, ברגל, בקנה או בזריקת אבן',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch5-riverboat',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשנה ממשיכה ישירות את יסודו של רבי עקיבא מן המשנה הקודמת: המושיט ידו, רגלו או קנה לתוך בור רק כדי לדעת אם בכלל יש בו מים — אינו נזקק לסימן הרטיבות הנשאר עליהם (שכן עצם המגע מודיע לו), ולכן המים העולים עליהם אינם בכי יותן; אולם אם הושיטם כדי למדוד כמה מים יש בו — הוא נזקק לרושם המים על הקנה או הגוף, ולכן הרי זה בכי יותן. וכן הזורק אבן לבור כדי לשמוע אם יש בו מים — הן הטיפות הניתזות והן המים שעל האבן טהורים ואינם מכשירים.',
  categories: [
    {
      id: 'lo-ki-yutan',
      label: 'לדעת אם יש בו מים',
      meaning: 'די במגע או בצליל המים ואין צורך ברישום רטיבות',
      rule: 'אינן בכי יותן\u00A0✕',
    },
    {
      id: 'ki-yutan',
      label: 'לדעת כמה מים יש בו',
      meaning: 'חפץ ברושם המשקה שנותר על היד, הרגל או הקנה',
      rule: 'הרי זה בכי יותן\u00A0✓',
    },
    {
      id: 'lo-ki-yutan',
      label: 'זרק אבן לבור',
      meaning: 'זריקת אבן לבדוק אם יש מים — הניתזים ושבאבן',
      rule: 'טהורים ואינם מכשירים\u00A0✕',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'בדיקת מים בקנה או באבן: רק מדידת כמות המים יוצרת חפץ ברושם הרטיבות ומכשירה',
    image: './illustrations/ch5-riverboat.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'ki-yutan',
        text: 'לדעת כמה מים — בכי יותן',
        target: { x: 350, y: 405 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'lo-ki-yutan',
        text: 'לדעת אם יש מים — טהור',
        target: { x: 655, y: 335 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'lo-ki-yutan',
        text: 'זריקת אבן — אינה מכשירה',
        target: { x: 465, y: 525 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm5-5-bartenura',
      category: 'ki-yutan',
      heading: 'ההבחנה בין ״אם יש בו מים״ לבין ״כמה מים יש בו״ ודין האבן',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
