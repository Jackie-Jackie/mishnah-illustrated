import introKehati from './canonical/intro-kehati.json' with { type: 'json' };

import { MISHNAH_P1_M1 } from './mishnayot/p1-m1.js';
import { MISHNAH_P1_M2 } from './mishnayot/p1-m2.js';
import { MISHNAH_P1_M3 } from './mishnayot/p1-m3.js';
import { MISHNAH_P1_M4 } from './mishnayot/p1-m4.js';
import { MISHNAH_P1_M5 } from './mishnayot/p1-m5.js';

import { MISHNAH_P2_M1 } from './mishnayot/p2-m1.js';
import { MISHNAH_P2_M2 } from './mishnayot/p2-m2.js';
import { MISHNAH_P2_M3 } from './mishnayot/p2-m3.js';
import { MISHNAH_P2_M4 } from './mishnayot/p2-m4.js';
import { MISHNAH_P2_M5 } from './mishnayot/p2-m5.js';
import { MISHNAH_P2_M6 } from './mishnayot/p2-m6.js';
import { MISHNAH_P2_M7 } from './mishnayot/p2-m7.js';
import { MISHNAH_P2_M8 } from './mishnayot/p2-m8.js';

import { MISHNAH_P3_M1 } from './mishnayot/p3-m1.js';
import { MISHNAH_P3_M2 } from './mishnayot/p3-m2.js';
import { MISHNAH_P3_M3 } from './mishnayot/p3-m3.js';
import { MISHNAH_P3_M4 } from './mishnayot/p3-m4.js';
import { MISHNAH_P3_M5 } from './mishnayot/p3-m5.js';
import { MISHNAH_P3_M6 } from './mishnayot/p3-m6.js';

import { MISHNAH_P4_M1 } from './mishnayot/p4-m1.js';
import { MISHNAH_P4_M2 } from './mishnayot/p4-m2.js';
import { MISHNAH_P4_M3 } from './mishnayot/p4-m3.js';
import { MISHNAH_P4_M4 } from './mishnayot/p4-m4.js';
import { MISHNAH_P4_M5 } from './mishnayot/p4-m5.js';
import { MISHNAH_P4_M6 } from './mishnayot/p4-m6.js';
import { MISHNAH_P4_M7 } from './mishnayot/p4-m7.js';

export const TRACTATE_META = {
  title: 'מסכת טבול יום',
  monogram: 'טי',
  slug: 'Tevul_Yom',
  order: 'סדר טהרות',
};

export const TRACTATE_INTRO = {
  tractate: 'מסכת טבול יום',
  orderLabel: 'סדר טהרות · הקדמה כללית',
  subtitle: 'סדר טהרות · מהדורה מאוירת ומבוארת',
  heading: 'מסכת טבול יום',
  authorCredit: 'הקדמת הרב פנחס קהתי זצ״ל',
  emblemImage: './illustrations/ch2-oil-on-wine.jpg',
  emblemAlt: 'מסכת טבול יום — שמן צף על יין בקערת חרס',
  paragraphs: introKehati.paragraphs,
  highlightBox: {
    title: 'עיקרי דין טבול יום בפתח המסכת',
    summary:
      'טבול יום (טמא שטבל במקווה ועדיין לא העריב שמשו) פוסל במגעו תרומה וקודש ואינו פוסל חולין ומעשר, ואף אינו מטמא משקים להיות תחילה. מתוך קולה ייחודית זו בוחנת המסכת אילו מאכלים, משקים וכלים נחשבים גוף אחד (חיבור) לעניין מגע טבול יום.',
    pillsLabel: 'יסודות המסכת:',
    pills: ['פוסל תרומה וקודש', 'אינו פוסל חולין ומעשר', 'משקיו אינם תחילה', 'דיני חיבור'],
  },
  colophon: 'נוסח ההקדמה: פירוש הרב פנחס קהתי (מהדורת ירושלים תשע״ו)',
};

export const ALL_CHAPTERS = [
  {
    chapter: 1,
    mishnayot: [MISHNAH_P1_M1, MISHNAH_P1_M2, MISHNAH_P1_M3, MISHNAH_P1_M4, MISHNAH_P1_M5],
  },
  {
    chapter: 2,
    mishnayot: [
      MISHNAH_P2_M1,
      MISHNAH_P2_M2,
      MISHNAH_P2_M3,
      MISHNAH_P2_M4,
      MISHNAH_P2_M5,
      MISHNAH_P2_M6,
      MISHNAH_P2_M7,
      MISHNAH_P2_M8,
    ],
  },
  {
    chapter: 3,
    mishnayot: [
      MISHNAH_P3_M1,
      MISHNAH_P3_M2,
      MISHNAH_P3_M3,
      MISHNAH_P3_M4,
      MISHNAH_P3_M5,
      MISHNAH_P3_M6,
    ],
  },
  {
    chapter: 4,
    mishnayot: [
      MISHNAH_P4_M1,
      MISHNAH_P4_M2,
      MISHNAH_P4_M3,
      MISHNAH_P4_M4,
      MISHNAH_P4_M5,
      MISHNAH_P4_M6,
      MISHNAH_P4_M7,
    ],
  },
];
