import canonical from '../canonical/p4-m10.json' with { type: 'json' };

export const MISHNAH_P4_M10 = {
  id: '4-10',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ד׳',
  mishnahNum: 'משנה י׳',
  title: 'עצים שנפלו עליהם משקין טמאים וירדו עליהם גשמים, ועצים שבלעו משקין',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch4-marzev-spout',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'במשנה החותמת את פרק ד׳ מופיעים דיני עצים שנרטבו ממשקים טמאים: עצים שנפלו עליהם משקים טמאים וירדו עליהם גשמים מאליהם — אם רבו הגשמים ביטלו את המשקים והעצים טהורים; אך אם הוציא את העצים החוצה במכוון כדי שיירדו עליהם גשמים, הגשמים עצמם נחשבו לרצון ונטמאו מן המשקים שבעץ אף על פי שרבו. ואם כבר נבלעו המשקים הטמאים בפנים העץ והוא יבש מבחוץ, אפילו הוציאו לגשמים טהור, ובלבד שיסיק את העצים בתנור בידיים טהורות (שלא תיטמא לחות הגשם שבידיו). רבי שמעון מקל בעצים לחים שבהסקתם נפלטו מהם משקים מרובים, ואין הלכה כרבי שמעון.',
  categories: [
    {
      id: 'lo-ki-yutan',
      label: 'רבו גשמים מאליהם או נבלעו',
      meaning: 'הגשמים שירדו מאליהם מבטלים את הטומאה; משקים בלועים אינם מטמאים את הגשם',
      rule: 'העצים טהורים (יסיק בידיים טהורות)\u00A0✓',
    },
    {
      id: 'ki-yutan',
      label: 'הוציאם לגשמים כשהמשקה עליהם',
      meaning: 'הגשמים הוחשבו לרצון ונטמאו ממגע המשקה הטמא שעל העצים',
      rule: 'אף על פי שרבו — טמאים',
    },
    {
      id: 'safek',
      label: 'שיטת רבי שמעון בעצים לחים',
      meaning: 'סובר שמשקה העץ הלח מבטל בהסקה את הבלוע (אין הלכה כמותו)',
      rule: 'אין הלכה כרבי שמעון',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'ירידת גשמים על משקין טמאים שעל עצים: מאליהם מבטלים ברוב, אך בהוציאם לגשמים נטמאים',
    image: './illustrations/ch4-marzev-spout.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'גשמים מאליהם מבטלים ברוב',
        target: { x: 470, y: 260 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'ki-yutan',
        text: 'הוציאם לגשמים — הוחשבו',
        target: { x: 540, y: 375 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'safek',
        text: 'בלועים בעץ — יסיק בטהרה',
        target: { x: 550, y: 505 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm4-10-geshem',
      category: 'ki-yutan',
      heading: 'גשמים מאליהם לעומת הוצאת העצים לגשמים',
      entries: canonical.bartenuraEntries.slice(0, 4),
      noFigure: true,
    },
    {
      id: 'm4-10-balu',
      category: 'safek',
      heading: 'עצים שבלעו משקין טמאים, הסקה בטהרה ושיטת רבי שמעון',
      entries: canonical.bartenuraEntries.slice(4),
      noFigure: true,
    },
  ],
};
