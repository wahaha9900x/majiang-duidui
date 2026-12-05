import { mkdirSync } from 'fs';
import { chromium, type Page } from 'playwright';
import { LEVELS } from '../assets/scripts/data/levels';
import { makeSim } from '../assets/scripts/core/sim';
import { findFourthSlotMatch, findLosingLine } from '../assets/scripts/core/solver';
import { COPY } from '../assets/scripts/core/types';

const OUT = '/opt/cursor/artifacts';
mkdirSync(OUT, { recursive: true });

function fail(message: string): never {
  throw new Error(message);
}

async function rev(page: Page): Promise<string> {
  return (await page.locator('#stage').getAttribute('data-rev')) || '0';
}

async function clickTile(page: Page, id: number): Promise<void> {
  const before = await rev(page);
  await page.locator(`.tile[data-id="${id}"]`).click();
  await page.waitForFunction((prev) => {
    const stage = document.querySelector('#stage');
    const game = (window as unknown as { __GAME__: { busy: boolean } }).__GAME__;
    return !!stage && stage.getAttribute('data-rev') !== prev && !game.busy;
  }, before);
}

async function shot(page: Page, name: string): Promise<void> {
  await page.locator('#stage').screenshot({ path: `${OUT}/${name}.png` });
}

async function openLevel(page: Page, id: number): Promise<void> {
  await page.goto(`file:///workspace/preview/index.html?fast=1&level=${id}`);
  await page.waitForSelector(`.tile[data-id]`);
}

async function hintToWin(page: Page, cap: number): Promise<void> {
  for (let step = 0; step < cap; step++) {
    const status = await page.evaluate(() => (window as unknown as { __GAME__: { status: () => string } }).__GAME__.status());
    if (status === 'win') return;
    await page.click('[data-action="hint"]');
    const id = await page.evaluate(() => {
      const game = (window as unknown as { __GAME__: { session: () => { hintId: number | null } | null } }).__GAME__;
      return game.session()?.hintId ?? null;
    });
    if (id === null) fail('hint refused while a win was still required');
    await clickTile(page, id);
  }
  const status = await page.evaluate(() => (window as unknown as { __GAME__: { status: () => string } }).__GAME__.status());
  if (status !== 'win') fail('hint chain did not win');
}

async function main(): Promise<void> {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 900, height: 1500 }, deviceScaleFactor: 1 });
  page.setDefaultTimeout(8000);

  await page.goto('file:///workspace/preview/index.html?fast=1');
  await page.waitForSelector('.levels button');
  const title = await page.locator('#home h1').innerText();
  if (title !== COPY.gameTitle) fail('home title ' + title);
  const levelButtons = await page.locator('.levels button').count();
  if (levelButtons !== 10) fail('expected 10 level buttons, got ' + levelButtons);
  const overlap = await page.evaluate(() => {
    function box(node: Element) {
      const r = node.getBoundingClientRect();
      return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width, h: r.height };
    }
    function hits(a: { x: number; y: number; r: number; b: number }, b: { x: number; y: number; r: number; b: number }) {
      return a.x < b.r - 1 && a.r > b.x + 1 && a.y < b.b - 1 && a.b > b.y + 1;
    }
    const buttons = [...document.querySelectorAll('.levels button')];
    const problems: string[] = [];
    buttons.forEach((button, index) => {
      const subs = [...button.querySelectorAll('.sub')].map(box);
      if (subs.length < 2) problems.push(`level ${index + 1} missing subtitles`);
      if (subs.length >= 2 && hits(subs[0], subs[1])) problems.push(`level ${index + 1} subtitles overlap`);
      const own = box(button);
      for (const sub of subs) {
        if (sub.x < own.x - 1 || sub.r > own.r + 1 || sub.y < own.y - 1 || sub.b > own.b + 1) {
          problems.push(`level ${index + 1} subtitle spills out of its button`);
        }
        const style = getComputedStyle(button.querySelector('.sub')!);
        if (style.position === 'absolute') problems.push(`level ${index + 1} subtitle is absolute`);
      }
    });
    return problems;
  });
  if (overlap.length) fail(overlap.join('; '));
  await shot(page, 'home');
  await shot(page, 'level-select');

  await openLevel(page, 1);
  const tip = (await page.locator('#toast').innerText()).trim();
  if (tip !== COPY.level1Tip) fail('level 1 tip [' + tip + ']');
  await shot(page, 'level1-tip');
  const remain = (await page.locator('#remain-text').innerText()).trim();
  if (!/^剩余 \d+ 对$/.test(remain)) fail('remain copy ' + remain);
  if (remain !== '剩余 8 对') fail('level 1 should start at 8 pairs, got ' + remain);
  await shot(page, 'remain-pairs');
  const slots = await page.locator('.slot').count();
  if (slots !== 4) fail('pool slots ' + slots);
  const covered = page.locator('.tile.covered').first();
  if ((await covered.count()) > 0 && !(await covered.isDisabled())) fail('covered tile is tappable');
  if ((await page.locator('.tile.free:not([disabled])').count()) < 1) fail('level 1 has no tappable tile');
  await shot(page, 'level1');

  for (const id of LEVELS[0].solution) await clickTile(page, id);
  const winTitle = (await page.locator('#modal-title').innerText()).trim();
  if (winTitle !== COPY.winTitle) fail('win title ' + winTitle);
  const winLead = (await page.locator('#modal-body').innerText()).trim();
  if (winLead !== COPY.winLead) fail('win lead ' + winLead);
  const winText = await page.locator('#modal').innerText();
  if (/IQ|%|百分|击败/.test(winText)) fail('win dialog has score chrome ' + winText);
  await shot(page, 'win');
  await page.locator('#modal-actions button.ok').click();
  await page.waitForFunction(() => document.querySelector('#level-text')?.textContent?.includes('第 2 关'));

  const losingLevel = LEVELS.find((level) => new Set(level.types).size >= 8);
  if (!losingLevel) fail('no losable level');
  const loss = findLosingLine(makeSim(losingLevel.tiles, losingLevel.types.slice()), 120000);
  if (!loss) fail('no losing line for level ' + losingLevel.id);
  await openLevel(page, losingLevel.id);
  for (const id of loss) await clickTile(page, id);
  const loseTitle = (await page.locator('#modal-title').innerText()).trim();
  if (loseTitle !== '没有可以消除的了') fail('lose title [' + loseTitle + ']');
  const loseButtons = page.locator('#modal-actions button');
  if ((await loseButtons.count()) !== 1) fail('lose dialog should have one button');
  if ((await loseButtons.first().innerText()).trim() !== '重新开始') fail('restart label');
  const stuckFaces = await page.locator('#modal-tiles .modal-tile').count();
  if (stuckFaces !== 4) fail('fail dialog should show 4 stuck tiles, got ' + stuckFaces);
  const locked = await page.evaluate(() => {
    const game = (window as unknown as { __GAME__: { session: () => { canUndo: () => boolean } | null } }).__GAME__;
    return game.session()?.canUndo() ?? true;
  });
  if (locked) fail('canUndo should be false after the end dialog');
  await shot(page, 'fail-four-tiles');
  const bodyText = await page.locator('#play').innerText();
  if (bodyText.includes('复活') || bodyText.includes('免广告')) fail('revive copy leaked into the board');
  await shot(page, 'lose');
  await loseButtons.first().click();
  await page.waitForFunction(() => document.querySelector('#modal')?.hasAttribute('hidden'));
  const poolAfter = await page.evaluate(() => {
    const game = (window as unknown as { __GAME__: { session: () => { getPool: () => number[]; boardLeft: () => number } | null } }).__GAME__;
    const current = game.session();
    return { pool: current?.getPool().length ?? -1, board: current?.boardLeft() ?? -1 };
  });
  if (poolAfter.pool !== 0 || poolAfter.board !== losingLevel.tiles.length) fail('restart did not restore the level');

  const matchLevel = LEVELS.find((level) => new Set(level.types).size >= 8) || LEVELS[LEVELS.length - 1];
  const fourth = findFourthSlotMatch(makeSim(matchLevel.tiles, matchLevel.types.slice()), 120000);
  if (!fourth) fail('no fourth-slot match on level ' + matchLevel.id);
  await page.goto(`file:///workspace/preview/index.html?fast=1&debug=1&level=${matchLevel.id}`);
  await page.waitForSelector('.tile');
  await page.evaluate((ids) => {
    (window as unknown as { __GAME__: { debugPlay: (line: number[]) => void } }).__GAME__.debugPlay(ids);
  }, fourth.slice(0, -1));
  await clickTile(page, fourth[fourth.length - 1]);
  const afterMatch = await page.evaluate(() => {
    const game = (window as unknown as { __GAME__: { status: () => string; session: () => { getPool: () => number[] } | null } }).__GAME__;
    return {
      status: game.status(),
      pool: game.session()?.getPool().length ?? -1,
      slots: document.querySelectorAll('.slot').length,
      modal: !document.querySelector('#modal')?.hasAttribute('hidden'),
    };
  });
  if (afterMatch.status !== 'play' || afterMatch.pool !== 2 || afterMatch.modal || afterMatch.slots !== 4) {
    fail('fourth-slot match did not continue ' + JSON.stringify(afterMatch));
  }

  await page.goto(`file:///workspace/preview/index.html?fast=1&level=${matchLevel.id}`);
  await page.waitForSelector('.tile');
  const offLine = await page.evaluate(() => {
    const game = (window as unknown as {
      __GAME__: {
        session: () => {
          level: { solution: number[] };
          isFree: (id: number) => boolean;
          isOnBoard: (id: number) => boolean;
          tap: (id: number) => { kind: string };
          hint: () => number | null;
          typeOf: (id: number) => string;
          getPool: () => number[];
        } | null;
      };
    }).__GAME__;
    const current = game.session();
    if (!current) return { ok: false, reason: 'no session' };
    const solution = current.level.solution;
    const count = solution.length;
    let deviated = false;
    for (let step = 0; step < count && !deviated; step++) {
      const free: number[] = [];
      for (let id = 0; id < count; id++) if (current.isFree(id)) free.push(id);
      let planned = -1;
      for (const id of solution) if (current.isOnBoard(id)) { planned = id; break; }
      let other = -1;
      for (const id of free) {
        if (id === planned) continue;
        const type = current.typeOf(id);
        const poolMatch = current.getPool().some((poolId) => current.typeOf(poolId) === type);
        const copies = free.filter((otherId) => current.typeOf(otherId) === type).length;
        if ((poolMatch || copies >= 2) && current.getPool().length < 3) {
          other = id;
          break;
        }
      }
      if (other >= 0) {
        const tapped = current.tap(other);
        if (tapped.kind !== 'move' && tapped.kind !== 'win') return { ok: false, reason: 'off-line tap ' + tapped.kind };
        deviated = true;
        break;
      }
      if (planned < 0) break;
      const stepped = current.tap(planned);
      if (stepped.kind !== 'move') return { ok: false, reason: 'planned ' + stepped.kind };
    }
    if (!deviated) return { ok: false, reason: 'no legal pair off the canned line' };
    const hinted = current.hint();
    if (hinted === null) return { ok: false, reason: 'hint died off the line' };
    if (!current.isFree(hinted)) return { ok: false, reason: 'hint chose a tile that cannot be tapped' };
    const type = current.typeOf(hinted);
    const poolMatch = current.getPool().some((id) => current.typeOf(id) === type);
    let freeCopies = 0;
    for (let id = 0; id < count; id++) if (current.isFree(id) && current.typeOf(id) === type) freeCopies++;
    return { ok: poolMatch || freeCopies >= 2, hinted, type, poolMatch, freeCopies };
  });
  if (!offLine.ok) fail('off-line hint ' + JSON.stringify(offLine));
  await page.evaluate(() => {
    const root = document.querySelector('#pieces');
    if (!root) return;
    root.querySelectorAll('.tile').forEach((node) => node.classList.remove('hint'));
  });
  await page.click('[data-action="hint"]');
  await page.waitForSelector('.tile.hint');
  await shot(page, 'hint-off-line');

  await page.goto(`file:///workspace/preview/index.html?fast=1&debug=1&buffer=600&level=${losingLevel.id}`);
  await page.waitForSelector('.tile');
  const prefix = loss.slice(0, -1);
  const last = loss[loss.length - 1];
  await page.evaluate((ids) => {
    (window as unknown as { __GAME__: { debugPlay: (line: number[]) => void } }).__GAME__.debugPlay(ids);
  }, prefix);
  await clickTile(page, last);
  const hintDuringBuffer = (await page.locator('#tray-hint').innerText()).trim();
  if (hintDuringBuffer !== '没有可以消除的了') fail('stuck hint ' + hintDuringBuffer);
  if ((await page.locator('#modal').getAttribute('hidden')) === null) fail('dialog appeared before the buffer');
  const canUndoNow = await page.evaluate(() => {
    const game = (window as unknown as { __GAME__: { session: () => { canUndo: () => boolean } | null } }).__GAME__;
    return game.session()?.canUndo() ?? false;
  });
  if (!canUndoNow) fail('canUndo should be true during the stuck buffer');
  await shot(page, 'stuck-buffer-undo');
  await page.click('[data-action="undo"]');
  await page.waitForFunction(() => {
    const game = (window as unknown as { __GAME__: { status: () => string } }).__GAME__;
    return game.status() === 'play';
  });
  await page.waitForTimeout(700);
  if ((await page.locator('#modal').getAttribute('hidden')) === null) fail('undo did not cancel the end dialog');

  await openLevel(page, 2);
  const firstTwo = LEVELS[1].solution.slice(0, 2);
  await clickTile(page, firstTwo[0]);
  await clickTile(page, firstTwo[1]);
  await page.click('[data-action="undo"]');
  await page.click('[data-action="undo"]');
  const undone = await page.evaluate(() => {
    const game = (window as unknown as { __GAME__: { session: () => { getPool: () => number[]; boardLeft: () => number } | null } }).__GAME__;
    const current = game.session();
    return { pool: current?.getPool().length ?? -1, board: current?.boardLeft() ?? -1 };
  });
  if (undone.pool !== 0 || undone.board !== LEVELS[1].tiles.length) fail('undo did not restore level 2');

  await page.click('[data-action="shuffle"]');
  const toast = (await page.locator('#toast').innerText()).trim();
  if (toast !== COPY.shuffled) fail('shuffle toast ' + toast);
  await shot(page, 'level2-shuffled');
  await hintToWin(page, LEVELS[1].tiles.length + 2);
  if ((await page.locator('#modal-title').innerText()).trim() !== COPY.winTitle) fail('shuffle + hint did not win');

  await openLevel(page, 6);
  await shot(page, 'level6');
  await hintToWin(page, LEVELS[5].tiles.length + 2);

  let showedRule = false;
  for (const level of LEVELS) {
    await openLevel(page, level.id);
    if ((await page.locator('.tile.locked').count()) > 0 && (await page.locator('.tile.free').count()) > 0) {
      const before = await page.evaluate(() => {
        const game = (window as unknown as { __GAME__: { session: () => { getPool: () => number[] } | null } }).__GAME__;
        return game.session()?.getPool().length ?? -1;
      });
      await page.locator('.tile.locked').first().click({ force: true });
      const after = await page.evaluate(() => {
        const game = (window as unknown as { __GAME__: { session: () => { getPool: () => number[] } | null; status: () => string } }).__GAME__;
        return { pool: game.session()?.getPool().length ?? -1, status: game.status() };
      });
      if (before !== after.pool || after.status !== 'play') fail('side-locked tile accepted a tap ' + JSON.stringify(after));
      const coveredCount = await page.locator('.tile.covered').count();
      if (coveredCount > 0 && !(await page.locator('.tile.covered').first().isDisabled())) fail('covered tile stayed enabled');
      await shot(page, 'click-rule');
      showedRule = true;
      break;
    }
  }
  if (!showedRule) {
    const wide = LEVELS[3];
    await openLevel(page, wide.id);
    for (const id of wide.solution) {
      if ((await page.locator('.tile.locked').count()) > 0) break;
      await clickTile(page, id);
    }
    if ((await page.locator('.tile.locked').count()) < 1) fail('no side-locked tile appeared');
    await shot(page, 'click-rule');
  }

  await browser.close();
  console.log('ui ok');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
