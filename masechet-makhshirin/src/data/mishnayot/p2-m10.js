import canonical from '../canonical/p2-m10.json' with { type: 'json' };

export const MISHNAH_P2_M10 = {
  id: '2-10',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ב׳',
  mishnahNum: 'משנה י׳',
  title: 'פירות שנמצאו בדרך ואוצר שישראל וגויים מטילים לתוכו',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch2-roof-market',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשנה מיישמת את כללי הרוב לדיני מעשרות ודמאי. המוצא פירות בדרך: אם רוב אנשי המקום מכניסים פירותיהם לבתיהם (שדרכם לעשר תחילה או שטרם נתחייבו במכירה) הפירות פטורים ממעשר; אם רובם מביאים למכור בשוק חייבים במעשר; ובמחצה למחצה דינם כדמאי. באוצר תבואה שישראל וגויים מניחים בו יחד נחלקו רבי מאיר וחכמים ביסוד השאלה אם יש קניין לנכרי בארץ ישראל להפקיע ממעשר: לדעת רבי מאיר אין קניין לנכרי ולכן רוב גויים או מחצה למחצה הם ודאי טבל; ואילו חכמים (וכך ההלכה) סוברים שיש קניין לנכרי, ולכן גם אם רובם גויים וישראל אחד מטיל לתוכו, הכול דמאי.',
  categories: [
    {
      id: 'lo-ki-yutan',
      label: 'פירות בדרך (רוב לבתים)',
      meaning: 'רוב אנשי המקום מכניסים לבתיהם (ואם רוב למכירה בשוק: חייב)',
      rule: 'פטור ממעשר\u00A0✕',
    },
    {
      id: 'safek',
      label: 'אוצר מעורב: רבי מאיר',
      meaning: 'סובר שאין קניין לנכרי בארץ ישראל להפקיע ממעשר',
      rule: 'רוב גויים או מחצה: ודאי טבל',
    },
    {
      id: 'ki-yutan',
      label: 'אוצר מעורב: חכמים (הלכה)',
      meaning: 'יש קניין לנכרי; די בישראל אחד כדי לחייב מספק',
      rule: 'אפילו ישראל אחד: הכול דמאי\u00A0✓',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'סל פירות ותבואה בדרך ובאוצר מעורב: פטור, דמאי וחיוב מעשר לפי הרוב וקניין בארץ ישראל',
    image: './illustrations/ch2-roof-market.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'הכנסה לבתים — פטור',
        target: { x: 525, y: 250 },
        pos: { x: 500, y: 95 },
      },
      {
        category: 'ki-yutan',
        text: 'שיבולי אוצר — דמאי',
        target: { x: 475, y: 415 },
        pos: { x: 245, y: 668 },
      },
      {
        category: 'safek',
        text: 'פירות למכירה בשוק — חייב',
        target: { x: 635, y: 430 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm2-10-derech',
      category: 'lo-ki-yutan',
      heading: 'פירות שנמצאו בדרך: הכנסה לבית לעומת מכירה בשוק',
      entries: canonical.bartenuraEntries.slice(0, 2),
      noFigure: true,
    },
    {
      id: 'm2-10-otzar',
      category: 'ki-yutan',
      heading: 'אוצר מעורב: מחלוקת רבי מאיר וחכמים בקניין נכרי בארץ ישראל',
      entries: canonical.bartenuraEntries.slice(2),
      noFigure: true,
    },
  ],
};
