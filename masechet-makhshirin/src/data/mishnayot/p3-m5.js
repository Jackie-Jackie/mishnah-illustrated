import canonical from '../canonical/p3-m5.json' with { type: 'json' };

export const MISHNAH_P3_M5 = {
  id: '3-5',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ג׳',
  mishnahNum: 'משנה ה׳',
  title: 'המטנן בטיט נגוב, ריבוץ הגורן, עשבים עם טל וחיטים לטחינה בגשם',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch3-wet-sack',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשנה מפרטת ארבעה מקרים של הרטבת חיטים: המטנן בטיט יבש (נגוב), אומר רבי שמעון שאם יש בו משקה טופח הרי זה בכי יותן ואם לאו אינו בכי יותן; המרבץ את גרנו אינו חושש שמא נתלחלחו החיטים שנתן בה; המלקט עשבים בשחר כשיש עליהם טל כדי ללחלח בהם חיטים אינו מכשיר אלא אם כן התכוון גם לטל שעליהם. ולבסוף, המוליך חיטים לטחינה וירדו עליהן גשמים — לדעת תנא קמא אם שמח (שהרי צריך ללתותן) הוכשרו; ולדעת רבי יהודה אין שמחת הלב מספיקה כי אי אפשר שלא לשמוח, אלא רק אם עמד ונתעכב במעשה.',
  categories: [
    {
      id: 'lo-ki-yutan',
      label: 'טיט נגוב, גורן ועשבים',
      meaning: 'בלא משקה טופח או בלא כוונה אל הטל שעל העשבים',
      rule: 'אינן בכי יותן\u00A0✕',
    },
    {
      id: 'ki-yutan',
      label: 'כוונה לטל או שמחה בגשם',
      meaning: 'התכוון לטל, או שמח בגשם שירד על חיטי הטחינה (תנא קמא)',
      rule: 'הרי זה בכי יותן\u00A0✓',
    },
    {
      id: 'safek',
      label: 'שיטת רבי יהודה במוליך חיטין',
      meaning: 'אי אפשר שלא לשמוח, ולכן נדרש מעשה עיכוב (״אלא אם עמד״)',
      rule: 'מחלוקת בגילוי מחשבה במעשה',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'שק חיטים ולחות קרקע: הכשר תלוי במשקה טופח, בכוונה אל הטל, או בשמחה בירידת הגשם',
    image: './illustrations/ch3-wet-sack.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'ki-yutan',
        text: 'חיטים לטחון בגשם — שמח',
        target: { x: 525, y: 275 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'lo-ki-yutan',
        text: 'טיט נגוב וריבוץ הגורן',
        target: { x: 605, y: 405 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'safek',
        text: 'שמחת הלב מול מעשה עמידה',
        target: { x: 455, y: 515 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm3-5-tit',
      category: 'lo-ki-yutan',
      heading: 'טיט נגוב, ריבוץ הגורן וליקוט עשבים עם טל',
      entries: canonical.bartenuraEntries.slice(0, 5),
      noFigure: true,
    },
    {
      id: 'm3-5-geshem',
      category: 'safek',
      heading: 'המוליך חיטין לטחון וירדו גשמים: שמחה מול עמידה',
      entries: canonical.bartenuraEntries.slice(5),
      noFigure: true,
    },
  ],
};
