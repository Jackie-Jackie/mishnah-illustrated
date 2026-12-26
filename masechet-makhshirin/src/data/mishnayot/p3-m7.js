import canonical from '../canonical/p3-m7.json' with { type: 'json' };

export const MISHNAH_P3_M7 = {
  id: '3-7',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ג׳',
  mishnahNum: 'משנה ז׳',
  title: 'שקי החמרים שנפלו לנהר, ורגליים מלאות טיט שעברו במים',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch3-wet-sack',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המחלוקת בין תנא קמא לרבי יהודה נמשכת בעוד שתי דוגמאות של מעבר בנהר: חמרים ששקיהם נפלו למים, או אדם שרגליו או רגלי בהמתו מלאות טיט ועבר בנהר. לדעת תנא קמא (וכך ההלכה) די בכך ששמחו בהרטבה כדי שהמים יהיו בכי יותן; ואילו לדעת רבי יהודה (שאין הלכה כמותו) רק מעשה מובהק מכשיר — הפיכת השקים לצד השני, או עמידה בנהר כדי להדיח את הרגליים. בסיום מדגישה המשנה כי באדם טמא ובבהמה טמאה, המים העולים ברגליהם מכשירים לעולם בין הדיח ובין לא הדיח.',
  categories: [
    {
      id: 'ki-yutan',
      label: 'שמחה בנפילה או הדחה (הלכה)',
      meaning: 'לתנא קמא די בשמחת הלב על שריית השקים או ניקוי הטיט',
      rule: 'הרי זה בכי יותן\u00A0✓',
    },
    {
      id: 'safek',
      label: 'תנאי המעשה של רבי יהודה',
      meaning: 'הפיכת השקים או עמידה והדחה (אין הלכה כרבי יהודה)',
      rule: 'דורש מעשה המגלה את הרצון',
    },
    {
      id: 'mashkeh',
      label: 'אדם או בהמה טמאה',
      meaning: 'המים העולים ברגליהם נטמאים ומכשירים בכל מקרה',
      rule: 'לעולם טמא',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'שקי החמרים שנפלו למים במעבר הנהר: לתנא קמא די בשמחה, ולרבי יהודה רק אם הפכו השקים',
    image: './illustrations/ch3-wet-sack.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'ki-yutan',
        text: 'שקי הפירות של החמרים',
        target: { x: 525, y: 275 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'safek',
        text: 'רבי יהודה: אם הפך השק',
        target: { x: 605, y: 405 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'mashkeh',
        text: 'מי הנהר ושטיפת הטיט',
        target: { x: 430, y: 565 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm3-7-bartenura',
      category: 'safek',
      heading: 'הפיכת השקים, עמידה והדחה ודין אדם ובהמה טמאה',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
