import canonical from '../canonical/p1-m3.json' with { type: 'json' };

export const MISHNAH_P1_M3 = {
  id: '1-3',
  tractate: 'מסכת ידיים',
  chapterNum: 'פרק א׳',
  mishnahNum: 'משנה ג׳',
  title: 'מים פסולים: סרוחים, משוני מראה ומים שנעשתה בהם מלאכה',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשנה מונה שלושה פסולים בגוף מי הנטילה: מים שנפסלו משתיית בהמה מחמת סרחון פסולים בכלים אך כשרים בקרקע להטבלה כמקווה (ואם נפסלו מחמת טיט פסולים אף בקרקע); מים שנפלו לתוכם דיו, קומוס או קנקנתום ונשתנה מראיהם פסולים; ומים שעשה בהם מלאכה או שרה בהם פתו פסולים כי נתבטלו מתורת מים. שמעון התימני מתיר כשנתכוון לשרות פתו במים אלו ונפלה לאחרים בלא כוונה, והברטנורא פוסק שאין הלכה כשמעון התימני.',
  categories: [
    {
      id: 'tahor',
      label: 'מים סרוחים בקרקע',
      meaning: 'הטבלת ידיים במקווה שבקרקע (שלא מטיט)',
      rule: 'להטבלת ידיים\u00A0✓ · פסולים לנטילה מכלי\u00A0✕',
    },
    {
      id: 'tamei',
      label: 'שינוי מראה ומלאכה',
      meaning: 'דיו, קומוס, קנקנתום, מלאכה ושריית פת',
      rule: 'פסולים לנטילה · בטלו מתורת מים',
    },
    {
      id: 'machloket',
      label: 'שרייה בלא כוונה',
      meaning: 'נפלה פתו למים אחרים (שמעון התימני)',
      rule: 'חכמים פוסלים · אין הלכה כשמעון התימני',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'מים כשרים בנטילה ובאגן אבן מול צלוחית מים משוני מראה (מימין למטה)',
    image: './illustrations/ch1-water.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'reviit',
        text: 'מים זכים הראויים לשתייה',
        target: { x: 590, y: 270 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'tahor',
        text: 'מים בקרקע כשרים להטבלה',
        target: { x: 425, y: 510 },
        pos: { x: 245, y: 668 },
      },
      {
        category: 'tamei',
        text: 'שינוי מראה בדיו וקומוס',
        target: { x: 545, y: 550 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  plateCue: 'ch1-water',
  bartenuraGroups: [
    {
      id: 'm1-3-behema',
      category: 'tahor',
      heading: 'מים שנפסלו משתיית בהמה: כלי מול קרקע',
      entries: canonical.bartenuraEntries.slice(0, 3),
      noFigure: true,
    },
    {
      id: 'm1-3-color',
      category: 'tamei',
      heading: 'חומרי הצביעה הפוסלים בשינוי מראה',
      entries: canonical.bartenuraEntries.slice(3, 5),
      noFigure: true,
    },
    {
      id: 'm1-3-melacha',
      category: 'machloket',
      heading: 'מים שנעשתה בהם מלאכה ומחלוקת שמעון התימני',
      entries: canonical.bartenuraEntries.slice(5, 7),
      noFigure: true,
    },
  ],
};
