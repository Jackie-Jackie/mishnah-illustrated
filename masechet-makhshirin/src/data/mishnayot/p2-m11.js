import canonical from '../canonical/p2-m11.json' with { type: 'json' };

export const MISHNAH_P2_M11 = {
  id: '2-11',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ב׳',
  mishnahNum: 'משנה י״א',
  title: 'תערובת פירות משנים שונות במחזור השמיטה',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch2-roof-market',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'במשנה החותמת את פרק ב׳ מסתיים קובץ הלכות הרוב בתערובת פירות של שתי שנים סמוכות במחזור השמיטה: שנה שנייה (מעשר שני) עם שלישית (מעשר עני), שלישית עם רביעית, רביעית עם חמישית, חמישית עם שישית, שישית עם שביעית (קדושת שביעית ופטור ממעשר), ושביעית עם מוצאי שביעית. כאשר שנה אחת רבה על חברתה, הולכים אחר הרוב; וכאשר הם מחצה למחצה, מחמירים כשתי השנים גם יחד — הן במעשר שני ומעשר עני והן בקדושת שביעית וביעור.',
  categories: [
    {
      id: 'lo-ki-yutan',
      label: 'רוב משנה אחת',
      meaning: 'פירות שנה אחת רבו על פירות השנה הסמוכה לה',
      rule: 'הולכים אחר הרוב\u00A0✓',
    },
    {
      id: 'safek',
      label: 'מחצה למחצה: מעשר שני ועני',
      meaning: 'מחלל מעשר אחד על מעות לירושלים ונותן הפירות לעניים',
      rule: 'חושש לשני המעשרות',
    },
    {
      id: 'mashkeh',
      label: 'מחצה למחצה: ספק שביעית',
      meaning: 'חייבים במעשר וגם נוהגים בהם קדושת שביעית וביעור',
      rule: 'להחמיר משני הצדדים\u00A0✓',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'סל פירות ושיבולים משנות השמיטה: תערובת שתי שנים נידונה לפי הרוב, ומחצה להחמיר',
    image: './illustrations/ch2-roof-market.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'שיבולי מעשר שני ועני',
        target: { x: 475, y: 415 },
        pos: { x: 245, y: 668 },
      },
      {
        category: 'mashkeh',
        text: 'זיתים וירקות — שביעית',
        target: { x: 635, y: 430 },
        pos: { x: 755, y: 668 },
      },
      {
        category: 'safek',
        text: 'מחצה למחצה — להחמיר',
        target: { x: 525, y: 250 },
        pos: { x: 500, y: 95 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm2-11-bartenura',
      category: 'safek',
      heading: 'סדר מעשרות השמיטה וכיצד מחמירים במחצה למחצה',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
