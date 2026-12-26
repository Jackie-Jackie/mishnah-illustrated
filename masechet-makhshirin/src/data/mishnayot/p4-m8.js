import canonical from '../canonical/p4-m8.json' with { type: 'json' };

export const MISHNAH_P4_M8 = {
  id: '4-8',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ד׳',
  mishnahNum: 'משנה ח׳',
  title: 'קדרה מלאה מים או משקין בתוך המקווה: דין השקה',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch4-washing-trough',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'קדרה של חרס המלאה מים ומונחת בתוך מקווה, והושיט אדם טמא ידו לתוכה: אם היה אב הטומאה, הקדרה טמאה משום שכלי חרס מקבל טומאה מאב הטומאה (והמים שבתוכה חוצצים ממי המקווה). אולם אם היה רק ״מגע טומאות״ (ראשון לטומאה), הקדרה טהורה — שכן כלי חרס אינו מקבל טומאה מראשון אלא באמצעות משקים טמאים שבתוכו, והמים שבקדרה נטהרו בהשקה למי המקווה! לעומת זאת, אם הייתה הקדרה מלאה בשאר משקים (כגון יין, שמן או חלב), הכול טמא, מפני שמי המקווה אינם מטהרים את שאר המשקים בהשקה.',
  categories: [
    {
      id: 'ki-yutan',
      label: 'נגע אב הטומאה',
      meaning: 'כלי חרס מקבל טומאה מאב הטומאה ואינו עולה מטומאתו בטבילה',
      rule: 'הקדרה טמאה',
    },
    {
      id: 'lo-ki-yutan',
      label: 'מגע טומאות (ראשון) במים',
      meaning: 'המים נטהרים מיד בהשקה למי המקווה ואינם מטמאים את הכלי',
      rule: 'הקדרה טהורה\u00A0✓',
    },
    {
      id: 'mashkeh',
      label: 'שאר כל המשקין במקווה',
      meaning: 'יין, שמן וחלב אינם נטהרים בהשקה וחוזרים ומטמאים את הקדרה',
      rule: 'שאר המשקין טמאין',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'קדרה של חרס ליד מי המקווה: מים נטהרים בהשקה למקווה, אך שאר המשקים אינם נטהרים',
    image: './illustrations/ch4-washing-trough.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'מי המקווה — השקה למים',
        target: { x: 525, y: 350 },
        pos: { x: 500, y: 95 },
      },
      {
        category: 'ki-yutan',
        text: 'שוקת המים המחוברים',
        target: { x: 390, y: 465 },
        pos: { x: 245, y: 668 },
      },
      {
        category: 'mashkeh',
        text: 'כלי חרס — שאר משקין',
        target: { x: 565, y: 475 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm4-8-bartenura',
      category: 'mashkeh',
      heading: 'דין השקת מים במקווה מול שאר המשקין בטומאת כלי חרס',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
