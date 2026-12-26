import canonical from '../canonical/p2-m8.json' with { type: 'json' };

export const MISHNAH_P2_M8 = {
  id: '2-8',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ב׳',
  mishnahNum: 'משנה ח׳',
  title: 'מציאה ופת שנמצאו בעיר מעורבת',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch2-roof-market',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשנה ממשיכה בדיני עיר מעורבת לגבי מציאת חפץ ופת: המוצא מציאה (שאין בה סימן המוכיח על בעליה) פטור מלהכריז אם רוב העיר גויים, אך חייב להכריז אם רוב העיר ישראל או מחצה למחצה. במציאת פת אין מסתכלים על כלל תושבי העיר אלא על קבוצת היצרנים או הצרכנים: בסתם פת הולכים אחר רוב הנחתומין (האופים), בפת עיסה (פת נקייה) אחר רוב אוכלי פת עיסה, ורבי יהודה מוסיף שבפת קיבר (פת פשוטה ושאינה נקייה) הולכים אחר רוב אוכלי פת קיבר — הן לעניין פת נכרים והן (בפירוש נוסף ברע״ב) לעניין טהרה ומעשרות.',
  categories: [
    {
      id: 'lo-ki-yutan',
      label: 'מציאה בעיר מעורבת',
      meaning: 'רוב גויים: אינו מכריז · רוב ישראל או מחצה: חייב להכריז',
      rule: 'הולכים אחר רוב תושבי העיר',
    },
    {
      id: 'mashkeh',
      label: 'פת סתם ופת עיסה',
      meaning: 'פת סתם לפי רוב הנחתומין; פת נקייה לפי רוב אוכליה',
      rule: 'כשרות וטהרה לפי הרוב\u00A0✓',
    },
    {
      id: 'safek',
      label: 'פת קיבר (רבי יהודה)',
      meaning: 'פת פשוטה נידונת לפי רוב אוכלי פת קיבר',
      rule: 'פת נכרים או חברים ועמי הארץ',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'שוק ותבואת העיר המעורבת: מציאה לפי רוב התושבים, ופת לפי רוב הנחתומין או אוכליה',
    image: './illustrations/ch2-roof-market.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'בתי העיר — הכרזת מציאה',
        target: { x: 525, y: 250 },
        pos: { x: 500, y: 95 },
      },
      {
        category: 'mashkeh',
        text: 'דגנים — רוב הנחתומין',
        target: { x: 475, y: 415 },
        pos: { x: 245, y: 668 },
      },
      {
        category: 'safek',
        text: 'פת עיסה ופת קיבר',
        target: { x: 565, y: 515 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm2-8-bartenura',
      category: 'safek',
      heading: 'דין הפת הנמצאת בעיר: פת נכרים, פת עיסה ופת קיבר',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
