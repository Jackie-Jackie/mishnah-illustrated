import canonical from '../canonical/p2-m1.json' with { type: 'json' };

export const MISHNAH_P2_M1 = {
  id: '2-1',
  singlePage: true,
  compactSheet1: true,
  forceDense: 'xl',
  tractate: 'מסכת עוקצין',
  chapterNum: 'פרק ב׳',
  mishnahNum: 'משנה א׳',
  title: 'זיתים שכבשן בטרפיהן, כשות ונץ של קישות',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'פרק ב׳ פותח בחלקים שאינם נאכלים ומשאירים אותם על הפרי לצורכי מראה בלבד: עלי זיתים (טרפיהן) שנכבשו עם הזיתים כדי שייראו טריים, והשערות הדקות (כשות) והפרח היבש (נץ) שבקצה הקישות. לדעת תנא קמא אינם לא שומר ולא יד, ולכן הם טהורים. רבי יהודה מטמא את הכשות והנץ כל עוד הקישות אצל הסוחר (התגר), ואין הלכה כמותו.',
  bartenuraGroups: [
    {
      id: 'm2-1-olives',
      category: 'neither',
      heading: 'א׳. זיתים שכבשן בטרפיהן: העלים לנוי ומראה בלבד',
      entries: canonical.bartenuraEntries.slice(0, 5),
      illustration: {
        sourceBadge: 'איור למשנה ולפירוש הרע״ב',
        dhRef: 'ד״ה בטרפיהן',
        title: 'זיתים כבושים עם עליהם (טרפיהן): למראה בלבד',
        note: 'אם נגע שרץ בעלים, הזיתים והעלים טהורים (אינם לא יד ולא שומר).',
        image: './illustrations/p2-m1/olives-leaves.jpg',
        viewBox: '0 0 1000 750',
        labels: [
          {
            category: 'neither',
            text: 'עלי הזית (טרפיהן)',
            target: { x: 325, y: 345 },
            pos: { x: 240, y: 120 },
          },
          {
            category: 'ochel',
            text: 'זיתים כבושים (אוכל)',
            target: { x: 638, y: 432 },
            pos: { x: 745, y: 625 },
          },
        ],
      },
    },
    {
      id: 'm2-1-cucumber',
      category: 'neither',
      heading: 'ב׳. כשות ונץ של קישות: מחלוקת תנא קמא ורבי יהודה',
      entries: canonical.bartenuraEntries.slice(5, 9),
      illustration: {
        sourceBadge: 'איור למשנה ולפירוש הרע״ב',
        dhRef: 'ד״ה כשות, והנץ',
        title: 'קישות פקוס צעירה: פלומת השערות (כשות) והפרח שבקצה (נץ)',
        note: 'לתנא קמא טהורה תמיד. לרבי יהודה לפני התגר טמאה כשומר (למראה טרי או לשמירה ממישוש הקונים), ואין הלכה כמותו (רמב״ם).',
        image: './illustrations/p2-m1/cucumber-blossom.jpg',
        viewBox: '0 0 1000 750',
        labels: [
          {
            category: 'neither',
            text: 'כשות (שערות דקות)',
            target: { x: 488, y: 310 },
            pos: { x: 330, y: 125 },
          },
          {
            category: 'neither',
            text: 'הנץ שבראשה',
            target: { x: 198, y: 542 },
            pos: { x: 285, y: 668 },
          },
        ],
      },
    },
  ],
  marginNote: {
    title: 'ביאורי מפרשים וריאליה במשנה א׳',
    items: [
      {
        authority: 'חיבור עלי הזית (תוספות יום טוב ותפארת ישראל):',
        text: 'לתוספות יום טוב העלים אינם מחוברים לזיתים מעיקרם ולכן לא חלק רבי יהודה ברישא. לתפארת ישראל העלים מחוברים לעוקצים, ומכאן עומק הקושיה בגמרא (תענית כ״ד ע״ב).',
      },
      {
        authority: 'זיהוי הקישות (משנת ארץ ישראל):',
        text: 'קישות המשנה היא קישוא הפקוס הארץ־ישראלי המוארך והשעיר, שמשפשפים את פלומתו (כשות) לפני האכילה. לרע״ב, לרמב״ם ולר״ש משאנץ הנץ הוא הפרח שבקצה הפרי.',
      },
    ],
  },
};
