/** Shared data types. No Cocos imports — used by the editor build and the web preview. */

export const SLOT_COUNT = 4;

export const COPY = {
  gameTitle: '麻将对对消除',
  /** Near-tray hint when a full tray still has a matching tile. Not a dialog. */
  noSpaceHint: '没有空位了',
  /** Hint, then the end dialog, when the tray is full and nothing left can pair. */
  stuckHint: '没有可以消除的了',
  loseTitle: '没有可以消除的了',
  restart: '重新开始',
  undo: '撤销',
  hint: '提示',
  shuffle: '洗牌',
  winTitle: '过关了',
  next: '下一关',
  backToLevels: '返回选关',
  replayLevel: '再玩一次',
  select: '选关',
  leaveTitle: '要离开这一关吗？',
  keepPlaying: '继续玩',
  goSelect: '去选关',
  hintToast: '点亮边的这张',
  hintRefuse: '这一步比较难，请先撤销，或洗牌后再要提示',
  undoEmpty: '没有可撤销的了',
  shuffled: '已洗牌',
  shuffleFail: '这局暂时洗不开，请再试一次',
  how1: '只点没被挡住的牌',
  how2: '牌会进入上方四个格子',
  how3: '两张一样的会自动消掉',
  level1Tip: '点最上面、没被挡住的牌',
  homeLead: '凑齐一对就会消掉，清空牌桌就过关',
  remain: (n: number) => `剩余 ${n} 张`,
  levelLabel: (n: number) => `第 ${n} 关`,
} as const;

export interface TileGeom {
  id: number;
  c: number;
  r: number;
  layer: number;
}

export interface LevelData {
  id: number;
  title: string;
  blurb: string;
  tiles: TileGeom[];
  /** Parallel to tile id (ids are 0..n-1). */
  types: string[];
  /** A proven winning tap order from the start. */
  solution: number[];
  /** Highest pool size while playing `solution`. Always <= SLOT_COUNT. */
  maxPool: number;
}

export type Status = 'play' | 'win' | 'lose';

export type TapKind = 'reject' | 'bounce' | 'move' | 'win' | 'lose';

export interface TapOutcome {
  kind: TapKind;
  reason?: 'covered' | 'missing' | 'busy' | 'no-space' | 'stuck';
  placedId?: number;
  /** When a pair clears: [tile already in the pool, tile just tapped]. */
  clearedIds?: number[];
}
