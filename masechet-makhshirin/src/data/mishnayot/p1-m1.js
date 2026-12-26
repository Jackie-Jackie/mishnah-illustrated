import canonical from '../canonical/p1-m1.json' with { type: 'json' };

export const MISHNAH_P1_M1 = {
  id: '1-1',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק א׳',
  mishnahNum: 'משנה א׳',
  title: 'כלל ההכשר: תחילתו לרצון או סופו לרצון, ומשקין טמאים',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch1-rain-boughs',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשנה פותחת בכלל היסוד של מסכת מכשירין: אוכל אינו מוכשר לקבל טומאה אלא אם כן נרטב באחד משבעת המשקין מתוך רצון הבעלים (״בכי יותן״). מספיק שהרצון התקיים באחד משני השלבים: או שתחילת הגעת המשקה הייתה לרצון אף על פי שבסוף נפל על הפירות שלא לרצון, או שבתחילה בא שלא לרצון אך בסופו ניחא לו שנפל על הפירות. אולם משקין טמאים מטמאים את האוכל מיד, בין לרצון ובין שלא לרצון, שכן טומאתם והכשרם באים כאחד.',
  categories: [
    {
      id: 'ki-yutan',
      label: 'תחילתו או סופו לרצון',
      meaning: 'הבעלים חפץ במשקה בתחילת בואו או בנפילתו על הפירות',
      rule: 'הרי זה בכי יותן (מוכשר לטומאה)\u00A0✓',
    },
    {
      id: 'lo-ki-yutan',
      label: 'שלא לרצון לגמרי',
      meaning: 'משקה טהור שבא על האוכל בלא רצון בתחילתו ובסופו',
      rule: 'אינו בכי יותן (אינו מוכשר)\u00A0✕',
    },
    {
      id: 'mashkeh',
      label: 'משקין טמאים',
      meaning: 'טומאת המשקה והכשרו באים בבת אחת על הפירות',
      rule: 'מטמאין לרצון ושלא לרצון',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'ענפי זית ותאנה רטובים בגשם ובטל: משקה שתחילתו או סופו לרצון מכשיר לקבל טומאה',
    image: './illustrations/ch1-rain-boughs.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'ki-yutan',
        text: 'טיפות לרצון על הפירות',
        target: { x: 420, y: 315 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'mashkeh',
        text: 'תאנים שהוכשרו לטומאה',
        target: { x: 525, y: 380 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'lo-ki-yutan',
        text: 'שלא לרצון אינו מכשיר',
        target: { x: 430, y: 550 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm1-1-ratson',
      category: 'ki-yutan',
      heading: 'תחילתו לרצון או סופו לרצון: יסוד דין ״בכי יותן״',
      entries: canonical.bartenuraEntries.slice(0, 3),
      noFigure: true,
    },
    {
      id: 'm1-1-tmeim',
      category: 'mashkeh',
      heading: 'מדוע משקין טמאים מטמאים אף שלא לרצון',
      entries: canonical.bartenuraEntries.slice(3),
      noFigure: true,
    },
  ],
};
