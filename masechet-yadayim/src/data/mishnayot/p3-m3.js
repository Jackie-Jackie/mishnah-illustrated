import canonical from '../canonical/p3-m3.json' with { type: 'json' };

export const MISHNAH_P3_M3 = {
  id: '3-3',
  singlePage: true,
  tractate: 'מסכת ידיים',
  chapterNum: 'פרק ג׳',
  mishnahNum: 'משנה ג׳',
  title: 'רצועות תפילין עם התפילין לעניין טומאת ידיים',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'לאחר שהוזכרה במשנה הקודמת גזירת חכמים שכתבי הקודש מטמאים את הידיים, מבארת משנה זו שגם רצועות התפילין כשהן מחוברות לתפילין נכללות בגזירה זו ומטמאות את הידיים. רבי שמעון חולק וסובר שאין הרצועות מטמאות את הידיים, ופוסק הברטנורא שאין הלכה כרבי שמעון.',
  disputeStrip: [
    {
      id: 'tamei',
      label: 'דעת תנא קמא וההלכה',
      text: 'רצועות תפילין המחוברות לתפילין נכללו בגזירת ספרים ומטמאות את הידיים.',
    },
    {
      id: 'machloket',
      label: 'שיטת רבי שמעון',
      text: 'רבי שמעון פוטר את רצועות התפילין מטומאת ידיים; פוסק הרע״ב שאין הלכה כרבי שמעון.',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'רצועות עור כרוכות (מימין למטה) לצד יריעות ספר הקודש בגזירת טומאת ידיים',
    image: './illustrations/ch3-torah-scroll.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'reviit',
        text: 'גזירת ספרים ותפילין',
        target: { x: 560, y: 295 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'tamei',
        text: 'רצועות תפילין מטמאות',
        target: { x: 555, y: 515 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  plateCue: 'ch3-torah-scroll',
  bartenuraGroups: [
    {
      id: 'm3-3-bartenura',
      category: 'tamei',
      heading: 'פירוש הרע״ב: גזירת רצועות תפילין ופסק ההלכה',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
