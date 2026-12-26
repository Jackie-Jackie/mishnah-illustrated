import canonical from '../canonical/p2-m2.json' with { type: 'json' };

export const MISHNAH_P2_M2 = {
  id: '2-2',
  compactSheet1: true,
  tractate: 'מסכת טבול יום',
  chapterNum: 'פרק ב׳',
  mishnahNum: 'משנה ב׳',
  title: 'קדרה מלאה משקים — חומר בידיים וחומר בטבול יום',
  plateCue: 'ch2-oil-on-wine',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'קדרה מלאה משקים בחתך — בטבול יום הקדרה טהורה (שמאל), ובידיים מסואבות הכול טמא',
    image: './illustrations/ch2-oil-on-wine.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'tahor',
        text: 'הקדרה טהורה בטבול יום',
        target: { x: 350, y: 345 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'mashkeh',
        text: 'משקה תרומה פסול בלבד',
        target: { x: 505, y: 330 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'pasul',
        text: 'בידיים מסואבות הכול טמא',
        target: { x: 505, y: 425 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשנה משווה בין שתי מדרגות שניות לטומאה — טבול יום וידיים מסואבות — במגע בקדרה מלאה משקים. נגע טבול יום במשקה תרומה, המשקים פסולים אך הקדרה טהורה (כי טבול יום אינו עושה משקים תחילה); במשקה חולין הכול טהור. ואילו נגעו ידיים מסואבות, הכול טמא, כי ידיים הופכות את המשקים לתחילה והם מטמאים את הקדרה. מנגד, ספק מגע טבול יום פוסל תרומה, ואילו ספק ידיים טהור.',
  categories: [
    {
      id: 'tahor',
      label: 'טבול יום בקדרה',
      meaning: 'בחולין הכול טהור; בתרומה המשקה פסול בלבד',
      rule: 'הקדרה טהורה\u00A0✓ · אינו מטמא משקה',
    },
    {
      id: 'pasul',
      label: 'ידיים מסואבות (חומר בידיים)',
      meaning: 'ידיים מטמאות משקה להיות תחילה',
      rule: 'המשקים והקדרה טמאים · הכול טמא',
    },
    {
      id: 'mashkeh',
      label: 'דין הספק (חומר בטבול יום)',
      meaning: 'שתי כיכרות לפניו וספק באיזו נגע',
      rule: 'ספק טבול יום פוסל · ספק ידיים טהור\u00A0✓',
    },
  ],
  bartenuraGroups: [
    {
      id: 'm2-2-pot',
      category: 'tahor',
      heading: 'א׳. קולת טבול יום במשקה תרומה ובמשקה חולין שבקדרה',
      entries: canonical.bartenuraEntries.slice(0, 2),
      noFigure: true,
    },
    {
      id: 'm2-2-hands',
      category: 'pasul',
      heading: 'ב׳. חומר ידיים במשקים וחומר טבול יום בספק מגע',
      entries: canonical.bartenuraEntries.slice(2, 4),
      noFigure: true,
    },
  ],
};
