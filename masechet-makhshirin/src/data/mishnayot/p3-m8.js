import canonical from '../canonical/p3-m8.json' with { type: 'json' };

export const MISHNAH_P3_M8 = {
  id: '3-8',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ג׳',
  mishnahNum: 'משנה ח׳',
  title: 'הורדת גלגלים למים, הורדת בהמה לשתות, ומחשבת חרש שוטה וקטן',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch3-wet-sack',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשנה החותמת את פרק ג׳ עוסקת בהכשר המים הנתלים בכלים ובבהמה שהוכנסו למים: המוריד גלגלי עגלה וכלי בקר מעץ למים בימי רוח הקדים החמה כדי שהעץ יתפח וסדקיו יתהדקו (״שיחוצו״), המים העולים עליהם בכי יותן. המוריד בהמה לשתות — המים שעל פיה בכי יותן, אך המים שעל רגליה אינם בכי יותן אלא אם כן חשב שיידוחו רגליה, או בשעת היחף והדיש שתמיד נוח לו בצינון ובניקיון רגליה. ולבסוף נקבע כלל חשוב: חרש, שוטה וקטן יש להם מעשה ואין להם מחשבה, ולכן מחשבתם להדחת הרגליים אינה מכשירה.',
  categories: [
    {
      id: 'ki-yutan',
      label: 'גלגלים בקדים, פי הבהמה, יחף ודיש',
      meaning: 'המים מועילים להידוק העץ, לשתייה או לצינון וניקיון רגלי הבהמה',
      rule: 'הרי זה בכי יותן\u00A0✓',
    },
    {
      id: 'lo-ki-yutan',
      label: 'רגלי הבהמה בלא מחשבה',
      meaning: 'ירדה לשתות בלבד ולא התכוון להדחת הרגליים',
      rule: 'אינן בכי יותן\u00A0✕',
    },
    {
      id: 'safek',
      label: 'חרש, שוטה וקטן',
      meaning: 'אף אם חשבו שיידוחו רגלי הבהמה — אין למחשבתם תוקף הלכתי',
      rule: 'יש להם מעשה ואין להם מחשבה\u00A0✕',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'שריית עץ והשקיית בהמה במים: כוונה מפורשת או שעת היחף והדיש מכשירים, ולא מחשבת קטן',
    image: './illustrations/ch3-wet-sack.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'ki-yutan',
        text: 'שריית כלים להידוק סדקים',
        target: { x: 525, y: 275 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'safek',
        text: 'קטן — אין לו מחשבה',
        target: { x: 605, y: 405 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'lo-ki-yutan',
        text: 'רגלי הבהמה בלא כוונה',
        target: { x: 430, y: 565 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm3-8-galgalim',
      category: 'ki-yutan',
      heading: 'גלגלים וכלי בקר בשעת רוח הקדים',
      entries: canonical.bartenuraEntries.slice(0, 3),
      noFigure: true,
    },
    {
      id: 'm3-8-yachaf',
      category: 'safek',
      heading: 'הורדת בהמה בשעת היחף והדיש',
      entries: canonical.bartenuraEntries.slice(3),
      noFigure: true,
    },
  ],
};
