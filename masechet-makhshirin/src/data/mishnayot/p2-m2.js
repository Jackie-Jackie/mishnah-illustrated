import canonical from '../canonical/p2-m2.json' with { type: 'json' };

export const MISHNAH_P2_M2 = {
  id: '2-2',
  singlePage: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ב׳',
  mishnahNum: 'משנה ב׳',
  title: 'זיעת מרחץ טמאה וטהורה וזיעת בית מחמת בריכה',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch2-cistern-sweat',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'בשונה מזיעת בתים רגילים שהיא טהורה, האדים המתעבים במרחץ נחשבים מים ומכשירים: במרחץ של מים שאובים שדינם כטמאים הזיעה מכשירה ומטמאה כאחד, ובמרחץ טהור (כגון של מי מעיין) הזיעה טהורה אך דינה ״בכי יותן״ ומכשירה פירות. בדומה לכך, בריכת מים טמאים שבתוך הבית גורמת שכל זיעת הבית העולה מחמתה טמאה ומכשירה, ואילו זיעה רגילה של הבית שאינה מחמת הבריכה נותרת טהורה.',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'זיעת קירות בית המרחץ או הבית מחמת בריכת מים: טהורה בכי יותן, וטמאה מטמאה ומכשירה',
    image: './illustrations/ch2-cistern-sweat.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'ki-yutan',
        text: 'אדי מים על כותל הבית',
        target: { x: 445, y: 260 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'mashkeh',
        text: 'זיעת בריכת מים שאובים',
        target: { x: 625, y: 420 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'lo-ki-yutan',
        text: 'זיעת הבית עצמו טהורה',
        target: { x: 455, y: 525 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm2-2-all',
      category: 'ki-yutan',
      heading: 'פירוש הרע״ב: זיעת מרחץ ובריכה שבתוך הבית',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
