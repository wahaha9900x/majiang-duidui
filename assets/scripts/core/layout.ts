import { incomingSlotIndex, traySlotCount } from './motion';
import type { TileGeom } from './types';

export interface PxRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface PlacedTile {
  id: number;
  layer: number;
  rect: PxRect;
}

export const THEME = {
  bg: '#F6EBD7',
  bgDeep: '#E4CFAE',
  ink: '#24180F',
  inkSoft: '#5C4633',
  panel: '#FFF9F0',
  line: '#8A6234',
  btn: '#3A2718',
  btnText: '#FFF8EC',
  danger: '#9D2C1E',
  dangerText: '#FFF8F4',
  ok: '#1E6B38',
  okText: '#F4FFF6',
  hint: '#E36A00',
  cream: '#FFFDF8',
  slotLine: '#C4A574',
  topBar: '#3A2718',
  shadow: '#C9B18A',
} as const;

export interface UiButton {
  id: 'undo' | 'hint' | 'shuffle';
  label: string;
  rect: PxRect;
}

export interface UiLayout {
  width: number;
  height: number;
  topBar: PxRect;
  title: PxRect;
  levelText: PxRect;
  remainText: PxRect;
  selectBtn: PxRect;
  pool: PxRect;
  slots: PxRect[];
  table: PxRect;
  buttons: UiButton[];
}

export const DESIGN_W = 720;
export const DESIGN_H = 1280;

/** Portrait chrome. Origin is the top-left, y grows downward. */
export function computeLayout(width = DESIGN_W, height = DESIGN_H): UiLayout {
  const topH = 108;
  const topBar: PxRect = { x: 0, y: 0, w: width, h: topH };
  const selectW = 148;
  const selectH = 76;
  const selectBtn: PxRect = { x: width - 18 - selectW, y: (topH - selectH) / 2, w: selectW, h: selectH };
  const title: PxRect = { x: 24, y: 12, w: width - selectW - 56, h: 34 };
  const levelText: PxRect = { x: 24, y: 50, w: 340, h: 46 };
  const remainText: PxRect = { x: 360, y: 56, w: selectBtn.x - 372, h: 36 };
  const pool: PxRect = { x: 20, y: topH + 14, w: width - 40, h: 204 };
  const slotW = 136;
  const slotH = 172;
  const slotGap = 14;
  const slotsTotal = slotW * 4 + slotGap * 3;
  const slotX0 = pool.x + (pool.w - slotsTotal) / 2;
  const slotY = pool.y + (pool.h - slotH) / 2;
  const slots: PxRect[] = [0, 1, 2, 3].map((i) => ({
    x: slotX0 + i * (slotW + slotGap),
    y: slotY,
    w: slotW,
    h: slotH,
  }));
  const bottomH = 136;
  const bottomY = height - bottomH - 18;
  const btnGap = 14;
  const btnW = (width - 32 - btnGap * 2) / 3;
  const labels = ['撤销', '提示', '洗牌'] as const;
  const ids = ['undo', 'hint', 'shuffle'] as const;
  const buttons: UiButton[] = ids.map((id, i) => ({
    id,
    label: labels[i],
    rect: { x: 16 + i * (btnW + btnGap), y: bottomY, w: btnW, h: bottomH },
  }));
  const tableTop = pool.y + pool.h + 12;
  const table: PxRect = { x: 10, y: tableTop, w: width - 20, h: bottomY - 12 - tableTop };
  return { width, height, topBar, title, levelText, remainText, selectBtn, pool, slots, table, buttons };
}

/**
 * Tray slots for a landing animation.
 * Four slots keep the normal layout. A fifth temporary slot squeezes the row
 * so the incoming match can sit beside the tile it pairs with, fully visible.
 */
export function landingSlots(poolBefore: number, matching: boolean, layout = computeLayout()): PxRect[] {
  const count = traySlotCount(poolBefore, matching);
  if (count <= 4) return layout.slots;
  const gap = 8;
  const padX = 48;
  const padY = 30;
  const slotH = Math.min(layout.slots[0].h, layout.pool.h - padY * 2);
  const inner = layout.pool.w - padX * 2;
  const slotW = (inner - gap * (count - 1)) / count;
  const total = slotW * count + gap * (count - 1);
  const x0 = layout.pool.x + (layout.pool.w - total) / 2;
  const y = layout.pool.y + (layout.pool.h - slotH) / 2;
  const slots: PxRect[] = [];
  for (let i = 0; i < count; i++) slots.push({ x: x0 + i * (slotW + gap), y, w: slotW, h: slotH });
  return slots;
}

export function landingIndex(poolBefore: number): number {
  return incomingSlotIndex(poolBefore);
}

/**
 * Place every tile inside the table area.
 * Same-layer neighbors get a small gap. A higher layer sits on the cracks (half a cell).
 */
export function layoutTiles(tiles: readonly TileGeom[], area: PxRect): { placed: PlacedTile[]; tileW: number; tileH: number } {
  if (tiles.length === 0) return { placed: [], tileW: 0, tileH: 0 };
  let minC = Infinity;
  let maxC = -Infinity;
  let minR = Infinity;
  let maxR = -Infinity;
  for (const tile of tiles) {
    if (tile.c < minC) minC = tile.c;
    if (tile.c + 2 > maxC) maxC = tile.c + 2;
    if (tile.r < minR) minR = tile.r;
    if (tile.r + 2 > maxR) maxR = tile.r + 2;
  }
  const spanC = Math.max(1, maxC - minC);
  const spanR = Math.max(1, maxR - minR);
  const pad = 8;
  const innerW = Math.max(1, area.w - pad * 2);
  const innerH = Math.max(1, area.h - pad * 2);
  const unit = Math.min(innerW / spanC, innerH / (spanR * 1.28));
  const cellW = unit;
  const cellH = unit * 1.28;
  const tileW = cellW * 2 * 0.9;
  const tileH = cellH * 2 * 0.9;
  const usedW = spanC * cellW;
  const usedH = spanR * cellH;
  const originX = area.x + (area.w - usedW) / 2;
  const originY = area.y + (area.h - usedH) / 2;
  const placed: PlacedTile[] = [];
  for (const tile of tiles) {
    const left = originX + (tile.c - minC) * cellW + (cellW * 2 - tileW) / 2;
    const top = originY + (maxR - (tile.r + 2)) * cellH + (cellH * 2 - tileH) / 2;
    placed.push({ id: tile.id, layer: tile.layer, rect: { x: left, y: top, w: tileW, h: tileH } });
  }
  placed.sort((a, b) => a.layer - b.layer || a.rect.y - b.rect.y || a.rect.x - b.rect.x);
  return { placed, tileW, tileH };
}
