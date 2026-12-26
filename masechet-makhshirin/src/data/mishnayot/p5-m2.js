import canonical from '../canonical/p5-m2.json' with { type: 'json' };

export const MISHNAH_P5_M2 = {
  id: '5-2',
  singlePage: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ה׳',
  mishnahNum: 'משנה ב׳',
  title: 'השט על פני המים והעושה ציפור או צינור במים',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch5-riverboat',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'השוחה על פני המים, הטיפות הניתזות ממנו מאליהן אינן בכי יותן כי לא התכוון להתיזן; אך אם התכוון להתיז מים על חברו, המים הניתזים בכי יותן. וכן העושה ״ציפור במים״ (מעלה בועות על פני המים, או לפי גרסה נוספת המובאת ברע״ב: העושה ״צינור במים״ — מזרק של קנה או עץ חלול שילדים משחקים בו) — הן המים הניתזים והן המים שבתוכו אינם בכי יותן.',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'פני הנהר: הניתזים בלא כוונה אינם מכשירים, ואילו הניתזים במכוון על חברו בכי יותן',
    image: './illustrations/ch5-riverboat.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'ki-yutan',
        text: 'התכוון להתיז על חברו',
        target: { x: 350, y: 405 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'lo-ki-yutan',
        text: 'ניתזים מאליהם — טהור',
        target: { x: 465, y: 525 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm5-2-all',
      category: 'lo-ki-yutan',
      heading: 'פירוש הרע״ב: הניתזים בשחייה ופירוש ״ציפור במים״ או ״צינור במים״',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
