import canonical from '../canonical/p6-m3.json' with { type: 'json' };

export const MISHNAH_P6_M3 = {
  id: '6-3',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ו׳',
  mishnahNum: 'משנה ג׳',
  title: 'חזקות טהרה וטומאה בביצים, בדגים ובציר, ונאמנות עם הארץ',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch6-rooftop-trays',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשנה ממשיכה בפירוט חזקות ההכשר והטומאה בשוק: כל הביצים בחזקת טהרה, חוץ מביצי מוכרי משקין הנוגעים בהן בידיים רטובות — ואם הם מוכרים עמהן גם פירות יבשים, חזקה שמנגבים ידיהם והביצים טהורות. כל הדגים בחזקת טומאה מחמת ההכשר במים (רבי יהודה מטהר בשלושה מיני דגים שאין נותנים עליהם מים אחר מיתתם, ואין הלכה כמותו). וכל הציר בחזקת טומאה שסתמו מעורב במים. ועם הארץ נאמן להעיד על כולם שלא הוכשרו וטהורים הם, חוץ מעל דגים שאין רגילים להפקיד אצלו. רבי אליעזר בן יעקב מוסיף (וכך ההלכה) שציר טהור שנפלו לתוכו מים כלשהו נעשה מיד בחזקת טמא.',
  categories: [
    {
      id: 'lo-ki-yutan',
      label: 'ביצים (ופירות יבשים עמהן)',
      meaning: 'בחזקת טהרה, מלבד אצל מוכרי משקין שאינם מוכרים פירות יבשים',
      rule: 'בחזקת טהרה\u00A0✓',
    },
    {
      id: 'ki-yutan',
      label: 'דגים וציר (ורבי אליעזר בן יעקב)',
      meaning: 'חזקה שהוכשרו במים · ציר טהור שנטפו לתוכו מים כלשהו טמא (הלכה)',
      rule: 'בחזקת טומאה',
    },
    {
      id: 'safek',
      label: 'נאמנות עם הארץ',
      meaning: 'נאמן לומר שלא הוכשרו על כולם חוץ מדגים (שאין מפקידים בידו)',
      rule: 'נאמן בביצים וציר, לא בדגה',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'פירות יבשים ומצרכי השוק: מכירת פירות יבשים מטהרת ביצים, ודגים וציר בחזקת טומאה',
    image: './illustrations/ch6-rooftop-trays.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'פירות יבשים — טהורות',
        target: { x: 615, y: 270 },
        pos: { x: 500, y: 95 },
      },
      {
        category: 'safek',
        text: 'נאמנות עם הארץ בפירות',
        target: { x: 430, y: 425 },
        pos: { x: 245, y: 668 },
      },
      {
        category: 'ki-yutan',
        text: 'ציר שנטפו בו מים — טמא',
        target: { x: 565, y: 425 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm6-3-beitzim',
      category: 'lo-ki-yutan',
      heading: 'חזקת הביצים והדגים ודעת רבי יהודה בשלושה מיני דגים',
      entries: canonical.bartenuraEntries.slice(0, 6),
      noFigure: true,
    },
    {
      id: 'm6-3-tsir',
      category: 'ki-yutan',
      heading: 'חזקת הציר, נאמנות עם הארץ והלכה כרבי אליעזר בן יעקב',
      entries: canonical.bartenuraEntries.slice(6),
      noFigure: true,
    },
  ],
};
