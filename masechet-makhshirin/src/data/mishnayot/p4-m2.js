import canonical from '../canonical/p4-m2.json' with { type: 'json' };

export const MISHNAH_P4_M2 = {
  id: '4-2',
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ד׳',
  mishnahNum: 'משנה ב׳',
  title: 'מי שירדו עליו גשמים והעומד תחת הצינור להקר או לידוח',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch4-marzev-spout',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'מי שירדו עליו גשמים שלא לרצונו, אפילו היה האדם אב הטומאה, הגשמים אינם בכי יותן מפני שתחילת ירידתם עליו הייתה שלא לרצון. אולם אם ניער את גופו או בגדו להסיר ממנו את הגשמים, המים הנופלים ממנו בכי יותן. וכאשר עמד בכוונה תחת צינור גשם כדי לקרר את עצמו (״להקר״) או לרחוץ לכלוך מעליו (״לידוח״) — באדם טהור המים בכי יותן ומכשירים, ובאדם טמא המים אף טמאים ומכשירים ומטמאים כאחד.',
  categories: [
    {
      id: 'lo-ki-yutan',
      label: 'ירדו עליו גשמים שלא לרצון',
      meaning: 'אפילו באב הטומאה, כל שלא ניערם מעליו',
      rule: 'אינן בכי יותן\u00A0✕',
    },
    {
      id: 'ki-yutan',
      label: 'ניער, או עמד תחת הצינור (טהור)',
      meaning: 'ניער גופו או עמד להקר ולידוח לרצונו',
      rule: 'הרי זה בכי יותן\u00A0✓',
    },
    {
      id: 'mashkeh',
      label: 'עמד תחת הצינור והוא טמא',
      meaning: 'המים ירדו לרצון ונטמאו מגופו של הטמא',
      rule: 'טמאין ומכשירים ומטמאים',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'קילוח צינור הגשם: עמידה תחת הצינור להקר או לידוח הופכת את המים לרצון ומכשירים',
    image: './illustrations/ch4-marzev-spout.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'גשם מאליו אינו בכי יותן',
        target: { x: 470, y: 260 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'ki-yutan',
        text: 'עמידה תחת הצינור לרצון',
        target: { x: 540, y: 375 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'mashkeh',
        text: 'בטמא — טמאין ומכשירים',
        target: { x: 550, y: 505 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm4-2-geshem',
      category: 'lo-ki-yutan',
      heading: 'ירידת גשמים על אדם טמא לעומת ניעור הגשמים',
      entries: canonical.bartenuraEntries.slice(0, 3),
      noFigure: true,
    },
    {
      id: 'm4-2-tsinor',
      category: 'ki-yutan',
      heading: 'עמידה תחת הצינור להקר או לידוח באדם טמא ובטהור',
      entries: canonical.bartenuraEntries.slice(3),
      noFigure: true,
    },
  ],
};
