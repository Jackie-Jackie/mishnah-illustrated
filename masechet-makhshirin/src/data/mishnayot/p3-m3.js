import canonical from '../canonical/p3-m3.json' with { type: 'json' };

export const MISHNAH_P3_M3 = {
  id: '3-3',
  singlePage: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ג׳',
  mishnahNum: 'משנה ג׳',
  title: 'הרודה פת חמה ונתנה על פי חבית של יין',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch3-sweating-jug',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'הרודה פת חמה מן התנור (שנילושה במי פירות ולכן טרם הוכשרה לטומאה) ומניחה על פי חבית פתוחה של יין כדי שתקבל ריח וטעם: נחלקו שלושה תנאים אם האדים של היין מכשירים או מטמאים את הפת. רבי מאיר מטמא בכל פת, רבי יהודה מטהר בכל פת, ורבי יוסי (וכך פוסק הרע״ב להלכה) מחלק בין הדגנים: פת חיטים טהורה כי אינה שואבת, ואילו פת שעורים טמאה מפני שהשעורים שואבות את הבל היין.',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'חבית יין ודגנים: פת חיטים על פי החבית טהורה, ופת שעורים שואבת את הבל היין וטמאה',
    image: './illustrations/ch3-sweating-jug.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'mashkeh',
        text: 'פי חבית היין העולה בהבל',
        target: { x: 460, y: 215 },
        pos: { x: 500, y: 95 },
      },
      {
        category: 'lo-ki-yutan',
        text: 'חיטים — אינן שואבות',
        target: { x: 385, y: 515 },
        pos: { x: 245, y: 668 },
      },
      {
        category: 'ki-yutan',
        text: 'שעורים — שואבות (טמא)',
        target: { x: 605, y: 520 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm3-3-all',
      category: 'safek',
      heading: 'פירוש הרע״ב: פת חיטים מול פת שעורים על פי חבית יין',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
