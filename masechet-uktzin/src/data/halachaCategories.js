export const HALACHA_CATEGORIES = {
  ochel: {
    id: 'ochel',
    label: 'אֹכֶל',
    plainLabel: 'אוכל',
    subtitle: 'עיקר המאכל',
    color: '#26593B',
    bg: '#EEF5F0',
    border: '#BFD7C6',
  },
  shomer: {
    id: 'shomer',
    label: 'שׁוֹמֵר',
    plainLabel: 'שומר',
    subtitle: 'מגן ושומר על הפרי',
    color: '#224B7C',
    bg: '#EEF3F9',
    border: '#BED0E6',
  },
  yad: {
    id: 'yad',
    label: 'יָד וְלֹא שׁוֹמֵר',
    plainLabel: 'יד ולא שומר',
    subtitle: 'משמש לאחיזה בלבד',
    color: '#9C5317',
    bg: '#FBF2E6',
    border: '#E6C8A4',
  },
  neither: {
    id: 'neither',
    label: 'לֹא שׁוֹמֵר וְלֹא יָד',
    plainLabel: 'לא שומר ולא יד',
    subtitle: 'אינו חיבור כלל',
    color: '#575E67',
    bg: '#F3F3F4',
    border: '#D4D6DB',
  },
};

export const ANCHOR_PALETTE = {
  ochre: { color: '#9C5317', bg: 'rgba(156, 83, 23, 0.12)', soft: '#FBF2E6', border: '#E4C29A' },
  emerald: { color: '#26593B', bg: 'rgba(38, 89, 59, 0.12)', soft: '#EEF5F0', border: '#BBD6C3' },
  sapphire: { color: '#224B7C', bg: 'rgba(34, 75, 124, 0.12)', soft: '#EEF3F9', border: '#B9CCE4' },
  plum: { color: '#7D3448', bg: 'rgba(125, 52, 72, 0.11)', soft: '#F9EFF2', border: '#DFB8C2' },
  gold: { color: '#8A6518', bg: 'rgba(138, 101, 24, 0.13)', soft: '#FAF3E1', border: '#DFC58C' },
  slate: { color: '#4B5663', bg: 'rgba(75, 86, 99, 0.11)', soft: '#F2F3F5', border: '#CBD0D8' },
};

const PALETTE_ORDER = ['ochre', 'emerald', 'sapphire', 'plum', 'gold', 'slate'];

export function getAnchorTheme(colorKey, index = 0) {
  if (colorKey && ANCHOR_PALETTE[colorKey]) return ANCHOR_PALETTE[colorKey];
  if (colorKey && HALACHA_CATEGORIES[colorKey]) {
    const cat = HALACHA_CATEGORIES[colorKey];
    return { color: cat.color, bg: `${cat.color}1F`, soft: cat.bg, border: cat.border };
  }
  const fallbackKey = PALETTE_ORDER[Math.abs(index) % PALETTE_ORDER.length];
  return ANCHOR_PALETTE[fallbackKey];
}
