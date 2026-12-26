import canonical from '../canonical/p3-m4.json' with { type: 'json' };

export const MISHNAH_P3_M4 = {
  id: '3-4',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ג׳',
  mishnahNum: 'משנה ד׳',
  title: 'המרבץ ביתו, המכבס בעריבה, והמטנן פירות בחול',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch3-sweating-jug',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשנה מבחינה בין לחות שבאה מחמת מים שהשתמשו בהם לרצון לבין לחות טבעית שאינה ממים. המזלף מים ברצפת ביתו להוריד אבק והניח שם חיטים ונטננו (נתלחלחו), וכן המכבס בעריבה ואחר כך הניח בה חיטים ונטננו: אם הלחות היא מחמת המים — בכי יותן, ואם היא מחמת קרירות הסלע או מחמת החיטים עצמן — אינן בכי יותן. אולם המטמין פירות בחול כדי שיתלחלחו (״המטנן בחול״) הרי זה בכי יותן משום שאין חול בלא לחות מים; וכך הורו חכמים לאנשי המחוז שנהגו להטמין בחול.',
  categories: [
    {
      id: 'ki-yutan',
      label: 'נטננו מחמת המים',
      meaning: 'החיטים נתלחלחו ממי הריבוץ של הבית או ממי הכביסה בעריבה',
      rule: 'הרי זה בכי יותן\u00A0✓',
    },
    {
      id: 'lo-ki-yutan',
      label: 'מחמת הסלע או עצמן',
      meaning: 'הלחות באה מן הקרקע הטבעית או מזיעת החיטים עצמן',
      rule: 'אינן בכי יותן\u00A0✕',
    },
    {
      id: 'ki-yutan',
      label: 'המטנן פירות בחול',
      meaning: 'אין חול בלא לחות מים, וכוונתו להרטיב את הפירות',
      rule: 'בכי יותן (מעשה אנשי המחוז)\u00A0✓',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'כד מים לריבוץ הבית, שיבולי חיטים ולפתות לחות: הכשר תלוי אם הלחות ממים או מן הקרקע',
    image: './illustrations/ch3-sweating-jug.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'ki-yutan',
        text: 'מי ריבוץ הבית והעריבה',
        target: { x: 425, y: 345 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'lo-ki-yutan',
        text: 'חיטים לחות — מים או סלע',
        target: { x: 385, y: 515 },
        pos: { x: 245, y: 668 },
      },
      {
        category: 'ki-yutan',
        text: 'הטמנה בחול — בכי יותן',
        target: { x: 605, y: 520 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm3-4-revitz',
      category: 'lo-ki-yutan',
      heading: 'ריבוץ הבית ולחות הסלע לעומת לחות המים',
      entries: canonical.bartenuraEntries.slice(0, 3),
      noFigure: true,
    },
    {
      id: 'm3-4-chol',
      category: 'ki-yutan',
      heading: 'המטנן פירות בחול: מדוע החול מכשיר תמיד',
      entries: canonical.bartenuraEntries.slice(3),
      noFigure: true,
    },
  ],
};
