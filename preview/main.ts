import { levelById, LEVELS } from '../assets/scripts/data/levels';
import { computeLayout, landingIndex, landingSlots, layoutTiles, type PxRect } from '../assets/scripts/core/layout';
import { MOTION } from '../assets/scripts/core/motion';
import { playCue } from '../assets/scripts/core/sound';
import { MatchSession } from '../assets/scripts/core/session';
import { bambooBars, faceById } from '../assets/scripts/core/tileset';
import { COPY, type TapOutcome } from '../assets/scripts/core/types';

const params = new URLSearchParams(location.search);
const FAST = params.get('fast') === '1';
function paced(ms: number): number {
  return FAST ? 0 : ms;
}
const BUFFER_MS = params.has('buffer') ? Number(params.get('buffer')) : paced(MOTION.stuckBufferMs);

const stage = document.getElementById('stage') as HTMLDivElement;
stage.style.setProperty('--move', FAST ? '0ms' : `${MOTION.flyMs}ms`);
stage.style.setProperty('--shatter', FAST ? '0ms' : `${MOTION.shatterMs}ms`);
stage.style.setProperty('--win', FAST ? '0ms' : `${MOTION.winFlourishMs}ms`);

let session: MatchSession | null = null;
let rev = 0;
let busy = false;
let toastTimer = 0;
let failToken = 0;
let failTimer = 0;
const tileButtons = new Map<number, HTMLButtonElement>();

const home = el('div', 'home');
const play = el('div', 'play');
const topbar = el('div', 'topbar');
const title = el('div', 'title');
const levelText = el('div', 'level-text');
const remainText = el('div', 'remain-text');
const selectBtn = el('button', 'select-btn') as HTMLButtonElement;
const pool = el('div', 'pool');
const table = el('div', 'table');
const pieces = el('div', 'pieces');
const toast = el('div', 'toast');
const trayHint = el('div', 'tray-hint');
const modal = el('div', 'modal');
const modalCard = el('div', 'modal-card');
modalCard.className = 'modal-card';
const modalTitle = el('h2', 'modal-title');
const modalTiles = el('div', 'modal-tiles');
const modalBody = el('p', 'modal-body');
const modalActions = el('div', 'modal-actions');
const barButtons: HTMLButtonElement[] = [];
const slots: HTMLDivElement[] = [];

title.textContent = COPY.gameTitle;
selectBtn.textContent = COPY.select;
selectBtn.type = 'button';
toast.hidden = true;
trayHint.hidden = true;
modal.hidden = true;
play.hidden = true;

stage.append(home, play);
play.append(topbar, pool, table, title, levelText, remainText, selectBtn, pieces, trayHint, toast, modal);
modal.append(modalCard);
modalCard.append(modalTitle, modalTiles, modalBody, modalActions);
modalTiles.hidden = true;

function el(tag: string, id: string): HTMLDivElement {
  const node = document.createElement(tag);
  node.id = id;
  return node as HTMLDivElement;
}

function bump(): void {
  rev += 1;
  stage.dataset.rev = String(rev);
}

function wait(ms: number): Promise<void> {
  if (ms <= 0) return Promise.resolve();
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function showToast(text: string): void {
  toast.hidden = false;
  toast.textContent = text;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, FAST ? 2000 : 2200);
  bump();
}

function faceMarkup(type: string): string {
  const face = faceById(type);
  const stripe = `<span class="stripe" style="background:${face.stripe}"></span>`;
  const corner = `<span class="corner">${face.corner}</span>`;
  if (face.pips) {
    const pips = face.pips
      .map((pip) => `<i class="pip ${pip.color}" style="left:${pip.x}%;top:${pip.y}%;width:${pip.r * 2}%;height:${pip.r * 2}%"></i>`)
      .join('');
    return `${stripe}<span class="pips">${pips}</span>${corner}`;
  }
  if (face.bars) {
    const bars = bambooBars(face.bars)
      .map((bar) => `<i style="left:${bar.x}%;top:${bar.y}%;width:${bar.w}%;height:${bar.h}%"></i>`)
      .join('');
    return `${stripe}<span class="bars">${bars}</span>${corner}`;
  }
  const sub = face.sub ? `<span class="sub" style="color:${face.subInk}">${face.sub}</span>` : '';
  return `${stripe}<span class="glyph" style="color:${face.ink}">${face.glyph}</span>${sub}${corner}`;
}

function place(node: HTMLElement, rect: PxRect): void {
  node.style.left = `${rect.x}px`;
  node.style.top = `${rect.y}px`;
  node.style.width = `${rect.w}px`;
  node.style.height = `${rect.h}px`;
}

function applyChrome(): void {
  const layout = computeLayout();
  place(topbar, layout.topBar);
  place(title, layout.title);
  place(levelText, layout.levelText);
  place(remainText, layout.remainText);
  place(selectBtn, layout.selectBtn);
  place(pool, layout.pool);
  place(table, layout.table);
  slots.forEach((slot, index) => place(slot, layout.slots[index]));
  barButtons.forEach((button, index) => place(button, layout.buttons[index].rect));
}

function buildChrome(): void {
  const layout = computeLayout();
  for (let i = 0; i < 4; i++) {
    const slot = document.createElement('div');
    slot.className = 'slot';
    slot.textContent = '空';
    slot.dataset.slot = String(i);
    play.append(slot);
    slots.push(slot);
  }
  for (const spec of layout.buttons) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'bar-btn';
    button.textContent = spec.label;
    button.dataset.action = spec.id;
    play.append(button);
    barButtons.push(button);
    button.addEventListener('click', () => {
      playCue('button');
      if (spec.id === 'undo') onUndo();
      if (spec.id === 'hint') onHint();
      if (spec.id === 'shuffle') onShuffle();
    });
  }
  selectBtn.addEventListener('click', () => {
    playCue('button');
    openModal('leave');
  });
  applyChrome();
}

function renderHome(): void {
  cancelFail();
  home.hidden = false;
  play.hidden = true;
  modal.hidden = true;
  home.innerHTML = '';
  const heading = document.createElement('h1');
  heading.textContent = COPY.gameTitle;
  const lead = document.createElement('p');
  lead.className = 'lead';
  lead.textContent = COPY.homeLead;
  const rules = document.createElement('ol');
  rules.className = 'rules';
  for (const line of [COPY.how1, COPY.how2, COPY.how3]) {
    const item = document.createElement('li');
    item.textContent = line;
    rules.append(item);
  }
  const grid = document.createElement('div');
  grid.className = 'levels';
  for (const level of LEVELS) {
    const button = document.createElement('button');
    button.type = 'button';
    button.innerHTML = `<span class="lv">第 ${level.id} 关</span><span class="sub">${level.title}</span><span class="sub">${level.blurb}</span>`;
    button.addEventListener('click', () => {
      playCue('button');
      startLevel(level.id);
    });
    grid.append(button);
  }
  home.append(heading, lead, rules, grid);
  bump();
}

function startLevel(id: number): void {
  cancelFail();
  session = new MatchSession(levelById(id));
  tileButtons.forEach((button) => button.remove());
  tileButtons.clear();
  home.hidden = true;
  play.hidden = false;
  modal.hidden = true;
  busy = false;
  renderBoard(false);
  if (id === 1) showToast(COPY.level1Tip);
  else bump();
}

function renderBoard(animate: boolean): void {
  if (!session) return;
  const layout = computeLayout();
  const placed = layoutTiles(session.tiles, layout.table);
  const byId = new Map(placed.placed.map((item) => [item.id, item]));
  const poolIds = session.getPool();
  levelText.textContent = `${COPY.levelLabel(session.level.id)}  ${session.level.title}`;
  remainText.textContent = COPY.remain(session.pairsLeft());
  const alive = new Set<number>();
  for (const tile of session.tiles) {
    if (session.isGone(tile.id)) continue;
    alive.add(tile.id);
    const button = ensureTile(tile.id);
    const inPool = poolIds.indexOf(tile.id);
    const rect = inPool >= 0 ? layout.slots[inPool] : byId.get(tile.id)!.rect;
    button.classList.remove('landed');
    if (animate) {
      button.classList.remove('no-anim');
      void button.offsetWidth;
    } else button.classList.add('no-anim');
    button.classList.toggle('in-pool', inPool >= 0);
    button.classList.toggle('free', session.isFree(tile.id));
    button.classList.toggle('covered', session.isCoveredTile(tile.id));
    button.classList.toggle('locked', session.isSideLocked(tile.id));
    button.classList.toggle('hint', session.hintId === tile.id);
    button.disabled = !session.isFree(tile.id);
    button.style.zIndex = inPool >= 0 ? '6' : String(10 + (byId.get(tile.id)?.layer || 0));
    place(button, rect);
    button.style.fontSize = `${Math.max(20, rect.w * 0.42)}px`;
    const face = faceById(session.typeOf(tile.id));
    button.setAttribute('aria-label', face.spoken);
    button.dataset.type = face.id;
    if (button.dataset.drawn !== face.id) {
      button.innerHTML = `<span class="shell">${faceMarkup(face.id)}</span>`;
      button.dataset.drawn = face.id;
      button.classList.toggle('bai', face.id === 'bai');
    }
  }
  for (const [id, button] of tileButtons) {
    if (!alive.has(id)) {
      button.remove();
      tileButtons.delete(id);
    }
  }
  paintSlotMarks(poolIds.length);
  bump();
}

/** Hide 「空」 on the left-hand slots that currently hold a settled tile. */
function paintSlotMarks(occupied: number): void {
  slots.forEach((slot, index) => slot.classList.toggle('held', index < occupied));
}

function ensureTile(id: number): HTMLButtonElement {
  const existing = tileButtons.get(id);
  if (existing) return existing;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'tile no-anim';
  button.dataset.id = String(id);
  button.addEventListener('click', () => {
    void onTile(id);
  });
  pieces.append(button);
  tileButtons.set(id, button);
  return button;
}

function readRect(button: HTMLElement): PxRect {
  return {
    x: parseFloat(button.style.left) || 0,
    y: parseFloat(button.style.top) || 0,
    w: parseFloat(button.style.width) || 0,
    h: parseFloat(button.style.height) || 0,
  };
}

function placeTile(button: HTMLElement, rect: PxRect, animate: boolean): void {
  button.classList.toggle('no-anim', !animate);
  place(button, rect);
  button.style.fontSize = `${Math.max(20, rect.w * 0.42)}px`;
}

function showTrayHint(text: string): void {
  trayHint.hidden = false;
  trayHint.textContent = text;
  bump();
}

function hideTrayHint(): void {
  trayHint.hidden = true;
}

function cancelFail(): void {
  failToken += 1;
  window.clearTimeout(failTimer);
  hideTrayHint();
}

async function onTile(id: number): Promise<void> {
  if (!session || busy || session.status !== 'play' || !modal.hidden) return;
  if (!session.isFree(id)) return;
  hideTrayHint();
  const poolBefore = session.getPool();
  const outcome = session.tap(id);
  if (outcome.kind === 'reject') return;
  busy = true;
  playCue('tap');
  await landInTray(id, poolBefore);
  playCue('land');
  if (outcome.clearedIds) {
    await wait(paced(MOTION.pairHoldMs));
    playCue('clear');
    shatterTiles(outcome.clearedIds);
    await wait(paced(MOTION.shatterMs));
    stage.style.setProperty('--move', FAST ? '0ms' : `${MOTION.shiftMs}ms`);
    renderBoard(true);
    await wait(paced(MOTION.shiftMs));
    stage.style.setProperty('--move', FAST ? '0ms' : `${MOTION.flyMs}ms`);
  } else renderBoard(false);
  if (outcome.kind === 'win') {
    playCue('win');
    spawnWinFlourish();
    await wait(paced(MOTION.winFlourishMs * 0.4));
    openModal('win');
  } else if (outcome.kind === 'lose') armStuckFail();
  busy = false;
  bump();
}

async function landInTray(id: number, poolBefore: number[]): Promise<void> {
  const rects = landingSlots();
  const index = landingIndex(poolBefore.length);
  for (let i = 0; i < poolBefore.length; i++) {
    const button = tileButtons.get(poolBefore[i]);
    if (!button) continue;
    placeTile(button, rects[i], true);
  }
  paintSlotMarks(index + 1);
  const incoming = tileButtons.get(id);
  if (!incoming) {
    await wait(paced(MOTION.flyMs));
    return;
  }
  incoming.classList.add('fly');
  incoming.classList.remove('locked', 'covered');
  placeTile(incoming, rects[index], true);
  await wait(paced(MOTION.flyMs) + (FAST ? 0 : 30));
  incoming.classList.remove('fly');
  incoming.classList.add('landed');
}

function shatterTiles(ids: number[]): void {
  for (const id of ids) {
    const button = tileButtons.get(id);
    if (!button) continue;
    const rect = readRect(button);
    spawnShatter(rect);
    button.classList.add('shattering');
  }
}

function spawnShatter(rect: PxRect): void {
  const flash = document.createElement('div');
  flash.className = 'shatter-flash';
  place(flash, rect);
  pieces.append(flash);
  for (let i = 0; i < 3; i++) {
    const crack = document.createElement('i');
    crack.className = 'crack';
    crack.style.left = `${rect.x + rect.w * 0.18}px`;
    crack.style.top = `${rect.y + rect.h * (0.28 + i * 0.22)}px`;
    crack.style.width = `${rect.w * (0.55 + (i % 2) * 0.2)}px`;
    crack.style.transform = `rotate(${i === 1 ? -18 : 14 + i * 8}deg)`;
    pieces.append(crack);
  }
  for (let i = 0; i < MOTION.fragmentCount; i++) {
    const frag = document.createElement('i');
    frag.className = 'frag';
    const fw = 14 + (i % 4) * 6;
    const fh = 10 + (i % 3) * 6;
    frag.style.left = `${rect.x + rect.w * (0.12 + (i % 5) * 0.16)}px`;
    frag.style.top = `${rect.y + rect.h * (0.12 + Math.floor(i / 5) * 0.24)}px`;
    frag.style.width = `${fw}px`;
    frag.style.height = `${fh}px`;
    frag.style.background = MOTION.fragmentColors[i % MOTION.fragmentColors.length];
    const angle = (i / MOTION.fragmentCount) * Math.PI * 2 + 0.4;
    const dist = 54 + (i % 5) * 22;
    frag.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    frag.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
    frag.style.setProperty('--rot', `${i * 41 - 70}deg`);
    pieces.append(frag);
  }
  window.setTimeout(() => {
    flash.remove();
    pieces.querySelectorAll('.frag, .crack').forEach((node) => node.remove());
  }, paced(MOTION.shatterMs) + 50);
}

function spawnWinFlourish(): void {
  const table = computeLayout().table;
  const cx = table.x + table.w / 2;
  const cy = table.y + table.h * 0.42;
  for (let i = 0; i < 18; i++) {
    const spark = document.createElement('i');
    spark.className = 'win-spark';
    const size = 12 + (i % 4) * 6;
    spark.style.left = `${cx - size / 2}px`;
    spark.style.top = `${cy - size / 2}px`;
    spark.style.width = `${size}px`;
    spark.style.height = `${Math.max(8, size * 0.62)}px`;
    spark.style.background = MOTION.fragmentColors[i % MOTION.fragmentColors.length];
    const angle = (i / 18) * Math.PI * 2;
    const dist = 90 + (i % 5) * 34;
    spark.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    spark.style.setProperty('--dy', `${Math.sin(angle) * dist - 36}px`);
    spark.style.setProperty('--rot', `${i * 24 - 40}deg`);
    pieces.append(spark);
  }
  window.setTimeout(() => {
    pieces.querySelectorAll('.win-spark').forEach((node) => node.remove());
  }, paced(MOTION.winFlourishMs) + 40);
}

function armStuckFail(): void {
  const token = ++failToken;
  for (const slot of slots) slot.classList.add('flash');
  showTrayHint(COPY.stuckHint);
  window.setTimeout(() => {
    for (const slot of slots) slot.classList.remove('flash');
  }, paced(280));
  if (BUFFER_MS <= 0) {
    hideTrayHint();
    openModal('lose');
    return;
  }
  failTimer = window.setTimeout(() => {
    if (token !== failToken) return;
    if (!session || session.status !== 'lose' || !modal.hidden) return;
    hideTrayHint();
    openModal('lose');
  }, BUFFER_MS);
}

function onUndo(): void {
  if (!session || busy || !modal.hidden) return;
  if (!session.canUndo()) {
    showToast(COPY.undoEmpty);
    return;
  }
  cancelFail();
  session.undo();
  renderBoard(false);
}

function onHint(): void {
  if (!session || busy || session.status !== 'play' || !modal.hidden) return;
  const id = session.hint();
  if (id === null) {
    showToast(COPY.hintRefuse);
    return;
  }
  renderBoard(false);
  showToast(COPY.hintToast);
}

function onShuffle(): void {
  if (!session || busy || session.status !== 'play' || !modal.hidden) return;
  if (!session.shuffle()) {
    showToast(COPY.shuffleFail);
    return;
  }
  renderBoard(false);
  showToast(COPY.shuffled);
}

function openModal(kind: 'lose' | 'win' | 'leave'): void {
  if (!session && kind !== 'leave') return;
  toast.hidden = true;
  modal.hidden = false;
  modal.classList.remove('shown');
  if (FAST || kind === 'leave') modal.classList.add('shown');
  else requestAnimationFrame(() => modal.classList.add('shown'));
  modalBody.hidden = true;
  modalBody.textContent = '';
  modalActions.innerHTML = '';
  modalTiles.hidden = true;
  modalTiles.innerHTML = '';
  modalTitle.className = '';
  if (kind === 'lose') {
    playCue('fail');
    session?.lockEnd();
    modalTitle.textContent = COPY.loseTitle;
    modalTitle.style.color = '#9d2c1e';
    const poolIds = session?.getPool() ?? [];
    if (poolIds.length > 0) {
      modalTiles.hidden = false;
      for (const id of poolIds) {
        const face = faceById(session!.typeOf(id));
        const tile = document.createElement('div');
        tile.className = `modal-tile${face.id === 'bai' ? ' bai' : ''}`;
        tile.dataset.type = face.id;
        tile.innerHTML = `<span class="shell">${faceMarkup(face.id)}</span>`;
        modalTiles.append(tile);
      }
    }
    addModalButton(COPY.restart, 'danger', () => {
      session?.restart();
      modal.hidden = true;
      renderBoard(false);
    });
  } else if (kind === 'win') {
    modalTitle.textContent = COPY.winTitle;
    modalTitle.style.color = '#1e6b38';
    modalBody.hidden = false;
    modalBody.textContent = COPY.winLead;
    const level = session!.level;
    const hasNext = LEVELS.some((item) => item.id === level.id + 1);
    addModalButton(hasNext ? COPY.next : COPY.backToLevels, 'ok', () => {
      modal.hidden = true;
      if (hasNext) startLevel(level.id + 1);
      else renderHome();
    });
    addModalButton(COPY.replayLevel, 'ghost', () => {
      session?.restart();
      modal.hidden = true;
      renderBoard(false);
    });
  } else {
    modalTitle.textContent = COPY.leaveTitle;
    modalTitle.style.color = '#24180f';
    modalBody.hidden = false;
    modalBody.textContent = '这一关的进度不会保留。';
    addModalButton(COPY.keepPlaying, 'ok', () => {
      modal.hidden = true;
      bump();
    });
    addModalButton(COPY.goSelect, 'ghost', () => {
      session = null;
      renderHome();
    });
  }
  bump();
}

function addModalButton(label: string, kind: 'danger' | 'ok' | 'ghost', onClick: () => void): void {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = kind;
  button.textContent = label;
  button.addEventListener('click', () => {
    playCue('button');
    onClick();
  });
  modalActions.append(button);
}

function fit(): void {
  const scale = Math.min(window.innerWidth / 720, window.innerHeight / 1280);
  stage.style.transform = `scale(${scale})`;
}

buildChrome();
renderHome();
fit();
window.addEventListener('resize', fit);

const asked = Number(params.get('level') || '');
if (asked >= 1 && asked <= LEVELS.length) startLevel(asked);

const api = {
  get rev() {
    return rev;
  },
  get busy() {
    return busy;
  },
  session: () => session,
  status: () => session?.status ?? 'home',
  debugPlay: (ids: number[]) => {
    if (!session) return;
    cancelFail();
    for (const id of ids) session.tap(id);
    renderBoard(false);
  },
};
(window as unknown as { __GAME__: typeof api }).__GAME__ = api;
