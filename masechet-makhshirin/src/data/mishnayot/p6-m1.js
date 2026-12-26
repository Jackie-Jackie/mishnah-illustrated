import canonical from '../canonical/p6-m1.json' with { type: 'json' };

export const MISHNAH_P6_M1 = {
  id: '6-1',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ו׳',
  mishnahNum: 'משנה א׳',
  title: 'המעלה פירותיו לגג מפני הכנימה וירד עליהם טל',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch6-rooftop-trays',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'פרק ו׳ פותח בהעלאת פירות לגג, המובילה אל חזקות טומאה בשוק ואל המשנה המרכזית של שבעת המשקין. המעלה פירותיו לגג כדי לשמרם מפני התולעים (״מפני הכנימה״) וירד עליהם טל בלילה — אינם בכי יותן כי לא התכוון לטל; אך אם העלה אותם לגג מתוך כוונה שיירד עליהם הטל — הרי זה בכי יותן. ואם העלה אותם חרש, שוטה או קטן, אפילו חשב שיירד עליהם הטל אינם בכי יותן, משום שיש להם מעשה (כגון אם היו שופכים טל בידיהם) ואין להם מחשבה.',
  categories: [
    {
      id: 'lo-ki-yutan',
      label: 'מפני הכנימה (בלא כוונה לטל)',
      meaning: 'העלה פירות לגג להגן עליהם מתולעים וירד טל מאליו',
      rule: 'אינם בכי יותן\u00A0✕',
    },
    {
      id: 'ki-yutan',
      label: 'התכוון שיירד עליהם הטל',
      meaning: 'בר דעת שהעלה פירותיו לגג כדי שהטל ירטיבם',
      rule: 'הרי זה בכי יותן\u00A0✓',
    },
    {
      id: 'safek',
      label: 'חרש, שוטה וקטן',
      meaning: 'אף שחשבו לטל אינו מכשיר (בשונה משפך טל במעשה ממש)',
      rule: 'יש להם מעשה ואין להם מחשבה\u00A0✕',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'מגשי תאנים, ענבים ושום על הגג בטל הבוקר: הכוונה להגן מכנימה אינה מכשירה בטל',
    image: './illustrations/ch6-rooftop-trays.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'מעקה הגג — מפני הכנימה',
        target: { x: 395, y: 275 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'ki-yutan',
        text: 'התכוון לטל — בכי יותן',
        target: { x: 615, y: 270 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'safek',
        text: 'קטן שהעלה — אין לו מחשבה',
        target: { x: 430, y: 425 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm6-1-bartenura',
      category: 'lo-ki-yutan',
      heading: 'פירוש כנימה, כוונה לטל ומעשה מול מחשבה בחרש שוטה וקטן',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};
