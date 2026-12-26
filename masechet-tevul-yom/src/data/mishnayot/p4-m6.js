import canonical from '../canonical/p4-m6.json' with { type: 'json' };

export const MISHNAH_P4_M6 = {
  id: '4-6',
  compactSheet1: true,
  tractate: 'מסכת טבול יום',
  chapterNum: 'פרק ד׳',
  mishnahNum: 'משנה ו׳',
  title: 'כדומים האשקלונים, כלי הגורן ומסרק — דבר חדש חידשו הסופרים',
  plateCue: 'ch4-grain-baskets',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'שיבולי חיטה ושעורה בסלי הגורן — כדומים האשקלונים וכלי הגורן ומסרק שתיקנו שן אחת במתכת',
    image: './illustrations/ch4-grain-baskets.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'pasul',
        text: 'כלי הגורן ומסרק במתכת',
        target: { x: 400, y: 345 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'machloket',
        text: 'דבר חדש חידשו הסופרים',
        target: { x: 585, y: 390 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשך דברי סופרים בטומאת כלים, וחתימת דברי רבי יהושע על כל התקנות שמן משנה ב׳ ועד כאן: הכדומים האשקלונים (מתקני עץ או ברזל עם אנקולים לתליית צלוחיות או להעלאת כלים מבור) שנשברו אך האונקל שלהם קיים — טמאים; וכן המעבר, המזרה והמגוב (כלי הגורן לניקוי וזריית תבואה) ומסרק של ראש שניטלה אחת משיניהם והחליפוה במתכת — טמאים. ועל כולן (מהאישה טבולת יום במשנה ב׳ ועד כאן) אמר רבי יהושע: דבר חדש חידשו הסופרים, ואין לי מה להשיב.',
  categories: [
    {
      id: 'pasul',
      label: 'כדומים האשקלונים',
      meaning: 'נשברו אך נותרה בהם האונקלי (הוו) קיימת',
      rule: 'הרי אלו טמאים · עדיין ראויים לשימוש התלייה',
    },
    {
      id: 'mashkeh',
      label: 'מעבר, מזרה, מגוב ומסרק',
      meaning: 'כלי גורן ומסרק של ראש שתיקנו שן אחת במתכת',
      rule: 'הרי אלו טמאים · מקבלים טומאה מחמת המתכת',
    },
    {
      id: 'machloket',
      label: 'דברי רבי יהושע על כולם',
      meaning: 'עולים על כל הלכות משניות ב׳–ו׳ (כמבואר בתוספתא)',
      rule: 'דבר חדש חידשו הסופרים · ואין לי מה להשיב',
    },
  ],
  bartenuraGroups: [
    {
      id: 'm4-6-tools',
      category: 'pasul',
      heading: 'א׳. הכדומים האשקלונים וכלי הגורן — מעבר, מזרה ומגוב',
      entries: canonical.bartenuraEntries.slice(0, 3),
      noFigure: true,
    },
    {
      id: 'm4-6-yehoshua',
      category: 'machloket',
      heading: 'ב׳. תמיהת רבי יהושע ״דבר חדש חידשו הסופרים״ והסמיכות לדיני טבול יום',
      entries: canonical.bartenuraEntries.slice(3, 6),
      noFigure: true,
    },
  ],
};
