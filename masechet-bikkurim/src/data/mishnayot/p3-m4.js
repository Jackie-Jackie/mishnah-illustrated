import canonical from '../canonical/p3-m4.json' with { type: 'json' };

export const MISHNAH_P3_M4 = {
  id: '3-4',
  tractate: 'מסכת ביכורים',
  chapterNum: 'פרק ג׳',
  mishnahNum: 'משנה ד׳',
  title: 'העלייה להר הבית, אגריפס המלך ושירת הלוויים',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  singlePage: true,
  compactSheet1: true,
  overviewPlate: {
    badge: 'איור למשנה',
    layout: 'top-bottom',
    caption: 'שלוש תחנות העלייה למקדש: סיום החליל בשער הר הבית, נשיאת הסל על כתף אגריפס המלך, ושירת הלוויים בעזרה',
    image: './illustrations/p3-m4-agrippa-ascent.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'mikdash',
        text: '1. עד הר הבית: החליל מכה לפניהם',
        fontSize: 17,
        width: 295,
        height: 38,
        target: { x: 888, y: 565 },
        pos: { x: 815, y: 694 },
      },
      {
        category: 'mevi-kore',
        text: '2. מהר הבית: אגריפס נושא הסל',
        fontSize: 17,
        width: 295,
        height: 38,
        target: { x: 545, y: 568 },
        pos: { x: 455, y: 694 },
      },
      {
        category: 'mevi-lo-kore',
        text: '3. בעזרה: הלוויים שרים ״ארוממך ה׳״',
        fontSize: 17,
        width: 325,
        height: 38,
        target: { x: 325, y: 328 },
        pos: { x: 525, y: 68 },
      },
    ],
  },
  gentleIntro:
    'המשנה מתארת את שלושת מעגלי הקדושה בכניסה למקדש: החליל מלווה את השיירה עד שער הר הבית ושם נפסק; מן הכניסה להר הבית ואילך חייב כל אדם (ואפילו אגריפס המלך) לשאת את הסל בעצמו על כתפו עד פתח העזרה; ובהגיעו לעזרה פותחים הלוויים בשיר ״ארוממך ה׳ כי דליתני״.',
  bartenuraGroups: [
    {
      id: 'p3-m4-g1',
      category: 'mikdash',
      heading: 'פירוש הרע״ב: החליל וחובת נשיאת הסל מידו ליד כהן',
      noFigure: true,
      entries: canonical.bartenuraEntries.slice(0, 2),
    },
  ],
  marginNote: {
    title: 'דיוקי מפרשים (תוספתא, ר״ש, רמב״ם וקהתי)',
    items: [
      {
        authority: 'נשיאת הסל בדרך מול הר הבית:',
        text: 'בתוספתא (פ״ב ה״י, קהתי) מבואר שכל הדרך רשאי למסור הסל לעבדו או לקרובו, ומשהגיע להר הבית אפילו המלך (אגריפס השני) נוטלו בעצמו מ״ולקח הכהן הטנא מידך״.',
      },
      {
        authority: 'זמן שירת הלוויים (ר״ש בשם הירושלמי):',
        text: 'ר״ש מביא מהירושלמי (רב הונא) ששירת הלוויים באה אחר קבלת הטנא ביד הכהן (במשנה ו׳). הלוויים פתחו מ״ארוממך ה׳״ בלא כותרת המזמור (משנת א״י).',
      },
    ],
  },
};
