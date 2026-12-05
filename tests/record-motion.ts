import { copyFileSync, mkdirSync, unlinkSync } from 'fs';
import { chromium, type Page } from 'playwright';
import { LEVELS } from '../assets/scripts/data/levels';
import { MOTION } from '../assets/scripts/core/motion';
import { applyTap, makeSim } from '../assets/scripts/core/sim';
import { findFourthSlotMatch, findLosingLine } from '../assets/scripts/core/solver';

const OUT = '/opt/cursor/artifacts';
mkdirSync(OUT, { recursive: true });
mkdirSync('/tmp/motion-videos', { recursive: true });

function firstPair(levelId: number): { level: number; prefix: number[]; tap: number } {
  const level = LEVELS[levelId - 1];
  const sim = makeSim(level.tiles, level.types.slice());
  for (let i = 0; i < level.solution.length; i++) {
    const before = sim.pool.length;
    const outcome = applyTap(sim, level.solution[i]);
    if (outcome.clearedIds && before < 4) {
      return { level: level.id, prefix: level.solution.slice(0, i), tap: level.solution[i] };
    }
  }
  throw new Error('no early pair');
}

async function shot(page: Page, name: string): Promise<void> {
  await page.locator('#stage').screenshot({ path: `${OUT}/${name}.png` });
}

async function jump(page: Page, ids: number[]): Promise<void> {
  await page.evaluate((line) => {
    (window as unknown as { __GAME__: { debugPlay: (value: number[]) => void } }).__GAME__.debugPlay(line);
  }, ids);
}

async function clip(name: string, run: (page: Page) => Promise<void>): Promise<void> {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const context = await browser.newContext({
    viewport: { width: 800, height: 1400 },
    recordVideo: { dir: '/tmp/motion-videos', size: { width: 800, height: 1400 } },
  });
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  try {
    await run(page);
    await page.waitForTimeout(400);
  } finally {
    const video = page.video();
    await context.close();
    if (video) {
      const src = await video.path();
      copyFileSync(src, `${OUT}/${name}.webm`);
      unlinkSync(src);
    }
    await browser.close();
  }
}

async function main(): Promise<void> {
  const pair = firstPair(1);
  const rich = LEVELS.find((level) => new Set(level.types).size >= 8);
  if (!rich) throw new Error('no rich level');
  const fourth = findFourthSlotMatch(makeSim(rich.tiles, rich.types.slice()));
  const loss = findLosingLine(makeSim(rich.tiles, rich.types.slice()));
  if (!fourth || !loss) throw new Error('missing demo lines');

  await clip('phase2-fly-in', async (page) => {
    await page.goto(`file:///workspace/preview/index.html?debug=1&level=${pair.level}`);
    await page.waitForSelector('.tile');
    await jump(page, pair.prefix);
    await page.locator(`.tile[data-id="${pair.tap}"]`).click();
    await page.waitForTimeout(MOTION.flyMs + 50);
    await shot(page, 'phase2-fly-land');
    await page.waitForTimeout(160);
    await shot(page, 'phase2-pair-hold');
    await page.waitForTimeout(MOTION.pairHoldMs - 160 + 140);
    await shot(page, 'phase2-pair-shatter');
    await page.waitForTimeout(MOTION.shatterMs - 140 + 80);
    await shot(page, 'phase2-shift');
    await page.waitForTimeout(MOTION.shiftMs + 40);
    await shot(page, 'phase2-shift-after');
  });

  await clip('phase2-fourth-slot', async (page) => {
    await page.goto(`file:///workspace/preview/index.html?debug=1&level=${rich.id}`);
    await page.waitForSelector('.tile');
    await jump(page, fourth.slice(0, -1));
    await page.locator(`.tile[data-id="${fourth[fourth.length - 1]}"]`).click({ force: true });
    await page.waitForTimeout(MOTION.flyMs + 70);
    const aligned = await page.evaluate(() => {
      const slots = [...document.querySelectorAll('.slot')].map((node) => node.getBoundingClientRect());
      const tiles = [...document.querySelectorAll('.tile')].map((node) => node.getBoundingClientRect());
      const inTray = tiles.filter((tile) => slots.some((slot) => Math.abs(tile.x - slot.x) < 8 && Math.abs(tile.y - slot.y) < 8));
      return { slots: slots.length, inTray: inTray.length };
    });
    if (aligned.slots !== 4 || aligned.inTray !== 4) throw new Error('fourth-slot hold is not four tiles in four slots ' + JSON.stringify(aligned));
    await shot(page, 'phase2-fourth-hold');
    await page.waitForTimeout(MOTION.pairHoldMs + MOTION.shatterMs + MOTION.shiftMs + 200);
    await shot(page, 'phase2-fourth-after');
  });

  const level1 = LEVELS[0];
  await clip('phase2-win', async (page) => {
    await page.goto('file:///workspace/preview/index.html?debug=1&level=1');
    await page.waitForSelector('.tile');
    await jump(page, level1.solution.slice(0, -1));
    await page.locator(`.tile[data-id="${level1.solution[level1.solution.length - 1]}"]`).click({ force: true });
    await page.waitForTimeout(MOTION.flyMs + MOTION.pairHoldMs + MOTION.shatterMs + MOTION.shiftMs + MOTION.winFlourishMs + 200);
    const win = await page.evaluate(() => {
      const title = document.querySelector('#modal-title')?.textContent || '';
      const body = document.querySelector('#modal-body')?.textContent || '';
      return { title, body, hidden: document.querySelector('#modal')?.hasAttribute('hidden') };
    });
    if (win.hidden || win.title !== '过关了' || win.body !== '这一关的牌都消完了') throw new Error('win dialog ' + JSON.stringify(win));
    await shot(page, 'phase2-win');
  });

  await clip('shatter-slots', async (page) => {
    await page.goto(`file:///workspace/preview/index.html?debug=1&level=${pair.level}`);
    await page.waitForSelector('.tile');
    await jump(page, pair.prefix);
    await page.locator(`.tile[data-id="${pair.tap}"]`).click();
    await page.waitForSelector('.tile.shattering');
    await page.waitForTimeout(80);
    await shot(page, 'shatter-slots-hidden');
    await page.waitForFunction(() => !document.querySelector('.tile.shattering') && !document.querySelector('.frag'));
    await page.waitForTimeout(MOTION.shiftMs + 80);
    await shot(page, 'empty-slot-after');
  });

  await clip('phase2-fail', async (page) => {
    await page.goto(`file:///workspace/preview/index.html?debug=1&level=${rich.id}`);
    await page.waitForSelector('.tile');
    await jump(page, loss.slice(0, -1));
    await page.locator(`.tile[data-id="${loss[loss.length - 1]}"]`).click({ force: true });
    await page.waitForTimeout(MOTION.flyMs + 180);
    await shot(page, 'phase2-fail-hint');
    await page.waitForTimeout(MOTION.stuckBufferMs + MOTION.dialogFadeMs + 240);
    const buttons = await page.locator('#modal-actions button').allInnerTexts();
    if (buttons.length !== 1 || buttons[0].trim() !== '重新开始') throw new Error('fail buttons ' + buttons.join('|'));
    await shot(page, 'phase2-fail-dialog');
  });

  await clip('stuck-undo', async (page) => {
    await page.goto(`file:///workspace/preview/index.html?debug=1&level=${rich.id}`);
    await page.waitForSelector('.tile');
    await jump(page, loss.slice(0, -1));
    await page.locator(`.tile[data-id="${loss[loss.length - 1]}"]`).click({ force: true });
    await page.waitForTimeout(MOTION.flyMs + 400);
    await page.click('[data-action="undo"]');
    await page.waitForTimeout(400);
    const undone = await page.evaluate(() => {
      const game = (window as unknown as { __GAME__: { status: () => string; session: () => { getPool: () => number[] } | null } }).__GAME__;
      return {
        status: game.status(),
        pool: game.session()?.getPool().length ?? -1,
        modal: !document.querySelector('#modal')?.hasAttribute('hidden'),
      };
    });
    if (undone.status !== 'play' || undone.pool !== 3 || undone.modal) throw new Error('undo did not cancel the fail ' + JSON.stringify(undone));
    await shot(page, 'stuck-undo');
  });

  console.log('recorded', { pair, rich: rich.id, fourthLength: fourth.length, lossLength: loss.length });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
