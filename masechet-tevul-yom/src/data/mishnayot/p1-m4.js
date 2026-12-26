import canonical from '../canonical/p1-m4.json' with { type: 'json' };

export const MISHNAH_P1_M4 = {
  id: '1-4',
  tractate: 'מסכת טבול יום',
  chapterNum: 'פרק א׳',
  mishnahNum: 'משנה ד׳',
  title: 'צרור שבכיכר, מלח גדול, תורמוס וחרחור יתר מכאצבע',
  plateCue: 'ch1-dough',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'כיכרות לחם וגרגרי סימן — צרור, מלח גדול, תורמוס וחרחור יתר מכאצבע אינם חיבור',
    image: './illustrations/ch1-dough.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'tahor',
        text: 'צרור לסימן — אינו חיבור',
        target: { x: 445, y: 365 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'tahor',
        text: 'חרחור יתר מכאצבע — טהור',
        target: { x: 560, y: 315 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'machloket',
        text: 'גרגר מלח גדול ותורמוס',
        target: { x: 630, y: 445 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'לעומת חלקי הכיכר הקטנים שבמשנה ג׳, גופים זרים שנועדו לסימן בלבד או חלק שרוף רחב אינם מצטרפים כלל ללחם: צרור אבן בכיכר, גרגר מלח גדול, תורמוס שניתן לסימן, וחרחור (חלק שרוף) שרוחבו יותר מעובי אצבע. בכולם אין חיבור כלל, ואפילו נגע בהם אב הטומאה נותר הלחם טהור, וכל שכן במגע טבול יום. רבי יוסי קובע מבחן של אכילה עם הכיכר, ואין הלכה כמותו.',
  categories: [
    {
      id: 'tahor',
      label: 'גופי סימן בכיכר',
      meaning: 'צרור אבן, גרגר מלח גדול או תורמוס',
      rule: 'אינו חיבור · טהור אף באב הטומאה\u00A0✓',
    },
    {
      id: 'tahor',
      label: 'חרחור יתר מכאצבע',
      meaning: 'שריפה רחבה משיעור עובי אצבע',
      rule: 'מנותק מן הלחם · הפת טהורה\u00A0✓',
    },
    {
      id: 'machloket',
      label: 'שיטת רבי יוסי',
      meaning: 'המבחן הוא אם נאכל עמו, לא שיעור אצבע',
      rule: 'אין הלכה כרבי יוסי\u00A0✕ · הלכה כשיעור אצבע\u00A0✓',
    },
  ],
  bartenuraGroups: [
    {
      id: 'm1-4-stone',
      category: 'tahor',
      heading: 'א׳. צרור, מלח גדול, תורמוס וחרחור יתר מכאצבע',
      entries: canonical.bartenuraEntries.slice(0, 2),
      noFigure: true,
    },
    {
      id: 'm1-4-yose',
      category: 'machloket',
      heading: 'ב׳. שיטת רבי יוסי והכרעת ההלכה',
      entries: canonical.bartenuraEntries.slice(2, 3),
      noFigure: true,
    },
  ],
};
