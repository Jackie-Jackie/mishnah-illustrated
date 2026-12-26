import canonical from '../canonical/p6-m2.json' with { type: 'json' };

export const MISHNAH_P6_M2 = {
  id: '6-2',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ו׳',
  mishnahNum: 'משנה ב׳',
  title: 'אגודות, קציעות ושום בגג; אגודות, קמחים וגריסי חיטה בשווקים',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch6-rooftop-trays',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המעלה אגודות ירק, כיכרות תאנים דרוסות (״קציעות״) או שום לגג כדי שלא יתייבשו ויישארו לחים (״שימתינו״) וירד עליהם טל — אינם בכי יותן. מכאן עוברת המשנה לחזקות הטומאה במצרכי השוק: כל אגודות הירק הנמכרות בשווקים טמאות מפני שהמוכרים מזלפים עליהן מים וידיים ממשמשות בהן (רבי יהודה מטהר בירקות לחים, ורבי מאיר מטמאם מחמת משקה הפה שמסירים בו אבק, והלכה כתנא קמא שכולם טמאים). וכן הקמחים והסלתות שבשווקים טמאים (כי לותתים את החיטים לפני הטחינה), ואילו חיטה כתושה לחצאים (חילקה), שלישים (טרגיס) או רבעים (טיסני) טמאה בכל מקום משום שהכול מזלפים עליה מים.',
  categories: [
    {
      id: 'lo-ki-yutan',
      label: 'אגודות, קציעות ושום בגג',
      meaning: 'הועלו לגג כדי לשמור על לחותם, בלא כוונה לטל',
      rule: 'אינן בכי יותן\u00A0✕',
    },
    {
      id: 'ki-yutan',
      label: 'ירקות, קמחים וסלתות בשווקים',
      meaning: 'חזקה שהוכשרו במים ונמשמשו בידיים טמאות (הלכה כתנא קמא)',
      rule: 'בחזקת טמאים בשווקים',
    },
    {
      id: 'ki-yutan',
      label: 'חילקה, טרגיס וטיסני',
      meaning: 'חיטה כתושה לשניים, לשלושה או לארבעה — הכול מזלפים עליה מים',
      rule: 'טמאים בכל מקום',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'קציעות תאנים, אגודות ושום בגג כדי שימתינו: טל היורד עליהם אינו בכי יותן',
    image: './illustrations/ch6-rooftop-trays.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'קציעות בגג — להמתנה',
        target: { x: 430, y: 425 },
        pos: { x: 245, y: 668 },
      },
      {
        category: 'lo-ki-yutan',
        text: 'שום טלול בגג — להמתנה',
        target: { x: 565, y: 425 },
        pos: { x: 755, y: 668 },
      },
      {
        category: 'ki-yutan',
        text: 'אגודות וקמחי השוק טמאים',
        target: { x: 615, y: 270 },
        pos: { x: 500, y: 95 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm6-2-gag',
      category: 'lo-ki-yutan',
      heading: 'אגודות, קציעות ושום המועלים לגג',
      entries: canonical.bartenuraEntries.slice(0, 4),
      noFigure: true,
    },
    {
      id: 'm6-2-shuk',
      category: 'ki-yutan',
      heading: 'חזקת אגודות השוק, קמחים, וחילקה טרגיס וטיסני',
      entries: canonical.bartenuraEntries.slice(4),
      noFigure: true,
    },
  ],
};
