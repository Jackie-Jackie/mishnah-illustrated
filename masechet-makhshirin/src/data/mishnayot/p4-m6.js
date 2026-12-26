import canonical from '../canonical/p4-m6.json' with { type: 'json' };

export const MISHNAH_P4_M6 = {
  id: '4-6',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ד׳',
  mishnahNum: 'משנה ו׳',
  title: 'קופת תורמוסין במקווה וצנון שנדח במערה: מים מחוברים מול תלושים',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch4-washing-trough',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשנה מלמדת עיקרון יסודי בדין הכשר אוכלין: מים המחוברים לקרקע (במקווה או במערה) אינם מכשירים אוכל לקבל טומאה כל עוד לא נתלשו! לכן קופה מלאה תורמוסין השרויה בתוך מקווה — אדם טמא המושיט ידו ונוטל מתוכה תורמוסין בעודם במים אינו מטמא אותם; אך אם העלה את הקופה מן המים, התורמוסין הוכשרו במים התלושים, ולכן אלו הנוגעים בדופן הקופה (שנעשתה ראשון לטומאה ממגע הטמא) נעשים שני וטמאים, ואילו הפנימיים נותרים טהורים כי אין שני עושה שלישי בחולין. וכן צנון שמדיחה אותו נידה במערת מים נותר טהור כל שהוא במים, ורק משהעלתה אותו כלשהו מן המים הוכשר ונטמא.',
  categories: [
    {
      id: 'lo-ki-yutan',
      label: 'בתוך המקווה או המערה',
      meaning: 'מים מחוברים לקרקע אינם מכשירים כלל, אף במגע אדם טמא או נידה',
      rule: 'התורמוסין והצנון טהורים\u00A0✓',
    },
    {
      id: 'ki-yutan',
      label: 'העלה מן המים (נתלשו)',
      meaning: 'המים שעל האוכל נתלשו לרצון והכשירוהו מיד',
      rule: 'הנוגעים בקופה והצנון טמאים',
    },
    {
      id: 'safek',
      label: 'פנים הקופה (חולין)',
      meaning: 'הקופה ראשון, הנוגעים בה שני, ואין שני עושה שלישי בחולין',
      rule: 'שאר התורמוסין טהורים\u00A0✓',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'אגן מים מחוברים וכלי טבול: מים מחוברים אינם מכשירים, ורק משהעלה מן המים הוכשר',
    image: './illustrations/ch4-washing-trough.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-ki-yutan',
        text: 'מים מחוברים לא מכשירים',
        target: { x: 525, y: 350 },
        pos: { x: 500, y: 95 },
      },
      {
        category: 'ki-yutan',
        text: 'דופן הקופה — נעשית ראשון',
        target: { x: 390, y: 465 },
        pos: { x: 245, y: 668 },
      },
      {
        category: 'safek',
        text: 'העלאה מן המים — הוכשרו',
        target: { x: 565, y: 475 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm4-6-turmusin',
      category: 'ki-yutan',
      heading: 'קופת תורמוסין במקווה: דין מים מחוברים והעלאה מן המים',
      entries: canonical.bartenuraEntries.slice(0, 5),
      noFigure: true,
    },
    {
      id: 'm4-6-tsnon',
      category: 'lo-ki-yutan',
      heading: 'צנון במערה המודח בידי נידה',
      entries: canonical.bartenuraEntries.slice(5),
      noFigure: true,
    },
  ],
};
