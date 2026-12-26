import canonical from '../canonical/p3-m2.json' with { type: 'json' };

export const MISHNAH_P3_M2 = {
  id: '3-2',
  tractate: 'מסכת טבול יום',
  chapterNum: 'פרק ג׳',
  mishnahNum: 'משנה ב׳',
  title: 'ירק של תרומה וביצה טרופה נתונה על גביו',
  plateCue: 'ch3-garlic-peels',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'ירקות וקלחים בשכבות — בירק תרומה עם ביצה טרופה נפסל הקלח שכנגד המגע בלבד, ובכובע חלול אינו חיבור',
    image: './illustrations/ch3-garlic-peels.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'pasul',
        text: 'הקלח שכנגד המגע — פסול',
        target: { x: 395, y: 365 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'tahor',
        text: 'כמין כובע — אינו חיבור',
        target: { x: 545, y: 295 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'tahor',
        text: 'שאר הקלחים — טהורים',
        target: { x: 590, y: 455 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'ירק של תרומה שנתון בקערה או באילפס וביצה טרופה (חולין, שאין תרומה בביצה) יצוקה על גביו: אף שטבול יום אינו פוסל חולין, מגעו בביצה מהווה חיבור לירק שתחתיה, אך אינו פוסל אלא את הקלח שכנגד מקום המגע בלבד ושאר הקלחים טהורים. רבי יוסי מחמיר שפסל את כל השכבה העליונה, ואין הלכה כמותו. ואם התנפחה הביצה בבישול ונעשתה כמין כובע חלול מעל הירק, אינה חיבור כלל.',
  categories: [
    {
      id: 'pasul',
      label: 'קלח שכנגד המגע (להלכה)',
      meaning: 'הביצה הטרופה מחברת נקודתית לירק התרומה',
      rule: 'רק הקלח שכנגדו נפסל · שאר הקלחים טהורים\u00A0✓',
    },
    {
      id: 'machloket',
      label: 'שיטת רבי יוסי',
      meaning: 'רואה בכל הקלחים העליונים שתחת הביצה חיבור אחד',
      rule: 'אין הלכה כרבי יוסי\u00A0✕ · הלכה כתנא קמא\u00A0✓',
    },
    {
      id: 'tahor',
      label: 'ביצה שנתנפחה כמין כובע',
      meaning: 'חלולה תחתיה ואינה דבוקה בגוף הירק',
      rule: 'אינה חיבור · כל הירק טהור\u00A0✓',
    },
  ],
  bartenuraGroups: [
    {
      id: 'm3-2-egg',
      category: 'pasul',
      heading: 'א׳. ירק תרומה תחת ביצה טרופה — חיבור מקומי לקלח שכנגד המגע',
      entries: canonical.bartenuraEntries.slice(0, 3),
      noFigure: true,
    },
    {
      id: 'm3-2-cap',
      category: 'tahor',
      heading: 'ב׳. שיטת רבי יוסי ודין ביצה שנתנפחה כמין כובע',
      entries: canonical.bartenuraEntries.slice(3, 5),
      noFigure: true,
    },
  ],
};
