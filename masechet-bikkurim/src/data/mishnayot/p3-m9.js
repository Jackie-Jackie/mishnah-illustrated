import canonical from '../canonical/p3-m9.json' with { type: 'json' };

export const MISHNAH_P3_M9 = {
  id: '3-9',
  tractate: 'מסכת ביכורים',
  chapterNum: 'פרק ג׳',
  mishnahNum: 'משנה ט׳',
  title: 'עיטור הביכורים: מחלוקת רבי שמעון בן ננס ורבי עקיבא',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  singlePage: true,
  compactSheet1: true,
  gentleIntro:
    'המשנה מביאה מחלוקת תנאים באילו פירות מותר לעטר את סל הביכורים מבחוץ לנוי והידור: רבי שמעון בן ננס מתיר לעטר אף בפירות נאים שאינם משבעת המינים, ואילו רבי עקיבא אוסר וסובר שאין מעטרים אלא בפירות משבעת המינים שגדלו בארץ (שמא יטעו לחשוב שמביאים ביכורים משאר מינים), וכמותו הלכה.',
  disputeStrip: [
    {
      id: 'lo-mevi',
      label: 'רבי שמעון בן ננס (אינו להלכה)',
      text: 'מתיר לעטר את הסל אף בפירות משובחים שאינם משבעת המינים (וכן מפירות חוץ לארץ, רע״ב).',
    },
    {
      id: 'mevi-kore',
      label: 'רבי עקיבא (הלכה)',
      text: 'אין מעטרים אלא משבעת המינים שגדלו בארץ (גזירה שמא יטעו להביא ביכורים ממינים אחרים, קהתי).',
    },
  ],
  bartenuraGroups: [
    {
      id: 'p3-m9-g1',
      category: 'lo-mevi',
      heading: 'א׳. דוגמת הרע״ב לשיטת ר״ש בן ננס (פירות חוץ משבעת המינים)',
      entries: canonical.bartenuraEntries.slice(0, 1),
      illustration: {
        badge: 'איור לפירוש הרע״ב',
        dhRef: 'ד״ה ״מעטרים את הביכורים חוץ משבעת המינים״',
        wide: true,
        stageSize: 'sm',
        title: 'פריש (חבוש) ואתרוג: דוגמאות הרע״ב לפירות נאים שאינם משבעת המינים',
        note: 'מוצגים ללא סל כדי להבדיל בבירור בין דוגמת דעת היחיד (ר״ש בן ננס) לבין סל הביכורים ההלכתי שבמשנה הבאה (ג:י).',
        image: './illustrations/p3-m9-bart-parish-etrog.jpg',
        viewBox: '0 0 1000 750',
        labels: [
          {
            category: 'lo-mevi',
            text: 'פריש (חבוש — לא אפרסק)',
            fontSize: 18,
            width: 265,
            height: 38,
            target: { x: 745, y: 270 },
            pos: { x: 735, y: 88 },
          },
          {
            category: 'lo-mevi',
            text: 'אתרוג (פרי נאה)',
            fontSize: 18,
            width: 225,
            height: 38,
            target: { x: 265, y: 285 },
            pos: { x: 268, y: 88 },
          },
          {
            category: 'lo-mevi',
            text: 'דוגמת הרע״ב לשיטת ר״ש בן ננס',
            fontSize: 17,
            width: 325,
            height: 38,
            target: { x: 715, y: 565 },
            pos: { x: 740, y: 675 },
          },
          {
            category: 'mevi-kore',
            text: 'להלכה כר״ע: אין מעטרים בהם',
            fontSize: 17,
            width: 315,
            height: 38,
            target: { x: 285, y: 565 },
            pos: { x: 260, y: 675 },
          },
        ],
      },
    },
    {
      id: 'p3-m9-g2',
      category: 'mevi-kore',
      heading: 'ב׳. שיטת רבי עקיבא ופסק ההלכה',
      noFigure: true,
      entries: canonical.bartenuraEntries.slice(1, 2),
    },
  ],
  marginNote: {
    title: 'דיוקי מפרשים (ר״ש, תוי״ט וקהתי)',
    items: [
      {
        authority: 'עמון ומואב מול חוץ לארץ (ר״ש בירושלמי):',
        text: 'לרבי מנא (רע״ב וקהתי) נחלקו בחוץ לארץ ובכולי עלמא אין מעטרים מעמון ומואב שמא יטעו; לרבי יוסי (ר״ש) בחו״ל מותר ונחלקו בעמון ומואב.',
      },
      {
        authority: 'נוסח התנא (תוי״ט במ״י):',
        text: 'התוי״ט מדייק מדברי הרע״ב והרמב״ם במשנה הבאה שגם כאן הנוסח הוא ״רבי שמעון״ סתם (רשב״י) ולא ר״ש בן ננס.',
      },
    ],
  },
};
