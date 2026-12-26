import canonical from '../canonical/p2-m2.json' with { type: 'json' };

export const MISHNAH_P2_M2 = {
  id: '2-2',
  tractate: 'מסכת ידיים',
  chapterNum: 'פרק ב׳',
  mishnahNum: 'משנה ב׳',
  title: 'מים ראשונים ושניים שנפלו לארץ, קיסם או צרור על היד ובריית המים',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'הנוטל ראשונים (בפחות מרביעית) למקום אחד ושניים למקום אחר, כיכר תרומה הנופל על הראשונים נטמא ועל השניים טהור. אך אם שפך שניהם למקום אחד ונפל כיכר, הוא טמא, שהמים השניים מטהרים רק את הראשונים שעל גבי היד ולא את אלו שנפלו לארץ. מאותו כלל: אם נמצא קיסם או צרור על ידיו אחר הראשונים, ידיו טמאות אף שנתן שניים. רבן שמעון בן גמליאל מטהר בדבר הגדל במים (יבחושים ויתושים), ופוסק הברטנורא שאין הלכה כמותו.',
  categories: [
    {
      id: 'tamei',
      label: 'ראשונים בארץ או מעורבים',
      meaning: 'כיכר תרומה שנפל על ראשונים או על תערובתם',
      rule: 'הכיכר נטמא · שניים מטהרים רק שעל היד',
    },
    {
      id: 'tahor',
      label: 'מים שניים במקום נפרד',
      meaning: 'נפל כיכר תרומה על השניים בלבד',
      rule: 'הכיכר טהור\u00A0✓ · השניים טהורים\u00A0✓',
    },
    {
      id: 'machloket',
      label: 'קיסם, צרור ובריית המים',
      meaning: 'חציצה או מים שעל צרור; מחלוקת רשב״ג',
      rule: 'ידיו טמאות · אין הלכה כרבן שמעון בן גמליאל',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'מים ראשונים (משמאל) ומים שניים (מימין) לצד אגן ההיקוות וכיכר תרומה',
    image: './illustrations/ch2-two-pours.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'tamei',
        text: 'ראשונים מטמאים כיכר בארץ',
        target: { x: 380, y: 295 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'tahor',
        text: 'שניים מטהרים שעל היד',
        target: { x: 615, y: 295 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'machloket',
        text: 'כיכר תרומה ודין צרור',
        target: { x: 620, y: 535 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  plateCue: 'ch2-two-pours',
  bartenuraGroups: [
    {
      id: 'm2-2-places',
      category: 'tamei',
      heading: 'ראשונים ושניים שנפלו לשני מקומות או למקום אחד',
      entries: canonical.bartenuraEntries.slice(0, 4),
      noFigure: true,
    },
    {
      id: 'm2-2-splinter',
      category: 'reviit',
      heading: 'קיסם או צרור על היד: שני פירושי הרע״ב',
      entries: canonical.bartenuraEntries.slice(4, 6),
      noFigure: true,
    },
    {
      id: 'm2-2-briyat',
      category: 'machloket',
      heading: 'בריית המים: שיטת רבן שמעון בן גמליאל וההלכה',
      entries: canonical.bartenuraEntries.slice(6, 7),
      noFigure: true,
    },
  ],
};
