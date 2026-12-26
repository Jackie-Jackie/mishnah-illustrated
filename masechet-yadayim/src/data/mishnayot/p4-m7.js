import canonical from '../canonical/p4-m7.json' with { type: 'json' };

export const MISHNAH_P4_M7 = {
  id: '4-7',
  tractate: 'מסכת ידיים',
  chapterNum: 'פרק ד׳',
  mishnahNum: 'משנה ז׳',
  title: 'ויכוחי צדוקים ופרושים: טהרת הניצוק, אמת המים מבית הקברות ונזקי עבד ואמה',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשנה ממשיכה בשני ויכוחים נוספים בין הצדוקים לפרושים. בוויכוח הראשון מתרעמים הצדוקים על שהפרושים מטהרים את הניצוק (זרם מים היורד מכלי טהור לכלי טמא אינו מחבר ומטמא את הכלי העליון), והפרושים משיבים להם בקבילה דומה: הרי אתם עצמכם מטהרים אמת מים העוברת מבית הקברות משום שהיא כמקווה מים. בוויכוח השני שואלים הצדוקים בקל וחומר מדוע אדם חייב בנזקי שורו וחמורו ופטור מנזקי עבדו ואמתו, ומשיבים הפרושים: בבהמה אין דעת, ואילו בעבד ואמה יש דעת ואם יקניטם האדון עלול העבד להדליק גדישו של אחר ולהפסיד את רבו בכל יום.',
  categories: [
    {
      id: 'tahor',
      label: 'הניצוק ואמת המים',
      meaning: 'ניצוק אינו חיבור לטמא את הכלי העליון',
      rule: 'הניצוק טהור\u00A0✓ · אמת המים מבית הקברות טהורה\u00A0✓',
    },
    {
      id: 'reviit',
      label: 'שור וחמור מול עבד ואמה',
      meaning: 'הבחנה מהותית בין בעלי חיים לבני דעת',
      rule: 'נזקי שור וחמור חייב\u00A0✓ · נזקי עבד ואמה פטור\u00A0✓',
    },
    {
      id: 'machloket',
      label: 'סברת הפרושים בניזקין',
      meaning: 'חשש שעבד מוקנט יבעיר גדישו של אחר בכוונה',
      rule: 'תקנת חכמים למניעת הפסד מכוון לאדון\u00A0✓',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'אמת מים מאבן גיר (מימין) לצד מגילה וכלי כתיבה (משמאל): הניצוק, אמת המים והנזקים',
    image: './illustrations/ch4-script-aqueduct.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'machloket',
        text: 'נזקי עבד ואמה (בני דעת)',
        target: { x: 335, y: 375 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'tahor',
        text: 'הניצוק ואמת המים טהורים',
        target: { x: 620, y: 375 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'reviit',
        text: 'תשובת הפרושים לצדוקים',
        target: { x: 435, y: 475 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  plateCue: 'ch4-script-aqueduct',
  bartenuraGroups: [
    {
      id: 'm4-7-nitzok',
      category: 'tahor',
      heading: 'טהרת הניצוק וטהרת אמת המים מבית הקברות',
      entries: canonical.bartenuraEntries.slice(0, 2),
      noFigure: true,
    },
    {
      id: 'm4-7-damages',
      category: 'machloket',
      heading: 'טעם הפטור בנזקי עבד ואמה שיש בהם דעת',
      entries: canonical.bartenuraEntries.slice(2, 4),
      noFigure: true,
    },
  ],
};
