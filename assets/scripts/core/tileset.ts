/** Placeholder faces. Traditional tile characters, drawn in code so art can be swapped later. */

export type Suit = 'wan' | 'tiao' | 'tong' | 'wind' | 'dragon';

export interface Pip {
  x: number;
  y: number;
  /** 0..1, relative to the pip box. */
  r: number;
  color: 'red' | 'blue' | 'green';
}

export interface TileFace {
  id: string;
  suit: Suit;
  /** Spoken Simplified name for aria labels. */
  spoken: string;
  /** Big glyph on the face. Empty when the face is only pips or bars. */
  glyph: string;
  /** Second line under the glyph (萬). */
  sub: string;
  /** Small corner tag so the suit stays obvious at a glance. */
  corner: string;
  ink: string;
  subInk: string;
  stripe: string;
  /** Circle pips for 筒. */
  pips?: Pip[];
  /** How many bamboo bars to draw for 条. */
  bars?: number;
}

const RED = '#C62828';
const BLUE = '#1651B0';
const GREEN = '#1B7A32';
const INK = '#1A120C';

function tong(id: string, spoken: string, points: Array<[number, number, 'red' | 'blue']>): TileFace {
  return {
    id,
    suit: 'tong',
    spoken,
    glyph: '',
    sub: '',
    corner: '筒',
    ink: RED,
    subInk: RED,
    stripe: RED,
    pips: points.map(([x, y, color]) => ({
      x,
      y,
      r: points.length === 1 ? 20 : points.length <= 5 ? 11 : 8,
      color,
    })),
  };
}

export const FACES: readonly TileFace[] = [
  { id: 'wan1', suit: 'wan', spoken: '一万', glyph: '一', sub: '萬', corner: '萬', ink: BLUE, subInk: RED, stripe: BLUE },
  { id: 'wan2', suit: 'wan', spoken: '二万', glyph: '二', sub: '萬', corner: '萬', ink: BLUE, subInk: RED, stripe: BLUE },
  { id: 'wan3', suit: 'wan', spoken: '三万', glyph: '三', sub: '萬', corner: '萬', ink: BLUE, subInk: RED, stripe: BLUE },
  { id: 'wan4', suit: 'wan', spoken: '四万', glyph: '四', sub: '萬', corner: '萬', ink: BLUE, subInk: RED, stripe: BLUE },
  { id: 'wan5', suit: 'wan', spoken: '五万', glyph: '五', sub: '萬', corner: '萬', ink: BLUE, subInk: RED, stripe: BLUE },
  { id: 'wan6', suit: 'wan', spoken: '六万', glyph: '六', sub: '萬', corner: '萬', ink: BLUE, subInk: RED, stripe: BLUE },
  { id: 'wan7', suit: 'wan', spoken: '七万', glyph: '七', sub: '萬', corner: '萬', ink: BLUE, subInk: RED, stripe: BLUE },
  { id: 'wan8', suit: 'wan', spoken: '八万', glyph: '八', sub: '萬', corner: '萬', ink: BLUE, subInk: RED, stripe: BLUE },
  { id: 'wan9', suit: 'wan', spoken: '九万', glyph: '九', sub: '萬', corner: '萬', ink: BLUE, subInk: RED, stripe: BLUE },
  { id: 'tiao1', suit: 'tiao', spoken: '一条', glyph: '', sub: '', corner: '条', ink: GREEN, subInk: GREEN, stripe: GREEN, bars: 1 },
  { id: 'tiao2', suit: 'tiao', spoken: '二条', glyph: '', sub: '', corner: '条', ink: GREEN, subInk: GREEN, stripe: GREEN, bars: 2 },
  { id: 'tiao3', suit: 'tiao', spoken: '三条', glyph: '', sub: '', corner: '条', ink: GREEN, subInk: GREEN, stripe: GREEN, bars: 3 },
  { id: 'tiao4', suit: 'tiao', spoken: '四条', glyph: '', sub: '', corner: '条', ink: GREEN, subInk: GREEN, stripe: GREEN, bars: 4 },
  { id: 'tiao5', suit: 'tiao', spoken: '五条', glyph: '', sub: '', corner: '条', ink: GREEN, subInk: GREEN, stripe: GREEN, bars: 5 },
  { id: 'tiao6', suit: 'tiao', spoken: '六条', glyph: '', sub: '', corner: '条', ink: GREEN, subInk: GREEN, stripe: GREEN, bars: 6 },
  { id: 'tiao7', suit: 'tiao', spoken: '七条', glyph: '', sub: '', corner: '条', ink: GREEN, subInk: GREEN, stripe: GREEN, bars: 7 },
  { id: 'tiao8', suit: 'tiao', spoken: '八条', glyph: '', sub: '', corner: '条', ink: GREEN, subInk: GREEN, stripe: GREEN, bars: 8 },
  { id: 'tiao9', suit: 'tiao', spoken: '九条', glyph: '', sub: '', corner: '条', ink: GREEN, subInk: GREEN, stripe: GREEN, bars: 9 },
  tong('tong1', '一筒', [[50, 50, 'red']]),
  tong('tong2', '二筒', [[50, 32, 'blue'], [50, 68, 'red']]),
  tong('tong3', '三筒', [[50, 24, 'blue'], [50, 50, 'red'], [50, 76, 'blue']]),
  tong('tong4', '四筒', [[34, 34, 'blue'], [66, 34, 'red'], [34, 66, 'red'], [66, 66, 'blue']]),
  tong('tong5', '五筒', [[34, 28, 'blue'], [66, 28, 'red'], [50, 50, 'red'], [34, 72, 'red'], [66, 72, 'blue']]),
  tong('tong6', '六筒', [[34, 26, 'blue'], [66, 26, 'red'], [34, 50, 'red'], [66, 50, 'blue'], [34, 74, 'blue'], [66, 74, 'red']]),
  tong('tong7', '七筒', [[50, 20, 'red'], [34, 40, 'blue'], [66, 40, 'red'], [34, 60, 'red'], [66, 60, 'blue'], [34, 80, 'blue'], [66, 80, 'red']]),
  tong('tong8', '八筒', [[34, 22, 'blue'], [66, 22, 'red'], [34, 42, 'red'], [66, 42, 'blue'], [34, 62, 'blue'], [66, 62, 'red'], [34, 82, 'red'], [66, 82, 'blue']]),
  tong('tong9', '九筒', [[32, 24, 'blue'], [50, 24, 'red'], [68, 24, 'blue'], [32, 50, 'red'], [50, 50, 'blue'], [68, 50, 'red'], [32, 76, 'blue'], [50, 76, 'red'], [68, 76, 'blue']]),
  { id: 'dong', suit: 'wind', spoken: '东', glyph: '東', sub: '', corner: '风', ink: INK, subInk: INK, stripe: INK },
  { id: 'nan', suit: 'wind', spoken: '南', glyph: '南', sub: '', corner: '风', ink: INK, subInk: INK, stripe: INK },
  { id: 'xi', suit: 'wind', spoken: '西', glyph: '西', sub: '', corner: '风', ink: INK, subInk: INK, stripe: INK },
  { id: 'bei', suit: 'wind', spoken: '北', glyph: '北', sub: '', corner: '风', ink: INK, subInk: INK, stripe: INK },
  { id: 'zhong', suit: 'dragon', spoken: '红中', glyph: '中', sub: '', corner: '箭', ink: RED, subInk: RED, stripe: RED },
  { id: 'fa', suit: 'dragon', spoken: '发财', glyph: '發', sub: '', corner: '箭', ink: GREEN, subInk: GREEN, stripe: GREEN },
  { id: 'bai', suit: 'dragon', spoken: '白板', glyph: '白', sub: '', corner: '箭', ink: BLUE, subInk: BLUE, stripe: BLUE },
];

const BY_ID = new Map(FACES.map((face) => [face.id, face]));

export function faceById(id: string): TileFace {
  const face = BY_ID.get(id);
  if (!face) throw new Error('unknown tile face ' + id);
  return face;
}

/** Readable order used when picking a level's palette. */
export const FACE_IDS: readonly string[] = FACES.map((face) => face.id);

export interface BarRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Countable bamboo bars, positions in percent of the face. Bars stay narrow so a single 条 is not a green block. */
export function bambooBars(n: number): BarRect[] {
  const cols = n <= 4 ? n : 3;
  const rows = Math.ceil(n / cols);
  const gapX = 4;
  const gapY = 5;
  const w = n === 1 ? 16 : 12;
  const h = n === 1 ? 58 : Math.min(26, (64 - gapY * (rows - 1)) / rows);
  const originY = 46 - (rows * h + (rows - 1) * gapY) / 2;
  const bars: BarRect[] = [];
  for (let i = 0; i < n; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const rowCount = Math.min(cols, n - row * cols);
    const rowW = rowCount * w + (rowCount - 1) * gapX;
    const rowX = 50 - rowW / 2;
    bars.push({
      x: rowX + col * (w + gapX),
      y: originY + row * (h + gapY),
      w,
      h,
    });
  }
  return bars;
}
