import canonical from '../canonical/p2-m1.json' with { type: 'json' };

export const MISHNAH_P2_M1 = {
  id: '2-1',
  tractate: 'מסכת טבול יום',
  chapterNum: 'פרק ב׳',
  mishnahNum: 'משנה א׳',
  title: 'משקה טבול יום לעומת משקים היוצאים משאר טמאים',
  plateCue: 'ch2-oil-on-wine',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'חתך קערת משקים — משקה טבול יום אינו נעשה תחילה, בשונה ממשקי שאר הטמאים',
    image: './illustrations/ch2-oil-on-wine.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'mashkeh',
        text: 'משקה טבול יום — פוסל בלבד',
        target: { x: 505, y: 330 },
        pos: { x: 500, y: 95 },
      },
      {
        category: 'pasul',
        text: 'משקה שאר טמאים — תחילה',
        target: { x: 505, y: 425 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'פרק ב׳ פותח בהלכות משקים בטבול יום. כלל ייחודי מקל בטבול יום: משקים היוצאים מגופו (כרוקו, דמעותיו, מימי רגליו, דם מגפתו וחלב אישה) שווים למשקי תרומה שנגע בהם, ואלו ואלו אינם מטמאים את הקודש אלא פוסלים בלבד. לעומת זאת, משקים היוצאים משאר כל הטמאים, בין קלים (כשרץ) בין חמורים (כזב), דינם כמשקים שנגעו בהם ונעשים תחילה (ראשון לטומאה), למעט משקה שהוא עצמו אב הטומאה כזובו של זב ומעיינותיו.',
  categories: [
    {
      id: 'mashkeh',
      label: 'משקה טבול יום',
      meaning: 'היוצא מגופו או משקה תרומה שנגע בו',
      rule: 'קולת טבול יום\u00A0✓ · פוסל בלבד ואינו תחילה',
    },
    {
      id: 'pasul',
      label: 'משקה שאר טמאים',
      meaning: 'טמאים קלים כשרץ או חמורים כזב',
      rule: 'נעשה תחילה (ראשון) · עושה שני ושלישי',
    },
    {
      id: 'machloket',
      label: 'משקה שהוא אב הטומאה',
      meaning: 'זובו של זב ומעיינותיו החמורים',
      rule: 'אב הטומאה ממש · חמור מראשון לטומאה',
    },
  ],
  bartenuraGroups: [
    {
      id: 'm2-1-tevul',
      category: 'mashkeh',
      heading: 'א׳. משקים היוצאים מגוף טבול יום ומשקי תרומה שנגע בהם',
      entries: canonical.bartenuraEntries.slice(0, 3),
      noFigure: true,
    },
    {
      id: 'm2-1-others',
      category: 'pasul',
      heading: 'ב׳. משקי שאר טמאים הנעשים תחילה ומשקה שהוא אב הטומאה',
      entries: canonical.bartenuraEntries.slice(3, 6),
      noFigure: true,
    },
  ],
};
