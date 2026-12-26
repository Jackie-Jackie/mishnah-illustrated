import canonical from '../canonical/p6-m8.json' with { type: 'json' };

export const MISHNAH_P6_M8 = {
  id: '6-8',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ו׳',
  mishnahNum: 'משנה ח׳',
  title: 'חלב האשה וחלב הבהמה: ויכוח רבי עקיבא והחכמים בחתימת המסכת',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch6-seven-liquids',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'מסכת מכשירין נחתמת בוויכוח מדרשי רחב ומרתק בין רבי עקיבא לחכמים ורבי שמעון על ההבדל שבין חלב אשה לחלב בהמה: חלב אשה מכשיר ומטמא לרצון ושלא לרצון (אף כשהוא נוטף מאליו), ואילו חלב בהמה אינו מטמא ומכשיר אלא לרצון. רבי עקיבא מקשה בקל וחומר מדוע לא יטמא חלב בהמה שלא לרצון שהרי הוא מיועד גם לגדולים; חכמים משיבים תחילה מחומרת דם מגפתה של אשה ואחר כך מסלי זיתים וענבים שמשקיהם יוצאים לרצון בלבד, ורבי עקיבא דוחה שזיתים וענבים תחילתם אוכל. אז משיב לפניו רבי שמעון ממי גשמים שתחילתם וסופם משקה ובכל זאת אינם מכשירים אלא לרצון — ורבי עקיבא משיב כי רוב הגשמים לארצות ולאילנות, ואילו רוב החלב לאדם.',
  categories: [
    {
      id: 'mashkeh',
      label: 'חלב האשה',
      meaning: 'מכשיר ומטמא כמשקה בין שנחלב בכוונה ובין שנטף מאליו',
      rule: 'מטמא לרצון ושלא לרצון',
    },
    {
      id: 'lo-ki-yutan',
      label: 'חלב הבהמה (תנא קמא וחכמים)',
      meaning: 'חלב שנחלב לרצון מכשיר, ושלא לרצון אינו מכשיר (כסלי זיתים ומי גשמים)',
      rule: 'אינו מטמא אלא לרצון\u00A0✕',
    },
    {
      id: 'safek',
      label: 'ויכוח רבי עקיבא ורבי שמעון',
      meaning: 'קל וחומר מחלב אשה מול סלי זיתים וענבים ומי גשמים שרובם לארצות',
      rule: 'רוב החלב לאדם — חתימת המסכת',
    },
  ],
  overviewPlate: null,
  bartenuraGroups: [
    {
      id: 'm6-8-chalav',
      category: 'mashkeh',
      heading: 'חלב האשה לעומת חלב הבהמה וראיית דם המגפה',
      entries: canonical.bartenuraEntries.slice(0, 6),
      illustration: {
        image: './illustrations/ch6-seven-liquids.jpg',
        title: 'שבעת המשקין — חלב, שמן, יין ומי גשמים',
        note: 'סיום מסכת מכשירין: חלב האשה מול חלב בהמה, סלי זיתים ומי גשמים',
        viewBox: '0 0 1000 750',
        labels: [
          {
            category: 'ki-yutan',
            text: 'מי גשמים',
            target: { x: 395, y: 315 },
            pos: { x: 245, y: 95 },
          },
          {
            category: 'lo-ki-yutan',
            text: 'זיתים וענבים',
            target: { x: 550, y: 265 },
            pos: { x: 755, y: 95 },
          },
          {
            category: 'mashkeh',
            text: 'חלב האשה והבהמה',
            target: { x: 610, y: 440 },
            pos: { x: 755, y: 668 },
          },
        ],
      },
    },
    {
      id: 'm6-8-zeitim',
      category: 'safek',
      heading: 'תשובת החכמים מסלי זיתים וענבים',
      entries: canonical.bartenuraEntries.slice(6),
      noFigure: true,
    },
  ],
  closingColophon: {
    hadran: 'הדרן עלך מסכת מכשירין וסליקא לה מסכת מכשירין',
    subtitle: 'חזק ונתחזק · סדר טהרות',
  },
};
