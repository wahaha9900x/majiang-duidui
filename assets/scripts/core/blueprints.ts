import { gridLayer } from './geom';

export interface Blueprint {
  id: number;
  title: string;
  difficulty: string;
  seed: number;
  /** Higher means pairs are closed sooner, so the stored solution keeps the pool emptier. */
  closeBias: number;
  /** Stored solution is not allowed to leave more than this many tiles in the tray. A settled tray of 4 is a loss, so this stays at most 3. */
  poolCap: number;
  palette: string[];
  cells: Array<{ c: number; r: number; layer: number }>;
}

function cellsOf(...groups: Array<Array<{ c: number; r: number; layer: number }>>): Array<{ c: number; r: number; layer: number }> {
  const all: Array<{ c: number; r: number; layer: number }> = [];
  for (const group of groups) for (const cell of group) all.push(cell);
  return all;
}

export const BLUEPRINTS: readonly Blueprint[] = [
  {
    id: 1,
    title: '初识',
    difficulty: '入门',
    seed: 101,
    closeBias: 0.92,
    poolCap: 2,
    palette: ['wan1', 'wan2', 'tong1', 'tong2'],
    cells: cellsOf(gridLayer(4, 3, 0, 0, 0), gridLayer(2, 2, 1, 1, 1)),
  },
  {
    id: 2,
    title: '成双',
    difficulty: '轻松',
    seed: 202,
    closeBias: 0.84,
    poolCap: 2,
    palette: ['wan1', 'wan2', 'wan3', 'tong1', 'tong2', 'tong3'],
    cells: cellsOf(gridLayer(5, 3, 0, 0, 0), gridLayer(3, 3, 1, 1, 1)),
  },
  {
    id: 3,
    title: '叠三',
    difficulty: '轻松',
    seed: 303,
    closeBias: 0.7,
    poolCap: 3,
    palette: ['wan1', 'wan2', 'wan3', 'tong1', 'tong2', 'tong5', 'tiao2', 'zhong'],
    cells: cellsOf(gridLayer(5, 4, 0, 0, 0), gridLayer(3, 3, 1, 1, 1), gridLayer(3, 1, 2, 3, 2)),
  },
  {
    id: 4,
    title: '方阵',
    difficulty: '普通',
    seed: 404,
    closeBias: 0.58,
    poolCap: 3,
    palette: ['wan1', 'wan2', 'wan5', 'tong1', 'tong3', 'tong5', 'tiao2', 'tiao5', 'zhong', 'fa'],
    cells: cellsOf(gridLayer(6, 4, 0, 0, 0), gridLayer(4, 3, 1, 1, 1), gridLayer(2, 2, 3, 2, 2)),
  },
  {
    id: 5,
    title: '双翼',
    difficulty: '普通',
    seed: 505,
    closeBias: 0.52,
    poolCap: 3,
    palette: ['wan2', 'wan5', 'wan9', 'tong1', 'tong5', 'tiao2', 'tiao5', 'zhong', 'fa', 'bai'],
    cells: cellsOf(
      gridLayer(6, 3, 0, 0, 0),
      gridLayer(4, 2, 1, 1, 1),
      gridLayer(2, 2, 3, 1, 2),
      gridLayer(1, 3, -2, 0, 0),
      gridLayer(1, 3, 12, 0, 0),
      gridLayer(1, 1, -1, 2, 1),
      gridLayer(1, 1, 11, 2, 1),
    ),
  },
  {
    id: 6,
    title: '高台',
    difficulty: '进阶',
    seed: 606,
    closeBias: 0.45,
    poolCap: 3,
    palette: ['wan1', 'wan3', 'wan7', 'tong2', 'tong5', 'tong9', 'tiao1', 'tiao3', 'tiao6', 'zhong', 'fa', 'dong'],
    cells: cellsOf(
      gridLayer(6, 4, 0, 0, 0),
      gridLayer(4, 3, 1, 1, 1),
      gridLayer(3, 2, 2, 2, 2),
      gridLayer(2, 2, 3, 2, 3),
    ),
  },
  {
    id: 7,
    title: '深叠',
    difficulty: '进阶',
    seed: 707,
    closeBias: 0.4,
    poolCap: 3,
    palette: ['wan1', 'wan4', 'wan8', 'tong1', 'tong4', 'tong8', 'tiao2', 'tiao5', 'tiao8', 'zhong', 'fa', 'bai', 'dong', 'nan'],
    cells: cellsOf(
      gridLayer(7, 4, 0, 0, 0),
      gridLayer(5, 3, 1, 1, 1),
      gridLayer(3, 3, 2, 1, 2),
      gridLayer(2, 2, 3, 2, 3),
    ),
  },
  {
    id: 8,
    title: '密铺',
    difficulty: '困难',
    seed: 808,
    closeBias: 0.34,
    poolCap: 3,
    palette: ['wan2', 'wan5', 'wan9', 'tong2', 'tong6', 'tong9', 'tiao1', 'tiao4', 'tiao7', 'zhong', 'fa', 'bai', 'dong', 'nan', 'xi', 'bei'],
    cells: cellsOf(
      gridLayer(6, 5, 0, 0, 0),
      gridLayer(5, 3, 1, 2, 1),
      gridLayer(3, 3, 2, 2, 2),
      gridLayer(2, 2, 3, 3, 3),
    ),
  },
  {
    id: 9,
    title: '五层',
    difficulty: '困难',
    seed: 909,
    closeBias: 0.28,
    poolCap: 3,
    palette: ['wan1', 'wan3', 'wan6', 'wan9', 'tong1', 'tong3', 'tong7', 'tiao2', 'tiao5', 'tiao9', 'zhong', 'fa', 'bai', 'dong', 'nan', 'xi', 'bei', 'wan8'],
    cells: cellsOf(
      gridLayer(6, 5, 0, 0, 0),
      gridLayer(4, 4, 1, 1, 1),
      gridLayer(3, 3, 2, 2, 2),
      gridLayer(2, 2, 3, 3, 3),
      gridLayer(1, 1, 4, 4, 4),
    ),
  },
  {
    id: 10,
    title: '大关',
    difficulty: '挑战',
    seed: 1010,
    closeBias: 0.22,
    poolCap: 3,
    palette: ['wan1', 'wan2', 'wan5', 'wan7', 'wan9', 'tong1', 'tong3', 'tong5', 'tong8', 'tiao1', 'tiao3', 'tiao5', 'tiao8', 'zhong', 'fa', 'bai', 'dong', 'nan', 'xi', 'bei'],
    cells: cellsOf(
      gridLayer(7, 5, 0, 0, 0),
      gridLayer(5, 4, 1, 1, 1),
      gridLayer(3, 3, 2, 2, 2),
      gridLayer(2, 2, 3, 3, 3),
      gridLayer(2, 1, 4, 4, 4),
    ),
  },
];
