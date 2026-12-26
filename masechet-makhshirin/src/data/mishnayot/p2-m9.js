import canonical from '../canonical/p2-m9.json' with { type: 'json' };

export const MISHNAH_P2_M9 = {
  id: '2-9',
  singlePage: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ב׳',
  mishnahNum: 'משנה ט׳',
  title: 'בשר חי או מבושל שנמצא בעיר מעורבת',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch2-roof-market',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'בדומה לפת שבמשנה הקודמת, בשר חי שנמצא מושלך בעיר מעורבת נידון לפי רוב הטבחים שבעיר: אם רוב הטבחים ישראל, הבשר מותר באכילה (ומציין הרע״ב שאין הלכה כרב האוסר בשר שנתעלם מן העין). ואם נמצא בשר מבושל, אין הולכים אחר הטבחים אלא אחר רוב האנשים האוכלים בשר מבושל בעיר.',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'שוק עיר מעורבת: בשר חי נידון לפי רוב הטבחים, ובשר מבושל לפי רוב אוכליו',
    image: './illustrations/ch2-roof-market.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'בשר חי — רוב הטבחים',
        target: { x: 525, y: 250 },
        pos: { x: 500, y: 95 },
      },
      {
        category: 'safek',
        text: 'בשר מבושל — רוב אוכליו',
        target: { x: 565, y: 515 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm2-9-bartenura',
      category: 'lo-ki-yutan',
      heading: 'פירוש הרע״ב: רוב טבחים ודחיית שיטת רב',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
