import canonical from '../canonical/p3-m8.json' with { type: 'json' };

export const MISHNAH_P3_M8 = {
  id: '3-8',
  tractate: 'מסכת ביכורים',
  chapterNum: 'פרק ג׳',
  mishnahNum: 'משנה ח׳',
  title: 'קלתות העשירים וסלי הנצרים של ערבה קלופה',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  singlePage: true,
  compactSheet1: true,
  overviewPlate: {
    badge: 'איור למשנה',
    stageSize: 'sm',
    layout: 'top-bottom',
    caption: 'קלתות מחושקות ומצופות כסף וזהב לעומת סל נצרים לבן של ערבה קלופה (ובכל כלי מין אחד משבעת המינים)',
    note: 'מצווה מן המובחר להביא כל מין בכלי בפני עצמו בלא ערבוב (תוספתא ורמב״ם הל׳ ביכורים ג, ז, הובא בקהתי).',
    image: './illustrations/p3-m8-kelatot-willow.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'mikdash',
        text: 'עשירים: קלתות מצופות כסף וזהב',
        fontSize: 17,
        width: 335,
        height: 38,
        target: { x: 755, y: 295 },
        pos: { x: 745, y: 108 },
      },
      {
        category: 'mevi-lo-kore',
        text: 'הביכורים לכהן · הקלתות נשארות לבעלים',
        fontSize: 16,
        width: 350,
        height: 38,
        target: { x: 685, y: 525 },
        pos: { x: 745, y: 658 },
      },
      {
        category: 'mevi-kore',
        text: 'עניים: סלי נצרים של ערבה קלופה',
        fontSize: 17,
        width: 335,
        height: 38,
        target: { x: 245, y: 265 },
        pos: { x: 248, y: 108 },
      },
      {
        category: 'mevi-kore',
        text: 'קליף חיור: הסל והביכורים ניתנים לכהנים',
        fontSize: 16,
        width: 365,
        height: 38,
        target: { x: 345, y: 535 },
        pos: { x: 252, y: 658 },
      },
    ],
  },
  gentleIntro:
    'המשנה מבדילה בין כלי הנשיאה של העשירים לבין סלי העניים: העשירים מביאים בקלתות (קופות/סלים עתיקים מחושקים ומצופים בכסף ובזהב) הנותרות ביד בעליהן, ואילו העניים קולעים סלי נצרים של ערבה קלופה לבנה (קליף חיור) שניתנים יחד עם הביכורים לכהנים.',
  bartenuraGroups: [
    {
      id: 'p3-m8-g1',
      category: 'mikdash',
      heading: 'פירוש הרע״ב: מהות הקלתות ונתינת סלי העניים לכהנים',
      noFigure: true,
      entries: canonical.bartenuraEntries.slice(0, 2),
    },
  ],
  marginNote: {
    title: 'דיוקי מפרשים (רמב״ם, ר״ש, תוי״ט וקהתי)',
    items: [
      {
        authority: 'קלתות העשירים וערבה קלופה:',
        text: 'לרמב״ם ולמשנת א״י הקלתות הן סלים מצופים ומחושקים במתכת (לא כלי מתכת יצוק). תוי״ט מדייק כבבלי (ב״ק צב ע״א) ור״ש שהעשירים כלל לא מסרו את קלתותיהם לכהנים אלא נשאון עמהם.',
      },
      {
        authority: 'זכות העניים בסל (ספרי ומלבי״ם בקהתי):',
        text: 'אף שבבבלי אמרו ״בתר עניא אזלא עניותא״, בספרי נאמר ״בשביל לזכות מתנה לכהן״ (מתנת העני מועטת ועם הסל היא מכובדת), והמלבי״ם מוסיף שזכות היא לעני שסל מעשה ידיו מתקבל במקדש.',
      },
    ],
  },
};
