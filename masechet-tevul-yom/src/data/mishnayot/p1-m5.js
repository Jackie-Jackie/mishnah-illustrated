import canonical from '../canonical/p1-m5.json' with { type: 'json' };

export const MISHNAH_P1_M5 = {
  id: '1-5',
  compactSheet1: true,
  tractate: 'מסכת טבול יום',
  chapterNum: 'פרק א׳',
  mishnahNum: 'משנה ה׳',
  title: 'דגנים קלופים ושאינם קלופים, חלתית, תבלינים ואפונים',
  plateCue: 'ch1-porridge-egg',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'גרגרי דגנים ותבלינים בקדרת חרס — הבחנה בין שעורה וכוסמת בקליפתן לבין דגן קלוף ותבלינים',
    image: './illustrations/ch1-porridge-egg.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'pasul',
        text: 'חיטה, קצח ושומשום — פוסל',
        target: { x: 475, y: 340 },
        pos: { x: 500, y: 95 },
      },
      {
        category: 'tahor',
        text: 'שעורה בקליפתה — טהורה',
        target: { x: 460, y: 410 },
        pos: { x: 245, y: 668 },
      },
      {
        category: 'machloket',
        text: 'חלתית ואפונים לרבי יהודה',
        target: { x: 615, y: 470 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'סיום פרק א׳ מבחין בין מינים שאינם חשובים כמאכל אדם רגיל לבין דגנים ותבלינים הנאכלים כמות שהם. שעורה וכוסמת בקליפתן, תיאה, חלתית, אלום (ולרבי יהודה אף אפונים שחורים לרפואה) — לרבי מאיר אינם אוכל וטהורים אף באב הטומאה, ולחכמים (וכמותם ההלכה) טהורים בטבול יום אך טמאים בשאר כל הטומאות. לעומתם, שעורה וכוסמת קלופות, חיטה בכל מצב, קצח, שומשום ופלפל (ולרבי יהודה אף אפונים לבנים) נפסלים בטבול יום ונטמאים בכל הטומאות.',
  categories: [
    {
      id: 'tahor',
      label: 'חכמים בקבוצה הראשונה (להלכה)',
      meaning: 'שעורה וכוסמת בקליפתן, תיאה, חלתית ואלום',
      rule: 'טהורים בטבול יום\u00A0✓ · טמאים בשאר טומאות',
    },
    {
      id: 'machloket',
      label: 'רבי מאיר ורבי יהודה',
      meaning: 'רבי מאיר מטהר אף באב הטומאה; רבי יהודה מוסיף אפונים',
      rule: 'אין הלכה כרבי מאיר\u00A0✕ · הלכה כחכמים\u00A0✓',
    },
    {
      id: 'pasul',
      label: 'מאכלים ותבלינים חשובים',
      meaning: 'דגן קלוף, חיטה, קצח, שומשום ופלפל',
      rule: 'נפסלים בטבול יום וטמאים בכל הטומאות',
    },
  ],
  bartenuraGroups: [
    {
      id: 'm1-5-unpeeled',
      category: 'tahor',
      heading: 'א׳. שעורה וכוסמת בקליפתן, חלתית ושורשיה ואפונים שחורים',
      entries: canonical.bartenuraEntries.slice(0, 5),
      noFigure: true,
    },
    {
      id: 'm1-5-halacha',
      category: 'pasul',
      heading: 'ב׳. קולת טבול יום להלכה כחכמים, והתבלינים קצח ושומשום',
      entries: canonical.bartenuraEntries.slice(5, 8),
      noFigure: true,
    },
  ],
};
