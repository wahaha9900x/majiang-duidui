import { levelById, LEVELS } from '../assets/scripts/data/levels';
import { computeLayout, layoutTiles, type PxRect } from '../assets/scripts/core/layout';
import { MatchSession } from '../assets/scripts/core/session';
import { bambooBars, faceById } from '../assets/scripts/core/tileset';
import { COPY, type TapOutcome } from '../assets/scripts/core/types';

const params = new URLSearchParams(location.search);
const FAST = params.get('fast') === '1';
const MOVE_MS = FAST ? 0 : 170;

const stage = document.getElementById('stage') as HTMLDivElement;
stage.style.setProperty('--move', FAST ? '0ms' : '170ms');

let session: MatchSession | null = null;
let rev = 0;
let busy = false;
let toastTimer = 0;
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
const modal = el('div', 'modal');
const modalCard = el('div', 'modal-card');
modalCard.className = 'modal-card';
const modalTitle = el('h2', 'modal-title');
const modalBody = el('p', 'modal-body');
const modalActions = el('div', 'modal-actions');
const barButtons: HTMLButtonElement[] = [];
const slots: HTMLDivElement[] = [];

title.textContent = COPY.gameTitle;
selectBtn.textContent = COPY.select;
selectBtn.type = 'button';
toast.hidden = true;
modal.hidden = true;
play.hidden = true;

stage.append(home, play);
play.append(topbar, pool, table, title, levelText, remainText, selectBtn, pieces, toast, modal);
modal.append(modalCard);
modalCard.append(modalTitle, modalBody, modalActions);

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
  }, FAST ? 400 : 1600);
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
      if (spec.id === 'undo') onUndo();
      if (spec.id === 'hint') onHint();
      if (spec.id === 'shuffle') onShuffle();
    });
  }
  selectBtn.addEventListener('click', () => openModal('leave'));
  applyChrome();
}

function renderHome(): void {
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
    button.addEventListener('click', () => startLevel(level.id));
    grid.append(button);
  }
  home.append(heading, lead, rules, grid);
  bump();
}

function startLevel(id: number): void {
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
  remainText.textContent = COPY.remain(session.boardLeft());
  const alive = new Set<number>();
  for (const tile of session.tiles) {
    if (session.isGone(tile.id)) continue;
    alive.add(tile.id);
    const button = ensureTile(tile.id);
    const inPool = poolIds.indexOf(tile.id);
    const rect = inPool >= 0 ? layout.slots[inPool] : byId.get(tile.id)!.rect;
    button.classList.toggle('no-anim', !animate);
    button.classList.toggle('in-pool', inPool >= 0);
    button.classList.toggle('free', session.isFree(tile.id));
    button.classList.toggle('covered', session.isCoveredTile(tile.id));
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
  bump();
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

async function onTile(id: number): Promise<void> {
  if (!session || busy || session.status !== 'play' || !modal.hidden) return;
  if (!session.isFree(id)) return;
  const poolBefore = session.getPool();
  const outcome = session.tap(id);
  if (outcome.kind === 'reject') return;
  busy = true;
  if (outcome.kind === 'lose' && outcome.reason === 'no-space') {
    const button = tileButtons.get(id);
    button?.classList.add('shake');
    await wait(FAST ? 0 : 240);
    button?.classList.remove('shake');
    openModal('lose');
    busy = false;
    bump();
    return;
  }
  await fly(id, poolBefore, outcome);
  if (outcome.clearedIds) {
    for (const cleared of outcome.clearedIds) tileButtons.get(cleared)?.classList.add('clearing');
    await wait(FAST ? 0 : 150);
  }
  renderBoard(false);
  if (outcome.kind === 'win') openModal('win');
  else if (outcome.kind === 'lose') openModal('lose');
  busy = false;
}

async function fly(id: number, poolBefore: number[], outcome: TapOutcome): Promise<void> {
  const layout = computeLayout();
  const button = tileButtons.get(id);
  if (!button || !session) return;
  let rect: PxRect;
  if (outcome.clearedIds) {
    const partner = outcome.clearedIds[0];
    const slot = poolBefore.indexOf(partner);
    rect = layout.slots[Math.max(0, slot)];
  } else {
    rect = layout.slots[Math.min(3, poolBefore.length)];
  }
  button.classList.add('fly');
  button.classList.remove('no-anim');
  place(button, rect);
  button.style.fontSize = `${Math.max(20, rect.w * 0.42)}px`;
  await wait(MOVE_MS + 20);
  button.classList.remove('fly');
}

function onUndo(): void {
  if (!session || busy || !modal.hidden) return;
  if (!session.undo()) {
    showToast(COPY.undoEmpty);
    return;
  }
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
  modal.hidden = false;
  modalBody.hidden = true;
  modalBody.textContent = '';
  modalActions.innerHTML = '';
  modalTitle.className = '';
  if (kind === 'lose') {
    modalTitle.textContent = COPY.loseTitle;
    modalTitle.style.color = '#9d2c1e';
    addModalButton(COPY.restart, 'danger', () => {
      session?.restart();
      modal.hidden = true;
      renderBoard(false);
    });
  } else if (kind === 'win') {
    modalTitle.textContent = COPY.winTitle;
    modalTitle.style.color = '#1e6b38';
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
  button.addEventListener('click', onClick);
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
};
(window as unknown as { __GAME__: typeof api }).__GAME__ = api;
