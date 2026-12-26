import canonical from '../canonical/p1-m6.json' with { type: 'json' };

export const MISHNAH_P1_M6 = {
  id: '1-6',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק א׳',
  mishnahNum: 'משנה ו׳',
  title: 'הנופח בעדשים, האוכל שומשמין, והטומן פירות במים מפני הגנבים',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch1-shaken-greens',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשנה החותמת את פרק א׳ מציגה ארבעה מעשים שבהם נוגע משקה בפירות אגב מטרה אחרת. בנשיפה על עדשים כדי לבדוק את טיבן (שבעקבותיה יוצא רוק מן הפה) ובאכילת שומשמין על ידי הרטבת האצבע ברוק, נחלקו רבי שמעון וחכמים, והלכה כחכמים שהכול בכי יותן. לעומת זאת, בטומן פירות במים מפני גנבים (כמעשה אנשי ירושלים שטמנו דבלתם מפני הסיקרין) ובמשיט פירות בזרם הנהר להביאם עמו, מוסכם שאין לו חפץ בהרטבתם ולכן אינם בכי יותן.',
  categories: [
    {
      id: 'ki-yutan',
      label: 'עדשים ושומשמין (חכמים)',
      meaning: 'הרוק יצא מתוך נשיפה או הרטבת אצבע מכוונת (הלכה כחכמים)',
      rule: 'הרי זה בכי יותן\u00A0✓',
    },
    {
      id: 'safek',
      label: 'דעת רבי שמעון',
      meaning: 'לא התכוון להרטיב את העדשים או את כף היד (אין הלכה כמותו)',
      rule: 'אינן בכי יותן לדעתו\u00A0✕',
    },
    {
      id: 'lo-ki-yutan',
      label: 'הטמנה מגנבים והשטה בנהר',
      meaning: 'המים שימשו רק למסתור או להובלה ולא להרטבה',
      rule: 'טהורים ואינן בכי יותן\u00A0✕',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'עדשים ושומשמין לחים לעומת ירקות ופירות שהוטמנו במים מפני גנבים',
    image: './illustrations/ch1-shaken-greens.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'הטמנה מגנבים אינה מכשירה',
        target: { x: 445, y: 315 },
        pos: { x: 500, y: 95 },
      },
      {
        category: 'ki-yutan',
        text: 'קערת עדשים — לחות מנשיפה',
        target: { x: 565, y: 485 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm1-6-adashim',
      category: 'ki-yutan',
      heading: 'הנופח בעדשים והאוכל שומשמין באצבעו: חכמים ורבי שמעון',
      entries: canonical.bartenuraEntries.slice(0, 6),
      noFigure: true,
    },
    {
      id: 'm1-6-ganavim',
      category: 'lo-ki-yutan',
      heading: 'מעשה אנשי ירושלים והמשיט פירותיו בשיבולת הנהר',
      entries: canonical.bartenuraEntries.slice(6),
      noFigure: true,
    },
  ],
};
