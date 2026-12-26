import canonical from '../canonical/p3-m4.json' with { type: 'json' };

export const MISHNAH_P3_M4 = {
  id: '3-4',
  compactSheet1: true,
  tractate: 'מסכת טבול יום',
  chapterNum: 'פרק ג׳',
  mishnahNum: 'משנה ד׳',
  title: 'עיסה שנידמעה או נתחמצה בשאור תרומה, ועיסה שנילושה במי פירות',
  plateCue: 'ch3-spiced-bread',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'פת ועיסה מתובלת (למעלה משמאל) וקערת משקה ותיבול (למטה מימין) — עיסה בשאור תרומה ולישה במי פירות',
    image: './illustrations/ch3-spiced-bread.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'tahor',
        text: 'עיסת חולין בשאור — טהורה',
        target: { x: 430, y: 315 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'mashkeh',
        text: 'נילושה במי פירות — מקומו',
        target: { x: 580, y: 425 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'שני דינים מרכזיים בעיסה: ראשית, עיסת חולין שנידמעה או נתחמצה בשאור של תרומה — אף שנאסרה לזרים, הולכים אחר העיסה שהיא חולין ואינה נפסלת בטבול יום (רבי יוסי ורבי שמעון חולקים ופוסלים). שנית, עיסת תרומה שהוכשרה קודם במשקה (כגון שלתת את החיטים במים) ונילושה במי פירות שאין בהם כוח הכשר — רבי אלעזר בן יהודה איש ברתותא אומר משום רבי יהושע שמי הפירות מחברים ופסל כולה, ורבי עקיבא (וכמותו ההלכה) אומר שרואים מי פירות כאינם ולא פסל אלא מקום מגעו.',
  categories: [
    {
      id: 'tahor',
      label: 'עיסה שנתחמצה בשאור תרומה',
      meaning: 'הולכים אחר עיקר העיסה שהיא חולין (תנא קמא)',
      rule: 'טהורה בטבול יום\u00A0✓ · רבי יוסי ורבי שמעון פוסלים',
    },
    {
      id: 'mashkeh',
      label: 'נילושה במי פירות (רבי עקיבא להלכה)',
      meaning: 'מי פירות אינם מכשירים ולכן נחשבים כאינם',
      rule: 'הלכה כרבי עקיבא\u00A0✓ · לא פסל אלא מקום מגעו',
    },
    {
      id: 'machloket',
      label: 'רבי אלעזר בן יהודה איש ברתותא',
      meaning: 'משום רבי יהושע: מי הפירות עושים העיסה חיבור',
      rule: 'אין הלכה כמותו\u00A0✕ · הלכה כרבי עקיבא\u00A0✓',
    },
  ],
  bartenuraGroups: [
    {
      id: 'm3-4-leaven',
      category: 'tahor',
      heading: 'א׳. עיסה שנידמעה או שנתחמצה בשאור של תרומה',
      entries: canonical.bartenuraEntries.slice(0, 1),
      noFigure: true,
    },
    {
      id: 'm3-4-juice',
      category: 'mashkeh',
      heading: 'ב׳. עיסה שהוכשרה במים ונילושה במי פירות — והכרעת ההלכה כרבי עקיבא',
      entries: canonical.bartenuraEntries.slice(1, 5),
      noFigure: true,
    },
  ],
};
