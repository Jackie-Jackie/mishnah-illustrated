import introKehati from './canonical/intro-kehati.json' with { type: 'json' };

import { MISHNAH_P1_M1 } from './mishnayot/p1-m1.js';
import { MISHNAH_P1_M2 } from './mishnayot/p1-m2.js';
import { MISHNAH_P1_M3 } from './mishnayot/p1-m3.js';
import { MISHNAH_P1_M4 } from './mishnayot/p1-m4.js';
import { MISHNAH_P1_M5 } from './mishnayot/p1-m5.js';
import { MISHNAH_P1_M6 } from './mishnayot/p1-m6.js';

import { MISHNAH_P2_M1 } from './mishnayot/p2-m1.js';
import { MISHNAH_P2_M2 } from './mishnayot/p2-m2.js';
import { MISHNAH_P2_M3 } from './mishnayot/p2-m3.js';
import { MISHNAH_P2_M4 } from './mishnayot/p2-m4.js';
import { MISHNAH_P2_M5 } from './mishnayot/p2-m5.js';
import { MISHNAH_P2_M6 } from './mishnayot/p2-m6.js';
import { MISHNAH_P2_M7 } from './mishnayot/p2-m7.js';
import { MISHNAH_P2_M8 } from './mishnayot/p2-m8.js';
import { MISHNAH_P2_M9 } from './mishnayot/p2-m9.js';
import { MISHNAH_P2_M10 } from './mishnayot/p2-m10.js';
import { MISHNAH_P2_M11 } from './mishnayot/p2-m11.js';

import { MISHNAH_P3_M1 } from './mishnayot/p3-m1.js';
import { MISHNAH_P3_M2 } from './mishnayot/p3-m2.js';
import { MISHNAH_P3_M3 } from './mishnayot/p3-m3.js';
import { MISHNAH_P3_M4 } from './mishnayot/p3-m4.js';
import { MISHNAH_P3_M5 } from './mishnayot/p3-m5.js';
import { MISHNAH_P3_M6 } from './mishnayot/p3-m6.js';
import { MISHNAH_P3_M7 } from './mishnayot/p3-m7.js';
import { MISHNAH_P3_M8 } from './mishnayot/p3-m8.js';

import { MISHNAH_P4_M1 } from './mishnayot/p4-m1.js';
import { MISHNAH_P4_M2 } from './mishnayot/p4-m2.js';
import { MISHNAH_P4_M3 } from './mishnayot/p4-m3.js';
import { MISHNAH_P4_M4 } from './mishnayot/p4-m4.js';
import { MISHNAH_P4_M5 } from './mishnayot/p4-m5.js';
import { MISHNAH_P4_M6 } from './mishnayot/p4-m6.js';
import { MISHNAH_P4_M7 } from './mishnayot/p4-m7.js';
import { MISHNAH_P4_M8 } from './mishnayot/p4-m8.js';
import { MISHNAH_P4_M9 } from './mishnayot/p4-m9.js';
import { MISHNAH_P4_M10 } from './mishnayot/p4-m10.js';

import { MISHNAH_P5_M1 } from './mishnayot/p5-m1.js';
import { MISHNAH_P5_M2 } from './mishnayot/p5-m2.js';
import { MISHNAH_P5_M3 } from './mishnayot/p5-m3.js';
import { MISHNAH_P5_M4 } from './mishnayot/p5-m4.js';
import { MISHNAH_P5_M5 } from './mishnayot/p5-m5.js';
import { MISHNAH_P5_M6 } from './mishnayot/p5-m6.js';
import { MISHNAH_P5_M7 } from './mishnayot/p5-m7.js';
import { MISHNAH_P5_M8 } from './mishnayot/p5-m8.js';
import { MISHNAH_P5_M9 } from './mishnayot/p5-m9.js';
import { MISHNAH_P5_M10 } from './mishnayot/p5-m10.js';
import { MISHNAH_P5_M11 } from './mishnayot/p5-m11.js';

import { MISHNAH_P6_M1 } from './mishnayot/p6-m1.js';
import { MISHNAH_P6_M2 } from './mishnayot/p6-m2.js';
import { MISHNAH_P6_M3 } from './mishnayot/p6-m3.js';
import { MISHNAH_P6_M4 } from './mishnayot/p6-m4.js';
import { MISHNAH_P6_M5 } from './mishnayot/p6-m5.js';
import { MISHNAH_P6_M6 } from './mishnayot/p6-m6.js';
import { MISHNAH_P6_M7 } from './mishnayot/p6-m7.js';
import { MISHNAH_P6_M8 } from './mishnayot/p6-m8.js';

export const TRACTATE_META = {
  title: 'מסכת מכשירין',
  monogram: 'מכ',
  slug: 'Makhshirin',
  order: 'סדר טהרות',
};

export const TRACTATE_INTRO = {
  tractate: 'מסכת מכשירין',
  orderLabel: 'סדר טהרות · הקדמה',
  subtitle: 'סדר טהרות · מהדורה מאוירת ומבוארת',
  heading: 'מסכת מכשירין',
  authorCredit: 'הקדמת הרב פנחס קהתי זצ״ל',
  emblemImage: './illustrations/ch6-seven-liquids.jpg',
  emblemAlt: 'עיטור שער למסכת מכשירין: שבעת המשקין המכשירים — מים, טל, שמן, יין, חלב ודבש',
  splitAt: 4,
  paragraphs: introKehati.paragraphs,
  highlightBox: {
    title: 'כלל יסוד: ״וכי יותן מים על זרע״ (ויקרא יא, לח) ושבעת המשקין',
    summary:
      'אין אוכל מוכשר לקבל טומאה אלא כשהוא תלוש ובא עליו אחד משבעת המשקין התלושים מן הקרקע מתוך רצון (״בכי יותן״). משקה טהור שבא שלא לרצון ומי פירות אינם מכשירים.',
    pillsLabel: 'שבעת המשקין (י״ד ש״ח ד״ם):',
    pills: ['יין', 'דבש', 'שמן', 'חלב', 'טל', 'דם', 'מים'],
  },
  colophon:
    'נוסח ההקדמה: פירוש הרב פנחס קהתי (תשע״ו) · נוסח המשנה: מהדורת קהתי · פירוש הרע״ב: תורת אמת (וילנא)',
};

export const ALL_CHAPTERS = [
  {
    chapter: 1,
    hebrewNum: 'פרק א׳',
    title: 'כל משקה',
    mishnayot: [
      MISHNAH_P1_M1,
      MISHNAH_P1_M2,
      MISHNAH_P1_M3,
      MISHNAH_P1_M4,
      MISHNAH_P1_M5,
      MISHNAH_P1_M6,
    ],
  },
  {
    chapter: 2,
    hebrewNum: 'פרק ב׳',
    title: 'זיעת בתים',
    mishnayot: [
      MISHNAH_P2_M1,
      MISHNAH_P2_M2,
      MISHNAH_P2_M3,
      MISHNAH_P2_M4,
      MISHNAH_P2_M5,
      MISHNAH_P2_M6,
      MISHNAH_P2_M7,
      MISHNAH_P2_M8,
      MISHNAH_P2_M9,
      MISHNAH_P2_M10,
      MISHNAH_P2_M11,
    ],
  },
  {
    chapter: 3,
    hebrewNum: 'פרק ג׳',
    title: 'שק שהוא מלא',
    mishnayot: [
      MISHNAH_P3_M1,
      MISHNAH_P3_M2,
      MISHNAH_P3_M3,
      MISHNAH_P3_M4,
      MISHNAH_P3_M5,
      MISHNAH_P3_M6,
      MISHNAH_P3_M7,
      MISHNAH_P3_M8,
    ],
  },
  {
    chapter: 4,
    hebrewNum: 'פרק ד׳',
    title: 'השוחה לשתות',
    mishnayot: [
      MISHNAH_P4_M1,
      MISHNAH_P4_M2,
      MISHNAH_P4_M3,
      MISHNAH_P4_M4,
      MISHNAH_P4_M5,
      MISHNAH_P4_M6,
      MISHNAH_P4_M7,
      MISHNAH_P4_M8,
      MISHNAH_P4_M9,
      MISHNAH_P4_M10,
    ],
  },
  {
    chapter: 5,
    hebrewNum: 'פרק ה׳',
    title: 'מי שטבל בנהר',
    mishnayot: [
      MISHNAH_P5_M1,
      MISHNAH_P5_M2,
      MISHNAH_P5_M3,
      MISHNAH_P5_M4,
      MISHNAH_P5_M5,
      MISHNAH_P5_M6,
      MISHNAH_P5_M7,
      MISHNAH_P5_M8,
      MISHNAH_P5_M9,
      MISHNAH_P5_M10,
      MISHNAH_P5_M11,
    ],
  },
  {
    chapter: 6,
    hebrewNum: 'פרק ו׳',
    title: 'המעלה פירותיו לגג',
    mishnayot: [
      MISHNAH_P6_M1,
      MISHNAH_P6_M2,
      MISHNAH_P6_M3,
      MISHNAH_P6_M4,
      MISHNAH_P6_M5,
      MISHNAH_P6_M6,
      MISHNAH_P6_M7,
      MISHNAH_P6_M8,
    ],
  },
];
