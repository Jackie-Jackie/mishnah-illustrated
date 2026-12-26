import canonical from '../canonical/p1-m1.json' with { type: 'json' };

export const MISHNAH_P1_M1 = {
  id: '1-1',
  compactSheet1: true,
  tractate: 'מסכת ידיים',
  chapterNum: 'פרק א׳',
  mishnahNum: 'משנה א׳',
  title: 'שיעור מי רביעית לנטילת ידיים ודין תוספת על מים ראשונים ושניים',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשנה פותחת את מסכת ידיים בקביעת שיעור המים הדרוש לנטילה: כמות של רביעית הלוג (ביצה ומחצה) מספיקה לאדם אחד ואף לשניים הנוטלים בזה אחר זה, מחצית לוג לשלושה או לארבעה, ולוג שלם לחמישה, לעשרה ואף למאה. רבי יוסי מצריך שיישאר לאחרון רביעית שלימה בכלי, ופוסק הברטנורא שאין הלכה כרבי יוסי. בסוף המשנה מבואר שאם מים שניים לא הגיעו עד הפרק מותר להוסיף עליהם, אך על מים ראשונים אין מוסיפים אלא מנגבים וחוזרים ונוטלים בבת אחת.',
  categories: [
    {
      id: 'reviit',
      label: 'שיעור מים לרבים',
      meaning: 'רביעית לשניים, חצי לוג עד ארבעה, לוג למאה',
      rule: 'רביעית תחילה\u00A0✓ · שיירי טהרה\u00A0✓',
    },
    {
      id: 'tahor',
      label: 'מוסיפין על השניים',
      meaning: 'שפיכה שנייה שלא הגיעה לפרק',
      rule: 'משלים ומטהר\u00A0✓ · בלא ניגוב\u00A0✓',
    },
    {
      id: 'tamei',
      label: 'אין מוסיפין על הראשונים',
      meaning: 'שפיכה ראשונה שלא כיסתה עד הפרק',
      rule: 'אין תוספת מועילה\u00A0✕ · מנגב ונוטל שוב\u00A0✓',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'כלי מידה ונטילה: קנקן חרס (משמאל למעלה) וכוס אבן לשיעור רביעית (מימין למעלה)',
    image: './illustrations/ch1-vessels.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'reviit',
        text: 'מי רביעית לנטילה בכלי',
        target: { x: 410, y: 310 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'tahor',
        text: 'שיירי טהרה לאחד ושניים',
        target: { x: 590, y: 355 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'machloket',
        text: 'חצי לוג ולוג לרבים',
        target: { x: 580, y: 525 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  plateCue: 'ch1-vessels',
  bartenuraPages: [
    [
      {
        id: 'm1-1-reviit',
        category: 'reviit',
        heading: 'שיעור מי רביעית לאחד ואף לשניים',
        entries: canonical.bartenuraEntries.slice(0, 2),
        noFigure: true,
      },
      {
        id: 'm1-1-half-log',
        category: 'tahor',
        heading: 'מחצית לוג לשלושה או לארבעה',
        entries: canonical.bartenuraEntries.slice(2, 3),
        noFigure: true,
      },
    ],
    [
      {
        id: 'm1-1-ryosi',
        category: 'machloket',
        heading: 'שיטת רבי יוסי בשיעור האחרון ופסק ההלכה',
        entries: canonical.bartenuraEntries.slice(3, 4),
        noFigure: true,
      },
      {
        id: 'm1-1-shniyim',
        category: 'tamei',
        heading: 'מוסיפין על השניים ואין מוסיפין על הראשונים',
        entries: canonical.bartenuraEntries.slice(4, 5),
        noFigure: true,
      },
    ],
  ],
};
