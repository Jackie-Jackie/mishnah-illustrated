import canonical from '../canonical/p2-m3.json' with { type: 'json' };

export const MISHNAH_P2_M3 = {
  id: '2-3',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ב׳',
  mishnahNum: 'משנה ג׳',
  title: 'דיני רוב ומחצה למחצה: שתי בריכות, ברזל, גיסטריות ומי שפיכות',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch2-cistern-sweat',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'מדיני זיעת הבריכה עוברת המשנה לסדרת הלכות העוסקות בהכרעה לפי הרוב ובחומרת מחצה למחצה: בית שמזיע בין שתי בריכות (אחת טהורה ואחת טמאה) נידון לפי הקרובה אליו; כלי שנעשה מתערובת ברזל טמא וטהור, כלי שופכין (גיסטריות) שמשתמשים בהם ישראל וגויים, ומי שפיכות טמאים שירדו עליהם מי גשמים — בכולם הולכים אחר הרוב, ומחצה למחצה טמא. ברם במי שפיכות שירדו עליהם גשמים, הביטול ברוב מועיל רק אם קדמו מי השפיכות ואחר כך רבו עליהם הגשמים; ואם קדמו הגשמים ואפילו מעט מי שפיכות נפלו לתוכם, הכול נטמא.',
  categories: [
    {
      id: 'lo-ki-yutan',
      label: 'רוב מן הטהור',
      meaning: 'קרוב לבריכה הטהורה, או רוב ברזל, משקין וגשמים טהורים',
      rule: 'טהור (הולכים אחר הרוב)\u00A0✓',
    },
    {
      id: 'safek',
      label: 'רוב טמא או מחצה למחצה',
      meaning: 'שקול בין טמא לטהור או שרוב התערובת טמאה',
      rule: 'טמא להחמיר',
    },
    {
      id: 'ki-yutan',
      label: 'קדמו גשמים למי שפיכות',
      meaning: 'אפילו כלשהו מי שפיכות שנפלו על גשמים שקדמו',
      rule: 'טמא (אינו בטל ברוב)',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'זיעת קירות סמוך לשתי בריכות וכללי רוב ומחצה למחצה במים ובכלים',
    image: './illustrations/ch2-cistern-sweat.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'קרוב לבריכה הטהורה',
        target: { x: 445, y: 260 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'ki-yutan',
        text: 'כלי שפיכות ומי תערובת',
        target: { x: 625, y: 420 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'safek',
        text: 'מחצה למחצה — טמא להחמיר',
        target: { x: 455, y: 525 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm2-3-barzel',
      category: 'safek',
      heading: 'תערובת ברזל טמא וטהור וגיסטריות של ישראל ונכרים',
      entries: canonical.bartenuraEntries.slice(0, 5),
      noFigure: true,
    },
    {
      id: 'm2-3-shfichut',
      category: 'ki-yutan',
      heading: 'מי שפיכות ומי גשמים: מתי מועיל ביטול ברוב',
      entries: canonical.bartenuraEntries.slice(5),
      noFigure: true,
    },
  ],
};
