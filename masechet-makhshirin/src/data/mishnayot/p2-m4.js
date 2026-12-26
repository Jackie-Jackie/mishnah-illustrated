import canonical from '../canonical/p2-m4.json' with { type: 'json' };

export const MISHNAH_P2_M4 = {
  id: '2-4',
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ב׳',
  mishnahNum: 'משנה ד׳',
  title: 'הטורף את גגו והמכבס כסותו וירדו עליהן גשמים',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch2-roof-market',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשנה ממשיכה בכלל הרוב במי שפיכות וגשמים: הטח את גגו בטיט (ובגרסת הרע״ב: המטהר את גגו) או המכבס את כסותו במים שסתמם מי שפיכות טמאים, וירדו עליהם גשמים טהורים, והגג או הבגד מנטפים — הולכים אחר הרוב (הניכר בכך שהטיפות נעשו עבות יותר), ומחצה למחצה טמא. רבי יהודה מקל וקובע שאפילו אם לא התעבו הטיפות, די בכך שקצב הטיפטוף התגבר כדי לדעת שרבו מי הגשמים; ואין הלכה כרבי יהודה.',
  categories: [
    {
      id: 'lo-ki-yutan',
      label: 'רוב מן הגשמים (טהור)',
      meaning: 'הטיפות עבו מאלו שנטפו בתחילה וניכר שרבו הגשמים',
      rule: 'הנטפים טהורים\u00A0✓',
    },
    {
      id: 'ki-yutan',
      label: 'רוב טמא או מחצה למחצה',
      meaning: 'מי השפיכות שטחו או כיבסו בהם הם הרוב או מחצה',
      rule: 'הנטפים טמאים',
    },
    {
      id: 'safek',
      label: 'שיטת רבי יהודה',
      meaning: 'די אם הוסיפו לנטף במהירות רבה יותר (אין הלכה כמותו)',
      rule: 'טהור לדעתו בלבד',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'גג רעפים מנטף מי גשמים: התעבות הטיפות מוכיחה שרוב הנטפים ממי הגשם הטהורים',
    image: './illustrations/ch2-roof-market.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'טיפות עבות — רוב גשמים',
        target: { x: 425, y: 335 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'safek',
        text: 'קצה הגג הטוח בטיט',
        target: { x: 525, y: 250 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'ki-yutan',
        text: 'מי שפיכות במחצה — טמא',
        target: { x: 565, y: 515 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm2-4-roof',
      category: 'lo-ki-yutan',
      heading: 'טיח הגג וכיבוס הכסות: הכרעה לפי רוב הגשמים',
      entries: canonical.bartenuraEntries.slice(0, 3),
      noFigure: true,
    },
    {
      id: 'm2-4-yehuda',
      category: 'safek',
      heading: 'שיטת רבי יהודה והפסיקה להלכה',
      entries: canonical.bartenuraEntries.slice(3),
      noFigure: true,
    },
  ],
};
