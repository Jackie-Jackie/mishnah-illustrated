import canonical from '../canonical/p1-m1.json' with { type: 'json' };

export const MISHNAH_P1_M1 = {
  id: '1-1',
  tractate: 'מסכת ביכורים',
  chapterNum: 'פרק א׳',
  mishnahNum: 'משנה א׳',
  title: 'שלוש מדרגות הביכורים והמבריך מרשות לרשות',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  compactSheet1: true,
  overviewPlate: {
    badge: 'איור למשנה',
    layout: 'top-bottom',
    caption: 'הברכת גפן בחתך קרקע: משלו לרשות אחרת, מרשות אחרת לשלו, ומשלו לשלו מתחת לדרך כפרית',
    note: 'הזמורה נותרת מחוברת לגפן האם; משום היניקה ההדדית אינו מביא לא מן הזקנה ולא מן הילדה.',
    image: './illustrations/p1-m1-havracha.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'lo-mevi',
        text: '1. משלו לרשות אחר או רה״ר',
        fontSize: 17,
        target: { x: 880, y: 310 },
        pos: { x: 830, y: 112 },
      },
      {
        category: 'lo-mevi',
        text: 'זמורה מחוברת: אינו מביא',
        fontSize: 17,
        target: { x: 765, y: 455 },
        pos: { x: 830, y: 638 },
      },
      {
        category: 'lo-mevi',
        text: '2. מרשות אחר או רה״ר לשלו',
        fontSize: 17,
        target: { x: 575, y: 310 },
        pos: { x: 500, y: 112 },
      },
      {
        category: 'lo-mevi',
        text: 'יניקה הדדית: אינו מביא',
        fontSize: 17,
        target: { x: 460, y: 455 },
        pos: { x: 500, y: 638 },
      },
      {
        category: 'mikdash',
        text: '3. משלו לשלו ודרך באמצע',
        fontSize: 17,
        target: { x: 185, y: 365 },
        pos: { x: 172, y: 112 },
      },
      {
        category: 'mevi-lo-kore',
        text: 'ת״ק: אינו מביא · ר״י: מביא ולא קורא',
        fontSize: 16,
        target: { x: 185, y: 472 },
        pos: { x: 172, y: 638 },
      },
    ],
  },
  gentleIntro:
    'המשנה פותחת בשלוש הקבוצות שילוו את הפרק הראשון כולו: מביאים וקוראים את מקרא הביכורים, מביאים בלא קריאה, ואינם מביאים כלל. היא מפרטת תחילה את דין המבריך (המכופף זמורה מחוברת אל תוך גומא בקרקע עד שמשרישה ועולה כגפן חדשה) מרשותו לרשות אחרת, מרשות אחרת לרשותו, או משלו לשלו כשדרך היחיד או דרך הרבים מפרידה בין שתי גינותיו. בכל אלה אין הגידולים יונקים מאדמתו בלבד ולכן אינו מביא (ולשיטת רבי יהודה בדרך שבאמצע מביא ואינו קורא, ואין הלכה כמותו).',
  categories: [
    {
      id: 'mevi-kore',
      label: 'מביא וקורא',
      meaning: 'בעל קרקע שכל גידולי הפרי יונקים מאדמתו בלבד',
      rule: 'מביא\u00A0✓ · קורא מקרא ביכורים\u00A0✓',
    },
    {
      id: 'mevi-lo-kore',
      label: 'מביא ואינו קורא',
      meaning: 'חייב בהבאת הביכורים אך מנוע מאמירת הפרשה (כדעת ר״י בדרך)',
      rule: 'מביא\u00A0✓ · אינו קורא\u00A0✕',
    },
    {
      id: 'lo-mevi',
      label: 'אינו מביא כלל',
      meaning: 'מבריך מרשות לרשות או מתחת לדרך (להלכה כת״ק)',
      rule: 'אינו מביא\u00A0✕ · אינו קורא\u00A0✕',
    },
  ],
  bartenuraGroups: [
    {
      id: 'p1-m1-g1',
      category: 'mevi-kore',
      heading: 'א׳. מקרא ביכורים וטכניקת ההברכה מרשות לרשות',
      noFigure: true,
      entries: canonical.bartenuraEntries.slice(0, 2),
    },
    {
      id: 'p1-m1-g2',
      category: 'mevi-lo-kore',
      heading: 'ב׳. דרך היחיד או דרך הרבים באמצע ושיטת רבי יהודה',
      noFigure: true,
      entries: canonical.bartenuraEntries.slice(2, 4),
    },
  ],
  marginNote: {
    title: 'דיוקי מפרשים (ר״ש, תוי״ט, יכין וקהתי)',
    items: [
      {
        authority: 'זקנה וילדה:',
        text: 'בירושלמי מבואר שאינו מביא לא מן הזקנה ולא מן הילדה, שכשם שהילדה יונקת מן הזקנה כך הזקנה יונקת מן הילדה (ר״ש וקהתי).',
      },
      {
        authority: 'דרך היחיד ורשות חברו:',
        text: 'לתוי״ט וליכין רבי יהודה חולק רק בדרך הרבים (וכהיקש חלל תחת רה״ר), ובקהתי וברמב״ם אם קיבל רשות מחברו להבריך בשלו הרי זה מביא.',
      },
    ],
  },
};
