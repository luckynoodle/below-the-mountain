// ============================================================
//  MAIN: starts the game and runs it 60 times a second.
// ============================================================
const Game = {
  scene: null,
  party: [],
  hp: {},
  flags: {},

  start() {
    this.canvas = document.getElementById('game');
    this.ctx = this.canvas.getContext('2d');
    this.ctx.imageSmoothingEnabled = false;
    Input.init();
    this.setScene(new TitleScene(this));
    let last = performance.now(), acc = 0;
    const loop = now => {
      acc += Math.min(100, now - last);
      last = now;
      while (acc >= 1000 / 60) {
        this.update();
        acc -= 1000 / 60;
      }
      this.draw();
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  },

  setScene(scene) { this.scene = scene; },

  resetParty() {
    this.party = CONFIG.startParty.slice();
    this.hp = {};
    for (const k in HEROES) this.hp[k] = HEROES[k].hp;
    this.flags = {};
    this.items = START_ITEMS.slice();
    this.gold = START_GOLD;
    this.armor = {};
  },

  // Le Spam's GRAND FORM: swaps his stats and look once the grandForm flag is set.
  applyForms() {
    // Annet's TV UPGRADE (from the secret boss in the little castle)
    const an = HEROES.annet;
    if (!an.base) an.base = { name: an.name, short: undefined, scale: 1, hp: an.hp, attack: an.attack, defense: an.defense, colors: an.colors };
    const anWant = this.flags.tvUpgrade ? 'star' : '';
    if ((an.form || '') !== anWant) {
      const u = anWant ? an.star : an.base;
      Object.assign(an, { name: u.name, short: u.short, scale: u.scale, hp: u.hp, attack: u.attack, defense: u.defense, colors: u.colors });
      an.form = anWant;
      if (anWant || this.hp.annet > an.hp) this.hp.annet = an.hp;
    }
    // WINGDING JESTER's STYLED look (from the Jester's Carousel)
    const je = HEROES.jester;
    if (!je.base) je.base = { name: je.name, short: je.short, title: je.title, hp: je.hp, attack: je.attack, defense: je.defense, colors: je.colors };
    const jeWant = this.flags.jesterStyled ? 'styled' : '';
    if ((je.form || '') !== jeWant) {
      const u = jeWant ? je.styled : je.base;
      Object.assign(je, { name: u.name, short: u.short, title: u.title, hp: u.hp, attack: u.attack, defense: u.defense, colors: u.colors });
      je.form = jeWant;
      if (jeWant || this.hp.jester > je.hp) this.hp.jester = je.hp;
    }
    const ls = HEROES.lespam;
    if (!ls.base) ls.base = { name: ls.name, short: undefined, title: ls.title, hp: ls.hp, attack: ls.attack, defense: ls.defense };
    const want = this.flags.spamWired ? 'wired' : this.flags.grandForm ? 'grand' : '';
    if ((ls.form || '') === want) return;
    const g = want ? ls[want] : null;
    Object.assign(ls, want ? { name: g.name, short: g.short, title: g.title, hp: g.hp, attack: g.attack, defense: g.defense, scale: g.scale || 1 } : { ...ls.base, scale: 1 });
    ls.form = want;
    if (this.hp.lespam > ls.hp || want) this.hp.lespam = ls.hp;
  },

  healParty() { for (const k in HEROES) this.hp[k] = HEROES[k].hp; },

  newGame() {
    this.resetParty();
    this.setScene(new Overworld(this, CONFIG.startMap, CONFIG.startX, CONFIG.startY, 'down'));
  },

  save(where) {
    SaveGame.write({ ...where, party: this.party, hp: this.hp, flags: this.flags, items: this.items, gold: this.gold, armor: this.armor });
  },

  continueGame() {
    const s = SaveGame.read();
    if (!s || !MAPS[s.map]) return this.newGame();
    this.resetParty();
    this.party = s.party || this.party;
    Object.assign(this.hp, s.hp || {});
    this.flags = s.flags || {};
    if (s.items) this.items = s.items;
    if (s.gold !== undefined) this.gold = s.gold;
    if (s.armor) this.armor = s.armor;
    this.setScene(new Overworld(this, s.map, s.x, s.y, s.facing || 'down'));
  },

  update() {
    this.scene.update();
    Fade.update();
    Input.endFrame();
  },

  draw() {
    const ctx = this.ctx;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.imageSmoothingEnabled = false;
    this.scene.draw(ctx);
    Fade.draw(ctx);
  },
};

window.addEventListener('load', () => Game.start());
