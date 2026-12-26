import canonical from '../canonical/p1-m5.json' with { type: 'json' };

export const MISHNAH_P1_M5 = {
  id: '1-5',
  tractate: 'מסכת ידיים',
  chapterNum: 'פרק א׳',
  mishnahNum: 'משנה ה׳',
  title: 'מי הנחתום, הכשרים לתת לידיים וגדרי כוח נותן',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'מים שהאופה (הנחתום) מטביל בהם כיכרות לחם נקיות (גלוסקין) פסולים כי נעשתה מלאכה בגוף המים, אך אם טבל ידיו במים ומרח את הכיכרות בידו המים שבכלי נותרים כשרים. בהמשך מלמדת המשנה שנטילת ידיים מצריכה כוח נותן ולא דעת או כוח אדם דווקא: לכן הכול כשרים לתת לידיים אפילו חרש, שוטה וקטן; וכן כשרים המניח חבית בין ברכיו ונוטל, המטה חבית על צידה והקוף הנוטל לידיים. רבי יוסי פוסל בקוף ובמטה חבית על צידה, והברטנורא פוסק שאין הלכה כרבי יוסי.',
  categories: [
    {
      id: 'tamei',
      label: 'טבילת גלוסקין במים',
      meaning: 'נעשתה מלאכה בגוף המים שבכלי',
      rule: 'אין טבילת כיכרות מועילה\u00A0✕ · הדחת ידיו בלבד\u00A0✓',
    },
    {
      id: 'reviit',
      label: 'כוח נותן (חבית וברכיים)',
      meaning: 'חרש, שוטה וקטן, חבית בין ברכיו ועל צידה',
      rule: 'נטילה בכוח נותן\u00A0✓ · בלא דעת\u00A0✓',
    },
    {
      id: 'machloket',
      label: 'קוף והטיית חבית על צידה',
      meaning: 'רבי יוסי מצריך כוח אדם ישיר בשני אלו',
      rule: 'תנא קמא מכשיר\u00A0✓ · אין הלכה כרבי יוסי',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'כלי שפיכה ונטילה בכוח נותן: הטיית כלי וחבית, לצד כלי מדידה ואגירה',
    image: './illustrations/ch1-vessels.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'reviit',
        text: 'הטיית כלי בכוח נותן',
        target: { x: 410, y: 310 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'tahor',
        text: 'חרש, שוטה וקטן כשרים',
        target: { x: 590, y: 355 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'machloket',
        text: 'קוף ומטה חבית (מחלוקת)',
        target: { x: 580, y: 525 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  plateCue: 'ch1-vessels',
  bartenuraGroups: [
    {
      id: 'm1-5-baker',
      category: 'tamei',
      heading: 'מי הנחתום: הטבלת גלוסקין לעומת הדחת ידיים',
      entries: canonical.bartenuraEntries.slice(0, 3),
      noFigure: true,
    },
    {
      id: 'm1-5-barrel',
      category: 'reviit',
      heading: 'חבית בין ברכיו והטיית חבית על צידה',
      entries: canonical.bartenuraEntries.slice(3, 5),
      noFigure: true,
    },
    {
      id: 'm1-5-monkey',
      category: 'machloket',
      heading: 'נטילה על ידי קוף ומחלוקת רבי יוסי',
      entries: canonical.bartenuraEntries.slice(5, 8),
      noFigure: true,
    },
  ],
};
