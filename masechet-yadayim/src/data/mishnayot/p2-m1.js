import canonical from '../canonical/p2-m1.json' with { type: 'json' };

export const MISHNAH_P2_M1 = {
  id: '2-1',
  tractate: 'מסכת ידיים',
  chapterNum: 'פרק ב׳',
  mishnahNum: 'משנה א׳',
  title: 'שטיפה אחת ליד אחת או לשתי ידיים וכיכר תרומה שנפל על המים',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'פרק ב׳ עוסק בפרטי דיני שתי השפיכות ובטומאת המים הראשונים. הנוטל ידו אחת בשטיפה אחת ידו טהורה (גם מפחות מרביעית הבאים משיירי טהרה), ואילו בנוטל שתי ידיו בשטיפה אחת מטמא רבי מאיר עד שייטול מרביעית, ופוסק הברטנורא שאין הלכה כרבי מאיר (ומביא שני פירושים למשמעות שטיפה אחת, מרבותיו ומהרמב״ם). נטל ראשונים מרביעית בבת אחת ונפל עליהם כיכר תרומה, הכיכר טהור כי הרביעית מטהרת גם את עצמה, ורבי יוסי מטמא.',
  categories: [
    {
      id: 'tahor',
      label: 'שטיפה אחת ליד אחת',
      meaning: 'ואף משיירי טהרה שנותרו בכלי',
      rule: 'ידו טהורה\u00A0✓ · בנטילה עד הפרק\u00A0✓',
    },
    {
      id: 'reviit',
      label: 'שתי ידיים ורביעית בבת אחת',
      meaning: 'מחלוקת רבי מאיר וחכמים בשטיפה אחת',
      rule: 'רביעית מטהרת אף את המים\u00A0✓ · אין הלכה כרבי מאיר',
    },
    {
      id: 'machloket',
      label: 'נפל כיכר של תרומה',
      meaning: 'על מים ראשונים שנטל מרביעית',
      rule: 'תנא קמא מטהר\u00A0✓ · רבי יוסי מטמא',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'שטיפה ראשונה ושנייה אל האגן לצד כיכר לחם של תרומה (מימין למטה)',
    image: './illustrations/ch2-two-pours.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'reviit',
        text: 'שטיפה אחת ממי רביעית',
        target: { x: 380, y: 295 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'tahor',
        text: 'מים שניים לטהר הראשונים',
        target: { x: 615, y: 295 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'machloket',
        text: 'כיכר תרומה שנפל על המים',
        target: { x: 620, y: 535 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  plateCue: 'ch2-two-pours',
  bartenuraGroups: [
    {
      id: 'm2-1-shtifa',
      category: 'reviit',
      heading: 'שטיפה אחת ליד אחת ולשתי ידיים: שני פירושי הרע״ב והרמב״ם',
      entries: canonical.bartenuraEntries.slice(0, 1),
      noFigure: true,
    },
    {
      id: 'm2-1-terumah',
      category: 'machloket',
      heading: 'כיכר תרומה שנפל על מים ראשונים מרביעית ומחלוקת רבי יוסי',
      entries: canonical.bartenuraEntries.slice(1, 4),
      noFigure: true,
    },
  ],
};
