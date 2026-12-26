import canonical from '../canonical/p6-m7.json' with { type: 'json' };

export const MISHNAH_P6_M7 = {
  id: '6-7',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ו׳',
  mishnahNum: 'משנה ז׳',
  title: 'הפרשות ומשקין שאינם מטמאים ואינם מכשירים',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch6-seven-liquids',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'לעומת המשנה הקודמת, משנה זו מונה הפרשות ונוזלים שאינם נחשבים משקים כלל — אינם מטמאים (אף כשהם יוצאים מזב) ואינם מכשירים: זיעה, ליחה סרוחה (ממורסה או רוק ליחה), צואה (ראי) והדם היוצא עמהם; כל משקה היוצא מנפל בן שמונה חודשים (רבי יוסי מחריג את דמו, ואין הלכה כמותו); השותה מי טבריה אפילו יצאו צלולים דרך בית הרעי; ודם שחיטת בהמה, חיה ועופות טמאים ודם הקזה לרפואה (רבי אלעזר — ובגרסת הרע״ב: רבי אליעזר — מטמא באלו, ואין הלכה כמותו). בסיום פוסק רבי שמעון בן אלעזר שגם חלב הזכר טהור ואינו משקה, וכן הלכה.',
  categories: [
    {
      id: 'lo-ki-yutan',
      label: 'זיעה, ליחה סרוחה, ראי ובן שמונה',
      meaning: 'אינם משקין ואינם מטמאים אף בזב · וכן מי טבריה היוצאים דרך בית הרעי',
      rule: 'לא מטמאין ולא מכשירין\u00A0✕',
    },
    {
      id: 'lo-ki-yutan',
      label: 'דם טמאים, הקזה לרפואה וחלב זכר',
      meaning: 'דם שחיטה בטמאים, דם הקזה לרפואה וחלב הזכר (הלכה כרבי שמעון בן אלעזר)',
      rule: 'טהורים ואינם מכשירים\u00A0✕',
    },
    {
      id: 'safek',
      label: 'החולקים: רבי יוסי ורבי אלעזר',
      meaning: 'רבי יוסי מחמיר בדם בן שמונה · רבי אלעזר (רבי אליעזר) בדם טמאים והקזה',
      rule: 'אין הלכה כמותם',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'הפרשות שאינן בכלל שבעת המשקין: אינן מטמאות ואינן מכשירות, וכן חלב הזכר טהור',
    image: './illustrations/ch6-seven-liquids.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'מי טבריה — יצאו נקיים',
        target: { x: 395, y: 315 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'safek',
        text: 'דם טמאים והקזה לרפואה',
        target: { x: 605, y: 345 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'lo-ki-yutan',
        text: 'חלב הזכר — טהור (הלכה)',
        target: { x: 610, y: 440 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm6-7-zeah',
      category: 'lo-ki-yutan',
      heading: 'זיעה, ליחה סרוחה, ראי ומשקה בן שמונה',
      entries: canonical.bartenuraEntries.slice(0, 6),
      noFigure: true,
    },
    {
      id: 'm6-7-tveria',
      category: 'safek',
      heading: 'מי טבריה, דם טמאים והקזה לרפואה, וחלב הזכר',
      entries: canonical.bartenuraEntries.slice(6),
      noFigure: true,
    },
  ],
};
