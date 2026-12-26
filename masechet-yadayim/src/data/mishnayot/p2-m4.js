import canonical from '../canonical/p2-m4.json' with { type: 'json' };

export const MISHNAH_P2_M4 = {
  id: '2-4',
  tractate: 'מסכת ידיים',
  chapterNum: 'פרק ב׳',
  mishnahNum: 'משנה ד׳',
  title: 'ספקות במי הנטילה וכלל ספק ידיים ליטמא, לטמא וליטהר',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'הואיל וטומאת ידיים היא מדברי סופרים, הקלו חכמים בכל ספקותיה: ספק אם נעשתה במים מלאכה, ספק אם יש בהם כשיעור, וספק אם המים טמאים, הרי הם כשרים וטהורים. הכלל הרחב הוא שספק הידיים בין ליטמא, בין לטמא תרומה ובין ליטהר הוא טהור (ורבי יוסי מחמיר בספק ליטהר, ופוסק הברטנורא שאין הלכה כרבי יוסי). בהמשך מדגימה המשנה חמישה מקרי ספק בין ידיים לבין שני כיכרות, ובכולם נשאר הטהור בטהרתו והטמא בטומאתו.',
  categories: [
    {
      id: 'tahor',
      label: 'ספקות במי הנטילה',
      meaning: 'ספק מלאכה, ספק כשיעור וספק טומאה במים',
      rule: 'ספקם טהור\u00A0✓ · כשרים לנטילה\u00A0✓',
    },
    {
      id: 'machloket',
      label: 'ספק ידיים ומחלוקת רבי יוסי',
      meaning: 'ליטמא, לטמא תרומה וליטהר',
      rule: 'חכמים מטהרים בכולם\u00A0✓ · אין הלכה כרבי יוסי',
    },
    {
      id: 'reviit',
      label: 'חמשת מקרי הכיכרות',
      meaning: 'ספק מגע בין ידיים לכיכרות טמאים וטהורים',
      rule: 'הידיים והכיכרות כמות שהיו\u00A0✓',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'כד מים בטיפות ספק (משמאל), כוס מידה מאבן (מימין) ומפת ניגוב (למטה)',
    image: './illustrations/ch2-doubts.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'machloket',
        text: 'ספק מלאכה וספק טומאה',
        target: { x: 440, y: 395 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'reviit',
        text: 'ספק אם יש בהם כשיעור',
        target: { x: 605, y: 415 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'tahor',
        text: 'ספק ידיים וכיכרות טהור',
        target: { x: 430, y: 505 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  plateCue: 'ch2-doubts',
  bartenuraGroups: [
    {
      id: 'm2-4-water-doubts',
      category: 'machloket',
      heading: 'ספקות במי הנטילה ומחלוקת רבי יוסי בספק ליטהר',
      entries: canonical.bartenuraEntries.slice(0, 3),
      noFigure: true,
    },
    {
      id: 'm2-4-loaves',
      category: 'tahor',
      heading: 'ביאור חמשת מקרי הספק בידיים ובשני כיכרות',
      entries: canonical.bartenuraEntries.slice(3, 7),
      noFigure: true,
    },
  ],
};
