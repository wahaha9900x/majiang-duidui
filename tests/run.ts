import { readFileSync } from 'fs';
import { resolve } from 'path';
import { BLUEPRINTS } from '../assets/scripts/core/blueprints';
import { generateLevel } from '../assets/scripts/core/generate-level';
import { gridLayer, mulberry32 } from '../assets/scripts/core/geom';
import { computeLayout, landingSlots, layoutTiles } from '../assets/scripts/core/layout';
import { incomingSlotIndex } from '../assets/scripts/core/motion';
import { auditSolution } from '../assets/scripts/core/sequence';
import { MatchSession } from '../assets/scripts/core/session';
import { applyTap, isPlayable, makeSim } from '../assets/scripts/core/sim';
import { findFourthSlotMatch, findLosingLine, solve } from '../assets/scripts/core/solver';
import { playCue, SOUND_CUES, SOUND_LICENSE } from '../assets/scripts/core/sound';
import { MOTION } from '../assets/scripts/core/motion';
import { COPY, SLOT_COUNT } from '../assets/scripts/core/types';
import type { LevelData, TileGeom } from '../assets/scripts/core/types';
import { LEVELS } from '../assets/scripts/data/levels';

let checks = 0;
function check(cond: unknown, message: string): void {
  checks++;
  if (!cond) throw new Error(message);
}

function playLine(level: LevelData, line: readonly number[], types = level.types): void {
  const sim = makeSim(level.tiles, types.slice());
  for (let i = 0; i < line.length; i++) {
    const outcome = applyTap(sim, line[i]);
    const last = i === line.length - 1;
    if (last) check(outcome.kind === 'win', `expected win on last tap, got ${outcome.kind}`);
    else check(outcome.kind === 'move', `expected move, got ${outcome.kind} ${outcome.reason || ''}`);
  }
}

function audit(level: LevelData, line: readonly number[], types = level.types, removed?: Uint8Array, pool: number[] = []): void {
  auditSolution({
    tiles: level.tiles,
    types,
    removed: removed ? removed.slice() : new Uint8Array(level.tiles.length),
    pool,
    solution: line,
  });
}

function freshLevels(): LevelData[] {
  return BLUEPRINTS.map((blueprint) => generateLevel(blueprint));
}

function column(n: number): TileGeom[] {
  return gridLayer(1, n, 0, 0, 0).map((cell, id) => ({ id, ...cell }));
}

function ruleFixtures(): void {
  check(COPY.stuckHint === '没有可以消除的了', 'stuck hint copy');
  check(COPY.loseTitle === '没有可以消除的了', 'end dialog copy');
  check(COPY.restart === '重新开始', 'restart copy');
  check(COPY.level1Tip === '没被盖住，左右空出一边，才能点', 'level 1 tip');
  check(COPY.how1 === '只点没被盖住、左右空出一边的牌', 'home rule');
  check(!JSON.stringify(COPY).includes('没有空位了'), 'bounce hint is gone');
  check(!JSON.stringify(COPY).includes('点最上面、没被挡住的牌'), 'old tip is gone');
  check(SLOT_COUNT === 4, 'slot count');

  const cells = [
    ...gridLayer(4, 1, 0, 0, 0),
    ...gridLayer(2, 1, 1, 1, 1),
  ];
  // 4 bottom + 2 top. Give the top tiles types that bury the middle bottoms.
  const tiles: TileGeom[] = cells.map((cell, id) => ({ id, ...cell }));
  // ids: bottoms 0,1,2,3 at c=0,2,4,6 r=0. tops 4,5 at c=1,3 r=1.
  // Top 4 covers bottoms 0 and 1. Top 5 covers bottoms 1 and 2.
  const types = ['A', 'B', 'C', 'D', 'E', 'E', 'A', 'B'];
  // Wait tile count is 6. Let me rebuild a clearer fixture below.
  void types;
  void tiles;

  // A column keeps every side open, so the tray tests are not mixed up with the click rule.
  const flat: TileGeom[] = column(4);
  const flatTypes = ['A', 'A', 'B', 'B'];
  const sim = makeSim(flat, flatTypes);
  check(applyTap(sim, 0).kind === 'move', 'first A enters pool');
  check(sim.pool.length === 1, 'pool has A');
  const second = applyTap(sim, 1);
  check(second.kind === 'move', 'second A clears the pair and leaves the other suit');
  check(sim.pool.length === 0, 'pool empty after pair');
  check(applyTap(sim, 2).kind === 'move', 'first B enters pool');
  check(applyTap(sim, 3).kind === 'win', 'last pair wins');

  // A, B, then A leaves B.
  const row: TileGeom[] = column(4);
  const rowTypes = ['A', 'B', 'A', 'B'];
  const sim2 = makeSim(row, rowTypes);
  applyTap(sim2, 0);
  applyTap(sim2, 1);
  check(sim2.pool.map((id) => rowTypes[id]).join('') === 'AB', 'pool AB');
  applyTap(sim2, 2);
  check(sim2.pool.map((id) => rowTypes[id]).join('') === 'B', 'pair A cleared, B remains');

  // The fourth tile matches one already in the tray: it clears in that slot and play continues.
  const wide: TileGeom[] = column(6);
  const wideTypes = ['A', 'B', 'C', 'A', 'D', 'E'];
  const sim3 = makeSim(wide, wideTypes);
  for (const id of [0, 1, 2]) check(applyTap(sim3, id).kind === 'move', 'three unmatched tiles');
  check(sim3.pool.length === 3, 'three slots filled');
  check(incomingSlotIndex(3) === 3, 'matching fourth tile uses the fourth slot');
  const matched = applyTap(sim3, 3);
  check(matched.kind === 'move' && !!matched.clearedIds, 'fourth tile clears the pair');
  check(sim3.pool.length === 2, 'pair cleared down to 2');
  check(sim3.pool.map((id) => wideTypes[id]).join('') === 'BC', 'A left the tray');
  check(applyTap(sim3, 4).kind === 'move', 'play continues after the fourth-slot clear');

  // The fourth unmatched tile fails. A later tap cannot enter, match, or bounce.
  const simFull = makeSim(wide, ['A', 'B', 'C', 'D', 'A', 'E']);
  for (const id of [0, 1, 2]) check(applyTap(simFull, id).kind === 'move', 'fill three before the miss');
  const stuck = applyTap(simFull, 3);
  check(stuck.kind === 'lose' && stuck.reason === 'stuck', 'fourth unmatched tile is a loss');
  check(simFull.pool.length === 4, 'the fourth tile did enter');
  check(simFull.pool.includes(3), 'unmatched tile sits in the tray');
  const blocked = applyTap(simFull, 4);
  check(blocked.kind === 'reject' && blocked.reason === 'no-space', 'full tray refuses another tap');
  check(simFull.pool.length === 4, 'refused tile stayed out of the pool');
  check(simFull.removed[4] === 0, 'refused tile stayed on the table');
  const sessionStuck = new MatchSession({
    id: 97,
    title: '满',
    blurb: '',
    tiles: wide,
    types: ['A', 'B', 'C', 'D', 'A', 'E'],
    solution: [0, 4, 1, 2, 3, 5],
    maxPool: 2,
  });
  for (const id of [0, 1, 2]) sessionStuck.tap(id);
  const failed = sessionStuck.tap(3);
  check(failed.kind === 'lose' && sessionStuck.status === 'lose', 'session records the stuck tray');
  check(sessionStuck.canUndo(), 'undo stays available before the dialog');
  check(sessionStuck.tap(4).kind === 'reject', 'session refuses a tap during the stuck tray');
  check(sessionStuck.getPool().length === 4, 'stuck tray still holds four');
  check(sessionStuck.undo() && sessionStuck.status === 'play', 'undo cancels the stuck fail');
  check(sessionStuck.getPool().length === 3, 'undo lifted the fourth tile');
  sessionStuck.tap(3);
  sessionStuck.lockEnd();
  check(!sessionStuck.canUndo(), 'dialog locks undo');

  sideRule();

  // Undo restores a tap and a shuffle.
  const level = LEVELS[0];
  const session = new MatchSession(level);
  session.tap(level.solution[0]);
  session.tap(level.solution[1]);
  check(session.undo(), 'undo once');
  check(session.undo(), 'undo twice');
  check(session.getPool().length === 0 && session.boardLeft() === level.tiles.length, 'undo restored the start');
  check(!session.undo(), 'empty undo');
  const before = level.types.join(',');
  check(session.shuffle(), 'shuffle');
  const after = session.winningLine();
  check(!!after && after.length === level.tiles.length, 'shuffle publishes a full line');
  audit(level, after!, level.tiles.map((tile) => session.typeOf(tile.id)));
  check(session.undo(), 'undo shuffle');
  const restored = level.tiles.map((tile) => session.typeOf(tile.id)).join(',');
  check(restored === before, 'undo restored faces');
}

function sideRule(): void {
  const line: TileGeom[] = gridLayer(4, 1, 0, 0, 0).map((cell, id) => ({ id, ...cell }));
  const lineTypes = ['A', 'B', 'B', 'A'];
  const sim = makeSim(line, lineTypes);
  check(isPlayable(sim, 0) && isPlayable(sim, 3), 'end tiles are tappable');
  check(!isPlayable(sim, 1) && !isPlayable(sim, 2), 'middle tiles are locked');
  const blocked = applyTap(sim, 1);
  check(blocked.kind === 'reject' && blocked.reason === 'blocked', 'both-sides tile is rejected');
  check(sim.removed[1] === 0 && sim.pool.length === 0, 'rejected tile did not move');
  check(applyTap(sim, 0).kind === 'move', 'open left side can be tapped');
  check(isPlayable(sim, 1), 'removing the left neighbor opens the next tile');
  check(!isPlayable(sim, 2), 'the far middle stays locked');

  const stack: TileGeom[] = [
    { id: 0, c: 0, r: 0, layer: 0 },
    { id: 1, c: 0, r: 0, layer: 1 },
  ];
  const covered = makeSim(stack, ['A', 'A']);
  const buriedTap = applyTap(covered, 0);
  check(buriedTap.kind === 'reject' && buriedTap.reason === 'covered', 'covered tile is rejected');
  check(isPlayable(covered, 1), 'a lone tile on top is tappable');
  check(applyTap(covered, 1).kind === 'move', 'top tile enters the tray');

  const session = new MatchSession({
    id: 96,
    title: '边',
    blurb: '',
    tiles: line,
    types: lineTypes,
    solution: [0, 3, 1, 2],
    maxPool: 2,
  });
  check(session.isSideLocked(1) && session.isSideLocked(2), 'session marks both-sides tiles');
  check(!session.isFree(1), 'locked tile is not free');
  const before = session.hint();
  check(before === 0 || before === 3, 'opening hint stays on an open side, got ' + before);
  session.tap(0);
  const hinted = session.hint();
  check(hinted === 3, 'hint uses the open side, got ' + hinted);
  check(session.isFree(hinted!), 'hinted tile is tappable');
  check(session.isSideLocked(2), 'the far tile stays locked');
  check(hinted !== 2, 'hint does not choose the locked tile');
}

function shippedLevels(): void {
  check(LEVELS.length >= 8 && LEVELS.length <= 10, 'ship 8 to 10 levels');
  const again = freshLevels();
  check(JSON.stringify(again) === JSON.stringify(LEVELS), 'shipped levels match the generator');
  for (const level of LEVELS) {
    check(level.maxPool <= 3, `level ${level.id} settled pool ${level.maxPool}`);
    audit(level, level.solution);
    playLine(level, level.solution);
    const session = new MatchSession(level);
    const hinted = session.hint();
    check(hinted !== null && (session.isFree(hinted) || hinted === level.solution[0]), `level ${level.id} hint is playable`);
    while (session.status === 'play') {
      const id = session.hint();
      check(id !== null, `level ${level.id} hint refused on its own line`);
      const outcome = session.tap(id!);
      check(outcome.kind === 'move' || outcome.kind === 'win', `hint tap ${outcome.kind}`);
    }
    check(session.status === 'win', `hint play won level ${level.id}`);
  }
}

function deviationsAndShuffle(): void {
  const rng = mulberry32(4242);
  for (const level of LEVELS) {
    for (let trial = 0; trial < 8; trial++) {
      const session = new MatchSession(level);
      const steps = Math.floor(rng.next() * Math.min(8, level.solution.length));
      for (let i = 0; i < steps; i++) session.tap(level.solution[i]);
      const line = session.winningLine();
      check(line && line.length === session.boardLeft(), `deviation line level ${level.id}`);
      audit(level, line!, level.types, removedOf(session), session.getPool());
    }
    for (let trial = 0; trial < 12; trial++) {
      const session = new MatchSession(level);
      const steps = Math.floor(rng.next() * 4);
      for (let i = 0; i < steps; i++) session.tap(level.solution[i]);
      check(session.shuffle(), `shuffle level ${level.id}`);
      const types = level.tiles.map((tile) => session.typeOf(tile.id));
      const line = session.winningLine();
      check(!!line, 'shuffle line');
      audit(level, line!, types, removedOf(session), session.getPool());
      const solved = solve(snapshot(session));
      check(!!solved.solution && !solved.limited, `solver after shuffle level ${level.id} nodes=${solved.nodes}`);
    }
  }
}

function removedOf(session: MatchSession): Uint8Array {
  const removed = new Uint8Array(session.tiles.length);
  for (const tile of session.tiles) {
    if (!session.isOnBoard(tile.id)) removed[tile.id] = 1;
  }
  return removed;
}

function snapshot(session: MatchSession) {
  const types = session.tiles.map((tile) => session.typeOf(tile.id));
  const removed = removedOf(session);
  return makeSim(session.tiles, types, removed, session.getPool());
}

function lossesAndTutorial(): void {
  for (const level of LEVELS) {
    const session = new MatchSession(level);
    const loss = findLosingLine(snapshot(session), 120000);
    check(loss !== null, `level ${level.id} should be losable by a fourth unmatched tile`);
    const sim = makeSim(level.tiles, level.types.slice());
    for (let i = 0; i < loss!.length; i++) {
      const outcome = applyTap(sim, loss![i]);
      if (i === loss!.length - 1) {
        check(outcome.kind === 'lose' && outcome.reason === 'stuck', `level ${level.id} losing line did not stick`);
        const played = new MatchSession(level);
        for (let step = 0; step < loss!.length - 1; step++) played.tap(loss![step]);
        const stuck = played.tap(loss![loss!.length - 1]);
        check(stuck.kind === 'lose' && played.status === 'lose', 'stuck marks the session');
        check(played.canUndo(), 'canUndo stays true before the end dialog');
        check(played.undo() && played.status === 'play', 'undo during a stuck tray cancels the fail');
        check(played.getPool().length === 3, 'undo removed the fourth tray tile');
        const locked = new MatchSession(level);
        for (const id of loss!) locked.tap(id);
        check(locked.canUndo(), 'buffer still allows undo');
        locked.lockEnd();
        check(!locked.canUndo() && !locked.undo(), 'dialog locks undo');
      }
      else check(outcome.kind === 'move', `level ${level.id} losing line broke early ${outcome.kind}`);
    }
  }
}

function solverAgreesOnSmallBoards(): void {
  const cells = [...gridLayer(3, 2, 0, 0, 0), ...gridLayer(2, 1, 1, 1, 1)];
  const tiles: TileGeom[] = cells.map((cell, id) => ({ id, ...cell }));
  const rng = mulberry32(99);
  let mismatches = 0;
  for (let trial = 0; trial < 80; trial++) {
    const bag: string[] = [];
    const kinds = 2 + (trial % 3);
    for (let i = 0; i < tiles.length / 2; i++) {
      const type = 't' + (i % kinds);
      bag.push(type, type);
    }
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(rng.next() * (i + 1));
      const swap = bag[i];
      bag[i] = bag[j];
      bag[j] = swap;
    }
    const fast = solve(makeSim(tiles, bag.slice()), 200000, true);
    const full = solve(makeSim(tiles, bag.slice()), 200000, false);
    if (!!fast.solution !== !!full.solution) {
      mismatches++;
      console.log('mismatch', bag.join(','), 'fast', !!fast.solution, fast.limited, 'full', !!full.solution, full.limited);
    }
    if (fast.solution) {
      auditSolution({ tiles, types: bag, removed: new Uint8Array(tiles.length), pool: [], solution: fast.solution });
    }
    if (full.solution) {
      auditSolution({ tiles, types: bag, removed: new Uint8Array(tiles.length), pool: [], solution: full.solution });
    }
  }
  check(mismatches === 0, `match-first search disagreed with full search ${mismatches} times`);
}

function pairsAndHintOffLine(): void {
  const tiles: TileGeom[] = [0, 4, 8, 12].map((c, id) => ({ id, c, r: 0, layer: 0 }));
  const level: LevelData = {
    id: 99,
    title: '试',
    blurb: '',
    tiles,
    types: ['A', 'A', 'B', 'B'],
    solution: [0, 1, 2, 3],
    maxPool: 1,
  };
  const session = new MatchSession(level);
  check(session.pairsLeft() === 2, 'two pairs at the start');
  check(COPY.remain(session.pairsLeft()) === '剩余 2 对', 'pair copy');
  session.tap(2);
  check(session.pairsLeft() === 2, 'moving into the tray does not spend a pair');
  const hinted = session.hint();
  check(hinted === 3, 'off-line hint finishes the B pair, got ' + hinted);
  check(session.isFree(hinted!), 'hinted tile is free');
  session.tap(hinted!);
  check(session.pairsLeft() === 1, 'clearing B leaves one pair');
  const next = session.hint();
  check(next === 0 || next === 1, 'hint then offers the remaining pair');

  const buried = new MatchSession(LEVELS.find((item) => new Set(item.types).size >= 8)!);
  const loss = findLosingLine(makeSim(buried.level.tiles, buried.level.types.slice()), 100000);
  check(loss !== null, 'need a stuck line for the dead-hint case');
  for (let i = 0; i < loss!.length - 1; i++) buried.tap(loss![i]);
  const offer = buried.hint();
  if (offer !== null) {
    check(buried.isFree(offer), 'off-line hint is free');
    const type = buried.typeOf(offer);
    const poolMatch = buried.getPool().some((id) => buried.typeOf(id) === type);
    const freeCopies = buried.level.tiles.filter((tile) => buried.isFree(tile.id) && buried.typeOf(tile.id) === type).length;
    check(poolMatch || freeCopies >= 2, 'hint is a real pair, not a random tile');
  }
}

function tapTargets(): void {
  const layout = computeLayout();
  for (const level of LEVELS) {
    const placed = layoutTiles(level.tiles, layout.table);
    check(placed.tileW >= 64, `level ${level.id} tile width ${placed.tileW.toFixed(1)}`);
    check(placed.tileH >= 80, `level ${level.id} tile height ${placed.tileH.toFixed(1)}`);
  }
  for (const button of layout.buttons) {
    check(button.rect.h >= 120 && button.rect.w >= 160, 'bottom button size');
  }
  const slots = landingSlots(layout);
  check(slots.length === 4, 'tray has four slots');
  check(slots.every((slot, index) => slot.x === layout.slots[index].x && slot.w === layout.slots[index].w), 'landing uses the normal four slots');
  const rich = LEVELS.find((level) => new Set(level.types).size >= 8) || LEVELS[LEVELS.length - 1];
  const fourth = findFourthSlotMatch(makeSim(rich.tiles, rich.types.slice()), 120000);
  check(fourth !== null, `level ${rich.id} has a fourth-slot match`);
  if (fourth) {
    const sim = makeSim(rich.tiles, rich.types.slice());
    for (let i = 0; i < fourth.length; i++) {
      const before = sim.pool.length;
      const outcome = applyTap(sim, fourth[i]);
      if (i === fourth.length - 1) {
        check(before === 3, 'match starts from three tiles');
        check(outcome.kind === 'move' && !!outcome.clearedIds, 'fourth-slot match clears');
        check(sim.pool.length === 2, 'clear frees two slots down to two tiles');
      } else check(outcome.kind === 'move', `fourth-slot line broke ${outcome.kind}`);
    }
  }
}

function feelAndAudio(): void {
  check(MOTION.pairHoldMs === 320, 'pair pause stays about 320ms');
  check(MOTION.shatterMs === 400, 'shatter stays about 400ms');
  check(MOTION.shiftMs > 0 && MOTION.winFlourishMs > 0, 'shift and win flourish have durations');
  check(COPY.winTitle === '过关了', 'win title');
  check(COPY.winLead === '这一关的牌都消完了', 'win lead');
  check(!COPY.winLead.includes('%') && !COPY.winTitle.includes('%'), 'win copy has no percentile');
  const cues = ['tap', 'land', 'clear', 'fail', 'win', 'button'];
  for (const cue of cues) {
    check(SOUND_CUES.includes(cue as (typeof SOUND_CUES)[number]), 'missing cue ' + cue);
    playCue(cue as (typeof SOUND_CUES)[number]);
  }
  check(SOUND_LICENSE.license === 'CC0-1.0', 'sound license');
  check(SOUND_LICENSE.source.includes('sound.ts'), 'sound source');
  const root = readFileSync(resolve(process.cwd(), 'assets/scripts/view/GameRoot.ts'), 'utf8');
  check(root.includes('DESIGN_W') && root.includes('DESIGN_H') && root.includes("from '../core/layout'"), 'design size is imported');
  check(root.includes("paintTile(node, session.typeOf(id), tileW, tileH, 'free')"), 'fail tiles paint as free');
  check(!root.includes('paintTile(node, session.typeOf(id), tileW, tileH, false)'), 'fail tiles are not passed a boolean');
  check(root.includes('playCue('), 'Cocos view calls the shared cues');
}

function bannedCopy(): void {
  const files = [
    'assets/scripts/core/types.ts',
    'assets/scripts/view/GameRoot.ts',
    'preview/main.ts',
    'preview/index.html',
  ];
  const banned = ['免广告', '复活', '18882'];
  for (const file of files) {
    let text = '';
    try {
      text = readFileSync(resolve(process.cwd(), file), 'utf8');
    } catch (_err) {
      continue;
    }
    for (const word of banned) check(!text.includes(word), `${file} contains ${word}`);
  }
}

function main(): void {
  ruleFixtures();
  shippedLevels();
  deviationsAndShuffle();
  lossesAndTutorial();
  solverAgreesOnSmallBoards();
  pairsAndHintOffLine();
  tapTargets();
  feelAndAudio();
  bannedCopy();
  console.log(`ok ${checks} checks, ${LEVELS.length} levels`);
}

main();
