import canonical from '../canonical/p4-m1.json' with { type: 'json' };

export const MISHNAH_P4_M1 = {
  id: '4-1',
  singlePage: true,
  tractate: 'מסכת טבול יום',
  chapterNum: 'פרק ד׳',
  mishnahNum: 'משנה א׳',
  title: 'אוכל מעשר שנגע בו טבול יום — הפרשת תרומת מעשר בטהרה',
  plateCue: 'ch4-grain-baskets',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'סלי חיטה וזיתים (משמאל) ותאנים ושעורה (מימין) — מעשר ראשון כחולין ותרומת מעשר מופרשת בטהרה',
    image: './illustrations/ch4-grain-baskets.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'tahor',
        text: 'מעשר ראשון כחולין — טהור',
        target: { x: 400, y: 345 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'mashkeh',
        text: 'תרומת מעשר מופרשת בטהרה',
        target: { x: 585, y: 390 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'פרק ד׳ פותח ביסוד מרכזי בדין טבל ומעשר ראשון: אוכל מעשר ראשון שהוכשר במשקה ונגע בו טבול יום או ידיים מסואבות — מותר להפריש ממנו תרומת מעשר בטהרה. הטעם הוא שטבול יום וידיים נחשבים שניים לטומאה, ומעשר ראשון הטבול לתרומת מעשר דינו לעניין שני ושלישי כחולין; ומאחר שאין שני עושה שלישי בחולין, תרומת המעשר שתופרש ממנו לאחר מכן טהורה.',
  categories: [
    {
      id: 'tahor',
      label: 'מעשר ראשון כחולין',
      meaning: 'לעניין מדרגות שני ושלישי אף הטבל כחולין',
      rule: 'השלישי טהור לחולין\u00A0✓ · אינו נטמא מן השני',
    },
    {
      id: 'mashkeh',
      label: 'טבול יום וידיים מסואבות',
      meaning: 'שניהם שניים לטומאה בלבד',
      rule: 'האוכל טהור\u00A0✓ · אין שני עושה שלישי בחולין',
    },
    {
      id: 'pasul',
      label: 'תרומת מעשר המופרשת',
      meaning: 'לאחר שנגע בו טבול יום בעודו מעשר טבל',
      rule: 'מופרשת בטהרה\u00A0✓ · אינה נפסלת למפרע',
    },
  ],
  bartenuraGroups: [
    {
      id: 'm4-1-bartenura',
      category: 'tahor',
      heading: 'פירוש רבי עובדיה מברטנורא — מעשר ראשון כחולין והשלישי טהור',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
