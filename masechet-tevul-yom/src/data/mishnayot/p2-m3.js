import canonical from '../canonical/p2-m3.json' with { type: 'json' };

export const MISHNAH_P2_M3 = {
  id: '2-3',
  compactSheet1: true,
  tractate: 'מסכת טבול יום',
  chapterNum: 'פרק ב׳',
  mishnahNum: 'משנה ג׳',
  title: 'המקפה, השום והשמן והנידוכים בקערה ובמדוכה',
  plateCue: 'ch2-amphora-stew',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'קדרת תבשיל בחתך עם שמן ותבלינים (מימין) וכלי אגירה (משמאל) — מקפה כגוש לעומת פיזור במדוכה',
    image: './illustrations/ch2-amphora-stew.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'tahor',
        text: 'כתישה במדוכה — אינו חיבור',
        target: { x: 395, y: 340 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'mashkeh',
        text: 'שום ושמן תבלין על המקפה',
        target: { x: 575, y: 380 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'pasul',
        text: 'מקפה כגוש בקערה — חיבור',
        target: { x: 580, y: 470 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'במקפה (תבשיל עב) המתובלת בשום ושמן הולכים אחר העיקר והרוב: אם המקפה תרומה והתיבול חולין, מגע טבול יום במקצת פוסל את הכול; ואם המקפה חולין והתיבול תרומה, נפסל רק מקום מגעו, אלא אם השום מרובה ואז הכול כעיקר תרומה. רבי יהודה מבאר שדין החיבור אמור בגוש בקערה, אך שום המפוזר במדוכה אינו חיבור כי הכותש רוצה בפיזורו. וכן בנידוכים במשקה לעומת נידוכים יבשים שדינם כעיגול דבלה.',
  categories: [
    {
      id: 'pasul',
      label: 'מקפה תרומה או שום מרובה',
      meaning: 'עיקר התבשיל או רובו תרומה בגוש בקערה',
      rule: 'חיבור גמור · מגע במקצת פוסל את הכול',
    },
    {
      id: 'tahor',
      label: 'מקפה חולין או מפוזר במדוכה',
      meaning: 'החולין עיקר או שרוצה בפיזורו בשעת כתישה',
      rule: 'אינו חיבור · השאר טהור\u00A0✓',
    },
    {
      id: 'mashkeh',
      label: 'נידוכים במשקים ושלא במשקים',
      meaning: 'כתש במשקה כגוש חיבור; כתש יבש כעיגול דבלה',
      rule: 'שלא במשקים כדבלה · השאר טהור\u00A0✓',
    },
  ],
  bartenuraGroups: [
    {
      id: 'm2-3-mikpah',
      category: 'pasul',
      heading: 'א׳. מקפה, שום ושמן — הולכים אחר העיקר ואחר הרוב',
      entries: canonical.bartenuraEntries.slice(0, 5),
      noFigure: true,
    },
    {
      id: 'm2-3-mortar',
      category: 'tahor',
      heading: 'ב׳. גוש בקערה לעומת שום מפוזר במדוכה (דברי רבי יהודה)',
      entries: canonical.bartenuraEntries.slice(5, 7),
      noFigure: true,
    },
    {
      id: 'm2-3-pounded',
      category: 'mashkeh',
      heading: 'ג׳. שאר הנידוכים במשקים ושלא במשקים כעיגול של דבלה',
      entries: canonical.bartenuraEntries.slice(7, 11),
      noFigure: true,
    },
  ],
};
