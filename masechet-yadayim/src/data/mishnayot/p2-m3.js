import canonical from '../canonical/p2-m3.json' with { type: 'json' };

export const MISHNAH_P2_M3 = {
  id: '2-3',
  tractate: 'מסכת ידיים',
  chapterNum: 'פרק ב׳',
  mishnahNum: 'משנה ג׳',
  title: 'גבול הפרק, צירוף שתי ידיים בשניים, שפשוף היד ונטילת רבים יחד',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'הידיים מיטמאות ומיטהרות עד הפרק בלבד: אם רק השניים יצאו חוץ לפרק וחזרו ליד, היד טהורה; ואם גם הראשונים יצאו חוץ לפרק וחזרו עם השניים, היד טמאה. המשנה דנה גם בהבדל בין הנוטל ראשונים ליד אחת ונמלך לשתיהן (טמאות) לבין ראשונים לשתיהן ונמלך לאחת (טהורה), בשפשוף יד טהורה בחברתה הטמאה (טמאה) לעומת בראשו או בכותל (טהורה), ובנטילת ארבעה וחמישה יחד ובלבד שירפו ידיהם.',
  categories: [
    {
      id: 'reviit',
      label: 'גבול הפרק וחזרת המים',
      meaning: 'השניים מטהרים רק עד הפרק',
      rule: 'ראשונים עד הפרק\u00A0✓ · חזרו מחוץ לפרק — פסולים',
    },
    {
      id: 'tamei',
      label: 'צירוף ושפשוף בחברתה',
      meaning: 'נמלך מאחת לשתיהן או שפשף ביד טמאה',
      rule: 'ידיו טמאות · שפשף בראשו או בכותל\u00A0✓',
    },
    {
      id: 'tahor',
      label: 'נטילת ארבעה וחמישה יחד',
      meaning: 'זה בצד זה או זה על גבי זה',
      rule: 'ירפו ידיהם לבוא המים\u00A0✓ · בלא חציצה\u00A0✓',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'שתי השפיכות עד הפרק (משמאל ומימין) והאגן הקולט את המים (במרכז למטה)',
    image: './illustrations/ch2-two-pours.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'reviit',
        text: 'ראשונים עד גבול הפרק',
        target: { x: 380, y: 295 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'tahor',
        text: 'שניים מטהרים עד הפרק',
        target: { x: 615, y: 295 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'tamei',
        text: 'מים שחזרו מחוץ לפרק',
        target: { x: 495, y: 465 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  plateCue: 'ch2-two-pours',
  bartenuraPages: [
    [
      {
        id: 'm2-3-perek',
        category: 'reviit',
        heading: 'מים שיצאו חוץ לפרק וחזרו ליד',
        entries: canonical.bartenuraEntries.slice(0, 1),
        noFigure: true,
      },
      {
        id: 'm2-3-one-two',
        category: 'tamei',
        heading: 'נטל ראשונים ליד אחת ונמלך לשתי ידיו: פירוש רבותיו ופירוש הרמב״ם',
        entries: canonical.bartenuraEntries.slice(1, 2),
        noFigure: true,
      },
    ],
    [
      {
        id: 'm2-3-rubbing',
        category: 'machloket',
        heading: 'שפשפה בחברתה לעומת שפשפה בראשו או בכותל',
        entries: canonical.bartenuraEntries.slice(2, 5),
        noFigure: true,
      },
      {
        id: 'm2-3-group',
        category: 'tahor',
        heading: 'נטילת ארבעה וחמישה יחד ותנאי ההרפיה',
        entries: canonical.bartenuraEntries.slice(5, 7),
        noFigure: true,
      },
    ],
  ],
};
