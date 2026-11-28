// ============================================================
//  ENGINE: keyboard, sounds, text boxes and handy helpers.
// ============================================================
const SCREEN_W = 640, SCREEN_H = 480;
const ZOOM = 2;                       // world pixels are drawn 2x bigger
const VIEW_W = SCREEN_W / ZOOM, VIEW_H = SCREEN_H / ZOOM;
const TILE = 16;
const FONT = 'bold 20px Menlo, Monaco, Consolas, "Courier New", monospace';
const FONT_SMALL = 'bold 16px Menlo, Monaco, Consolas, "Courier New", monospace';

// ---------------- Keyboard ----------------
const Input = {
  down: {}, pressed: {},
  typed: [],          // every key typed this frame (used by the code keypad)
  keyMap: {
    ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
    w: 'up', s: 'down', a: 'left', d: 'right',
    z: 'confirm', Z: 'confirm', Enter: 'confirm', ' ': 'confirm',
    x: 'cancel', X: 'cancel', Shift: 'cancel', Escape: 'cancel',
    c: 'menu', C: 'menu',
  },
  init() {
    addEventListener('keydown', e => {
      this.typed.push(e.key);
      const k = this.keyMap[e.key];
      if (!k) return;
      e.preventDefault();
      Sound.unlock();
      if (!this.down[k]) this.pressed[k] = true;
      this.down[k] = true;
    });
    addEventListener('keyup', e => {
      const k = this.keyMap[e.key];
      if (k) this.down[k] = false;
    });
    addEventListener('blur', () => { this.down = {}; });
  },
  hit(k) { return !!this.pressed[k]; },
  held(k) { return !!this.down[k]; },
  endFrame() { this.pressed = {}; this.typed = []; },
};

// ---------------- Sounds (made with code, no files needed) ----------------
const Sound = {
  ctx: null,
  unlock() {
    if (!this.ctx) {
      try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  },
  tone(freq, dur = 0.05, type = 'square', vol = 0.04, delay = 0, slideTo = null) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + delay;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.ctx.destination);
    o.start(t); o.stop(t + dur + 0.02);
  },
  blip(freq) { this.tone(freq * (0.95 + Math.random() * 0.1), 0.045, 'square', 0.03); },
  move() { this.tone(520, 0.04, 'square', 0.03); },
  select() { this.tone(700, 0.05, 'square', 0.04); this.tone(1050, 0.07, 'square', 0.04, 0.05); },
  back() { this.tone(400, 0.06, 'square', 0.03); },
  save() { [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.18, 'triangle', 0.06, i * 0.09)); },
  fall() { this.tone(900, 2.2, 'sawtooth', 0.04, 0, 60); },
  thud() { this.tone(110, 0.3, 'triangle', 0.12, 0, 40); },
  door() { this.tone(300, 0.12, 'triangle', 0.05, 0, 150); },
};

// ---------------- Helpers ----------------
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

// The same "random" number every time for the same inputs (keeps tiles from flickering).
function hash(x, y, k = 0) {
  let h = (x * 374761393 + y * 668265263 + k * 2147483647) | 0;
  h = (h ^ (h >>> 13)) * 1274126177;
  h = h ^ (h >>> 16);
  return (h >>> 0) / 4294967295;
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  return c;
}

// Draws a Deltarune-style box: black inside, white border.
function drawBox(ctx, x, y, w, h) {
  ctx.fillStyle = '#000';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 4;
  ctx.strokeRect(x + 2, y + 2, w - 4, h - 4);
}

// Splits text into lines that fit a width.
function wrapText(ctx, text, maxW) {
  const out = [];
  for (const para of text.split('\n')) {
    let line = '';
    for (const word of para.split(' ')) {
      const test = line ? line + ' ' + word : word;
      if (ctx.measureText(test).width > maxW && line) { out.push(line); line = word; }
      else line = test;
    }
    out.push(line);
  }
  return out;
}

// Works out the voice and colour for whoever is talking.
function speakerInfo(name) {
  if (!name) return { color: '#fff', voice: 420 };
  for (const key in HEROES) if (HEROES[key].name === name) return { color: HEROES[key].textColor, voice: HEROES[key].voice };
  return SPEAKERS[name] || { color: '#fff', voice: 420 };
}

// ---------------- Text box ----------------
class Dialogue {
  constructor(lines, onDone) {
    this.lines = Dialogue.normalize(lines);
    this.i = 0;
    this.shown = 0;
    this.onDone = onDone;
    this.done = false;
    this.blipCount = 0;
    this.t = 0;
  }
  get line() { return this.lines[this.i]; }
  update() {
    if (this.done) return;
    this.t++;
    const full = this.line.text;
    if (this.shown < full.length) {
      const before = Math.floor(this.shown);
      const ch = full[before];
      // pause a little after punctuation
      const slow = '.!?,'.includes(full[before - 1] || '') ? 0.25 : 1;
      this.shown = Math.min(full.length, this.shown + CONFIG.textSpeed * slow);
      if (Math.floor(this.shown) > before && ch && ch !== ' ' && (this.blipCount++ % 2 === 0)) {
        Sound.blip(speakerInfo(this.line.who).voice);
      }
      if (Input.hit('cancel') || Input.hit('confirm')) this.shown = full.length;
    } else if (this.line.choices) {
      // a question with answers to pick from
      const opts = Object.keys(this.line.choices);
      this.sel = this.sel || 0;
      if (Input.hit('left') || Input.hit('right')) { this.sel = (this.sel + 1) % opts.length; Sound.move(); }
      if (Input.hit('confirm')) {
        const pick = opts[this.sel];
        Sound.select();
        if (this.line.flags && this.line.flags[pick]) Game.flags[this.line.flags[pick]] = true;
        const more = Dialogue.normalize(this.line.choices[pick] || []);
        this.lines.splice(this.i + 1, 0, ...more);
        this.sel = 0;
        this.next();
      }
    } else if (Input.hit('confirm')) {
      this.next();
    }
  }
  static normalize(lines) {
    return lines.map(l => Array.isArray(l) ? { who: l[0], text: l[1] } : (typeof l === 'string' ? { who: null, text: l } : l));
  }
  next() {
    {
      this.i++;
      this.shown = 0;
      if (this.i >= this.lines.length) {
        this.done = true;
        if (this.onDone) this.onDone();
      }
    }
  }
  draw(ctx, top = false) {
    if (this.done) return;
    const x = 20, w = SCREEN_W - 40, h = 140;
    const y = top ? 16 : SCREEN_H - h - 16;
    drawBox(ctx, x, y, w, h);
    const line = this.line;
    const info = speakerInfo(line.who);
    ctx.font = FONT;
    ctx.textBaseline = 'top';
    let ty = y + 18;
    if (line.who) {
      ctx.fillStyle = info.color;
      ctx.fillText(line.who, x + 22, ty);
      ty += 28;
    }
    const prefix = '* ';
    const text = line.text.slice(0, Math.floor(this.shown));
    const allLines = wrapText(ctx, line.text, w - 80);
    // Type out letter by letter, keeping the same line breaks as the full text.
    let left = text.length;
    ctx.fillStyle = '#fff';
    allLines.forEach((l, n) => {
      if (left <= 0) return;
      const part = l.slice(0, left);
      left -= l.length + 1;
      ctx.fillText((n === 0 ? prefix : '  ') + part, x + 22, ty + n * 26);
    });
    if (line.choices && this.shown >= line.text.length) {
      Object.keys(line.choices).forEach((c, n) => {
        ctx.fillStyle = n === (this.sel || 0) ? '#ffe14d' : '#fff';
        ctx.fillText((n === (this.sel || 0) ? '♥ ' : '  ') + c, x + 80 + n * 220, y + h - 40);
      });
    } else if (this.shown >= line.text.length && Math.floor(this.t / 20) % 2 === 0) {
      ctx.fillStyle = '#fff';
      ctx.fillText('▼', x + w - 36, y + h - 32);
    }
  }
}

// ---------------- Screen fades ----------------
const Fade = {
  alpha: 0, target: 0, speed: 0.05, color: '#000', cb: null,
  to(target, color = '#000', speed = 0.05, cb = null) {
    this.target = target; this.color = color; this.speed = speed; this.cb = cb;
  },
  update() {
    if (this.alpha !== this.target) {
      const d = this.target - this.alpha;
      this.alpha = Math.abs(d) <= this.speed ? this.target : this.alpha + Math.sign(d) * this.speed;
      if (this.alpha === this.target && this.cb) { const cb = this.cb; this.cb = null; cb(); }
    }
  },
  get busy() { return this.alpha !== this.target; },
  draw(ctx) {
    if (this.alpha <= 0) return;
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = this.color;
    ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
    ctx.globalAlpha = 1;
  },
};

// ---------------- Saving ----------------
// There are 7 SAVE SLOTS. SaveGame.slot is the one you are playing in right now.
const SAVE_KEY = 'belowTheMountain.save';
const SAVE_SLOTS = 7;
const SaveGame = {
  slot: 1,
  key(n) { return SAVE_KEY + '.' + n; },
  write(data, n = this.slot) { try { localStorage.setItem(this.key(n), JSON.stringify({ ...data, savedAt: Date.now() })); return true; } catch (e) { return false; } },
  read(n = this.slot) {
    try {
      let raw = localStorage.getItem(this.key(n));
      if (!raw && n === 1) raw = localStorage.getItem(SAVE_KEY);   // an old save from before slots goes in slot 1
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  },
  any() { for (let n = 1; n <= SAVE_SLOTS; n++) if (this.read(n)) return true; return false; },
  // a short line describing a slot, like "Hollow Landing  -  Superstar Annet  -  520 G"
  summary(n) {
    const s = this.read(n);
    if (!s) return '- Empty -';
    const place = (MAPS[s.map] && MAPS[s.map].name) || '???';
    const lead = s.party && HEROES[s.party[0]] ? (HEROES[s.party[0]].short || HEROES[s.party[0]].name) : '';
    return `${place}  ${lead ? '- ' + lead + ' ' : ''}- ${s.gold || 0} G`;
  },
};

// Draws the list of 7 save slots (used by the title screen and the save crystals).
function drawSaveSlots(ctx, sel, title, msg) {
  drawBox(ctx, 40, 40, SCREEN_W - 80, 400);
  ctx.textBaseline = 'top'; ctx.textAlign = 'left';
  ctx.font = FONT; ctx.fillStyle = '#ffe14d'; ctx.fillText(title, 64, 58);
  for (let n = 1; n <= SAVE_SLOTS; n++) {
    const y = 100 + (n - 1) * 40, on = sel === n, filled = !!SaveGame.read(n);
    ctx.fillStyle = on ? '#ffe14d' : '#fff';
    ctx.font = FONT; ctx.fillText(`${on ? '♥' : ' '} SLOT ${n}${n === SaveGame.slot && filled ? ' *' : ''}`, 64, y);
    ctx.font = FONT_SMALL; ctx.fillStyle = filled ? (on ? '#fff' : '#b8b8d0') : '#666';
    ctx.fillText(SaveGame.summary(n), 230, y + 3);
  }
  ctx.font = FONT_SMALL; ctx.fillStyle = '#9a8ac0';
  ctx.fillText(msg || 'Up/Down: choose   Z: pick   X: back', 64, 400);
}
