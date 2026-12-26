import canonical from '../canonical/p5-m4.json' with { type: 'json' };

export const MISHNAH_P5_M4 = {
  id: '5-4',
  singlePage: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ה׳',
  mishnahNum: 'משנה ד׳',
  title: 'המודד את הבור לעומקו או לרוחבו: רבי טרפון ורבי עקיבא',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch5-riverboat',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המודד בקנה את מידותיו של בור מים: רבי טרפון סבר תחילה שבין שמודד את עומק הבור ובין שמודד את רוחבו, המים העולים על הקנה בכי יותן. רבי עקיבא חילק בהבחנה מדויקת: במדידת עומק הבור המודד זקוק לקו הרטיבות שנותר על הקנה כדי לקרוא את המידה, ולכן הוא רוצה במשקה שברישום והרי זה בכי יותן; אך במדידת הרוחב אין לו שום צורך ברישום המים, ולכן אינו בכי יותן. ופוסק הרע״ב שהלכה כרבי עקיבא, ואף רבי טרפון חזר בו לשנות כדבריו.',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'מדידת מים במוט ובמשוט: לעומק המודד חפץ ברושם המים (בכי יותן), ולרוחב אינו בכי יותן',
    image: './illustrations/ch5-riverboat.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'ki-yutan',
        text: 'רושם העומק — בכי יותן',
        target: { x: 350, y: 405 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'lo-ki-yutan',
        text: 'מדידת הרוחב (רבי עקיבא)',
        target: { x: 655, y: 335 },
        pos: { x: 755, y: 95 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm5-4-all',
      category: 'ki-yutan',
      heading: 'פירוש הרע״ב: רושם המים על הקנה וחזרת רבי טרפון',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
