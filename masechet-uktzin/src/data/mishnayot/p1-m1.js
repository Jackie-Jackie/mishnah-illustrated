import canonical from '../canonical/p1-m1.json' with { type: 'json' };

// Split exact verbatim Kehati 2016 Mishnah clauses so section headings match 1:1
const mishnahClauses = canonical.mishnahText.split(/(?<=\.)\s+/);

export const MISHNAH_P1_M1 = {
  id: '1-1',
  forceDense: 'xl',
  tractate: 'מסכת עוקצין',
  chapterNum: 'פרק א׳',
  mishnahNum: 'משנה א׳',
  title: 'יד, שומר ואינו חיבור',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'מסכת עוקצין עוסקת בחלקים המחוברים לפרי או למאכל ואינם נאכלים בעצמם, כמו עוקץ, קליפה או עצם. המשנה הראשונה קובעת את שלוש המדרגות שילוו אותנו לאורך המסכת כולה: האם החלק מקבל טומאה יחד עם האוכל (״מִטַּמֵּא״), האם מגע טומאה בו מטמא את האוכל (״מְטַמֵּא״), והאם הוא מצטרף לנפח הפרי כדי להשלים שיעור כביצה (״מִצְטָרֵף״).',
  categories: [
    {
      id: 'yad',
      label: 'יָד וְלֹא שׁוֹמֵר',
      meaning: 'משמש לאחיזה בלבד (עוקץ חיצוני, עצם)',
      rule: 'מִטַּמֵּא\u00A0✓ · מְטַמֵּא\u00A0✓ · לֹא\u00A0מִצְטָרֵף\u00A0✕',
    },
    {
      id: 'shomer',
      label: 'שׁוֹמֵר',
      meaning: 'מגן על הפרי (קליפה, עוקץ דבוק לגרעין)',
      rule: 'מִטַּמֵּא\u00A0✓ · מְטַמֵּא\u00A0✓ · מִצְטָרֵף\u00A0✓',
    },
    {
      id: 'neither',
      label: 'לֹא שׁוֹמֵר וְלֹא יָד',
      meaning: 'אינו חיבור כלל (שערות שעל הפירות)',
      rule: 'לֹא\u00A0מִטַּמֵּא\u00A0✕ · לֹא\u00A0מְטַמֵּא\u00A0✕',
    },
  ],
  overviewPlate: {
    sourceBadge: 'איור לפירוש הרע״ב',
    dhRef: 'ד״ה כל שהוא יד, ולא שומר, שומר אע״פ שאינו יד',
    caption: 'מבט פתיחה: האוכל, היד והשומר בחתך אורך של אגס (על פי דוגמאות הרע״ב)',
    image: './illustrations/p1-m1/hero-pear.jpg',
    viewBox: '0 0 1000 750',
    callouts: [
      {
        id: 'outer-stem',
        category: 'yad',
        title: 'עוקץ חיצוני',
        sub: 'יָד וְלֹא שׁוֹמֵר',
        target: { x: 516, y: 155 },
        elbow: { x: 645, y: 122 },
        side: 'right',
        y: 122,
      },
      {
        id: 'inner-stem',
        category: 'shomer',
        title: 'עוקץ פנימי לגרעין',
        sub: 'שׁוֹמֵר',
        target: { x: 500, y: 425 },
        elbow: { x: 350, y: 248 },
        side: 'left',
        y: 248,
      },
      {
        id: 'flesh',
        category: 'ochel',
        title: 'בשר הפרי',
        sub: 'אוכל',
        target: { x: 382, y: 495 },
        elbow: { x: 315, y: 495 },
        side: 'left',
        y: 495,
      },
      {
        id: 'peel',
        category: 'shomer',
        title: 'קליפת הפרי',
        sub: 'שׁוֹמֵר',
        target: { x: 681, y: 465 },
        elbow: { x: 705, y: 465 },
        side: 'right',
        y: 465,
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'group-yad',
      category: 'yad',
      heading: `א׳. ${mishnahClauses[0].replace(/\.$/, '')}`,
      entries: canonical.bartenuraEntries.slice(0, 5),
      illustration: {
        sourceBadge: 'איור לפירוש הרע״ב',
        dhRef: 'ד״ה כל שהוא יד',
        title: 'דוגמת הרע״ב: עצם ובראשו בשר',
        note: 'עצם שאין בו מוח (תוספות יום טוב; בעצם שיש בו מוח העצם הוא שומר למוח, להלן פ״ב מ״ו).',
        image: './illustrations/p1-m1/yad-bone.jpg',
        viewBox: '0 0 1000 750',
        labels: [
          {
            category: 'yad',
            text: 'עצם לאחיזה (יד)',
            target: { x: 318, y: 458 },
            pos: { x: 265, y: 192 },
          },
          {
            category: 'ochel',
            text: 'הבשר (אוכל)',
            target: { x: 675, y: 265 },
            pos: { x: 675, y: 120 },
          },
        ],
      },
    },
    {
      id: 'group-shomer',
      category: 'shomer',
      heading: `ב׳. ${mishnahClauses[1].replace(/\.$/, '')}`,
      entries: canonical.bartenuraEntries.slice(5, 7),
      illustration: {
        sourceBadge: 'איור לפירוש הרע״ב והרמב״ם',
        dhRef: 'ד״ה ומצטרף',
        title: 'דוגמת הרע״ב והרמב״ם: קליפת השקד וחיטה בקליפתה',
        note: 'אפילו קליפה שאינה נאכלת מצטרפת עם הפרי להשלים שיעור כביצה.',
        image: './illustrations/p1-m1/shomer-almond-wheat.jpg',
        viewBox: '0 0 1000 750',
        labels: [
          {
            category: 'shomer',
            text: 'חיטה בקליפתה',
            target: { x: 392, y: 375 },
            pos: { x: 430, y: 120 },
          },
          {
            category: 'shomer',
            text: 'קליפת השקד',
            target: { x: 828, y: 340 },
            pos: { x: 785, y: 78 },
          },
          {
            category: 'ochel',
            text: 'פרי השקד (אוכל)',
            target: { x: 745, y: 515 },
            pos: { x: 748, y: 675 },
          },
        ],
      },
    },
    {
      id: 'group-neither',
      category: 'neither',
      heading: `ג׳. ${mishnahClauses[2].replace(/\.$/, '')}`,
      entries: canonical.bartenuraEntries.slice(7, 9),
      illustration: {
        sourceBadge: 'איור לפירוש הרע״ב',
        dhRef: 'ד״ה וכל שאינו לא יד ולא שומר',
        title: 'דוגמת הרע״ב: שערות שעל הפרי (פלומת אפרסק)',
        note: 'פלומת השערות שעל קליפת הפרי אינה מגינה על האוכל ואינה משמשת לאחיזה, ולכן אינה חיבור כלל.',
        image: './illustrations/p1-m1/neither-fuzz.jpg',
        viewBox: '0 0 1000 750',
        labels: [
          {
            category: 'neither',
            text: 'שערות הפרי (לא שומר ולא יד)',
            target: { x: 450, y: 192 },
            pos: { x: 350, y: 82 },
          },
          {
            category: 'ochel',
            text: 'גוף הפרי (אוכל)',
            target: { x: 620, y: 535 },
            pos: { x: 765, y: 655 },
          },
        ],
      },
    },
  ],
  marginNote: {
    title: 'הערה לעיון: שתי הבנות בפירוש ״מִטַּמֵּא וּמְטַמֵּא״ (חולין קי״ח ע״א)',
    items: [
      {
        authority: 'הרמב״ם והברטנורא:',
        text: '״מִטַּמֵּא״ פירושו שהיד נטמאת כשהטומאה נוגעת באוכל, ו״מְטַמֵּא״ פירושו שהיד מטמאת את האוכל כשהטומאה נוגעת ביד. לעניין שיעור כביצה: לרמב״ם (כשיטת רש״י והר״ש משאנץ) כביצה נדרשת רק כדי לטמא אחרים, ואילו מלשון הרע״ב משמע שנדרשת גם לעצם קבלת הטומאה (תוספות יום טוב).',
      },
      {
        authority: 'רש״י והר״ש משאנץ:',
        text: '״מִטַּמֵּא״ פירושו שהיד מכניסה טומאה מן השרץ אל האוכל, ו״מְטַמֵּא״ פירושו שהיד מוציאה טומאה מן האוכל אל אוכל טהור אחר, ושיעור כביצה נדרש רק כדי לטמא אחרים. ותפארת ישראל מוסיף שאף שהיד אינה מצטרפת בעצמה, היא מצרפת גרגירים המחוברים בה יחד לכביצה.',
      },
    ],
  },
};
