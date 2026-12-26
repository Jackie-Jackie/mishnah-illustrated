import canonical from '../canonical/p2-m1.json' with { type: 'json' };

export const MISHNAH_P2_M1 = {
  id: '2-1',
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ב׳',
  mishnahNum: 'משנה א׳',
  title: 'זיעת בתים, בורות ומערות, וזיעת האדם',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch2-cistern-sweat',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'פרק ב׳ פותח בדיני זיעה ולחות המתעבה על קירות ועל גוף האדם. זיעה היוצאת מכותלי בתים, בורות, שיחים ומערות טהורה ואינה מכשירה זרעים לקבל טומאה, וכך גם זיעת גוף האדם אפילו לאחר ששתה מים טמאים. אולם אדם שטבל או רחץ במים שאובים והזיע קודם שהתנגב, זיעתו טמאה מפני שהיא באה מחמת המים השאובים שעל בשרו; ואם התנגב ואחר כך הזיע, שוב זיעתו טהורה.',
  categories: [
    {
      id: 'lo-ki-yutan',
      label: 'זיעת בתים וזיעת אדם',
      meaning: 'לחות כותלים, בורות, מערות וגוף האדם (אף אחר שתיית מים טמאים)',
      rule: 'טהורה ואינה מכשירה\u00A0✕',
    },
    {
      id: 'ki-yutan',
      label: 'בא במים שאובים והזיע',
      meaning: 'הזיעה שעל בשרו מעורבת במים השאובים שרחץ בהם',
      rule: 'זיעתו טמאה ומכשירה',
    },
    {
      id: 'lo-ki-yutan',
      label: 'נסתפג ואחר כך הזיע',
      meaning: 'ניגב את המים השאובים לפני שהזיע, או שרחץ במים מחוברים',
      rule: 'זיעתו טהורה\u00A0✓',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'אגלי זיעה על קשתות אבן של בור ומערה: זיעת בתים ובורות טהורה ואינה מכשירה',
    image: './illustrations/ch2-cistern-sweat.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'אגלי זיעה בקשת הבור',
        target: { x: 445, y: 260 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'ki-yutan',
        text: 'כד מים שאובים על המדף',
        target: { x: 625, y: 420 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'lo-ki-yutan',
        text: 'זיעת כותלי המערה טהורה',
        target: { x: 455, y: 525 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm2-1-bartenura',
      category: 'lo-ki-yutan',
      heading: 'זיעת בתים וזיעת האדם במים שאובים לעומת מחוברים',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
