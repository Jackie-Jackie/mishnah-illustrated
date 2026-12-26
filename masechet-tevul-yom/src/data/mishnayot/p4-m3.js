import canonical from '../canonical/p4-m3.json' with { type: 'json' };

export const MISHNAH_P4_M3 = {
  id: '4-3',
  singlePage: true,
  tractate: 'מסכת טבול יום',
  chapterNum: 'פרק ד׳',
  mishnahNum: 'משנה ג׳',
  title: 'עריבה שהיא טבולת יום — לישת העיסה והפרשת חלה',
  plateCue: 'ch4-grain-baskets',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'כלי נצרים ופירות דגן — כשם שהאישה טבולת יום לשה בטהרה, כך גם בעריבה שהיא טבולת יום',
    image: './illustrations/ch4-grain-baskets.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'tahor',
        text: 'עריבה טבולת יום — כחולין',
        target: { x: 400, y: 345 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'mashkeh',
        text: 'השלישי טהור לחולין',
        target: { x: 585, y: 390 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'לאחר שביארנו במשנה ב׳ את דין האדם טבול היום, משנה זו משמיעה את אותו ההיתר גם בכלי שהוא טבול יום: עריבה שנטמאה וטבלה ועדיין לא העריב שמשה — מותר ללוש בה עיסה, לקוץ ממנה חלה, להקיף ולקרוא לה שם בטהרה, מפני שהיא שנייה והשלישי טהור לחולין. והרע״ב מסביר שלא גזרו בעריבה טבולת יום שמא יבואו להחליפה בעריבה טמאה.',
  categories: [
    {
      id: 'tahor',
      label: 'עריבה טבולת יום',
      meaning: 'כלי שטבל ועדיין לא העריב שמשו',
      rule: 'לשים בה לכתחילה\u00A0✓ · לא גזרו משום עריבה טמאה',
    },
    {
      id: 'mashkeh',
      label: 'קציצת חלה והקפה',
      meaning: 'קוצים קודם קריאת השם, מקיפים וקוראים שם',
      rule: 'החלה טהורה\u00A0✓ · השלישי טהור לחולין',
    },
    {
      id: 'pasul',
      label: 'ההבדל מעריבה טמאה',
      meaning: 'עריבה טמאה היא ראשון לטומאה ומטמאה חולין',
      rule: 'טבולת יום שנייה בלבד · טבל וחולין טהורים\u00A0✓',
    },
  ],
  bartenuraGroups: [
    {
      id: 'm4-3-bartenura',
      category: 'tahor',
      heading: 'פירוש רבי עובדיה מברטנורא — טבול יום בכלי לעומת טבול יום באדם',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
