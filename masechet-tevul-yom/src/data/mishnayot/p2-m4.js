import canonical from '../canonical/p2-m4.json' with { type: 'json' };

export const MISHNAH_P2_M4 = {
  id: '2-4',
  singlePage: true,
  tractate: 'מסכת טבול יום',
  chapterNum: 'פרק ב׳',
  mishnahNum: 'משנה ד׳',
  title: 'שמן של תרומה הצף על גבי מקפה וחמיטה של חולין',
  plateCue: 'ch2-oil-on-wine',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'שכבת שמן זהוב הצפה על גבי משקה ותבשיל בקערת חרס — צף בנפרד לעומת חיבוץ וערבוב',
    image: './illustrations/ch2-oil-on-wine.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'mashkeh',
        text: 'שמן תרומה צף — פסול לבדו',
        target: { x: 505, y: 330 },
        pos: { x: 500, y: 95 },
      },
      {
        category: 'tahor',
        text: 'מקפת חולין תחתיו — טהורה',
        target: { x: 505, y: 425 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'כאשר שמן של תרומה צף בנפרד על פני מקפה וחמיטה (עוגה דקה המונחת בה) של חולין ונגע טבול יום בשמן, נפסל השמן בלבד והחולין שמתחתיו מותרים. אולם אם חיבץ — כלומר עירב את השמן בתבשיל כך ששוב אין ניתן להפרידו ממנו — פסל כל מקום שאליו הגיע השמן.',
  categories: [
    {
      id: 'tahor',
      label: 'שמן צף בנפרד',
      meaning: 'המקפה והחמיטה חולין וניתן להפריד השמן',
      rule: 'החולין טהורים\u00A0✓ · לא פסל אלא השמן',
    },
    {
      id: 'mashkeh',
      label: 'חיבץ (עירב את השמן)',
      meaning: 'השמן נתערב בתבשיל ואף שניכר אינו נפרד',
      rule: 'פסל מקום הילוך השמן · אסור משום תרומה פסולה',
    },
    {
      id: 'pasul',
      label: 'גבול הפסילה',
      meaning: 'כנגד התפשטות שמן התרומה הפסול בלבד',
      rule: 'מקום שלא הגיע השמן · טהור בחולין\u00A0✓',
    },
  ],
  bartenuraGroups: [
    {
      id: 'm2-4-bartenura',
      category: 'mashkeh',
      heading: 'פירוש רבי עובדיה מברטנורא — מקפה, חמיטה ודין חיבוץ השמן',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
