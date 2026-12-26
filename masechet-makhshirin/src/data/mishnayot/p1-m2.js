import canonical from '../canonical/p1-m2.json' with { type: 'json' };

export const MISHNAH_P1_M2 = {
  id: '1-2',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק א׳',
  mishnahNum: 'משנה ב׳',
  title: 'המרעיד את האילן להשיר אוכלין, טומאה או משקין',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch1-rain-boughs',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשנה מדגימה את כוחה של הכוונה בניעור אילן רטוב ממי גשמים: המנענע את האילן כדי להפיל ממנו פירות או כדי להפיל טומאה שנותרה בין ענפיו, אין לו שום עניין במים הנושרים, ולכן אם נפלו מים על פירות שתחתיו אינם מכשירים. אולם אם ניענע את האילן כדי להשיר ממנו את המשקין, המים שיצאו בכי יותן לדברי הכול; ובמים שנותרו על האילן ונפלו אחר כך נחלקו בית שמאי ובית הלל, והלכה כבית הלל שאינם בכי יותן מפני שהתכוון להוציא את כולם.',
  categories: [
    {
      id: 'lo-ki-yutan',
      label: 'ניענוע לאוכלין או טומאה',
      meaning: 'המים נשרו באגב בלא שום כוונה אליהם',
      rule: 'אינן בכי יותן\u00A0✕',
    },
    {
      id: 'ki-yutan',
      label: 'ניענוע למשקין: היוצאין',
      meaning: 'המים שנשרו מן האילן מחמת הרעדה מכוונת',
      rule: 'לדברי הכול בכי יותן\u00A0✓',
    },
    {
      id: 'safek',
      label: 'המים הנשארים באילן',
      meaning: 'בית שמאי: בכי יותן · בית הלל (הלכה): אינן בכי יותן',
      rule: 'התכוון שיצאו מכולו — אינן בכי יותן\u00A0✕',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'המרעיד את האילן להשיר פירות או משקין: היוצאין לרצון בכי יותן, והנשארים אינן בכי יותן',
    image: './illustrations/ch1-rain-boughs.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'ניענוע להשיר פירות בלבד',
        target: { x: 420, y: 315 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'safek',
        text: 'הנשארים באילן (בית הלל)',
        target: { x: 525, y: 380 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'ki-yutan',
        text: 'היוצאין לרצון — בכי יותן',
        target: { x: 635, y: 575 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm1-2-ochel',
      category: 'lo-ki-yutan',
      heading: 'ניענוע האילן להשיר אוכלין או טומאה',
      entries: canonical.bartenuraEntries.slice(0, 3),
      noFigure: true,
    },
    {
      id: 'm1-2-mashkin',
      category: 'safek',
      heading: 'ניענוע להשיר משקין: מחלוקת בית שמאי ובית הלל',
      entries: canonical.bartenuraEntries.slice(3),
      noFigure: true,
    },
  ],
};
