import canonical from '../canonical/p5-m11.json' with { type: 'json' };

export const MISHNAH_P5_M11 = {
  id: '5-11',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ה׳',
  mishnahNum: 'משנה י״א',
  title: 'המגיסה בקדרה רותחת, והשוקל ענבים בכף מאזניים',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch5-nitzok-fleece',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'בסיום פרק ה׳ שני דינים חשובים במשקים והבלים. ראשית, אשה הבוחשת (״מגיסה״) בכף בתבשיל רותח שבקדרה: אם ידיה טהורות והקדרה טמאה והזיעו ידיה מהבל הקדרה — ידיה טמאות; ואם ידיה טמאות והקדרה טהורה והזיעו ידיה — הקדרה טמאה משום שההבל מחבר בין הזיעה שבידיה למשקין שבקדרה (ורבי יוסי מקל ומצריך שיינטפו טיפות ממש לתוך הקדרה, ואין הלכה כמותו). שנית, השוקל ענבים בכף מאזניים והזיעו מעט מיץ — היין שבכף טהור ואינו נחשב משקה כלל (אף לא ליין נסך) עד שיערהו לרצון לתוך כלי, בדומה לסלי זיתים וענבים המנטפים מאליהם.',
  categories: [
    {
      id: 'ki-yutan',
      label: 'מגיסה בקדרה והזיעו ידיה',
      meaning: 'ההבל מחבר את טומאת הקדרה לידיה או מידיה לקדרה',
      rule: 'ידיה או הקדרה טמאות',
    },
    {
      id: 'safek',
      label: 'דעת רבי יוסי בנטיפה',
      meaning: 'מצריך שיינטפו טיפות זיעה מידיה לקדרה (אין הלכה כמותו)',
      rule: 'הלכה כתנא קמא שדי בהזעה',
    },
    {
      id: 'lo-ki-yutan',
      label: 'יין בכף המאזניים',
      meaning: 'אינו נחשב משקה להכשר, לטומאה או ליין נסך עד שיערה לכלי',
      rule: 'היין שבכף טהור\u00A0✓',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'הבל הקדרה ועירוי משקין לכלי: הזעת ההבל מחברת לטומאה, ויין שבכף מאזניים טהור עד שיערה',
    image: './illustrations/ch5-nitzok-fleece.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'ki-yutan',
        text: 'הבל המחבר ידיים לקדרה',
        target: { x: 445, y: 365 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'lo-ki-yutan',
        text: 'עד שיערה — היין טהור',
        target: { x: 545, y: 260 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'mashkeh',
        text: 'קדרה רותחת של תבשיל',
        target: { x: 415, y: 475 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm5-11-kdera',
      category: 'ki-yutan',
      heading: 'המגיסה בקדרה: זיעת ההבל ומחלוקת תנא קמא ורבי יוסי',
      entries: canonical.bartenuraEntries.slice(0, 4),
      noFigure: true,
    },
    {
      id: 'm5-11-anavim',
      category: 'lo-ki-yutan',
      heading: 'יין היוצא מענבים בכף המאזניים',
      entries: canonical.bartenuraEntries.slice(4),
      noFigure: true,
    },
  ],
};
