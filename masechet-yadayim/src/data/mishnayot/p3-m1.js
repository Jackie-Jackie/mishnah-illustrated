import canonical from '../canonical/p3-m1.json' with { type: 'json' };

export const MISHNAH_P3_M1 = {
  id: '3-1',
  tractate: 'מסכת ידיים',
  chapterNum: 'פרק ג׳',
  mishnahNum: 'משנה א׳',
  title: 'המכניס ידיו לבית המנוגע, אב הטומאה וולד הטומאה',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'פרק ג׳ דן בגורמים המטמאים את הידיים ובדרגת טומאתן. המכניס ידיו לבית המנוגע או הנוגע בדבר המטמא בגדים בשעת מגעו (כזובו ורוקו של זב): רבי עקיבא סובר שידיו תחילות (ראשון לטומאה), וחכמים סוברים שידיו שניות בלבד, ופוסק הברטנורא שאין הלכה כרבי עקיבא. בחלקה השני של המשנה נחלקו רבי יהושע וחכמים באוכלים וכלים שנטמאו במשקין: לדעת חכמים, וכן הלכה, רק שנטמא באב הטומאה מטמא את הידיים, ואילו שנטמא בוולד הטומאה אינו מטמא ידיים, וכמעשה האישה שנכנסו ידיה לאוויר כלי חרס.',
  categories: [
    {
      id: 'machloket',
      label: 'בית מנוגע ומטמא בגדים',
      meaning: 'רבי עקיבא: תחילות; חכמים: שניות',
      rule: 'הידיים שניות\u00A0✓ · אין הלכה כרבי עקיבא',
    },
    {
      id: 'tamei',
      label: 'אוכל וכלים מאב הטומאה',
      meaning: 'נטמאו באב הטומאה (ראשון לטומאה)',
      rule: 'מטמא את הידיים לשניות',
    },
    {
      id: 'tahor',
      label: 'נטמאו בוולד הטומאה',
      meaning: 'אוכלים וכלים שנטמאו במשקין (דעת חכמים)',
      rule: 'מטמא ידיים · הלכה כחכמים\u00A0✓',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'ספר תורה בקלף ועמוד עץ זית: שער לסוגיית גורמי טומאת הידיים בפרק ג׳',
    image: './illustrations/ch3-torah-scroll.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'machloket',
        text: 'בית המנוגע: שניות להלכה',
        target: { x: 350, y: 340 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'tamei',
        text: 'נטמא באב הטומאה מטמא',
        target: { x: 560, y: 295 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'tahor',
        text: 'ולד הטומאה אינו מטמא',
        target: { x: 500, y: 370 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  plateCue: 'ch3-torah-scroll',
  bartenuraGroups: [
    {
      id: 'm3-1-nega',
      category: 'machloket',
      heading: 'המכניס ידיו לבית המנוגע ומטמא בגדים: מחלוקת רבי עקיבא וחכמים',
      entries: canonical.bartenuraEntries.slice(0, 3),
      noFigure: true,
    },
    {
      id: 'm3-1-av',
      category: 'tamei',
      heading: 'אב הטומאה לעומת ולד הטומאה ומעשה אוויר כלי חרס',
      entries: canonical.bartenuraEntries.slice(3, 6),
      noFigure: true,
    },
  ],
};
