import canonical from '../canonical/p5-m9.json' with { type: 'json' };

export const MISHNAH_P5_M9 = {
  id: '5-9',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ה׳',
  mishnahNum: 'משנה ט׳',
  title: 'דין הניצוק: אינו חיבור לטומאה, חוץ מדבש הזיפין והצפחת',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch5-nitzok-fleece',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשנה קובעת את אחד הכללים המפורסמים ביותר בסדר טהרות: ״כל הניצוק טהור״ — המערה משקה מכלי עליון טהור אל כלי תחתון טמא, קילוח הנוזל היורד (ה״ניצוק״) אינו נחשב חיבור להעלות טומאה מן התחתון לעליון. יוצאים מן הכלל שני משקים סמיכים ונמשכים במיוחד — ״דבש הזיפין״ ו״הצפחת״ (בלילת קמח ודבש רכה) — שבעת הפסקת הקילוח העמוד הנמתח שלהם ״סולד לאחוריו״ ונמשך חזרה אל הכלי העליון ומטמאו. בית שמאי מוסיפים לכך גם מקפה סמיכה של גריסין ופולין, ובית הלל (כהלכה) מצמצמים זאת לדבש הזיפין ולצפחת בלבד.',
  categories: [
    {
      id: 'lo-ki-yutan',
      label: 'כל הניצוק (משקים רגילים)',
      meaning: 'המערה מכלי טהור לטמא — הקילוח אינו חיבור לטומאה',
      rule: 'הכלי העליון טהור\u00A0✓',
    },
    {
      id: 'mashkeh',
      label: 'דבש הזיפין והצפחת',
      meaning: 'סמיכים וסולדים לאחוריהם אל הכלי העליון כשהקילוח נפסק',
      rule: 'חיבור ומטמא את העליון',
    },
    {
      id: 'safek',
      label: 'מקפה של גריסין ופול',
      meaning: 'תבשיל קפוי: בית שמאי מחמירים ובית הלל (הלכה) מטהרים',
      rule: 'מחלוקת בית שמאי ובית הלל',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'עירוי (ניצוק) מכד עליון אל אגן תחתון: קילוח רגיל אינו חיבור לטומאה, חוץ ממשקה סולד',
    image: './illustrations/ch5-nitzok-fleece.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'קילוח הניצוק אינו חיבור',
        target: { x: 445, y: 365 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'lo-ki-yutan',
        text: 'הכד העליון נותר טהור',
        target: { x: 545, y: 260 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'mashkeh',
        text: 'האגן התחתון הטמא',
        target: { x: 415, y: 475 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm5-9-nitzok',
      category: 'mashkeh',
      heading: 'כלל הניצוק, דבש הזיפין והצפחת',
      entries: canonical.bartenuraEntries.slice(0, 3),
      noFigure: true,
    },
    {
      id: 'm5-9-mikpa',
      category: 'safek',
      heading: 'מקפה של גריסין ופולין וביאור ״סולדת לאחוריה״',
      entries: canonical.bartenuraEntries.slice(3),
      noFigure: true,
    },
  ],
};
