import canonical from '../canonical/p3-m3.json' with { type: 'json' };

export const MISHNAH_P3_M3 = {
  id: '3-3',
  tractate: 'מסכת טבול יום',
  chapterNum: 'פרק ג׳',
  mishnahNum: 'משנה ג׳',
  title: 'חוט של ביצה וקטניות שקרמו על דפנות האילפס והקדרה',
  plateCue: 'ch3-garlic-peels',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'קליפות ורכיבי תבשיל — גבול שפת האילפס והקדרה בחוט ביצה ובקטניות שקרמו',
    image: './illustrations/ch3-garlic-peels.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'pasul',
        text: 'מן השפה ולפנים — חיבור',
        target: { x: 395, y: 365 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'tahor',
        text: 'מן השפה ולחוץ — טהור',
        target: { x: 545, y: 295 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'machloket',
        text: 'לרבי יוסי — הנקלף עמו',
        target: { x: 590, y: 455 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'חוט של ביצה שנקרש על דופן אילפס (מחבת שבה מתבשלת הביצה עם תרומה) ונגע בו טבול יום: גבול החיבור נקבע לפי שפת הכלי. מן השפה ולפנים נחשב החוט חיבור ונפסל הכול; מן השפה ולחוץ אינו חיבור. רבי יוסי מקל שאף בתוך הכלי אין נפסל אלא החוט וכל מה שנקלף ועולה עמו, ואין הלכה כמותו. וכן אותו הדין בקטניות שקרמו על שפת קדרה.',
  categories: [
    {
      id: 'pasul',
      label: 'מן השפה ולפנים (להלכה)',
      meaning: 'חוט ביצה או קטניות הדבוקים בתוך הכלי',
      rule: 'חיבור גמור לתבשיל · הכול נפסל',
    },
    {
      id: 'tahor',
      label: 'מן השפה ולחוץ',
      meaning: 'חוט שגלש אל מעבר לשפת האילפס או הקדרה',
      rule: 'אינו חיבור · התבשיל שבכלי טהור\u00A0✓',
    },
    {
      id: 'machloket',
      label: 'קולת רבי יוסי',
      meaning: 'מגביל את החיבור רק למה שנקלף ועולה עם החוט',
      rule: 'אין הלכה כרבי יוסי\u00A0✕ · הלכה כתנא קמא\u00A0✓',
    },
  ],
  bartenuraGroups: [
    {
      id: 'm3-3-rim',
      category: 'pasul',
      heading: 'א׳. חוט הביצה בדפנות האילפס — גבול השפה לפנים ולחוץ',
      entries: canonical.bartenuraEntries.slice(0, 2),
      noFigure: true,
    },
    {
      id: 'm3-3-yose',
      category: 'machloket',
      heading: 'ב׳. קולת רבי יוסי ודין קטניות שקרמו על שפת הקדרה',
      entries: canonical.bartenuraEntries.slice(2, 4),
      noFigure: true,
    },
  ],
};
