import { copyFileSync, mkdirSync, unlinkSync } from 'fs';
import { chromium, type Page } from 'playwright';
import { LEVELS } from '../assets/scripts/data/levels';
import { MOTION } from '../assets/scripts/core/motion';
import { applyTap, makeSim } from '../assets/scripts/core/sim';
import { findFullTrayChoice, findLosingLine } from '../assets/scripts/core/solver';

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
  const choice = findFullTrayChoice(makeSim(rich.tiles, rich.types.slice()));
  const loss = findLosingLine(makeSim(rich.tiles, rich.types.slice()));
  if (!choice || !loss) throw new Error('missing demo lines');

  await clip('pair-clear', async (page) => {
    await page.goto(`file:///workspace/preview/index.html?debug=1&level=${pair.level}`);
    await page.waitForSelector('.tile');
    await jump(page, pair.prefix);
    await page.locator(`.tile[data-id="${pair.tap}"]`).click();
    await page.waitForTimeout(MOTION.flyMs + 80);
    await shot(page, 'pair-hold');
    await page.waitForTimeout(MOTION.pairHoldMs + 80);
    await shot(page, 'pair-shatter');
    await page.waitForTimeout(MOTION.shatterMs + 120);
    await shot(page, 'pair-after');
  });

  await clip('pair-fifth-slot', async (page) => {
    await page.goto(`file:///workspace/preview/index.html?debug=1&level=${rich.id}`);
    await page.waitForSelector('.tile');
    await jump(page, choice.line);
    await page.locator(`.tile[data-id="${choice.matchId}"]`).click({ force: true });
    await page.waitForTimeout(MOTION.flyMs + 90);
    await shot(page, 'pair-fifth-hold');
    await page.waitForTimeout(MOTION.pairHoldMs + MOTION.shatterMs + 160);
    await shot(page, 'pair-fifth-after');
  });

  await clip('full-tray-bounce', async (page) => {
    await page.goto(`file:///workspace/preview/index.html?debug=1&level=${rich.id}`);
    await page.waitForSelector('.tile');
    await jump(page, choice.line);
    await page.locator(`.tile[data-id="${choice.mismatch}"]`).click({ force: true });
    await page.waitForTimeout(MOTION.lungeMs + 40);
    await shot(page, 'bounce-lunge');
    await page.waitForTimeout(MOTION.bounceMs + 160);
    await shot(page, 'bounce-back');
  });

  await clip('stuck-dialog', async (page) => {
    await page.goto(`file:///workspace/preview/index.html?debug=1&level=${rich.id}`);
    await page.waitForSelector('.tile');
    await jump(page, loss.slice(0, -1));
    await page.locator(`.tile[data-id="${loss[loss.length - 1]}"]`).click({ force: true });
    await page.waitForTimeout(MOTION.flyMs + 180);
    await shot(page, 'stuck-hint');
    await page.waitForTimeout(MOTION.stuckBufferMs + MOTION.dialogFadeMs + 200);
    await shot(page, 'stuck-dialog');
  });

  await clip('stuck-undo', async (page) => {
    await page.goto(`file:///workspace/preview/index.html?debug=1&level=${rich.id}`);
    await page.waitForSelector('.tile');
    await jump(page, loss.slice(0, -1));
    await page.locator(`.tile[data-id="${loss[loss.length - 1]}"]`).click({ force: true });
    await page.waitForTimeout(MOTION.flyMs + 400);
    await page.click('[data-action="undo"]');
    await page.waitForTimeout(300);
    await shot(page, 'stuck-undo');
  });

  console.log('recorded', { pair, rich: rich.id, choice, lossLength: loss.length });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
