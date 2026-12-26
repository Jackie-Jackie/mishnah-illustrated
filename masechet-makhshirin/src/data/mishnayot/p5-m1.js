import canonical from '../canonical/p5-m1.json' with { type: 'json' };

export const MISHNAH_P5_M1 = {
  id: '5-1',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ה׳',
  mishnahNum: 'משנה א׳',
  title: 'הטובל בנהר ועבר בנהר אחר, או שדחפו חברו לנהר',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch5-riverboat',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'פרק ה׳ פותח בדין מים שלא לרצון המבטלים מים שקדמו להם לרצון: מי שטבל בנהר (ולכן המים שעליו לרצון ומכשירים) והיה לפניו בדרכו נהר אחר ונאלץ לעבור בו שלא לרצון — מי הנהר השני מטהרים ומבטלים את המים הראשונים, וכעת אין על גופו מים מכשירים כלל. וכן אם דחף אותו חברו השיכור (או את בהמתו שעליה מים לרצון) לתוך נהר, המים השניים שבאו שלא לרצון מטהרים את הראשונים. אולם אם דחפו כמשחק עמו — גם המים השניים נחשבים לרצון והרי זה בכי יותן.',
  categories: [
    {
      id: 'lo-ki-yutan',
      label: 'עבר בנהר שני שלא לרצון',
      meaning: 'מי המעבר השני שוטפים ומבטלים את מי הטבילה הראשונים',
      rule: 'טיהרו שניים את הראשונים\u00A0✓',
    },
    {
      id: 'lo-ki-yutan',
      label: 'דחפו חברו משכרותו',
      meaning: 'הנפילה לנהר (לאדם או לבהמה) הייתה שלא לרצון',
      rule: 'טיהרו שניים את הראשונים\u00A0✓',
    },
    {
      id: 'ki-yutan',
      label: 'דחפו כמשחק עמו',
      meaning: 'הדחיפה נעשתה מדעת ומתוך רצון ומשחק',
      rule: 'הרי זה בכי יותן\u00A0✓',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'מעבר נהר וסירה על המים: מי נהר שני שלא לרצון מבטלים ומטהרים את מי הטבילה הראשונים',
    image: './illustrations/ch5-riverboat.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'ki-yutan',
        text: 'טבילה ראשונה — לרצון',
        target: { x: 350, y: 405 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'lo-ki-yutan',
        text: 'פירות שלא הוכשרו מהשניים',
        target: { x: 565, y: 375 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'lo-ki-yutan',
        text: 'נהר שני — מטהר הראשונים',
        target: { x: 465, y: 525 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm5-1-nahar',
      category: 'lo-ki-yutan',
      heading: 'טבילה בנהר ומעבר בנהר שני',
      entries: canonical.bartenuraEntries.slice(0, 3),
      noFigure: true,
    },
    {
      id: 'm5-1-dachahu',
      category: 'ki-yutan',
      heading: 'דחיפה משכרות לעומת דחיפה במשחק',
      entries: canonical.bartenuraEntries.slice(3),
      noFigure: true,
    },
  ],
};
