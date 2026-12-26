import canonical from '../canonical/p1-m2.json' with { type: 'json' };

export const MISHNAH_P1_M2 = {
  id: '1-2',
  tractate: 'מסכת ידיים',
  chapterNum: 'פרק א׳',
  mishnahNum: 'משנה ב׳',
  title: 'כלים כשרים לנטילת ידיים ופסול שברי כלים וחופניים',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'נטילת ידיים נעשית מכל כלי שלם, ואפילו כלי גללים, כלי אבנים וכלי אדמה שאינם מקבלים טומאה. לעומת זאת אין נוטלים משברי כלים (דפנות כלים ושולי המחץ), לא ממגופת החבית שאינה עשויה לשמש בכלי, ולא בחופני חברו. המשנה משווה דין זה לשלוש פעולות מי חטאת של פרה אדומה (מילוי, קידוש והזאה) שגם בהן חובה להשתמש בכלי שלם, ומסיימת שרק כלים שלמים מצילים בצמיד פתיל באוהל המת ומצילים אוכלים שבתוכם מאוויר כלי חרס שנטמא.',
  categories: [
    {
      id: 'tahor',
      label: 'כלים שלמים כשרים',
      meaning: 'כולל כלי גללים, אבנים וכלי אדמה',
      rule: 'כלי שלם לנטילה\u00A0✓ · אף שאינו מקבל טומאה\u00A0✓',
    },
    {
      id: 'tamei',
      label: 'שברי כלים וחופניים',
      meaning: 'דפנות, שולי מחץ, מגופה ומילוי חופניים',
      rule: 'פסולים לנטילת ידיים ולקידוש מי חטאת',
    },
    {
      id: 'reviit',
      label: 'דין כלי בהצלה מטומאה',
      meaning: 'צמיד פתיל באוהל המת ואוויר כלי חרס',
      rule: 'כלי שלם מציל\u00A0✓ · אין שברי כלים מצילים\u00A0✕',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'כלים כשרים לנטילה: קנקן חרס וכוס אבן שלמים לצד קליפת אגוז וקליפת רימון',
    image: './illustrations/ch1-vessels.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'tahor',
        text: 'כלי חרס שלם כשר לנטילה',
        target: { x: 410, y: 310 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'reviit',
        text: 'כלי אבנים כשר לנטילה',
        target: { x: 590, y: 355 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'tamei',
        text: 'שברי כלים ומגופה פסולים',
        target: { x: 405, y: 475 },
        pos: { x: 245, y: 668 },
      },
    ],
  },
  plateCue: 'ch1-vessels',
  bartenuraGroups: [
    {
      id: 'm1-2-vessels',
      category: 'tahor',
      heading: 'כלים כשרים לעומת שברי כלים ומגופה',
      entries: canonical.bartenuraEntries.slice(0, 4),
      noFigure: true,
    },
    {
      id: 'm1-2-chatat',
      category: 'reviit',
      heading: 'מילוי, קידוש והזאה במי חטאת בכלי',
      entries: canonical.bartenuraEntries.slice(4, 7),
      noFigure: true,
    },
    {
      id: 'm1-2-hatzala',
      category: 'tamei',
      heading: 'הצלה בצמיד פתיל ומיד כלי חרס',
      entries: canonical.bartenuraEntries.slice(7, 10),
      noFigure: true,
    },
  ],
};
