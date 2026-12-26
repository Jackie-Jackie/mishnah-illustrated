import canonical from '../canonical/p4-m2.json' with { type: 'json' };

export const MISHNAH_P4_M2 = {
  id: '4-2',
  tractate: 'מסכת טבול יום',
  chapterNum: 'פרק ד׳',
  mishnahNum: 'משנה ב׳',
  title: 'האישה שהיא טבולת יום הלשה עיסה ומפרישה חלה בטהרה',
  plateCue: 'ch4-grain-baskets',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'סלי נצרים קלועים (כפישה מצרית) ותבואה — הפרשת חלה בטהרה על ידי אישה טבולת יום מן המוקף',
    image: './illustrations/ch4-grain-baskets.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'tahor',
        text: 'קוצה חלה קודם קריאת השם',
        target: { x: 400, y: 345 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'mashkeh',
        text: 'כפישה מצרית או נחותא',
        target: { x: 585, y: 390 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'יישום ישיר של כלל משנה א׳ בהפרשת חלה: אישה שהיא טבולת יום רשאית ללוש עיסה, לקוץ (לחתוך) ממנה חתיכה לחלה בלי לקרוא לה עדיין שם (שכל עוד לא קראה לה שם היא כחולין), להניחה בכפישה מצרית או בנחותא (כלים שאינם מקבלים טומאה, להיכר שלא תיגע בה שוב לאחר קריאת השם), לקרב את הכלי אל העיסה כדי לתרום מן המוקף, ואז לקרוא לה שם חלה — והחלה טהורה, כי הטבולת יום היא שנייה והשלישי טהור לחולין.',
  categories: [
    {
      id: 'tahor',
      label: 'לישה וקציצת החלה קודם השם',
      meaning: 'בעוד העיסה טבל ללא שם חלה, דינה כחולין',
      rule: 'טהורה במגע טבולת יום\u00A0✓ · השלישי טהור לחולין',
    },
    {
      id: 'mashkeh',
      label: 'כפישה מצרית או נחותא',
      meaning: 'כלים שאינם מקבלים טומאה להיכר מדרבנן',
      rule: 'היכר מדרבנן\u00A0✓ · שלא תיגע בה לאחר קריאת השם',
    },
    {
      id: 'pasul',
      label: 'הקפה וקריאת השם',
      meaning: 'מקרבת הכלי לעיסה משום מצוות תרומה מן המוקף',
      rule: 'אסורה במגע אחר השם · שמהשם ואילך היא תרומה',
    },
  ],
  bartenuraGroups: [
    {
      id: 'm4-2-challah',
      category: 'tahor',
      heading: 'א׳. קציצת החלה קודם קריאת השם והנחתה בכפישה או בנחותא',
      entries: canonical.bartenuraEntries.slice(0, 2),
      noFigure: true,
    },
    {
      id: 'm4-2-mukaf',
      category: 'mashkeh',
      heading: 'ב׳. הקפה מן המוקף, קריאת השם וטעם דין השלישי',
      entries: canonical.bartenuraEntries.slice(2, 5),
      noFigure: true,
    },
  ],
};
