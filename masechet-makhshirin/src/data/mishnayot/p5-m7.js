import canonical from '../canonical/p5-m7.json' with { type: 'json' };

export const MISHNAH_P5_M7 = {
  id: '5-7',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ה׳',
  mishnahNum: 'משנה ז׳',
  title: 'מים העולים בספינה, ברשתות דייגים, ובצירוף ספינה, מסמר ואוד',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch5-riverboat',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשנה מבחינה בין מים הנדבקים בכלי שיט ודיג באגב לבין שימוש יזום במים לחיזוק כלים או כיבוי אש. המים העולים על דפנות הספינה, ב״עקל״ (שולי הספינה שאליהם מתנקזים המים) ובמשוטות, וכן המים העולים במצודות, ברשתות ובמכמרות הדיג — אינם בכי יותן, אלא אם כן ניערם להסיר מהם את המים. לעומת זאת, המוריד ספינה לים הגדול כדי לצרפה (לבדוק אם היא אטומה או לאטום את סדקיה במים), המוציא מסמר לוהט לגשם לחסמו, והמניח אוד בוער בגשם כדי לכבותו — בכולם הוא חפץ בפעולת המים, ולכן הרי זה בכי יותן.',
  categories: [
    {
      id: 'lo-ki-yutan',
      label: 'ספינה, עקל, משוטות ורשתות',
      meaning: 'המים נדבקים בהם באגב השיט והדיג בלא כוונה למים (אלא אם ניער)',
      rule: 'אינן בכי יותן\u00A0✕',
    },
    {
      id: 'ki-yutan',
      label: 'צירוף ספינה ומסמר',
      meaning: 'בדיקת הספינה ואטימת סדקיה במים, או חיסום מסמר מלובן בגשם',
      rule: 'הרי זה בכי יותן\u00A0✓',
    },
    {
      id: 'ki-yutan',
      label: 'כיבוי אוד בגשמים',
      meaning: 'הניח עץ בוער בגשם במכוון כדי שהמים יכבוהו',
      rule: 'הרי זה בכי יותן\u00A0✓',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'ספינת נהר ומשוטות עם סל פירות: מי השיט אינם מכשירים, אך השריית הספינה לצירוף בכי יותן',
    image: './illustrations/ch5-riverboat.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'משוטות ורשתות — טהור',
        target: { x: 350, y: 405 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'lo-ki-yutan',
        text: 'סל פירות בתוך הספינה',
        target: { x: 565, y: 375 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'ki-yutan',
        text: 'צירוף גוף הספינה בים',
        target: { x: 525, y: 455 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm5-7-sfina',
      category: 'lo-ki-yutan',
      heading: 'עקל הספינה וניעור רשתות הדייגים',
      entries: canonical.bartenuraEntries.slice(0, 2),
      noFigure: true,
    },
    {
      id: 'm5-7-tsiruf',
      category: 'ki-yutan',
      heading: 'צירוף הספינה, חיסום המסמר וכיבוי האוד בגשמים',
      entries: canonical.bartenuraEntries.slice(2),
      noFigure: true,
    },
  ],
};
