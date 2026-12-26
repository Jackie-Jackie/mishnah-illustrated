import canonical from '../canonical/p3-m1.json' with { type: 'json' };

export const MISHNAH_P3_M1 = {
  id: '3-1',
  compactSheet1: true,
  tractate: 'מסכת טבול יום',
  chapterNum: 'פרק ג׳',
  mishnahNum: 'משנה א׳',
  title: 'ידות האוכלים, אוכל שנפרס ומעורה ואחיזה בעלה ובקלח',
  plateCue: 'ch3-garlic-peels',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'שום (משמאל), בצל (למעלה מימין) וקישות חתוכה (למטה מימין) — ידות האוכלים, עלה וקלח ואוכל שנפרס',
    image: './illustrations/ch3-garlic-peels.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'mashkeh',
        text: 'ידות האוכלים — חיבור',
        target: { x: 395, y: 365 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'tahor',
        text: 'אחיזה בעלה ובקלח הירק',
        target: { x: 545, y: 295 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'pasul',
        text: 'אוכל שנפרס — משערים בטמא',
        target: { x: 590, y: 455 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'פרק ג׳ פותח בכלל הקושר מסכת זו למסכת עוקצין: כל ידות האוכלים (העוקצים המשמשים לאחיזה) הנחשבות חיבור באב הטומאה, הן חיבור גם בטבול יום. באוכל שנפרס ונותר מחובר במקצת נחלקו ארבעה תנאים כיצד בודקים את כוח החיבור: רבי מאיר אוחז בגדול, רבי יהודה בקטן, רבי נחמיה בטהור, וחכמים — וכהלכה כמותם — משערים בטמא (אם אוחז בטמא והטהור עולה עמו, חיבור). ובירקות ושאר אוכלים בודקים לפי דרך אחיזתם, בעלה או בקלח.',
  categories: [
    {
      id: 'mashkeh',
      label: 'ידות האוכלים',
      meaning: 'עוקצים המשמשים לאחיזה ולתליית הפרי',
      rule: 'חיבור באב הטומאה · חיבור גם בטבול יום',
    },
    {
      id: 'pasul',
      label: 'אוכל שנפרס ומעורה (חכמים להלכה)',
      meaning: 'מבחן ההרמה לפי החלק שבו נגע הטבול יום',
      rule: 'הלכה כחכמים\u00A0✓ · אוחז בטמא והטהור עולה עמו',
    },
    {
      id: 'tahor',
      label: 'אחיזה בעלה ובקלח',
      meaning: 'בירקות בודקים במקום שדרכו לטלטל את הירק',
      rule: 'נפסק ונפל בהרמה · אינו חיבור וטהור\u00A0✓',
    },
  ],
  bartenuraGroups: [
    {
      id: 'm3-1-handles',
      category: 'mashkeh',
      heading: 'א׳. ידות האוכלים — חיבור באב הטומאה וחיבור בטבול יום',
      entries: canonical.bartenuraEntries.slice(0, 3),
      noFigure: true,
    },
    {
      id: 'm3-1-sliced',
      category: 'machloket',
      heading: 'ב׳. אוכל שנפרס ומעורה — ארבע שיטות התנאים והלכה כחכמים',
      entries: canonical.bartenuraEntries.slice(3, 9),
      noFigure: true,
    },
    {
      id: 'm3-1-leaves',
      category: 'tahor',
      heading: 'ג׳. שאר האוכלים ומיני הירקות — בדיקה בעלה ובקלח',
      entries: canonical.bartenuraEntries.slice(9, 11),
      noFigure: true,
    },
  ],
};
