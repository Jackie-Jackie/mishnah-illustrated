import canonical from '../canonical/p3-m6.json' with { type: 'json' };

export const MISHNAH_P3_M6 = {
  id: '3-6',
  compactSheet1: true,
  tractate: 'מסכת טבול יום',
  chapterNum: 'פרק ג׳',
  mishnahNum: 'משנה ו׳',
  title: 'רוק מפיו על כיכר תרומה, זיתים ותמרים והכשר בטבול יום',
  plateCue: 'ch3-garlic-peels',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'פירות וירקות בקליפותיהם — הבחנה בין לחלוחית רוק שלא לרצון לבין גרעין רטוב שרוצה למוץ אותו',
    image: './illustrations/ch3-garlic-peels.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'tahor',
        text: 'רוק שלא לרצון — טהור',
        target: { x: 395, y: 365 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'mashkeh',
        text: 'רטובות למוץ — הוכשר ברוק',
        target: { x: 545, y: 295 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'tahor',
        text: 'חכמים: אין טבול יום טמא',
        target: { x: 590, y: 455 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'סיום פרק ג׳ עוסק בהכשר מאכלים על ידי לחלוחית הרוק: טהור שנגס (היפך אוכל בפיו) ונפל על בגדיו ועל כיכר תרומה — טהור, שהרוק לא היה לרצון. אכל זיתים פצועים ותמרים רטובות שרוצה למוץ גרעינן ונפל הגרעין — הוכשר הכיכר ברוק שנתחשב לרצון וטמא; אכל זיתים נגובים ותמרים יבשות שאינו רוצה למוץ גרעינן — טהור. בדינים אלו שווה טבול יום לטהור; רבי מאיר מחמיר שמשקי טבול יום מכשירים ומטמאים אף שלא לרצון, וחכמים (וכמותם ההלכה) קובעים: אין טבול יום טמא.',
  categories: [
    {
      id: 'tahor',
      label: 'נפל שלא לרצון או פירות יבשים',
      meaning: 'נגס ונפל על בגדיו, או זיתים נגובים ותמרים יבשות',
      rule: 'הכיכר טהור\u00A0✓ · הרוק לא היה לרצון',
    },
    {
      id: 'mashkeh',
      label: 'זיתים פצועים ותמרים רטובות',
      meaning: 'רוצה למוץ את לחות הגרעין והחשיב את הרוק',
      rule: 'הוכשר ברוק לרצון · הכיכר טמא',
    },
    {
      id: 'machloket',
      label: 'חכמים לעומת רבי מאיר',
      meaning: 'רבי מאיר משווה טבול יום לטמא; חכמים לטהור',
      rule: 'הלכה כחכמים\u00A0✓ · אין טבול יום טמא',
    },
  ],
  bartenuraGroups: [
    {
      id: 'm3-6-saliva',
      category: 'tahor',
      heading: 'א׳. טהור שנגס ונפל על בגדיו ועל כיכר תרומה — רוק שלא לרצון',
      entries: canonical.bartenuraEntries.slice(0, 3),
      noFigure: true,
    },
    {
      id: 'm3-6-pits',
      category: 'mashkeh',
      heading: 'ב׳. זיתים פצועים ותמרים רטובות לעומת זיתים נגובים ותמרים יבשות',
      entries: canonical.bartenuraEntries.slice(3, 5),
      noFigure: true,
    },
    {
      id: 'm3-6-dispute',
      category: 'machloket',
      heading: 'ג׳. השוואת טבול יום לטהור, מחלוקת רבי מאיר והלכה כחכמים',
      entries: canonical.bartenuraEntries.slice(5, 8),
      noFigure: true,
    },
  ],
};
