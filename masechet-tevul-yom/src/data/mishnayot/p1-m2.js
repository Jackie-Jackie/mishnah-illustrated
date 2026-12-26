import canonical from '../canonical/p1-m2.json' with { type: 'json' };

export const MISHNAH_P1_M2 = {
  id: '1-2',
  compactSheet1: true,
  tractate: 'מסכת טבול יום',
  chapterNum: 'פרק א׳',
  mishnahNum: 'משנה ב׳',
  title: 'חלות שלא להפריד, חמיטות שקרמו ורתיחות סמיכות',
  plateCue: 'ch1-porridge-egg',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'קדרת גריסין עם שכבת שמן בחתך (משמאל) — רתיחות סמיכות הדבוקות לתבשיל שהן חיבור',
    image: './illustrations/ch1-porridge-egg.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'mashkeh',
        text: 'רתיחת שמן — חיבור לעולם',
        target: { x: 475, y: 340 },
        pos: { x: 500, y: 95 },
      },
      {
        category: 'pasul',
        text: 'גריסין שנייה ועדשים',
        target: { x: 460, y: 410 },
        pos: { x: 245, y: 668 },
      },
    ],
  },
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'לעומת המקרים הרופפים שבמשנה א׳, משנה זו מונה דבקים ורתיחות סמיכות שדעתו להניחם יחד או שהם צמודים לגוף המאכל: חלות שכונסו על מנת שלא להפרידן, חמיטות שנדבקו משקרמו בתנור, קולית מים שאינה מחולחלת, רתיחה שנייה של גריסין של פול, רתיחת יין ישן, שמן לעולם ועדשים. בכולם יש חיבור גמור ונפסלים בטבול יום ונטמאים בכל הטומאות; רבי יהודה מוסיף אף רתיחת טופח, ואין הלכה כמותו.',
  categories: [
    {
      id: 'pasul',
      label: 'חיבור גמור במאפים',
      meaning: 'חלות שלא להפריד וחמיטות שקרמו',
      rule: 'חיבור גמור · פוסל בטבול יום ונטמא בכל הטומאות',
    },
    {
      id: 'mashkeh',
      label: 'רתיחות סמיכות ודבוקות',
      meaning: 'קולית שאינה מחולחלת, גריסין שנייה, יין ישן, שמן ועדשים',
      rule: 'חיבור לתבשיל · מגע בקצף פוסל את הכול',
    },
    {
      id: 'machloket',
      label: 'תוספת רבי יהודה בטופח',
      meaning: 'מין קטנית שלדעתו רתיחתה חיבור',
      rule: 'אין הלכה כרבי יהודה\u00A0✕ · טופח אינו חיבור',
    },
  ],
  bartenuraGroups: [
    {
      id: 'm1-2-bread',
      category: 'pasul',
      heading: 'א׳. חלות שלא להפריד וחמיטות שנדבקו לאחר שקרמו',
      entries: canonical.bartenuraEntries.slice(0, 3),
      noFigure: true,
    },
    {
      id: 'm1-2-foam',
      category: 'mashkeh',
      heading: 'ב׳. רתיחת שמן, טופח ודיוק לשון המשנה ״טמאים בטבול יום״',
      entries: canonical.bartenuraEntries.slice(3, 6),
      noFigure: true,
    },
  ],
};
