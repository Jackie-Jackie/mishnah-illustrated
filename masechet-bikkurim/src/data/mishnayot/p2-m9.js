import canonical from '../canonical/p2-m9.json' with { type: 'json' };

export const MISHNAH_P2_M9 = {
  id: '2-9',
  tractate: 'מסכת ביכורים',
  chapterNum: 'פרק ב׳',
  mishnahNum: 'משנה ט׳',
  title: 'הכוי: כיצד שווה לחיה',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  singlePage: true,
  compactSheet1: true,
  forceDense: 'dense',
  gentleIntro:
    'המשנה פותחת בפירוט ארבע דרכי הכוי ומונה תחילה באלו דינים מחמירים בו כחיה מחמת הספק: כיסוי הדם בחול (בלי ברכה), טומאת חלב נבלה בספק, ופסולו לפדיון פטר חמור. אגב כיסוי הדם נוספו דיני שחיטה וכיסוי ביום טוב.',
  visualBlock: {
    type: 'table',
    compact: true,
    dense: true,
    badge: 'טבלה השוואתית',
    title: 'ארבעת דיני הכוי השווה לחיה (מול חיה ובהמה ודאיות)',
    columns: ['הדין במשנה', 'חיה טהורה', 'בהמה טהורה', 'כוי (ספק חיה ספק בהמה)'],
    rows: [
      {
        category: 'mevi-kore',
        cells: [
          'כיסוי הדם בחול',
          'חייב בכיסוי ובברכה',
          'פטור מכיסוי',
          {
            text: 'חייב בכיסוי, בלי ברכה',
            sub: 'לחומרא שמא חיה הוא, ואינו מברך מספק (רע״ב, יכין וקהתי)',
            category: 'mevi-kore',
            strong: true,
          },
        ],
      },
      {
        category: 'mikdash',
        cells: [
          {
            text: 'שחיטה וכיסוי ביום טוב',
            sub: 'תוספת אגב מחמת הספק',
          },
          'מותר לשחוט ולכסות באפר מוכן',
          'מותר לשחוט (אין כיסוי)',
          {
            text: 'אין שוחטים, ואם שחטו אין מכסים',
            sub: 'אפר כירה מוכן לוודאי ולא לספק, וחשש שמא יתירו חלבו (ביצה ח ע״א)',
            category: 'mikdash',
            strong: true,
          },
        ],
      },
      {
        category: 'mevi-lo-kore',
        cells: [
          {
            text: 'טומאת חלב נבלה',
            sub: 'כשמת בלא שחיטה',
          },
          'טמא (חלב חיה טהורה מטמא כבשרה)',
          'טהור (״יעשה לכל מלאכה״)',
          {
            text: 'מטמא בספק',
            sub: 'שמא חיה ושמא בהמה, ואין כרת ודאי בביאת מקדש (רמב״ם)',
            category: 'mevi-lo-kore',
            strong: true,
          },
        ],
      },
      {
        category: 'lo-mevi',
        cells: [
          'פדיון פטר חמור',
          'אין פודים בו',
          'פודים בשה (שמות לד, כ)',
          {
            text: 'אין פודים בו',
            sub: 'ספק שה ספק צבי (רע״ב ורמב״ם), וקל וחומר שאינו קרב למזבח (תוי״ט)',
            category: 'lo-mevi',
            strong: true,
          },
        ],
      },
    ],
    footnote:
      'אפר כירה הוא אפר מתנור שהוסק מערב יום טוב. הלכות יום טוב נשנו כאן אגב כיסוי הדם שלא נטעה לדמותו לחיה ודאית (תוי״ט, יכין וקהתי). חלב חיה טהורה מותר באכילה ולכן מטמא כבשרה בנבלה (עוקצין ג, ט).',
  },
  bartenuraGroups: [
    {
      id: 'p2-m9-g1',
      category: 'mevi-kore',
      heading: 'א׳. כיסוי הדם בחול ושחיטה ביום טוב',
      noFigure: true,
      entries: canonical.bartenuraEntries.slice(0, 2),
    },
    {
      id: 'p2-m9-g2',
      category: 'mevi-lo-kore',
      heading: 'ב׳. טומאת חלב נבלה ופדיון פטר חמור',
      noFigure: true,
      entries: canonical.bartenuraEntries.slice(2, 4),
    },
  ],
};
