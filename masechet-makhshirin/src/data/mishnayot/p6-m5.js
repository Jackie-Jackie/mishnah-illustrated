import canonical from '../canonical/p6-m5.json' with { type: 'json' };

export const MISHNAH_P6_M5 = {
  id: '6-5',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ו׳',
  mishnahNum: 'משנה ה׳',
  title: 'תולדות המים, הדם, החלב והשמן, ודין דם השרץ',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch6-seven-liquids',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'לאחר מניין שבעת המשקים העיקריים, המשנה מפרטת את תולדותיהם שדינן כמותם: תולדות המים הן דמעות העין, ליחת האוזן והחוטם, רוק הפה, ומי רגליים (בין גדולים ובין קטנים) — לדעתו ושלא לדעתו. תולדות הדם הן דם שחיטת בהמה, חיה ועופות טהורים, ודם הקזה שייעד לשתייה. מי החלב (הנפרשים מן הגבינה) דינם כחלב; והמוחל (המים השחורים היוצאים מן הזיתים) דינו כשמן — לדעת רבי שמעון רק מפני שמעורבים בו שיירי שמן, ולדעת רבי מאיר (וכך פוסק הרע״ב להלכה) אפילו אין עמו שמן. בסיום מציבה המשנה חריג יחיד במינו: דם השרץ מטמא כבשרו ואינו מכשיר, ואין עוד כיוצא בו.',
  categories: [
    {
      id: 'mashkeh',
      label: 'תולדות מים, דם וחלב',
      meaning: 'דמעות, רוק, מי רגליים, דם שחיטה בטהורים, דם הקזה לשתייה ומי חלב',
      rule: 'מכשירים כתולדות המשקים\u00A0✓',
    },
    {
      id: 'ki-yutan',
      label: 'המוחל (מי זיתים) כשמן',
      meaning: 'רבי שמעון: מפני שיירי השמן · רבי מאיר (הלכה): מוחל עצמו משקה',
      rule: 'מכשיר ומטמא כשמן',
    },
    {
      id: 'lo-ki-yutan',
      label: 'דם השרץ (יחיד במינו)',
      meaning: 'מצטרף עם בשרו לכעדשה לטמא, אך אינו נחשב משקה להכשר',
      rule: 'מטמא ואינו מכשיר\u00A0✕',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'תולדות שבעת המשקין: תולדות מים ודם, מי חלב כחלב, ומוחל הזיתים כשמן (כרבי מאיר)',
    image: './illustrations/ch6-seven-liquids.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'ki-yutan',
        text: 'מים ותולדות המים',
        target: { x: 395, y: 315 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'mashkeh',
        text: 'שמן ומוחל הזיתים (הלכה)',
        target: { x: 475, y: 405 },
        pos: { x: 500, y: 668 },
      },
      {
        category: 'mashkeh',
        text: 'מי החלב — כחלב להכשר',
        target: { x: 610, y: 440 },
        pos: { x: 755, y: 95 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm6-5-toldot',
      category: 'mashkeh',
      heading: 'תולדות המים, דם ההקזה לשתייה ומי החלב',
      entries: canonical.bartenuraEntries.slice(0, 4),
      noFigure: true,
    },
    {
      id: 'm6-5-mochal',
      category: 'ki-yutan',
      heading: 'המוחל (מחלוקת רבי שמעון ורבי מאיר) ודין דם השרץ',
      entries: canonical.bartenuraEntries.slice(4),
      noFigure: true,
    },
  ],
};
