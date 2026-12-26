import canonical from '../canonical/p1-m4.json' with { type: 'json' };

export const MISHNAH_P1_M4 = {
  id: '1-4',
  singlePage: true,
  tractate: 'מסכת ידיים',
  chapterNum: 'פרק א׳',
  mishnahNum: 'משנה ד׳',
  title: 'הדחת כלים מלוכלכים, מיחוי מידות וכלים מודחים או חדשים',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשנה ממשיכה בפרטי דין מים שנעשתה בהם מלאכה: מים שהדיח בהם כלים מלוכלכים או שמיחה ושפשף בהם לחלוחית שנדבקה בכלי המידה פסולים לנטילה. ואילו מים שהדיח בהם כלים שכבר היו מודחים ונקיים, או כלים חדשים, כשרים לנטילת ידיים. רבי יוסי פוסל בכלים חדשים משום שרגילים להדיחם לפני שימושם הראשון, ופוסק הברטנורא שאין הלכה כרבי יוסי.',
  disputeStrip: [
    {
      id: 'tahor',
      label: 'דעת תנא קמא וההלכה',
      text: 'הדחת כלים מלוכלכים ומיחוי מידות פוסלים את המים, אך הדחת כלים מודחים או חדשים אינה פוסלת אותם.',
    },
    {
      id: 'machloket',
      label: 'שיטת רבי יוסי בכלים חדשים',
      text: 'רבי יוסי פוסל את המים בכלים חדשים כי רגילים להדיחם תחילה; אין הלכה כרבי יוסי.',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'מים נקיים מהדחת כלים מודחים וחדשים לעומת מי שטיפת מידות מלוכלכות',
    image: './illustrations/ch1-water.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'tahor',
        text: 'הדיח כלים מודחים וחדשים',
        target: { x: 590, y: 270 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'tamei',
        text: 'מיחה בהם מידות פסולים',
        target: { x: 545, y: 550 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  plateCue: 'ch1-water',
  bartenuraGroups: [
    {
      id: 'm1-4-bartenura',
      category: 'reviit',
      heading: 'פירוש הרע״ב: מיחוי המידות ומחלוקת רבי יוסי בכלים חדשים',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
