import canonical from '../canonical/p2-m7.json' with { type: 'json' };

export const MISHNAH_P2_M7 = {
  id: '2-7',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ב׳',
  mishnahNum: 'משנה ז׳',
  title: 'תינוק מושלך שנמצא בעיר מעורבת',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch2-roof-market',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשנה דנה בדינו של תינוק אסופי שנמצא מושלך בעיר מעורבת של ישראל וגויים: אם רוב העיר גויים דינו כגוי (כגון לעניין מאכלו), ואם רוב העיר ישראל דינו כישראל (אף להוציא מיד אחר להחזיר לו אבדתו). במחצה למחצה דינו כישראל לחלק מהדינים (כגון בנזקי שור שמשלם חצי נזק בלבד), ובשאר דברים מחמירים בו מספק. רבי יהודה סובר שגם בעיר שרובה ישראל הולכים אחר ״רוב המשליכין״ (הנכרים), אך הרע״ב פוסק שאין הלכה כרבי יהודה.',
  categories: [
    {
      id: 'safek',
      label: 'רוב גויים בעיר',
      meaning: 'התינוק נדון לפי רוב אנשי העיר',
      rule: 'דינו כגוי',
    },
    {
      id: 'ki-yutan',
      label: 'רוב ישראל בעיר',
      meaning: 'דינו כישראל אף להשבת אבדה ולהוצאת ממון',
      rule: 'דינו כישראל\u00A0✓',
    },
    {
      id: 'mashkeh',
      label: 'מחצה למחצה ורבי יהודה',
      meaning: 'במחצה למחצה: ישראל לנזקין וספק לשאר דברים · אין הלכה כרבי יהודה',
      rule: 'דנין בו להחמיר',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'חוצות עיר מעורבת של ישראל ונכרים: התינוק האסופי נידון לפי רוב תושבי העיר',
    image: './illustrations/ch2-roof-market.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'ki-yutan',
        text: 'גגות ובתי העיר המעורבת',
        target: { x: 525, y: 250 },
        pos: { x: 500, y: 95 },
      },
      {
        category: 'safek',
        text: 'דין רוב העיר ומחצה',
        target: { x: 565, y: 515 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm2-7-rov',
      category: 'ki-yutan',
      heading: 'דין התינוק ברוב נכרים, ברוב ישראל ובמחצה למחצה',
      entries: canonical.bartenuraEntries.slice(0, 3),
      noFigure: true,
    },
    {
      id: 'm2-7-yehuda',
      category: 'safek',
      heading: 'שיטת רבי יהודה (״רוב המשליכין״) והלכה',
      entries: canonical.bartenuraEntries.slice(3),
      noFigure: true,
    },
  ],
};
