import canonical from '../canonical/p5-m10.json' with { type: 'json' };

export const MISHNAH_P5_M10 = {
  id: '5-10',
  singlePage: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ה׳',
  mishnahNum: 'משנה י׳',
  title: 'המערה משקין חמים וצוננים מכלי טהור לכלי טמא',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch5-nitzok-fleece',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'בהמשך לדין הניצוק, המשנה בוחנת עירוי בין כלי עליון טהור לכלי תחתון טמא תוך התחשבות בחום המשקים: המערה מחם לחם, מצונן לצונן, או מחם לצונן — הכלי העליון טהור. אולם המערה מצונן לחם — הכלי העליון טמא, משום שהכלי התחתון החם מעלה ענן אדים והבל אל המשקה הצונן שבעליון, וההבל העולה מן הטמא נחשב כמשקה ומטמאו. רבי שמעון מחמיר אף בחם לחם כאשר חומו של התחתון גדול משל העליון, ואין הלכה כרבי שמעון.',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'עירוי מכלי עליון לתחתון: מצונן לחם עולה הבל טמא ומטמא את העליון, ובשאר אופנים טהור',
    image: './illustrations/ch5-nitzok-fleece.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'כלי עליון — חם לחם טהור',
        target: { x: 545, y: 260 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'mashkeh',
        text: 'הבל עולה מצונן לחם — טמא',
        target: { x: 445, y: 365 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'ki-yutan',
        text: 'כלי תחתון חם וטמא',
        target: { x: 415, y: 475 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm5-10-all',
      category: 'mashkeh',
      heading: 'פירוש הרע״ב: הבל העולה מן החם לצונן ודחיית שיטת רבי שמעון',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
