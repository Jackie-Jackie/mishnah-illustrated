import canonical from '../canonical/p1-m3.json' with { type: 'json' };

export const MISHNAH_P1_M3 = {
  id: '1-3',
  singlePage: true,
  tractate: 'מסכת טבול יום',
  chapterNum: 'פרק א׳',
  mishnahNum: 'משנה ג׳',
  title: 'מסמר הבצק, גרגר מלח קטן וחרחור פחות מכאצבע',
  plateCue: 'ch1-dough',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'כיכרות בצק בעריבת עץ וחלה — מסמר הבצק, גרגר מלח קטן וחרחור פחות מכאצבע הם חיבור',
    image: './illustrations/ch1-dough.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'pasul',
        text: 'מסמר בצק וחרחור — חיבור',
        target: { x: 445, y: 365 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'pasul',
        text: 'גרגר מלח קטן שנאפה בפת',
        target: { x: 560, y: 315 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'machloket',
        text: 'לרבי יוסי תלוי באכילה',
        target: { x: 630, y: 445 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'בליטות קטנות או חלק חרוך מועט בכיכר לחם נחשבים חלק בלתי נפרד מן הפת: בצק בולט כמסמר שאחר הכיכר, גרגר מלח קטן שנדבק ונאפה עמו, וחרחור (חלק שרוף) שרוחבו פחות מעובי אצבע. בכולם מגע טבול יום פוסל את הכיכר וכל שכן בשאר טומאות. רבי יוסי תולה את הדין באכילה ולא בשיעור אצבע, ואין הלכה כמותו.',
  bartenuraGroups: [
    {
      id: 'm1-3-bartenura',
      category: 'pasul',
      heading: 'פירוש רבי עובדיה מברטנורא — חיבורי הכיכר ושיטת רבי יוסי',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
