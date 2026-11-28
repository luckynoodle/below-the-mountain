// ============================================================
//  SCENES: the title screen and the opening story.
// ============================================================
const PARTY_KEYS = ['annet', 'lespam', 'jester'];

// Draws a night sky with a big mountain (used by the title and intro).
function drawMountainScene(ctx, t, opts = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, SCREEN_H);
  g.addColorStop(0, opts.sky1 || '#1a0f3a');
  g.addColorStop(1, opts.sky2 || '#6a2f6a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
  // stars
  for (let i = 0; i < 70; i++) {
    const x = hash(i, 1) * SCREEN_W, y = hash(i, 2) * SCREEN_H * 0.6;
    ctx.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(t / 40 + i));
    ctx.fillStyle = '#fff';
    ctx.fillRect(Math.floor(x), Math.floor(y), 2, 2);
  }
  ctx.globalAlpha = 1;
  // far hills
  ctx.fillStyle = '#2a1548';
  ctx.beginPath(); ctx.moveTo(0, 400);
  for (let x = 0; x <= SCREEN_W; x += 40) ctx.lineTo(x, 360 + Math.sin(x / 70) * 20);
  ctx.lineTo(SCREEN_W, SCREEN_H); ctx.lineTo(0, SCREEN_H); ctx.fill();
  // the mountain
  ctx.fillStyle = '#120a24';
  ctx.beginPath();
  ctx.moveTo(60, SCREEN_H); ctx.lineTo(260, 150); ctx.lineTo(300, 120); ctx.lineTo(330, 140);
  ctx.lineTo(380, 110); ctx.lineTo(600, SCREEN_H); ctx.fill();
  // snow cap
  ctx.fillStyle = '#d8d0f0';
  ctx.beginPath();
  ctx.moveTo(240, 178); ctx.lineTo(260, 150); ctx.lineTo(300, 120); ctx.lineTo(330, 140); ctx.lineTo(380, 110);
  ctx.lineTo(412, 158); ctx.lineTo(380, 150); ctx.lineTo(350, 168); ctx.lineTo(320, 155); ctx.lineTo(290, 172); ctx.lineTo(265, 162);
  ctx.fill();
}

// ---------------- Title screen ----------------
class TitleScene {
  constructor(game) {
    this.game = game;
    this.t = 0;
    this.hasSave = SaveGame.any();
    this.options = this.hasSave ? ['Continue', 'New Game'] : ['New Game'];
    this.sel = 0;
    this.slots = null;   // the save slot picker: { mode: 'Continue' | 'New Game', sel, confirm }
  }
  updateSlots() {
    const sl = this.slots;
    if (Input.hit('up')) { sl.sel = (sl.sel + SAVE_SLOTS - 2) % SAVE_SLOTS + 1; sl.confirm = false; sl.msg = ''; Sound.move(); }
    if (Input.hit('down')) { sl.sel = sl.sel % SAVE_SLOTS + 1; sl.confirm = false; sl.msg = ''; Sound.move(); }
    if (Input.hit('cancel')) { this.slots = null; Sound.back(); return; }
    if (!Input.hit('confirm')) return;
    const filled = !!SaveGame.read(sl.sel);
    if (sl.mode === 'Continue' && !filled) { Sound.back(); sl.msg = 'That slot is empty! Pick a saved one.'; return; }
    if (sl.mode === 'New Game' && filled && !sl.confirm) { Sound.back(); sl.confirm = true; sl.msg = 'This slot has a save! Press Z again to start over in it.'; return; }
    Sound.select();
    SaveGame.slot = sl.sel;
    const mode = sl.mode;
    Fade.to(1, '#000', 0.04, () => {
      if (mode === 'Continue') this.game.continueGame();
      else this.game.setScene(new IntroScene(this.game));
      Fade.to(0, '#000', 0.04);
    });
  }
  update() {
    this.t++;
    if (Fade.busy) return;
    if (this.slots) return this.updateSlots();
    if (Input.hit('up') || Input.hit('down')) {
      this.sel = (this.sel + 1) % this.options.length;
      Sound.move();
    }
    if (Input.hit('confirm')) {
      Sound.select();
      const choice = this.options[this.sel];
      // pick a slot: the first saved one to continue, or the first empty one for a new game
      let first = 1;
      for (let n = SAVE_SLOTS; n >= 1; n--) if (!!SaveGame.read(n) === (choice === 'Continue')) first = n;
      this.slots = { mode: choice, sel: first, confirm: false, msg: '' };
    }
  }
  draw(ctx) {
    drawMountainScene(ctx, this.t);
    // title
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.font = 'bold 44px Menlo, Monaco, Consolas, monospace';
    ctx.fillStyle = '#000';
    ctx.fillText(CONFIG.title, SCREEN_W / 2 + 4, 34);
    ctx.fillStyle = '#ffe14d';
    ctx.fillText(CONFIG.title, SCREEN_W / 2, 30);
    ctx.font = FONT_SMALL;
    ctx.fillStyle = '#d9c8ff';
    ctx.fillText(CONFIG.subtitle, SCREEN_W / 2, 86);

    // the three heroes, big
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.scale(4, 4);
    PARTY_KEYS.forEach((k, i) => {
      const x = 50 + i * 30, bob = Math.floor((this.t / 20 + i) % 2);
      ctx.fillStyle = 'rgba(0,0,0,0.4)';
      ctx.fillRect(x - 6, 92, 12, 2);
      Sprites.drawHero(ctx, k, x, 93, 'down', 0, -bob);
    });
    ctx.restore();

    // menu
    ctx.font = FONT;
    this.options.forEach((o, i) => {
      const y = 400 + i * 30;
      ctx.fillStyle = i === this.sel ? '#ffe14d' : '#fff';
      ctx.fillText((i === this.sel ? '♥ ' : '  ') + o, SCREEN_W / 2, y);
    });
    ctx.textAlign = 'left';
    if (this.slots) { drawSaveSlots(ctx, this.slots.sel, this.slots.mode === 'Continue' ? 'Continue which save?' : 'Start a new game in which slot?', this.slots.msg); return; }
    if (this.t < 120 || !Sound.ctx) {
      ctx.font = FONT_SMALL;
      ctx.fillStyle = '#9a8ac0';
      ctx.textAlign = 'center';
      ctx.fillText('Press Z or Enter', SCREEN_W / 2, 458);
      ctx.textAlign = 'left';
    }
  }
}

// ---------------- Opening story ----------------
class IntroScene {
  constructor(game) {
    this.game = game;
    this.t = 0;
    this.step = 0;
    this.steps = [
      { art: 'mountain', lines: [
        'Annet and Le Spam were business partners. The show host and the salesman. Together they could sell ANYTHING.',
        'Their next big idea: the first ever TV show filmed on top of Mount Grimtop, the tallest mountain anyone had ever heard of.',
      ] },
      { art: 'heroes', lines: [
        'Annet, the dazzling show host, who would be the star.',
        'Le Spam, the salesman, who would sell the tickets.',
        'And Wingding Jester, their support, who carried the bags, cheered them on, and was quite sure the whole world was just a game.',
      ] },
      { art: 'summit', lines: ['At the very top, hidden in the fog, they found a pit that no map had ever shown.'] },
      { art: 'summit', lines: [
        ['Le Spam', 'Folks, a hole THIS big has got to be worth something. Let me just take a closer lo-'],
      ] },
      { art: 'crack', lines: ['The ground gave way.'] },
      { art: 'fall', timed: 170 },
    ];
    this.startStep();
  }
  startStep() {
    const s = this.steps[this.step];
    this.stepT = 0;
    this.dialogue = s.lines ? new Dialogue(s.lines, () => this.next()) : null;
    if (s.art === 'fall') Sound.fall();
    if (s.art === 'crack') Sound.thud();
  }
  next() {
    this.step++;
    if (this.step >= this.steps.length) {
      Fade.to(1, '#fff', 0.03, () => {
        this.game.newGame();
        Sound.thud();
        Fade.to(0, '#fff', 0.02);
      });
      return;
    }
    this.startStep();
  }
  update() {
    this.t++; this.stepT++;
    if (Fade.busy) return;
    const s = this.steps[this.step];
    if (this.dialogue) this.dialogue.update();
    else if (s.timed && this.stepT === s.timed) this.next();
    if (Input.hit('menu')) { this.step = this.steps.length - 1; this.next(); } // C skips the intro
  }
  draw(ctx) {
    const s = this.steps[Math.min(this.step, this.steps.length - 1)];
    const t = this.t;
    ctx.save();
    if (s.art === 'mountain') {
      drawMountainScene(ctx, t, { sky1: '#2a1a5a', sky2: '#e07a5a' });
      // three little climbers on the slope
      const p = Math.min(1, this.stepT / 300);
      PARTY_KEYS.forEach((k, i) => {
        ctx.fillStyle = ['#d8283a', '#f4f2ee', '#7a2fd0'][i];
        ctx.fillRect(140 + p * 60 - i * 10, 360 - p * 90 + i * 8, 5, 8);
      });
    } else if (s.art === 'heroes') {
      drawMountainScene(ctx, t, { sky1: '#2a1a5a', sky2: '#e07a5a' });
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
      const shown = this.dialogue ? this.dialogue.i : 2;
      ctx.imageSmoothingEnabled = false;
      ctx.scale(5, 5);
      PARTY_KEYS.forEach((k, i) => {
        if (i > shown) return;
        Sprites.drawHero(ctx, k, 22 + i * 42, 52, 'down', 0, -Math.floor((t / 20 + i) % 2));
      });
    } else if (s.art === 'summit' || s.art === 'crack') {
      const shake = s.art === 'crack' && this.stepT < 40 ? (Math.random() * 8 - 4) : 0;
      ctx.translate(shake, shake);
      ctx.fillStyle = '#4a4466'; ctx.fillRect(-10, -10, SCREEN_W + 20, SCREEN_H + 20);
      ctx.fillStyle = '#6a6488'; ctx.fillRect(-10, 200, SCREEN_W + 20, SCREEN_H);
      // fog
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = 'rgba(220,215,240,0.12)';
        ctx.fillRect(((t * (0.3 + i * 0.1) + i * 150) % (SCREEN_W + 200)) - 200, 60 + i * 30, 260, 26);
      }
      // the pit
      ctx.fillStyle = '#000';
      ctx.beginPath(); ctx.ellipse(320, 250, 120, 36, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#2a2440'; ctx.lineWidth = 6; ctx.stroke();
      if (s.art === 'crack') {
        ctx.strokeStyle = '#000'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(420, 260); ctx.lineTo(470, 280); ctx.lineTo(500, 300); ctx.lineTo(530, 330); ctx.stroke();
      }
      ctx.imageSmoothingEnabled = false;
      ctx.scale(3, 3);
      const fallOff = s.art === 'crack' ? Math.min(30, this.stepT / 3) : 0;
      Sprites.drawHero(ctx, 'annet', 168, 100 + fallOff, 'left', 0);
      Sprites.drawHero(ctx, 'lespam', 150, 92 + fallOff * 1.3, 'left', 0);
      Sprites.drawHero(ctx, 'jester', 186, 104 + fallOff * 0.8, 'left', 0);
    } else if (s.art === 'fall') {
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
      // speed lines rushing upward
      for (let i = 0; i < 40; i++) {
        const x = hash(i, 7) * SCREEN_W;
        const y = (SCREEN_H - ((t * (8 + hash(i, 8) * 10) + hash(i, 9) * 900) % (SCREEN_H + 200))) ;
        ctx.fillStyle = 'rgba(255,255,255,0.35)';
        ctx.fillRect(Math.floor(x), Math.floor(y), 2, 60);
      }
      ctx.imageSmoothingEnabled = false;
      PARTY_KEYS.forEach((k, i) => {
        ctx.save();
        const cx = 200 + i * 120 + Math.sin(t / 15 + i * 2) * 20;
        const cy = 200 + Math.cos(t / 18 + i) * 30;
        ctx.translate(cx, cy);
        ctx.rotate(t / 12 + i * 2);
        ctx.scale(3, 3);
        Sprites.drawHero(ctx, k, 0, 14, ['down', 'right', 'left'][i], 0);
        ctx.restore();
      });
    }
    ctx.restore();
    if (this.dialogue) this.dialogue.draw(ctx);
    if (this.step === 0) {
      ctx.font = FONT_SMALL; ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.fillText('C: skip', 12, 10);
    }
  }
}
