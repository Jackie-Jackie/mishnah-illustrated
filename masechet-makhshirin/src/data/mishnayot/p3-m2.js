import canonical from '../canonical/p3-m2.json' with { type: 'json' };

export const MISHNAH_P3_M2 = {
  id: '3-2',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ג׳',
  mishnahNum: 'משנה ב׳',
  title: 'חבית חרס השואבת משקין: מים, יין וחומץ מול שאר המשקין',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch3-sweating-jug',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'חבית חרס (או כלי אבן רך) המלאה פירות ונתונה בתוך משקין, או חבית מלאה משקין המונחת בתוך פירות, והפירות שואבים לחות דרך דפנות החרס — כל הפירות ששאבו הוכשרו בכי יותן. אולם הלכה זו נאמרה רק בשלושה משקים דקים וצלולים המחלחלים דרך דפנות הכלי: מים, יין וחומץ; ואילו שאר שבעת המשקין (שמן, דבש, חלב, דם וטל) עבים ואינם חודרים די הצורך, ולכן הפירות נותרים טהורים. רבי נחמיה מטהר גם בקטניות (כגון פולים ואפונים) מפני שלדעתו אינן שואבות, ואין הלכה כמותו.',
  categories: [
    {
      id: 'ki-yutan',
      label: 'מים, יין וחומץ',
      meaning: 'משקים דקים וצלולים הנבלעים בדפנות החרס ומלחלחים את הפירות',
      rule: 'כל ששאבו בכי יותן\u00A0✓',
    },
    {
      id: 'mashkeh',
      label: 'שאר המשקין',
      meaning: 'שמן, דבש, חלב, דם וטל עבים ואינם חודרים דרך החבית',
      rule: 'הפירות טהורים\u00A0✓',
    },
    {
      id: 'safek',
      label: 'דעת רבי נחמיה בקטניות',
      meaning: 'סובר שאין הקטנית שואבת דרך הכלי (אין הלכה כמותו)',
      rule: 'להלכה אף קטניות שואבות\u00A0✓',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'חבית חרס המזיעה לחות ליד חיטים וירקות: מים, יין וחומץ מחלחלים בדפנות החרס ומכשירים',
    image: './illustrations/ch3-sweating-jug.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'mashkeh',
        text: 'פי החבית של חרס',
        target: { x: 460, y: 215 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'ki-yutan',
        text: 'טיפות מים ויין על הדופן',
        target: { x: 510, y: 350 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'lo-ki-yutan',
        text: 'חיטים ופירות ששאבו לחות',
        target: { x: 385, y: 515 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm3-2-chavit',
      category: 'ki-yutan',
      heading: 'בליעת דפנות החבית ושאיבת הפירות',
      entries: canonical.bartenuraEntries.slice(0, 2),
      noFigure: true,
    },
    {
      id: 'm3-2-mashkin',
      category: 'mashkeh',
      heading: 'ההבדל בין מים, יין וחומץ לשאר המשקים ושיטת רבי נחמיה',
      entries: canonical.bartenuraEntries.slice(2),
      noFigure: true,
    },
  ],
};
