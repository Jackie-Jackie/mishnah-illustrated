import canonical from '../canonical/p3-m1.json' with { type: 'json' };

export const MISHNAH_P3_M1 = {
  id: '3-1',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ג׳',
  mishnahNum: 'משנה א׳',
  title: 'שק מלא פירות על שפת הנהר, הבור או מעלות המערה',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch3-wet-sack',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'פרק ג׳ חוזר לעיקר דיני ההכשר ב״בכי יותן״ ועוסק בפירות השואבים לחות דרך כלי או מן הסביבה. המניח שק מלא פירות על שפת הנהר, על פי הבור או על מדרגות מערת מים, והפירות שאבו מן הלחות — כל הפירות ששאבו הוכשרו בכי יותן, מפני שנוח לבעלים שהפירות יתפחו ויראו מלאים ויפים. רבי יהודה מצמצם זאת רק לפירות המונחים ממש כנגד המים ומטהר את השאר, אך הרע״ב פוסק שאין הלכה כרבי יהודה.',
  categories: [
    {
      id: 'ki-yutan',
      label: 'כל הפירות ששאבו (הלכה)',
      meaning: 'ניחא לבעלים בשאיבת הלחות שגורמת לפירות להיראות גסים ונפוחים',
      rule: 'כל ששאבו בכי יותן\u00A0✓',
    },
    {
      id: 'lo-ki-yutan',
      label: 'פירות שלא שאבו',
      meaning: 'פירות שבשק שלא הגיעה אליהם לחות מן המים',
      rule: 'אינם בכי יותן\u00A0✕',
    },
    {
      id: 'safek',
      label: 'דעת רבי יהודה',
      meaning: 'רק מה שכנגד המים בכי יותן (אין הלכה כמותו)',
      rule: 'ושאינו כנגד המים טהור לדעתו',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'שק מלא פירות על שפת המים: הלחות העולה בשק מכשירה את כל הפירות ששאבו ממנה',
    image: './illustrations/ch3-wet-sack.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'חיטים יבשות בראש השק',
        target: { x: 525, y: 275 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'safek',
        text: 'בד השק שמעל המים',
        target: { x: 605, y: 405 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'ki-yutan',
        text: 'חלחול המים — בכי יותן',
        target: { x: 455, y: 515 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm3-1-bartenura',
      category: 'ki-yutan',
      heading: 'שאיבת לחות דרך השק ומחלוקת תנא קמא ורבי יהודה',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
