import {
  _decorator,
  BlockInputEvents,
  Color,
  Component,
  EventTouch,
  Graphics,
  HorizontalAlign,
  Label,
  Layers,
  Node,
  Overflow,
  ResolutionPolicy,
  tween,
  UIOpacity,
  UITransform,
  Vec3,
  VerticalAlign,
  view,
} from 'cc';
import { LEVELS, levelById } from '../data/levels';
import { computeLayout, DESIGN_H, DESIGN_W, landingIndex, landingSlots, layoutTiles, THEME, type PxRect } from '../core/layout';
import { MOTION } from '../core/motion';
import { playCue } from '../core/sound';
import { MatchSession } from '../core/session';
import { bambooBars, faceById, type TileFace } from '../core/tileset';
import { COPY, type TapOutcome } from '../core/types';

const { ccclass } = _decorator;

/**
 * Builds the whole portrait UI in code so the scene stays a canvas plus this component.
 * Rules live in assets/scripts/core and are shared with preview/main.ts.
 */
@ccclass('GameRoot')
export class GameRoot extends Component {
  private session: MatchSession | null = null;
  private busy = false;
  private home!: Node;
  private play!: Node;
  private modal!: Node;
  private slotNodes: Node[] = [];
  private slotLabels: Label[] = [];
  private tileNodes = new Map<number, Node>();
  private levelLabel!: Label;
  private remainLabel!: Label;
  private toastNode!: Node;
  private toastLabel!: Label;
  private tileRoot!: Node;
  private modalCard!: Node;
  private modalTiles!: Node;
  private modalTitle!: Label;
  private modalBody!: Label;
  private modalButtons!: Node;
  private toastGen = 0;
  private width = DESIGN_W;
  private height = DESIGN_H;

  start(): void {
    view.setDesignResolutionSize(DESIGN_W, DESIGN_H, ResolutionPolicy.FIXED_WIDTH);
    this.width = DESIGN_W;
    this.height = DESIGN_H;
    this.node.layer = Layers.Enum.UI_2D;
    this.buildStatic();
    this.showHome();
  }

  private buildStatic(): void {
    const bg = this.panel(this.node, { x: 0, y: 0, w: this.width, h: this.height }, THEME.bg, 0);
    bg.setSiblingIndex(0);
    const full: PxRect = { x: 0, y: 0, w: this.width, h: this.height };
    this.home = this.make('Home', this.node);
    this.play = this.make('Play', this.node);
    this.modal = this.make('Modal', this.node);
    this.place(this.home, full);
    this.place(this.play, full);
    this.place(this.modal, full);
    this.buildHome();
    this.buildPlay();
    this.buildModal();
    this.modal.active = false;
  }

  private buildHome(): void {
    this.paint(this.home, color(THEME.bg), 0);
    this.labelOn(this.home, COPY.gameTitle, 56, color(THEME.ink), { x: 36, y: 48, w: 648, h: 80 });
    this.labelOn(this.home, COPY.homeLead, 28, color(THEME.inkSoft), { x: 36, y: 132, w: 648, h: 80 });
    const rules = `${COPY.how1}\n${COPY.how2}\n${COPY.how3}`;
    const rulesNode = this.labelOn(this.home, rules, 28, color(THEME.ink), { x: 36, y: 220, w: 648, h: 140 });
    rulesNode.horizontalAlign = HorizontalAlign.LEFT;
    rulesNode.overflow = Overflow.SHRINK;
    LEVELS.forEach((level, index) => this.levelButton(index, level.id, level.title, level.blurb));
  }

  private buildPlay(): void {
    const layout = computeLayout(this.width, this.height);
    this.panel(this.play, layout.table, THEME.bgDeep, 24);
    this.panel(this.play, layout.pool, THEME.panel, 22, THEME.line, 4);
    for (const slot of layout.slots) {
      const node = this.panel(this.play, slot, THEME.cream, 14, THEME.slotLine, 3);
      this.slotLabels.push(this.labelOn(node, '空', 36, color(THEME.slotLine), { x: 0, y: 0, w: slot.w, h: slot.h }));
      this.slotNodes.push(node);
    }
    this.tileRoot = this.make('Tiles', this.play);
    this.place(this.tileRoot, { x: 0, y: 0, w: this.width, h: this.height });
    this.panel(this.play, layout.topBar, THEME.topBar, 0);
    this.labelOn(this.play, COPY.gameTitle, 26, color(THEME.btnText), layout.title).horizontalAlign = HorizontalAlign.LEFT;
    this.levelLabel = this.labelOn(this.play, '', 36, color(THEME.btnText), layout.levelText);
    this.levelLabel.horizontalAlign = HorizontalAlign.LEFT;
    this.levelLabel.isBold = true;
    this.remainLabel = this.labelOn(this.play, '', 26, color(THEME.btnText), layout.remainText);
    this.button(this.play, COPY.select, layout.selectBtn, () => this.openModal('leave'), 32, THEME.btnText, THEME.ink);
    for (const spec of layout.buttons) {
      this.button(this.play, spec.label, spec.rect, () => this.onBar(spec.id), 40);
    }
    this.toastNode = this.panel(this.play, { x: 70, y: 318, w: 580, h: 68 }, THEME.ink, 16);
    this.toastLabel = this.labelOn(this.toastNode, '', 30, color(THEME.btnText), { x: 0, y: 0, w: 560, h: 72 });
    this.toastNode.active = false;
  }

  private buildModal(): void {
    const dim = this.panel(this.modal, { x: 0, y: 0, w: this.width, h: this.height }, '#1C1008', 0);
    const dimGraphics = dim.getComponent(Graphics);
    if (dimGraphics) dimGraphics.fillColor = new Color(28, 16, 8, 170);
    dim.addComponent(BlockInputEvents);
    this.modalCard = this.panel(this.modal, { x: 40, y: 250, w: 640, h: 760 }, THEME.panel, 28, THEME.ink, 6);
    this.modalTitle = this.labelOn(this.modalCard, '', 52, color(THEME.ink), { x: 24, y: 28, w: 592, h: 88 });
    this.modalTitle.isBold = true;
    this.modalTiles = this.make('StuckTiles', this.modalCard);
    this.place(this.modalTiles, { x: 24, y: 128, w: 592, h: 168 });
    this.modalTiles.active = false;
    this.modalBody = this.labelOn(this.modalCard, '', 28, color(THEME.inkSoft), { x: 36, y: 140, w: 568, h: 80 });
    this.modalButtons = this.make('Actions', this.modalCard);
    this.place(this.modalButtons, { x: 36, y: 320, w: 568, h: 220 });
  }

  private showHome(): void {
    this.session = null;
    this.home.active = true;
    this.play.active = false;
    this.modal.active = false;
  }

  private startLevel(id: number): void {
    this.unschedule(this.fireStuckFail);
    this.busy = false;
    this.session = new MatchSession(levelById(id));
    this.home.active = false;
    this.play.active = true;
    this.modal.active = false;
    this.refresh();
    if (id === 1) this.toast(COPY.level1Tip);
  }

  private refresh(): void {
    const session = this.session;
    if (!session) return;
    this.levelLabel.string = `${COPY.levelLabel(session.level.id)}  ${session.level.title}`;
    this.remainLabel.string = COPY.remain(session.pairsLeft());
    this.tileRoot.removeAllChildren();
    this.tileNodes.clear();
    const layout = computeLayout(this.width, this.height);
    const placed = layoutTiles(session.tiles, layout.table);
    const byId = new Map(placed.placed.map((item) => [item.id, item]));
    const pool = session.getPool();
    this.paintSlotMarks(pool.length);
    const draw: Array<{ id: number; rect: PxRect; layer: number }> = [];
    for (const tile of session.tiles) {
      if (session.isGone(tile.id)) continue;
      const slot = pool.indexOf(tile.id);
      const rect = slot >= 0 ? layout.slots[slot] : byId.get(tile.id)!.rect;
      draw.push({ id: tile.id, rect, layer: slot >= 0 ? 20 : byId.get(tile.id)!.layer });
    }
    draw.sort((a, b) => a.layer - b.layer);
    for (const item of draw) {
      const node = this.make('Tile' + item.id, this.tileRoot);
      this.place(node, item.rect);
      const look = !session.isOnBoard(item.id) ? 'free' : session.isCoveredTile(item.id) ? 'covered' : session.isSideLocked(item.id) ? 'locked' : 'free';
      this.paintTile(node, session.typeOf(item.id), item.rect.w, item.rect.h, look);
      if (session.hintId === item.id) this.outline(node, color(THEME.hint), 6);
      this.tileNodes.set(item.id, node);
      if (session.isFree(item.id)) {
        node.on(Node.EventType.TOUCH_END, (event: EventTouch) => {
          event.propagationStopped = true;
          this.onTile(item.id);
        }, this);
      }
    }
  }

  private onTile(id: number): void {
    const session = this.session;
    if (!session || this.busy || session.status !== 'play' || this.modal.active) return;
    const poolBefore = session.getPool();
    const outcome = session.tap(id);
    if (outcome.kind === 'reject') return;
    playCue('tap');
    void this.playPlacement(id, poolBefore, outcome);
  }

  private async playPlacement(id: number, poolBefore: number[], outcome: TapOutcome): Promise<void> {
    this.busy = true;
    const rects = landingSlots(computeLayout(this.width, this.height));
    const index = landingIndex(poolBefore.length);
    this.paintSlotMarks(index + 1);
    const moves: Promise<void>[] = [];
    for (let i = 0; i < poolBefore.length; i++) {
      const node = this.tileNodes.get(poolBefore[i]);
      if (node) moves.push(this.moveNode(node, rects[i], MOTION.flyMs));
    }
    const incoming = this.tileNodes.get(id);
    if (incoming) moves.push(this.moveNode(incoming, rects[index], MOTION.flyMs));
    await Promise.all(moves);
    playCue('land');
    if (outcome.clearedIds) {
      await this.wait(MOTION.pairHoldMs);
      playCue('clear');
      for (const cleared of outcome.clearedIds) {
        const node = this.tileNodes.get(cleared);
        if (node) this.shatterAt(node);
      }
      await this.wait(MOTION.shatterMs);
      await this.shiftTray();
    }
    this.refresh();
    if (outcome.kind === 'win') {
      playCue('win');
      this.celebrateClear();
      await this.wait(MOTION.winFlourishMs * 0.4);
      this.openModal('win', true);
    } else if (outcome.kind === 'lose') {
      this.nudgeSlots();
      this.toast(COPY.stuckHint, MOTION.stuckBufferMs / 1000 + 0.3);
      this.busy = false;
      this.scheduleOnce(this.fireStuckFail, MOTION.stuckBufferMs / 1000);
      return;
    }
    this.busy = false;
  }

  private fireStuckFail = (): void => {
    if (!this.session || this.session.status !== 'lose' || this.modal.active) return;
    this.openModal('lose', true);
  };

  private onBar(id: 'undo' | 'hint' | 'shuffle'): void {
    const session = this.session;
    if (!session || this.busy) return;
    if (id === 'undo') {
      if (this.modal.active || !session.canUndo()) {
        if (!this.modal.active) this.toast(COPY.undoEmpty);
        return;
      }
      this.unschedule(this.fireStuckFail);
      this.toastGen += 1;
      this.toastNode.active = false;
      session.undo();
      this.refresh();
      return;
    }
    if (this.modal.active || session.status !== 'play') return;
    if (id === 'hint') {
      if (session.hint() === null) this.toast(COPY.hintRefuse);
      else {
        this.refresh();
        this.toast(COPY.hintToast);
      }
      return;
    }
    if (!session.shuffle()) this.toast(COPY.shuffleFail);
    else {
      this.refresh();
      this.toast(COPY.shuffled);
    }
  }

  private openModal(kind: 'lose' | 'win' | 'leave', fade = false): void {
    this.toastGen += 1;
    this.toastNode.active = false;
    this.modal.active = true;
    const opacity = this.modal.getComponent(UIOpacity) || this.modal.addComponent(UIOpacity);
    opacity.opacity = fade ? 0 : 255;
    if (fade) tween(opacity).to(MOTION.dialogFadeMs / 1000, { opacity: 255 }).start();
    this.modalButtons.removeAllChildren();
    this.modalBody.node.active = false;
    this.modalTiles.active = false;
    this.modalTiles.removeAllChildren();
    if (kind === 'lose') {
      playCue('fail');
      this.session?.lockEnd();
      this.showStuckTiles();
      this.modalTitle.string = COPY.loseTitle;
      this.modalTitle.color = color(THEME.danger);
      this.modalAction(COPY.restart, 0, THEME.danger, THEME.dangerText, () => {
        this.unschedule(this.fireStuckFail);
        this.busy = false;
        this.session?.restart();
        this.modal.active = false;
        this.refresh();
      });
      return;
    }
    if (kind === 'win') {
      this.modalTitle.string = COPY.winTitle;
      this.modalTitle.color = color(THEME.ok);
      this.modalBody.node.active = true;
      this.modalBody.string = COPY.winLead;
      const levelId = this.session ? this.session.level.id : 1;
      const hasNext = LEVELS.some((level) => level.id === levelId + 1);
      this.modalAction(hasNext ? COPY.next : COPY.backToLevels, 0, THEME.ok, THEME.okText, () => {
        this.modal.active = false;
        if (hasNext) this.startLevel(levelId + 1);
        else this.showHome();
      });
      this.modalAction(COPY.replayLevel, 1, THEME.cream, THEME.ink, () => {
        this.session?.restart();
        this.modal.active = false;
        this.refresh();
      });
      return;
    }
    this.modalTitle.string = COPY.leaveTitle;
    this.modalTitle.color = color(THEME.ink);
    this.modalBody.node.active = true;
    this.modalBody.string = '这一关的进度不会保留。';
    this.modalAction(COPY.keepPlaying, 0, THEME.ok, THEME.okText, () => {
      this.modal.active = false;
    });
    this.modalAction(COPY.goSelect, 1, THEME.cream, THEME.ink, () => this.showHome());
  }

  private showStuckTiles(): void {
    const session = this.session;
    if (!session) return;
    const pool = session.getPool();
    this.modalTiles.active = pool.length > 0;
    const tileW = 118;
    const tileH = 152;
    const gap = 12;
    const total = pool.length * tileW + Math.max(0, pool.length - 1) * gap;
    const x0 = (592 - total) / 2;
    pool.forEach((id, index) => {
      const node = this.make('Stuck' + id, this.modalTiles);
      this.place(node, { x: x0 + index * (tileW + gap), y: 8, w: tileW, h: tileH });
      this.paintTile(node, session.typeOf(id), tileW, tileH, 'free');
    });
  }

  private modalAction(text: string, index: number, bg: string, ink: string, onClick: () => void): void {
    const width = 528;
    const height = 96;
    const rect = { x: 0, y: index * (height + 14), w: width, h: height };
    this.button(this.modalButtons, text, rect, onClick, 36, bg, ink);
  }

  private toast(text: string, seconds = 1.6): void {
    const gen = ++this.toastGen;
    this.toastLabel.string = text;
    this.toastNode.active = true;
    this.scheduleOnce(() => {
      if (gen === this.toastGen) this.toastNode.active = false;
    }, seconds);
  }

  private wait(ms: number): Promise<void> {
    if (ms <= 0) return Promise.resolve();
    return new Promise((resolve) => this.scheduleOnce(() => resolve(), ms / 1000));
  }

  private tweenPos(node: Node, position: Vec3, ms: number): Promise<void> {
    if (ms <= 0) {
      node.setPosition(position);
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      tween(node).to(ms / 1000, { position }).call(() => resolve()).start();
    });
  }

  private async moveNode(node: Node, rect: PxRect, ms: number): Promise<void> {
    const parentUi = node.parent?.getComponent(UITransform);
    const pw = parentUi && parentUi.width > 0 ? parentUi.width : this.width;
    const ph = parentUi && parentUi.height > 0 ? parentUi.height : this.height;
    const ui = node.getComponent(UITransform)!;
    const x = rect.x + rect.w / 2 - pw / 2;
    const y = ph / 2 - (rect.y + rect.h / 2);
    const sx = ui.width > 0 ? rect.w / ui.width : 1;
    const sy = ui.height > 0 ? rect.h / ui.height : 1;
    if (ms <= 0) {
      node.setPosition(x, y, 0);
      node.setScale(sx, sy, 1);
      return;
    }
    await new Promise<void>((resolve) => {
      tween(node)
        .to(ms / 1000, { position: new Vec3(x, y, 0), scale: new Vec3(sx, sy, 1) })
        .call(() => resolve())
        .start();
    });
  }

  /** Hide 「空」 on slots that still have a tile, including ones mid-shatter. */
  private paintSlotMarks(occupied: number): void {
    this.slotLabels.forEach((label, index) => {
      label.node.active = index >= occupied;
    });
  }

  private nudgeSlots(): void {
    for (const slot of this.slotNodes) {
      const origin = slot.position.clone();
      tween(slot)
        .to(0.07, { position: new Vec3(origin.x - 8, origin.y, 0) })
        .to(0.07, { position: new Vec3(origin.x + 8, origin.y, 0) })
        .to(0.07, { position: origin })
        .start();
    }
  }

  /** Slide the tiles still in the tray left, into the gaps a clear left behind. */
  private async shiftTray(): Promise<void> {
    const session = this.session;
    if (!session) return;
    const rects = landingSlots(computeLayout(this.width, this.height));
    const moves: Promise<void>[] = [];
    session.getPool().forEach((id, index) => {
      const node = this.tileNodes.get(id);
      if (node && node.active) moves.push(this.moveNode(node, rects[index], MOTION.shiftMs));
    });
    await Promise.all(moves);
  }

  /** A short ring of wood, ivory, and gold chips on the empty table. */
  private celebrateClear(): void {
    const layout = computeLayout(this.width, this.height);
    const table = layout.table;
    const parentUi = this.tileRoot.getComponent(UITransform);
    const pw = parentUi && parentUi.width > 0 ? parentUi.width : this.width;
    const ph = parentUi && parentUi.height > 0 ? parentUi.height : this.height;
    const cx = table.x + table.w / 2 - pw / 2;
    const cy = ph / 2 - (table.y + table.h * 0.42);
    for (let i = 0; i < 18; i++) {
      const spark = this.make('WinSpark', this.tileRoot);
      const fw = 12 + (i % 4) * 6;
      const fh = 8 + (i % 3) * 5;
      const ui = spark.getComponent(UITransform)!;
      ui.setContentSize(fw, fh);
      spark.setPosition(cx, cy, 0);
      const g = spark.addComponent(Graphics);
      g.fillColor = color(MOTION.fragmentColors[i % MOTION.fragmentColors.length]);
      g.roundRect(-fw / 2, -fh / 2, fw, fh, 3);
      g.fill();
      const angle = (i / 18) * Math.PI * 2;
      const dist = 90 + (i % 5) * 34;
      tween(spark)
        .to(MOTION.winFlourishMs / 1000, {
          position: new Vec3(cx + Math.cos(angle) * dist, cy - Math.sin(angle) * dist + 36, 0),
        })
        .call(() => spark.destroy())
        .start();
    }
  }

  private shatterAt(node: Node): void {
    const pos = node.position.clone();
    const ui = node.getComponent(UITransform)!;
    const w = ui.width * Math.abs(node.scale.x);
    const h = ui.height * Math.abs(node.scale.y);
    node.active = false;
    const flash = this.make('Flash', this.tileRoot);
    const flashUi = flash.getComponent(UITransform)!;
    flashUi.setContentSize(w, h);
    flash.setPosition(pos);
    const paint = flash.addComponent(Graphics);
    paint.fillColor = color('#FFF6DC');
    paint.roundRect(-w / 2, -h / 2, w, h, 10);
    paint.fill();
    const flashOpacity = flash.addComponent(UIOpacity);
    flashOpacity.opacity = 230;
    tween(flashOpacity).to(MOTION.shatterMs / 1000, { opacity: 0 }).call(() => flash.destroy()).start();
    for (let i = 0; i < MOTION.fragmentCount; i++) {
      const frag = this.make('Frag', this.tileRoot);
      const fw = 14 + (i % 4) * 5;
      const fh = 10 + (i % 3) * 5;
      const fragUi = frag.getComponent(UITransform)!;
      fragUi.setContentSize(fw, fh);
      const ox = ((i % 5) - 2) * (w / 6);
      const oy = (Math.floor(i / 5) - 1) * (h / 5);
      frag.setPosition(pos.x + ox, pos.y + oy, 0);
      const g = frag.addComponent(Graphics);
      g.fillColor = color(MOTION.fragmentColors[i % MOTION.fragmentColors.length]);
      g.roundRect(-fw / 2, -fh / 2, fw, fh, 2);
      g.fill();
      const angle = (i / MOTION.fragmentCount) * Math.PI * 2;
      const dist = 34 + (i % 5) * 14;
      tween(frag)
        .to(MOTION.shatterMs / 1000, { position: new Vec3(pos.x + Math.cos(angle) * dist, pos.y + Math.sin(angle) * dist, 0) })
        .call(() => frag.destroy())
        .start();
    }
  }

  /** Title and blurb sit in their own boxes so a long subtitle cannot cover the line above or the next button. */
  private levelButton(index: number, id: number, title: string, blurb: string): void {
    const rect = homeButton(index);
    const node = this.panel(this.home, rect, THEME.cream, 18, THEME.ink, 4);
    const heading = this.labelOn(node, `第 ${id} 关  ${title}`, 32, color(THEME.ink), {
      x: 16,
      y: 14,
      w: rect.w - 32,
      h: 48,
    });
    heading.horizontalAlign = HorizontalAlign.LEFT;
    heading.verticalAlign = VerticalAlign.CENTER;
    heading.isBold = true;
    heading.overflow = Overflow.SHRINK;
    const detail = this.labelOn(node, blurb, 22, color(THEME.inkSoft), {
      x: 16,
      y: 66,
      w: rect.w - 32,
      h: 36,
    });
    detail.horizontalAlign = HorizontalAlign.LEFT;
    detail.verticalAlign = VerticalAlign.CENTER;
    detail.overflow = Overflow.SHRINK;
    node.on(Node.EventType.TOUCH_END, (event: EventTouch) => {
      event.propagationStopped = true;
      playCue('button');
      this.startLevel(id);
    }, this);
  }

  private button(parent: Node, text: string, rect: PxRect, onClick: () => void, fontSize: number, bg = THEME.btn, ink = THEME.btnText): { node: Node; label: Label } {
    const node = this.panel(parent, rect, bg, 18);
    const label = this.labelOn(node, text, fontSize, color(ink), { x: 8, y: 8, w: rect.w - 16, h: rect.h - 16 });
    label.isBold = true;
    node.on(Node.EventType.TOUCH_END, (event: EventTouch) => {
      event.propagationStopped = true;
      playCue('button');
      onClick();
    }, this);
    return { node, label };
  }

  private panel(parent: Node, rect: PxRect, fill: string, radius: number, stroke?: string, line = 0): Node {
    const node = this.make('Panel', parent);
    this.place(node, rect);
    this.paint(node, color(fill), radius, stroke ? color(stroke) : undefined, line);
    return node;
  }

  private paint(node: Node, fill: Color, radius: number, stroke?: Color, line = 0): void {
    const ui = node.getComponent(UITransform)!;
    const g = node.getComponent(Graphics) || node.addComponent(Graphics);
    const w = ui.width;
    const h = ui.height;
    g.clear();
    g.fillColor = fill;
    g.roundRect(-w / 2, -h / 2, w, h, radius);
    g.fill();
    if (stroke && line > 0) {
      g.lineWidth = line;
      g.strokeColor = stroke;
      g.roundRect(-w / 2 + line, -h / 2 + line, w - line * 2, h - line * 2, Math.max(0, radius - line));
      g.stroke();
    }
  }

  private paintTile(node: Node, type: string, w: number, h: number, look: 'free' | 'locked' | 'covered'): void {
    const face = faceById(type);
    const fill = look === 'free' ? THEME.cream : look === 'locked' ? '#D7CEC2' : '#E4D9CC';
    const stroke = look === 'free' ? THEME.ink : '#8D7D6B';
    this.paint(node, color(fill), Math.max(8, w * 0.1), color(stroke), look === 'free' ? 4 : 3);
    const stripe = this.make('Stripe', node);
    const stripeH = Math.max(8, h * 0.1);
    this.place(stripe, { x: 0, y: 0, w, h: stripeH });
    this.paint(stripe, color(face.stripe), 0);
    if (face.pips) this.drawPips(node, face, w, h);
    if (face.bars) this.drawBars(node, face.bars, w, h);
    if (face.glyph) {
      const glyph = this.labelOn(node, face.glyph, Math.max(28, w * 0.46), color(face.ink), {
        x: 0,
        y: h * 0.18,
        w,
        h: h * 0.42,
      });
      glyph.isBold = true;
      if (face.sub) {
        const sub = this.labelOn(node, face.sub, Math.max(22, w * 0.32), color(face.subInk), {
          x: 0,
          y: h * 0.55,
          w,
          h: h * 0.28,
        });
        sub.isBold = true;
      }
    }
    const corner = this.labelOn(node, face.corner, Math.max(14, w * 0.18), color(THEME.inkSoft), {
      x: w * 0.55,
      y: h * 0.72,
      w: w * 0.4,
      h: h * 0.24,
    });
    corner.horizontalAlign = HorizontalAlign.RIGHT;
    if (look !== 'free') {
      const veil = this.make('Veil', node);
      this.place(veil, { x: 0, y: 0, w, h });
      this.paint(veil, color(look === 'covered' ? '#3A2718' : '#5C4630'), Math.max(8, w * 0.1));
      const opacity = veil.addComponent(UIOpacity);
      opacity.opacity = look === 'covered' ? 90 : 70;
    }
  }

  private drawPips(node: Node, face: TileFace, w: number, h: number): void {
    const g = node.getComponent(Graphics) || node.addComponent(Graphics);
    for (const pip of face.pips || []) {
      const radius = (pip.r / 100) * Math.min(w, h);
      const cx = (pip.x / 100) * w - w / 2;
      const cy = h / 2 - (pip.y / 100) * h;
      g.fillColor = color(pip.color === 'red' ? '#C62828' : pip.color === 'blue' ? '#1651B0' : '#1B7A32');
      g.circle(cx, cy, radius);
      g.fill();
    }
  }

  private drawBars(node: Node, count: number, w: number, h: number): void {
    const g = node.getComponent(Graphics) || node.addComponent(Graphics);
    g.fillColor = color('#1B7A32');
    for (const bar of bambooBars(count)) {
      const bx = (bar.x / 100) * w - w / 2;
      const by = h / 2 - ((bar.y + bar.h) / 100) * h;
      g.roundRect(bx, by, (bar.w / 100) * w, (bar.h / 100) * h, 4);
      g.fill();
    }
  }

  private outline(node: Node, stroke: Color, line: number): void {
    const ui = node.getComponent(UITransform)!;
    const g = node.getComponent(Graphics) || node.addComponent(Graphics);
    g.lineWidth = line;
    g.strokeColor = stroke;
    g.roundRect(-ui.width / 2 - 2, -ui.height / 2 - 2, ui.width + 4, ui.height + 4, 12);
    g.stroke();
  }

  private labelOn(parent: Node, text: string, size: number, ink: Color, rect: PxRect): Label {
    const node = this.make('Label', parent);
    this.place(node, rect);
    const label = node.addComponent(Label);
    label.string = text;
    label.fontSize = size;
    label.lineHeight = size + 8;
    label.color = ink;
    label.useSystemFont = true;
    label.fontFamily = 'Microsoft YaHei';
    label.horizontalAlign = HorizontalAlign.CENTER;
    label.verticalAlign = VerticalAlign.CENTER;
    label.overflow = Overflow.SHRINK;
    return label;
  }

  private make(name: string, parent: Node): Node {
    const node = new Node(name);
    node.layer = parent.layer || Layers.Enum.UI_2D;
    node.addComponent(UITransform);
    parent.addChild(node);
    return node;
  }

  /** Top-left rect inside the parent. The parent must already have a content size. */
  private place(node: Node, rect: PxRect): void {
    const parentUi = node.parent?.getComponent(UITransform);
    const ui = node.getComponent(UITransform)!;
    ui.setAnchorPoint(0.5, 0.5);
    ui.setContentSize(rect.w, rect.h);
    const pw = parentUi && parentUi.width > 0 ? parentUi.width : this.width;
    const ph = parentUi && parentUi.height > 0 ? parentUi.height : this.height;
    node.setPosition(rect.x + rect.w / 2 - pw / 2, ph / 2 - (rect.y + rect.h / 2), 0);
  }
}

function color(hex: string): Color {
  const next = new Color();
  next.fromHEX(hex);
  return next;
}

function homeButton(index: number): PxRect {
  const col = index % 2;
  const row = Math.floor(index / 2);
  const w = 320;
  const h = 120;
  const gapX = 16;
  const gapY = 12;
  const x = (DESIGN_W - (w * 2 + gapX)) / 2 + col * (w + gapX);
  const y = 390 + row * (h + gapY);
  return { x, y, w, h };
}
