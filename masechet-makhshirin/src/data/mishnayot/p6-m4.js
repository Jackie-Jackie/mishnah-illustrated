import canonical from '../canonical/p6-m4.json' with { type: 'json' };

export const MISHNAH_P6_M4 = {
  id: '6-4',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ו׳',
  mishnahNum: 'משנה ד׳',
  title: 'שבעת המשקין המכשירים לטומאה (י״ד ש״ח ד״ם) ודבש צרעים',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch6-seven-liquids',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'זוהי משנת הציר המפורסמת ביותר במסכת מכשירין, המונה את שבעת המשקים היחידים המכשירים אוכלים לקבל טומאה (וסימנם י״ד ש״ח ד״ם): טל, מים, יין, שמן, דם, חלב ודבש דבורים. הרע״ב מביא את הדרשה המלאה מן הכתובים הממעטת מי פירות (מפני שיש להם שם לוואי) ומבססת כל אחד משבעת המשקים בפסוק מפורש. בסוף המשנה מובהר שדבש צרעים אינו נחשב משקה — הוא טהור ואינו מכשיר, ובנוסף הוא מותר באכילה כדבש דבורים מפני שהצרעות אינן ממצות אותו מגופן אלא אוגרות צוף.',
  categories: [
    {
      id: 'mashkeh',
      label: 'שבעת המשקין (י״ד ש״ח ד״ם)',
      meaning: 'טל, מים, יין, שמן, דם, חלב ודבש דבורים — אין להם שם לוואי',
      rule: 'מכשירים אוכלין לטומאה\u00A0✓',
    },
    {
      id: 'lo-ki-yutan',
      label: 'מי פירות (תותים ורימונים)',
      meaning: 'יש להם שם לוואי ואינם בכלל שבעת המשקין',
      rule: 'אינם מכשירים כלל\u00A0✕',
    },
    {
      id: 'lo-ki-yutan',
      label: 'דבש צרעים',
      meaning: 'יש לו שם לוואי לעניין משקה, ואינו ממוצה מגוף הצרעה לעניין אכילה',
      rule: 'טהור ומותר באכילה\u00A0✓',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'לוח שבעת המשקין המכשירים (י״ד ש״ח ד״ם): מים, יין, שמן, חלב, טל, דם ודבש דבורים',
    image: './illustrations/ch6-seven-liquids.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'ki-yutan',
        text: 'כד מים (עיקר המכשירים)',
        target: { x: 395, y: 315 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'mashkeh',
        text: 'יין, שמן וחלב (י״ד ש״ח)',
        target: { x: 550, y: 265 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'lo-ki-yutan',
        text: 'ענף זית עם טל הבוקר',
        target: { x: 365, y: 470 },
        pos: { x: 245, y: 668 },
      },
      {
        category: 'mashkeh',
        text: 'דבש דבורים (לא דבש צרעה)',
        target: { x: 525, y: 530 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  bartenuraPages: [
    [
      {
        id: 'm6-4-shiva',
        category: 'mashkeh',
        heading: 'מקור שבעת המשקים מן התורה והכתובים (תוספתא שבת פרק ט׳)',
        entries: canonical.bartenuraEntries.slice(0, 1),
        noFigure: true,
      },
    ],
    [
      {
        id: 'm6-4-tsira',
        category: 'lo-ki-yutan',
        heading: 'דבש צרעים: מדוע הוא טהור מאיסור הכשר ומותר באכילה',
        entries: canonical.bartenuraEntries.slice(1),
        noFigure: true,
      },
    ],
  ],
};
