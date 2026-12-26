import canonical from '../canonical/p2-m8.json' with { type: 'json' };

export const MISHNAH_P2_M8 = {
  id: '2-8',
  compactSheet1: true,
  tractate: 'מסכת טבול יום',
  chapterNum: 'פרק ב׳',
  mishnahNum: 'משנה ח׳',
  title: 'ביעבוע שבחבית שניקב מבפנים ומבחוץ — אב הטומאה ואוהל המת',
  plateCue: 'ch2-amphora-stew',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'חבית חרס (משמאל) וחתך דופן כלי מלא (מימין) — מיקום שני נקבי הביעבוע לעניין אב הטומאה ואוהל המת',
    image: './illustrations/ch2-amphora-stew.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'mashkeh',
        text: 'ביעבוע בדופן חבית החרס',
        target: { x: 395, y: 340 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'tahor',
        text: 'פנימי למעלה — טהור במגע',
        target: { x: 575, y: 380 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'pasul',
        text: 'באוהל המת — תמיד טמא',
        target: { x: 580, y: 470 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'סיום פרק ב׳ בוחן ביעבוע (בועית חלולה בעלת שתי דפנות בדופן חבית חרס מהכבשן) שניקב בדופן הפנימית ובחיצונית והמשקה מבצבץ דרכו. כאשר הנקבים מכוונים זה כנגד זה, או כשהפנימי למטה והחיצון למעלה, המשקה שבתוך החבית מחובר לנקב החיצון — ונטמא הן במגע אב הטומאה בנקב והן באוהל המת (אף שהחבית מוקפת צמיד פתיל בפיה). אך כשהפנימי למעלה והחיצון למטה, אף שבאוהל המת החבית טמאה, במגע אב הטומאה היא טהורה כדין ניצוק וקטפרס.',
  categories: [
    {
      id: 'pasul',
      label: 'נקבים מכוונים או פנימי למטה',
      meaning: 'המשקה עומד בגובה אחיד או עולה כנגד החיצון',
      rule: 'טמא באב הטומאה וטמא באוהל המת',
    },
    {
      id: 'tahor',
      label: 'פנימי למעלה וחיצון למטה (מגע)',
      meaning: 'המשקה יורד במדרון כניצוק וקטפרס',
      rule: 'טהור באב הטומאה\u00A0✓ · אינו חיבור למגע',
    },
    {
      id: 'mashkeh',
      label: 'דין אוהל המת בכל שלושת המצבים',
      meaning: 'חלל הנקבים פתוח ואינו מוקף צמיד פתיל',
      rule: 'טמא באוהל המת תמיד · הטומאה נכנסת לחבית',
    },
  ],
  bartenuraGroups: [
    {
      id: 'm2-8-bubble',
      category: 'mashkeh',
      heading: 'פירוש רבי עובדיה מברטנורא — מבנה הביעבוע, מיקום הנקבים ודין ניצוק וקטפרס',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
