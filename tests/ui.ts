import { mkdirSync } from 'fs';
import { chromium, type Page } from 'playwright';
import { LEVELS } from '../assets/scripts/data/levels';
import { makeSim } from '../assets/scripts/core/sim';
import { findFullTrayChoice, findLosingLine } from '../assets/scripts/core/solver';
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
  const slots = await page.locator('.slot').count();
  if (slots !== 4) fail('pool slots ' + slots);
  const covered = page.locator('.tile.covered').first();
  if ((await covered.count()) > 0 && !(await covered.isDisabled())) fail('covered tile is tappable');
  await shot(page, 'level1');

  for (const id of LEVELS[0].solution) await clickTile(page, id);
  const winTitle = (await page.locator('#modal-title').innerText()).trim();
  if (winTitle !== COPY.winTitle) fail('win title ' + winTitle);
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

  const bounceLevel = LEVELS.find((level) => new Set(level.types).size >= 8) || LEVELS[LEVELS.length - 1];
  const choice = findFullTrayChoice(makeSim(bounceLevel.tiles, bounceLevel.types.slice()), 120000);
  if (!choice) fail('no full-tray mismatch example');
  await page.goto(`file:///workspace/preview/index.html?fast=1&debug=1&level=${bounceLevel.id}`);
  await page.waitForSelector('.tile');
  await page.evaluate((ids) => {
    (window as unknown as { __GAME__: { debugPlay: (line: number[]) => void } }).__GAME__.debugPlay(ids);
  }, choice.line);
  await page.locator(`.tile[data-id="${choice.mismatch}"]`).click();
  await page.waitForFunction(() => document.querySelector('#tray-hint')?.textContent === '没有空位了');
  const afterBounce = await page.evaluate(() => {
    const game = (window as unknown as { __GAME__: { status: () => string; session: () => { getPool: () => number[] } | null } }).__GAME__;
    return { status: game.status(), pool: game.session()?.getPool().length ?? -1, modal: !document.querySelector('#modal')?.hasAttribute('hidden') };
  });
  if (afterBounce.status !== 'play' || afterBounce.pool !== 4 || afterBounce.modal) fail('bounce should keep the game going ' + JSON.stringify(afterBounce));
  await clickTile(page, choice.matchId);
  const afterMatch = await page.evaluate(() => {
    const game = (window as unknown as { __GAME__: { status: () => string; session: () => { getPool: () => number[] } | null } }).__GAME__;
    return { status: game.status(), pool: game.session()?.getPool().length ?? -1 };
  });
  if (afterMatch.pool !== 3) fail('full-tray match did not clear to 3, pool=' + afterMatch.pool);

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

  await browser.close();
  console.log('ui ok');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
