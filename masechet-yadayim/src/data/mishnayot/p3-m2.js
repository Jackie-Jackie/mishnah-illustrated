import canonical from '../canonical/p3-m2.json' with { type: 'json' };

export const MISHNAH_P3_M2 = {
  id: '3-2',
  tractate: 'מסכת ידיים',
  chapterNum: 'פרק ג׳',
  mishnahNum: 'משנה ב׳',
  title: 'הפוסל תרומה, נגיעת יד בחברתה וכלל אין דנין דברי סופרים',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשנה פותחת בכלל שכל הפוסל את התרומה (שני לטומאה) מטמא את הידיים להיות שניות, ועל כן סבר רבי יהושע שיד אחת טמאה מטמאה את חברתה הטהורה. חכמים דוחים זאת בכלל שאין שני עושה שני. כשמקשה רבי יהושע מכתבי הקודש שגם הם שניים ומטמאים ידיים, משיבים חכמים את הכלל היסודי: אין דנים דברי תורה מדברי סופרים, לא דברי סופרים מדברי תורה ולא דברי סופרים מדברי סופרים (שכל תקנת חכמים עומדת בגבולותיה). פוסק הברטנורא שאין הלכה כרבי יהושע.',
  categories: [
    {
      id: 'tamei',
      label: 'פוסל תרומה וכתבי הקודש',
      meaning: 'תקנת חכמים וגזירת שמונה עשר דבר',
      rule: 'כתבי הקודש מטמאים ידיים · תקנה ייחודית',
    },
    {
      id: 'tahor',
      label: 'יד הנוגעת בחברתה (חכמים)',
      meaning: 'אין שני עושה שני בשאר טומאות',
      rule: 'אין יד מטמאה חברתה\u00A0✕ · אין הלכה כרבי יהושע',
    },
    {
      id: 'machloket',
      label: 'כלל הלימוד בדברי סופרים',
      meaning: 'אין מקישים בין גזירות דרבנן לדיני תורה או בינן לבין עצמן',
      rule: 'מאי דתקון תקון\u00A0✓ · אינו מתרחב בהיקש',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'יריעות כתבי הקודש כראיית רבי יהושע מול כלל חכמים בדברי סופרים',
    image: './illustrations/ch3-torah-scroll.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'tamei',
        text: 'כתבי הקודש מטמאים ידיים',
        target: { x: 560, y: 295 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'tahor',
        text: 'אין שני עושה שני ביד',
        target: { x: 350, y: 340 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'machloket',
        text: 'אין דנין דברי סופרים',
        target: { x: 500, y: 370 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  plateCue: 'ch3-torah-scroll',
  bartenuraGroups: [
    {
      id: 'm3-2-hand-to-hand',
      category: 'tamei',
      heading: 'הפוסל את התרומה ונגיעת יד טמאה בחברתה',
      entries: canonical.bartenuraEntries.slice(0, 2),
      noFigure: true,
    },
    {
      id: 'm3-2-soferim',
      category: 'machloket',
      heading: 'ראיית רבי יהושע מכתבי הקודש וכלל חכמים בדברי סופרים',
      entries: canonical.bartenuraEntries.slice(2, 4),
      noFigure: true,
    },
  ],
};
