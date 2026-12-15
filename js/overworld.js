// ============================================================
//  OVERWORLD: walking around, talking, the menu and moving between areas.
// ============================================================
const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const FOLLOW_GAP = 14;       // how far behind each friend walks

class Overworld {
  constructor(game, mapKey, tx, ty, facing = 'down') {
    this.game = game;
    this.t = 0;
    this.dialogue = null;
    this.menu = null;
    this.loadMap(mapKey, tx, ty, facing);
    this.darkCanvas = makeCanvas(VIEW_W, VIEW_H);
  }

  // ---------- Setting up an area ----------
  loadMap(key, tx, ty, facing) {
    this.mapKey = key;
    this.map = MAPS[key];
    this.mapImgs = Tiles.render(this.map, this.game.flags.villain);
    this.mw = this.map.tiles[0].length * TILE;
    this.mh = this.map.tiles.length * TILE;
    this.loadObjects();
    this.x = tx * TILE + 8;
    this.y = ty * TILE + 14;
    this.facing = facing;
    this.walkT = 0;
    this.trail = [];
    const back = DIRS[facing];
    for (let i = 0; i < FOLLOW_GAP * 3; i++) {
      const d = FOLLOW_GAP * 3 - i;
      this.trail.push({ x: this.x - back[0] * d * 0.9, y: this.y - back[1] * d * 0.9, facing, moving: false });
    }
    this.findLights();
    this.banner = { text: this.map.name, t: 0 };
    this.updateCamera(true);
    const ev = this.map.enterEvent;
    if (ev && !this.game.flags[ev.flag]) {
      this.game.flags[ev.flag] = true;
      this.pendingEvent = ev;
    }
  }

  // hideIf: hidden when any of these flags is set. showIf: only shown when all are set.
  visible(o) {
    const F = this.game.flags;
    return ![].concat(o.hideIf || []).some(f => F[f]) && [].concat(o.showIf || []).every(f => F[f]);
  }

  loadObjects() {
    this.objects = (this.map.objects || [])
      .filter(o => this.visible(o))
      .map(o => ({ ...o, px: o.x * TILE + 8, py: o.y * TILE + 15 }));
  }

  // Starts a battle. When it ends, come back here.
  startBattle(enemy, flag) {
    this.game.setScene(new Battle(this.game, enemy, how => {
      if (flag) [].concat(flag).forEach(f => { this.game.flags[f] = true; });
      this.game.flags[enemy + ':' + how] = true;   // e.g. 'freshener:defeated'
      this.loadObjects();
      this.findLights();
      this.game.setScene(this);
      const reward = ENEMIES[enemy]['reward_' + how];
      const gold = how === 'lost' ? 0 : ENEMIES[enemy].gold || 0;
      const goldLine = gold ? [`(You got ${gold} G!)`] : [];
      this.game.gold = (this.game.gold || 0) + gold;
      if (reward) {
        [].concat(reward.flag).forEach(f => { this.game.flags[f] = true; });
        this.loadObjects();   // a reward can make new people appear
        if (reward.item) this.game.items.push(reward.item);
        if (reward.armor) { this.game.armor = this.game.armor || {}; this.game.armor[ARMOR[reward.armor].for] = reward.armor; }
        if (reward.joins && !this.game.party.includes(reward.joins)) { this.game.party.push(reward.joins); this.game.hp[reward.joins] = HEROES[reward.joins].hp; }
        this.pendingEvent = { lines: reward.lines.concat(goldLine) };
      } else if (gold) this.pendingEvent = { lines: goldLine };
      if (how === 'defeated' && ENEMIES[enemy].startsRoute && !this.game.flags.villain) {
        this.game.flags.villain = true;
        Sound.tone(110, 1.5, 'sawtooth', 0.06, 0.3, 55);
        this.redFlash = 90;
        this.dialogue = new Dialogue(['Somewhere, something has changed.', `The ${CONFIG.routeName} has begun.`], () => { this.dialogue = null; });
      }
    }));
  }

  checkTriggers() {
    const tx = Math.floor(this.x / TILE), ty = Math.floor((this.y - 2) / TILE);
    for (const tr of this.map.triggers || []) {
      if (this.game.flags[tr.flag]) continue;
      if (tr.if && !this.game.flags[tr.if]) continue;          // only on one route...
      if (tr.unless && this.game.flags[tr.unless]) continue;   // ...or not on it
      if (tx >= tr.x && tx < tr.x + tr.w && ty >= tr.y && ty < tr.y + tr.h) {
        if (tr.runIn && !this.runner) {   // someone comes running at you first!
          this.runner = { tr, sprite: tr.runIn.sprite, x: tr.runIn.x * TILE + 8, y: tr.runIn.y * TILE + 15 };
          this.moving = false;
          return;
        }
        this.runner = null;
        if (tr.openFirst) { this.game.flags[tr.openFirst] = true; this.loadObjects(); Sound.thud(); }   // e.g. a wall slides open
        this.dialogue = new Dialogue(tr.lines || [], () => {
          this.dialogue = null;
          if (tr.battle) this.startBattle(tr.battle, tr.flag);
          else { this.game.flags[tr.flag] = true; this.loadObjects(); }   // things can appear!
          if (tr.leaves) {   // a friend LEAVES the party (like the Jester on the villain route)
            this.game.party = this.game.party.filter(k => k !== tr.leaves);
            if (!this.game.party.length) this.game.party = ['annet'];
            Sound.tone(300, 0.8, 'triangle', 0.05, 0, 120);
          }
          if (tr.flash) { this.whiteFlash = 80; Sound.tone(200, 1, 'sawtooth', 0.05, 0, 1600); }
        });
        return;
      }
    }
  }

  findLights() {
    this.lights = [];
    this.vents = [];
    this.map.tiles.forEach((row, ty) => [...row].forEach((ch, tx) => {
      if (ch === 'm') this.lights.push({ x: tx * 16 + 8, y: ty * 16 + 6, r: 34, color: 'rgba(80,240,220,0.18)' });
      if (ch === 'L') this.lights.push({ x: tx * 16 + 8, y: ty * 16 + 1, r: 70, flicker: true, color: 'rgba(255,200,90,0.16)' });
      if (ch === 'W' && !(this.game.flags.villain && this.map.theme === 'snow')) this.lights.push({ x: tx * 16 + 8, y: ty * 16 + 10, r: 30, color: 'rgba(255,210,110,0.12)' });
      if (ch === 'v' && (tx + ty) % 2 === 0) this.lights.push({ x: tx * 16 + 8, y: ty * 16 + 8, r: 40, flicker: true, color: 'rgba(255,110,30,0.12)' });
      if (ch === 'x') this.vents.push({ x: tx * 16 + 8, y: ty * 16 + 8, seed: tx * 7 + ty });
      if ((ch === 'w' || ch === 'y') && (tx + ty) % 2 === 0) this.lights.push({ x: tx * 16 + 8, y: ty * 16 + 8, r: 40, color: 'rgba(90,180,255,0.14)' });
      if (ch === 'f') this.lights.push({ x: tx * 16 + 8, y: ty * 16 + 8, r: 18, color: 'rgba(120,180,255,0.15)' });
    }));
    for (const o of this.objects) if (o.type === 'painting') this.lights.push({ x: o.x * 16 + 8, y: o.y * 16 + 10, r: 34, color: 'rgba(255,230,170,0.12)' });
    for (const o of this.objects) if (o.glow) this.lights.push({ x: o.px, y: o.py - 8, r: o.glow, color: 'rgba(255,220,120,0.18)', flicker: true });
    for (const o of this.objects) if (o.type === 'save') this.lights.push({ x: o.px, y: o.py - 12, r: 50, color: 'rgba(255,230,120,0.2)', flicker: true });
    if (this.map.beam) this.lights.push({ x: this.map.beam.x * 16, y: this.map.beam.y * 16 + 8, r: 70, color: 'rgba(255,240,180,0.15)' });
  }

  // In some places only one hero can go (like inside the painting).
  get party() { return this.map.soloHero ? [this.map.soloHero] : this.game.party; }

  // ---------- Collisions ----------
  tileAt(px, py) {
    const tx = Math.floor(px / TILE), ty = Math.floor(py / TILE);
    if (ty < 0 || ty >= this.map.tiles.length) return ' ';
    const row = this.map.tiles[ty];
    if (tx < 0 || tx >= row.length) return '.';   // off the side counts as open (for exits)
    return row[tx];
  }
  objectAt(px, py) {
    return this.objects.find(o => {
      if (!this.visible(o)) return false;
      if (o.w) return px >= o.x * TILE && px < (o.x + o.w) * TILE && py >= o.y * TILE && py < (o.y + o.h) * TILE;  // big objects like gates
      return Math.abs(px - o.px) < (o.hitW || 8) && py > o.py - (o.hitH || 14) && py < o.py + 1;   // hitW/hitH: a bigger body (like Omnio)
    });
  }
  blocked(px, py) {
    const o = this.objectAt(px, py);
    return SOLID.has(this.tileAt(px, py)) || (!!o && !o.walkThrough);   // walkThrough: things like vines you can walk over
  }
  boxBlocked(x, y) {
    // the hero's feet are a small box: 10 wide, 5 tall
    return this.blocked(x - 5, y - 5) || this.blocked(x + 5, y - 5) || this.blocked(x - 5, y) || this.blocked(x + 5, y);
  }

  // ---------- Every frame ----------
  update() {
    this.t++;
    this.game.applyForms();
    if (this.banner) this.banner.t++;
    if (this.pendingEvent && !Fade.busy) {
      const ev = this.pendingEvent; this.pendingEvent = null;
      this.dialogue = new Dialogue(ev.lines, () => { this.dialogue = null; });
    }
    if (this.dialogue) { this.dialogue.update(); return; }
    if (this.runner) {   // a character running up to you
      const r = this.runner, dx = this.x - r.x, dy = this.y - r.y, d = Math.hypot(dx, dy);
      if (d < 22) { this.checkTriggers(); if (this.runner) this.runner.stopped = true; }
      else { r.x += dx / d * 2.4; r.y += dy / d * 2.4; if (this.t % 8 === 0) Sound.tone(500 + (this.t % 16) * 20, 0.04, 'square', 0.03); }
      return;
    }
    if (this.slotPick) { this.updateSlotPick(); return; }
    if (this.menu) { this.updateMenu(); return; }
    if (this.shop) { this.updateShop(); return; }
    if (this.codeEntry) { this.updateCode(); return; }
    if (Fade.busy || this.transitioning) return;

    if (Input.hit('menu')) { this.menu = { sel: 0 }; Sound.select(); return; }
    if (Input.hit('confirm')) { this.interact(); if (this.dialogue) return; }

    // walking
    let dx = 0, dy = 0;
    if (Input.held('left')) dx -= 1;
    if (Input.held('right')) dx += 1;
    if (Input.held('up')) dy -= 1;
    if (Input.held('down')) dy += 1;
    const moving = dx || dy;
    if (moving) {
      if (dx && !dy) this.facing = dx < 0 ? 'left' : 'right';
      else if (dy && !dx) this.facing = dy < 0 ? 'up' : 'down';
      else if (!(this.facing === (dx < 0 ? 'left' : 'right') || this.facing === (dy < 0 ? 'up' : 'down'))) this.facing = dy < 0 ? 'up' : 'down';
      const speed = Input.held('cancel') ? CONFIG.runSpeed : CONFIG.walkSpeed;
      const len = Math.hypot(dx, dy);
      const sx = dx / len * speed, sy = dy / len * speed;
      let mx = 0, my = 0;
      if (!this.boxBlocked(this.x + sx, this.y)) { this.x += sx; mx = sx; }
      if (!this.boxBlocked(this.x, this.y + sy)) { this.y += sy; my = sy; }
      if (mx || my) {
        this.walkT += speed;
        // friends follow the exact path you walked
        const dist = Math.hypot(mx, my);
        this.trailAcc = (this.trailAcc || 0) + dist;
        while (this.trailAcc >= 1) {
          this.trailAcc -= 1;
          this.trail.push({ x: this.x, y: this.y, facing: this.facing, moving: true });
          if (this.trail.length > 200) this.trail.shift();
        }
      }
      this.checkExits();
      this.checkTriggers();
    } else {
      this.walkT = 0;
    }
    this.moving = moving;
    this.updateCamera();
  }

  checkExits() {
    const tx = Math.floor(this.x / TILE), ty = Math.floor((this.y - 2) / TILE);
    for (const e of this.map.exits || []) {
      if (tx >= e.x && tx < e.x + e.w && ty >= e.y && ty < e.y + e.h) {
        this.transitioning = true;
        Sound.door();
        const dest = e.to === '@secret' ? this.secretRoute(e.dir, e.path || 'scorch') : e;
        Fade.to(1, '#000', 0.08, () => {
          this.loadMap(dest.to, dest.toX, dest.toY, dest.dir);
          this.transitioning = false;
          if (dest.lines) this.pendingEvent = { lines: dest.lines };
          Fade.to(0, '#000', 0.08);
        });
        return;
      }
    }
  }

  // Secret paths: go the right way in the right order (see SECRETS in maps.js).
  secretRoute(dir, path) {
    const S = SECRETS[path], g = this.game;
    g.secretSteps = g.secretSteps || {};
    const step = g.secretSteps[path] || 0;
    if (dir !== S.sequence[step]) { g.secretSteps[path] = 0; return S.lost; }
    g.secretSteps[path] = step + 1;
    if (step + 1 >= S.sequence.length) { g.secretSteps[path] = 0; g.flags['found:' + path] = true; return S.goal; }
    const spot = { up: [9, 9], left: [18, 5], right: [1, 5], down: [9, 2] }[dir];
    return { to: S.room, toX: spot[0], toY: spot[1], dir };
  }

  interact() {
    const [fx, fy] = DIRS[this.facing];
    const px = this.x + fx * 12, py = this.y - 3 + fy * 12;
    const obj = this.objectAt(px, py) || this.objectAt(this.x + fx * 6, this.y - 3 + fy * 6);
    const leader = this.party[0];
    if (obj) {
      if (obj.type === 'save') return this.useSave();
      if (obj.code) {   // a door with a secret code (like the red door in Frostfold)
        Sound.select();
        if (this.game.flags[obj.codeFlag]) return this.goThrough(obj.teleport);
        this.dialogue = new Dialogue(obj.talk, () => { this.dialogue = null; this.codeEntry = { obj, text: '', msg: '' }; });
        return;
      }
      if (obj.battle) {
        Sound.select();
        this.dialogue = new Dialogue(obj.talk, () => { this.dialogue = null; this.startBattle(obj.battle, obj.doneFlag || obj.hideIf); });
        return;
      }
      let lines, state = null;
      const talkedKey = this.mapKey + ':' + obj.x + ',' + obj.y;
      const F = this.game.flags;
      const has = f => [].concat(f || []).every(x => F[x]);
      const lacks = f => [].concat(f || []).every(x => !F[x]);
      // 'states': the first one whose flags match is used (see the tree room in maps.js)
      if (obj.states) state = obj.states.find(st => has(st.if) && lacks(st.unless));
      if (state) {
        lines = state.talk;
      } else if (this.game.flags.villain && obj.villainTalk) {
        lines = this.game.flags['talked:villain:' + talkedKey] && obj.villainAgain ? obj.villainAgain : obj.villainTalk;
        this.game.flags['talked:villain:' + talkedKey] = true;
      } else if (obj.byLeader && obj.byLeader[leader] && !this.game.flags['lead:' + leader + ':' + talkedKey]) {
        this.game.flags['lead:' + leader + ':' + talkedKey] = true;
        this.game.flags['talked:' + talkedKey] = true;
        lines = obj.byLeader[leader];
      } else if (obj.talkAgain && this.game.flags['talked:' + talkedKey]) {
        lines = obj.talkAgain;
      } else {
        lines = obj.talk;
        this.game.flags['talked:' + talkedKey] = true;
      }
      Sound.select();
      this.dialogue = new Dialogue(lines, () => {
        this.dialogue = null;
        if (obj.setsFlag) this.game.flags[obj.setsFlag] = true;   // e.g. opening a gate
        if (obj.joins && F[obj.joins.flag] && !this.game.party.includes(obj.joins.hero)) {   // a new friend joins the PARTY!
          this.game.party.push(obj.joins.hero);
          this.game.hp[obj.joins.hero] = HEROES[obj.joins.hero].hp;
          Sound.save(); this.loadObjects();
        }
        if (obj.shop) { this.shop = { key: obj.shop, sel: 0, msg: SHOPS[obj.shop].hello }; }
        if (state && state.setsFlag) { this.game.flags[state.setsFlag] = true; this.loadObjects(); }   // (new people can appear)
        if (obj.heals) this.game.healParty();   // a blessing! (like Omnio in the sky)
        if (obj.battleIf && F[obj.battleIf.flag]) {   // a battle that only starts if you said YES
          delete F[obj.battleIf.flag];
          return this.startBattle(obj.battleIf.enemy, obj.battleIf.doneFlag);
        }
        if (state && state.goTo) return this.goThrough(state.goTo);   // e.g. walking in a door you just unlocked
        if (state && state.givesItem && (!state.givesItemIf || F[state.givesItemIf]) && !F['gave:' + state.givesItem + talkedKey]) {
          F['gave:' + state.givesItem + talkedKey] = true;
          this.game.items.push(state.givesItem); Sound.save();
        }
        // stepping into a painting (or anywhere else)
        if (obj.teleport && F[obj.teleport.ifFlag]) {
          delete F[obj.teleport.ifFlag];
          const tp = obj.teleport;
          this.transitioning = true;
          Sound.fall();
          const col = tp.color || '#fff';   // white for paintings, black for falling down a hole
          if (tp.setsFlag) F[tp.setsFlag] = true;   // a flag that stays set after the trip
          Fade.to(1, col, 0.03, () => {
            this.loadMap(tp.to, tp.toX, tp.toY, tp.dir); this.transitioning = false; Fade.to(0, col, 0.03);
            if (tp.lines) this.pendingEvent = { lines: tp.lines };
          });
        }
        if (obj.givesItem && !this.game.flags['gave:' + talkedKey]) {   // a present!
          this.game.flags['gave:' + talkedKey] = true;
          this.game.items.push(obj.givesItem);
          Sound.save();
        }
        this.loadObjects(); this.findLights();
      });
      return;
    }
    const ch = this.tileAt(px, py);
    const tileText = (this.game.flags.villain && (this.map.villainTileText || {})[ch]) || (this.map.tileText || {})[ch] || DEFAULT_TILE_TEXT[ch];
    if (tileText) this.dialogue = new Dialogue(tileText, () => { this.dialogue = null; });
  }

  useSave() {
    Sound.save();
    this.game.healParty();
    this.dialogue = new Dialogue([
      'The crystal hums with warm golden light.',
      'Its glow fills everyone with COURAGE. The party\'s HP was fully restored.',
    ], () => { this.dialogue = null; this.slotPick = { sel: SaveGame.slot, msg: '' }; });
  }
  updateSlotPick() {
    const sp = this.slotPick;
    if (Input.hit('up')) { sp.sel = (sp.sel + SAVE_SLOTS - 2) % SAVE_SLOTS + 1; sp.confirm = false; sp.msg = ''; Sound.move(); }
    if (Input.hit('down')) { sp.sel = sp.sel % SAVE_SLOTS + 1; sp.confirm = false; sp.msg = ''; Sound.move(); }
    if (Input.hit('cancel')) { this.slotPick = null; Sound.back(); return; }
    if (!Input.hit('confirm')) return;
    if (sp.sel !== SaveGame.slot && SaveGame.read(sp.sel) && !sp.confirm) { Sound.back(); sp.confirm = true; sp.msg = 'Another save is in this slot! Press Z again to save over it.'; return; }
    SaveGame.slot = sp.sel;
    this.game.save({ map: this.mapKey, x: Math.floor(this.x / TILE), y: Math.floor((this.y - 2) / TILE), facing: this.facing });
    Sound.save();
    this.slotPick = null;
    this.dialogue = new Dialogue([`(Game saved in SLOT ${SaveGame.slot}.)`], () => { this.dialogue = null; });
  }

  // ---------- Menu (press C) ----------
  updateMenu() {
    const m = this.menu;
    const n = this.menuKeys().length;
    if (Input.hit('left')) { m.sel = (m.sel + n - 1) % n; Sound.move(); }
    if (Input.hit('right')) { m.sel = (m.sel + 1) % n; Sound.move(); }
    if (Input.hit('confirm')) {
      // make the chosen hero the leader, keeping the others in order
      const chosen = this.menuKeys()[m.sel];
      const p = this.game.party;
      const i = p.indexOf(chosen);
      if (i > 0) { this.game.party = p.slice(i).concat(p.slice(0, i)); Sound.select(); }
      else Sound.back();
    }
    if (Input.hit('cancel') || Input.hit('menu')) { this.menu = null; Sound.back(); }
  }

  menuKeys() { const p = this.game.party; return PARTY_KEYS.filter(k => p.includes(k)).concat(p.filter(k => !PARTY_KEYS.includes(k))); }

  drawMenu(ctx) {
    drawBox(ctx, 20, 16, SCREEN_W - 40, 270);
    ctx.font = FONT; ctx.textBaseline = 'top';
    ctx.fillStyle = '#ffe14d';
    ctx.fillText('PARTY', 44, 34);
    ctx.font = FONT_SMALL; ctx.fillStyle = '#ffe14d';
    ctx.fillText(`${this.game.gold || 0} G`, 160, 38);
    ctx.fillStyle = '#aaa';
    ctx.fillText(this.map.name, 360, 38);
    const keys = this.menuKeys(), four = keys.length > 3, W = four ? 134 : 176;
    keys.forEach((k, i) => {
      const h = HEROES[k], x = (four ? 26 : 44) + i * (W + (four ? 12 : 18)), y = 70;
      const selected = i === this.menu.sel;
      ctx.strokeStyle = selected ? '#ffe14d' : '#444';
      ctx.lineWidth = 3;
      ctx.strokeRect(x, y, W, 156);
      ctx.save(); ctx.imageSmoothingEnabled = false; ctx.scale(2, 2);
      Sprites.drawHero(ctx, k, (x + 30) / 2, (y + 70) / 2, 'down', 0, selected ? -Math.floor(this.t / 15) % 2 : 0);
      ctx.restore();
      ctx.font = FONT_SMALL;
      ctx.fillStyle = h.textColor;
      const nameLines = wrapText(ctx, four ? (h.short || h.name) : h.name, W - 66);
      nameLines.forEach((l, n) => ctx.fillText(l, x + 58, y + 12 + n * 20));
      ctx.fillStyle = '#aaa';
      ctx.fillText(four ? h.title.replace(/ \(.*\)/, '').slice(0, 13) : h.title, x + 10, y + 72);
      const arm = (this.game.armor || {})[k];
      ctx.fillStyle = arm ? '#8ad8ff' : '#666';
      ctx.fillText(arm ? (four ? `+${ARMOR[arm].def}${ARMOR[arm].atk ? '/+' + ARMOR[arm].atk : ''} ${ARMOR[arm].name}`.slice(0, 14) : `${ARMOR[arm].name} +${ARMOR[arm].def}${ARMOR[arm].atk ? '/+' + ARMOR[arm].atk : ''}`) : 'No armour', x + 10, y + 90);
      const hp = this.game.hp[k];
      ctx.fillStyle = '#fff';
      ctx.fillText(four ? `HP ${hp}/${h.hp}` : `HP ${hp}/${h.hp}  DEF ${heroDefense(k)}`, x + 10, y + 108);
      ctx.fillStyle = '#5a1a1a'; ctx.fillRect(x + 10, y + 128, W - 20, 7);
      ctx.fillStyle = '#ffe14d'; ctx.fillRect(x + 10, y + 128, (W - 20) * hp / h.hp, 7);
      if (this.game.party[0] === k) {
        ctx.fillStyle = '#ffe14d';
        ctx.fillText('★ LEADER', x + 10, y + 137);
      }
    });
    ctx.font = FONT_SMALL; ctx.fillStyle = '#888';
    ctx.fillText('←→ choose   Z: make leader   X: close', 44, 240);
  }

  // ---------- Shop ----------
  updateShop() {
    const sh = this.shop, S = SHOPS[sh.key], n = S.stock.length + 1;   // last row is "Leave"
    if (Input.hit('up')) { sh.sel = (sh.sel + n - 1) % n; Sound.move(); }
    if (Input.hit('down')) { sh.sel = (sh.sel + 1) % n; Sound.move(); }
    if (Input.hit('cancel') || (Input.hit('confirm') && sh.sel === n - 1)) { this.shop = null; Sound.back(); return; }
    if (!Input.hit('confirm')) return;
    const st = S.stock[sh.sel], g = this.game;
    g.armor = g.armor || {};
    if (st.armor && g.armor[ARMOR[st.armor].for] === st.armor) { Sound.back(); sh.msg = 'You already have that one!'; return; }
    if ((g.gold || 0) < st.price) { Sound.back(); sh.msg = 'Not enough G, friend. Come back later!'; return; }
    g.gold -= st.price;
    Sound.save();
    if (st.item) { g.items.push(st.item); sh.msg = `Thanks! You got the ${ITEMS[st.item].name}.`; }
    else { const a = ARMOR[st.armor]; g.armor[a.for] = st.armor; sh.msg = `${HEROES[a.for].name} put on the ${a.name}! DEF +${a.def}`; }
    if (st.buyLines && !g.flags['bought:' + sh.key + ':' + (st.item || st.armor)]) {   // a little scene the first time you buy it
      g.flags['bought:' + sh.key + ':' + (st.item || st.armor)] = true;
      const back = { key: sh.key, sel: sh.sel, msg: sh.msg };
      this.shop = null;
      this.dialogue = new Dialogue(st.buyLines, () => { this.dialogue = null; this.shop = back; });
      return;
    }
  }

  drawShop(ctx) {
    const sh = this.shop, S = SHOPS[sh.key], g = this.game;
    drawBox(ctx, 20, 16, SCREEN_W - 40, 300);
    ctx.font = FONT; ctx.textBaseline = 'top';
    ctx.fillStyle = '#ffe14d'; ctx.fillText(S.name, 44, 30);
    ctx.font = FONT_SMALL; ctx.fillStyle = '#ffe14d';
    ctx.fillText(`${g.gold || 0} G`, 520, 34);
    const rows = S.stock.map(st => {
      const it = st.item ? ITEMS[st.item] : ARMOR[st.armor];
      const owned = st.armor && (g.armor || {})[it.for] === st.armor;
      return { name: it.name, price: owned ? 'OWNED' : st.price + ' G', info: st.item ? `Heals ${it.heal} HP. ${it.text}` : `For ${HEROES[it.for].name}. DEF +${it.def}. ${it.text}` };
    }).concat([{ name: 'Leave', price: '', info: 'Stay warm out there!' }]);
    rows.forEach((r, i) => {
      const y = 66 + i * 24, on = i === sh.sel;
      ctx.fillStyle = on ? '#ffe14d' : '#fff';
      if (on) ctx.fillText('♥', 44, y);
      ctx.fillText(r.name, 66, y);
      ctx.fillStyle = on ? '#ffe14d' : '#aaa';
      ctx.fillText(r.price, 300, y);
    });
    ctx.fillStyle = '#9ad';
    wrapText(ctx, rows[sh.sel].info, 200).forEach((l, i) => ctx.fillText(l, 400, 66 + i * 20));
    ctx.fillStyle = '#fff';
    ctx.fillText(sh.msg || '', 44, 276);
    ctx.fillStyle = '#888';
    ctx.fillText('↑↓ choose   Z: buy   X: leave', 44, 296);
  }

  // ---------- Secret code keypad ----------
  // Type letters and numbers on the keyboard. ENTER checks it, ESC leaves, BACKSPACE rubs out.
  updateCode() {
    const ce = this.codeEntry;
    for (const k of Input.typed) {
      if (k === 'Escape') { this.codeEntry = null; Sound.back(); return; }
      if (k === 'Backspace') { ce.text = ce.text.slice(0, -1); Sound.move(); }
      else if (k === 'Enter') {
        if (ce.text.toLowerCase() === ce.obj.code.toLowerCase()) {
          this.codeEntry = null;
          this.game.flags[ce.obj.codeFlag] = true;
          Sound.save();
          this.dialogue = new Dialogue(ce.obj.rightLines, () => { this.dialogue = null; this.goThrough(ce.obj.teleport); });
        } else {
          Sound.tone(120, 0.3, 'sawtooth', 0.06);
          ce.msg = 'WRONG CODE. *BZZT*'; ce.text = '';
        }
        return;
      } else if (/^[a-z0-9]$/i.test(k) && ce.text.length < 10) { ce.text += k.toLowerCase(); ce.msg = ''; Sound.move(); }
    }
  }

  drawCode(ctx) {
    const ce = this.codeEntry, x = 140, y = 140;
    drawBox(ctx, x, y, 360, 170);
    ctx.font = FONT; ctx.textBaseline = 'top'; ctx.textAlign = 'center';
    ctx.fillStyle = '#ff5a5a'; ctx.fillText('ENTER THE CODE', x + 180, y + 18);
    ctx.fillStyle = '#111'; ctx.fillRect(x + 40, y + 54, 280, 40);
    ctx.fillStyle = '#5aff8a';
    const blink = Math.floor(this.t / 20) % 2 ? '_' : ' ';
    ctx.fillText((ce.text + (ce.text.length < 10 ? blink : '')).toUpperCase(), x + 180, y + 62);
    ctx.font = FONT_SMALL;
    ctx.fillStyle = '#ff5a5a'; ctx.fillText(ce.msg, x + 180, y + 104);
    ctx.fillStyle = '#888'; ctx.fillText('Type it, ENTER. ESC: leave', x + 180, y + 134);
    ctx.textAlign = 'left';
  }

  goThrough(tp) {
    this.transitioning = true;
    Sound.door();
    Fade.to(1, '#000', 0.06, () => { this.loadMap(tp.to, tp.toX, tp.toY, tp.dir); this.transitioning = false; Fade.to(0, '#000', 0.06); });
  }

  // ---------- Camera ----------
  updateCamera(snap) {
    const tx = this.mw < VIEW_W ? (this.mw - VIEW_W) / 2 : clamp(this.x - VIEW_W / 2, 0, this.mw - VIEW_W);
    const ty = this.mh < VIEW_H ? (this.mh - VIEW_H) / 2 : clamp(this.y - 12 - VIEW_H / 2, 0, this.mh - VIEW_H);
    if (snap || this.camX === undefined) { this.camX = tx; this.camY = ty; }
    else { this.camX += (tx - this.camX) * 0.2; this.camY += (ty - this.camY) * 0.2; }
  }

  // ---------- Drawing ----------
  draw(ctx) {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
    const cx = Math.round(this.camX), cy = Math.round(this.camY);
    const anim = Math.floor(this.t / 30) % 2;

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.scale(ZOOM, ZOOM);
    ctx.translate(-cx, -cy);
    ctx.drawImage(this.mapImgs[anim], 0, 0);

    // light beam falling from the pit
    if (this.map.beam) {
      const bx = this.map.beam.x * 16, by = this.map.beam.y * 16 + 8;
      const g = ctx.createLinearGradient(0, by - 90, 0, by + 10);
      g.addColorStop(0, 'rgba(255,240,180,0)');
      g.addColorStop(1, 'rgba(255,240,180,0.16)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(bx - 14, by - 100); ctx.lineTo(bx + 14, by - 100); ctx.lineTo(bx + 34, by + 14); ctx.lineTo(bx - 34, by + 14); ctx.fill();
    }

    // a STARRY room: little stars twinkle everywhere
    if (this.map.starry === 'green') {   // dark green stars, floating slowly upwards
      for (let i = 0; i < 40; i++) {
        const sx = (i * 97) % this.mw + Math.sin(this.t / 40 + i) * 6;
        const sy = ((i * 61) - this.t * (0.15 + (i % 4) * 0.05)) % this.mh, y = sy < 0 ? sy + this.mh : sy;
        const big = i % 3 === 0;
        ctx.fillStyle = i % 2 ? '#0e4a22' : '#1a6a30';
        ctx.fillRect(sx - 1, y - 1, 3, 3); ctx.fillRect(sx - (big ? 4 : 2), y, big ? 9 : 5, 1); ctx.fillRect(sx, y - (big ? 4 : 2), 1, big ? 9 : 5);
        if (big) { ctx.fillStyle = '#2a8a44'; ctx.fillRect(sx, y, 1, 1); }
      }
    } else if (this.map.starry) {
      for (let i = 0; i < 60; i++) {
        const sx = (i * 97) % (this.mw), sy = (i * 61) % (this.mh), on = Math.sin(this.t / 15 + i * 1.7);
        if (on > 0.2) { ctx.fillStyle = i % 3 ? `rgba(255,240,160,${on})` : `rgba(160,220,255,${on})`; ctx.fillRect(sx, sy, 2, 2); if (on > 0.9) { ctx.fillRect(sx - 2, sy, 6, 1); ctx.fillRect(sx, sy - 2, 1, 6); } }
      }
    }
    // everyone, sorted so things lower down are drawn in front
    const people = [];
    for (const o of this.objects) {
      if (!this.visible(o)) continue;   // just got hidden
      people.push({ y: o.py, draw: () => this.drawObject(ctx, o) });
    }
    if (this.runner) {
      const r = this.runner;
      people.push({ y: r.y, draw: () => { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(r.x - 7, r.y - 1, 14, 2); Sprites.drawOther(ctx, r.sprite, r.x, r.y, Math.floor(this.t / 5) % 2, Math.floor(this.t / 5) % 2 ? -2 : 0); } });
    }
    const p = this.party;
    for (let i = p.length - 1; i >= 0; i--) {
      let pos;
      if (i === 0) pos = { x: this.x, y: this.y, facing: this.facing, moving: this.moving };
      else pos = this.trail[Math.max(0, this.trail.length - i * FOLLOW_GAP)];
      const frame = this.moving ? Math.floor(this.walkT / 8) % 4 : 0;
      people.push({ y: pos.y - i * 0.01, draw: () => {
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.fillRect(Math.round(pos.x) - 5, Math.round(pos.y) - 1, 10, 2);
        Sprites.drawHero(ctx, p[i], pos.x, pos.y, pos.facing, frame, frame % 2 ? -1 : 0);
      }});
    }
    people.sort((a, b) => a.y - b.y).forEach(e => e.draw());

    // steam puffing out of vents
    for (const v of this.vents) {
      const cycle = (this.t + v.seed * 13) % 120;
      if (cycle < 50) for (let i = 0; i < 5; i++) {
        const k = (cycle + i * 9) % 50;
        ctx.fillStyle = `rgba(230,220,220,${0.5 - k / 100})`;
        ctx.fillRect(v.x - 3 + Math.sin(k / 5 + i) * 3, v.y - k * 0.8, 6, 5);
      }
    }

    // falling snow
    if (this.map.snow) {
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      for (let i = 0; i < 70; i++) {
        const W = VIEW_W + 40, sp = 0.25 + hash(i, 1, 2) * 0.35;
        const fx = ((hash(i, 3, 4) * W + Math.sin(this.t / 40 + i) * 6) % W + W) % W - 20;
        const fy = (hash(i, 5, 6) * VIEW_H + this.t * sp) % VIEW_H;
        const size = i % 3 ? 1 : 2;
        ctx.fillRect(Math.round(cx + fx), Math.round(cy + fy), size, size);
      }
    }

    // soft coloured glows
    ctx.globalCompositeOperation = 'lighter';
    for (const l of this.lights) {
      if (l.x < cx - 80 || l.x > cx + VIEW_W + 80 || l.y < cy - 80 || l.y > cy + VIEW_H + 80) continue;
      const r = l.r * 0.6;
      const g = ctx.createRadialGradient(l.x, l.y, 0, l.x, l.y, r);
      g.addColorStop(0, l.color); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(l.x - r, l.y - r, r * 2, r * 2);
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.restore();

    this.drawDarkness(ctx, cx, cy);

    // area name banner
    if (this.banner && this.banner.t < 200) {
      const a = Math.min(1, this.banner.t / 30, (200 - this.banner.t) / 30);
      ctx.globalAlpha = a;
      ctx.font = FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillStyle = '#000'; ctx.fillText(this.banner.text, SCREEN_W / 2 + 2, 26);
      ctx.fillStyle = this.game.flags.villain ? '#ff4a5a' : '#fff'; ctx.fillText(this.banner.text, SCREEN_W / 2, 24);
      ctx.textAlign = 'left'; ctx.globalAlpha = 1;
    }

    if (this.whiteFlash > 0) {
      this.whiteFlash--;
      ctx.fillStyle = `rgba(255,255,255,${this.whiteFlash / 80})`;
      ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
    }
    if (this.redFlash > 0) {
      this.redFlash--;
      ctx.fillStyle = `rgba(200,0,30,${this.redFlash / 150})`;
      ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
    }
    if (this.menu) this.drawMenu(ctx);
    if (this.slotPick) drawSaveSlots(ctx, this.slotPick.sel, 'Save in which slot?', this.slotPick.msg);
    if (this.shop) this.drawShop(ctx);
    if (this.codeEntry) this.drawCode(ctx);
    if (this.dialogue) this.dialogue.draw(ctx, this.y - cy > VIEW_H * 0.62);
  }

  drawObject(ctx, o) {
    const f = Math.floor(this.t / 30) % 2;
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    if (o.type === 'save') {
      const bob = Math.round(Math.sin(this.t / 20) * 2);
      ctx.fillRect(o.px - 6, o.py - 1, 12, 2);
      Sprites.drawOther(ctx, 'save', o.px, o.py, f, bob - 4);
    } else if (o.type === 'gate' && o.look === 'door') {
      const x0 = o.x * TILE, y0 = o.y * TILE, w = o.w * TILE;
      ctx.fillStyle = '#2a1a10'; ctx.fillRect(x0, y0 - 8, w, 24);
      ctx.fillStyle = '#5a3418'; ctx.fillRect(x0 + 1, y0 - 7, w / 2 - 1, 23); ctx.fillRect(x0 + w / 2 + 1, y0 - 7, w / 2 - 2, 23);
      ctx.fillStyle = '#3a2410'; for (let i = 0; i < 4; i++) ctx.fillRect(x0 + 1, y0 - 4 + i * 5, w - 2, 1);
      ctx.fillStyle = '#e8b02a'; ctx.fillRect(x0 + w / 2 - 3, y0 + 4, 2, 2); ctx.fillRect(x0 + w / 2 + 2, y0 + 4, 2, 2);
    } else if (o.type === 'gate' && o.look === 'rock') {   // a rock wall that can slide open
      const x0 = o.x * TILE, y0 = o.y * TILE, w = o.w * TILE, h = o.h * TILE;
      ctx.fillStyle = '#24406a'; ctx.fillRect(x0, y0, w, h);
      ctx.fillStyle = '#3a5a8a'; ctx.fillRect(x0, y0, w, 2);
      ctx.fillStyle = '#142844'; ctx.fillRect(x0 + 3, y0 + 8, w - 6, 1); ctx.fillRect(x0 + 5, y0 + 20, w - 8, 1);
    } else if (o.type === 'gate' && o.look === 'metal') {   // smooth sliding metal door
      const x0 = o.x * TILE, y0 = o.y * TILE, w = o.w * TILE;
      ctx.fillStyle = '#2a2e38'; ctx.fillRect(x0, y0, w, 16);
      ctx.fillStyle = '#8a92a0'; ctx.fillRect(x0 + 1, y0 + 1, w / 2 - 1, 15); ctx.fillRect(x0 + w / 2 + 1, y0 + 1, w / 2 - 2, 15);
      ctx.fillStyle = '#b0b8c8'; ctx.fillRect(x0 + 1, y0 + 1, w - 2, 1);
      ctx.fillStyle = '#3ae0d8'; ctx.fillRect(x0 + w / 2 - 2, y0 + 5, 4, 4); ctx.fillRect(x0 + w / 2 - 1, y0 + 9, 2, 3);   // tiny tree picture
    } else if (o.type === 'gate' && o.look === 'vault') {   // steel bunker door
      const x0 = o.x * TILE, y0 = o.y * TILE, w = o.w * TILE;
      ctx.fillStyle = '#2a2a34'; ctx.fillRect(x0, y0 - 2, w, 18);
      ctx.fillStyle = '#6a6a7a'; ctx.fillRect(x0 + 1, y0 - 1, w - 2, 16);
      ctx.fillStyle = '#8a8a9a'; ctx.fillRect(x0 + 1, y0 - 1, w - 2, 2);
      ctx.strokeStyle = '#3a3a48'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(x0 + w / 2, y0 + 7, 5, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#3a3a48'; ctx.fillRect(x0 + w / 2 - 6, y0 + 6, 12, 2); ctx.fillRect(x0 + w / 2 - 1, y0 + 1, 2, 12);
      ctx.fillStyle = '#ffd23f'; ctx.fillRect(x0 + w - 6, y0 + 5, 3, 4);   // keyhole plate
      ctx.fillStyle = '#000'; ctx.fillRect(x0 + w - 5, y0 + 6, 1, 2);
    } else if (o.type === 'gate') {
      const x0 = o.x * TILE, y0 = o.y * TILE, w = o.w * TILE, h = o.h * TILE;
      ctx.fillStyle = '#4e4e60'; ctx.fillRect(x0, y0 + 3, w, 2); ctx.fillRect(x0, y0 + h - 5, w, 2);
      for (let x = x0 + 1; x < x0 + w; x += 4) { ctx.fillStyle = '#6b6b80'; ctx.fillRect(x, y0 - 6, 2, h + 6); ctx.fillStyle = '#9a9ab0'; ctx.fillRect(x, y0 - 6, 1, h + 6); }
      ctx.fillStyle = '#e8b02a'; ctx.fillRect(x0 + w / 2 - 2, y0 + h / 2 - 3, 4, 5);
    } else if (o.type === 'mirror') {
      ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(o.px - 5, o.py - 1, 10, 2);
      ctx.drawImage(mirrorSprite(o.hero), Math.round(o.px) - 10, Math.round(o.py) - 29 + (Math.floor(this.t / 20 + o.x) % 2 ? -1 : 0));
    } else if (o.type === 'tree') {
      drawTree(ctx, o.px + 8, o.py + 16, F_TREE(this.game.flags), this.t);
    } else if (o.type === 'painting') {
      drawPainting(ctx, o.art, o.x * TILE, o.y * TILE);
    } else if (o.type === 'reddoor') {
      const X = o.x * TILE, Y = o.y * TILE;
      ctx.fillStyle = '#3a0a0a'; ctx.fillRect(X + 3, Y + 1, 10, 15);
      ctx.fillStyle = '#c81e2a'; ctx.fillRect(X + 4, Y + 2, 8, 14);
      ctx.fillStyle = '#e8404a'; ctx.fillRect(X + 4, Y + 2, 8, 1);
      ctx.fillStyle = '#e8b02a'; ctx.fillRect(X + 10, Y + 9, 1, 2);
      ctx.fillStyle = Math.floor(this.t / 30) % 2 ? '#5aff8a' : '#2a8a4a'; ctx.fillRect(X + 13, Y + 7, 2, 3);   // keypad light
    } else if (o.type === 'carousel') {   // the JESTER'S CAROUSEL, slowly spinning
      const X = o.x * TILE, Y = o.y * TILE, W = o.w * TILE, cx = X + W / 2, t = this.t;
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); };
      P(X - 1, Y + 34, W + 2, 8, OUTLINE); P(X, Y + 35, W, 6, '#3a3048'); P(X, Y + 35, W, 1, '#ffd23f');     // base
      P(cx - 2, Y - 14, 4, 50, '#ffd23f');                                                                  // centre pole
      // the striped tent roof
      for (let i = 0; i < 8; i++) {
        const c = (i + Math.floor(t / 20)) % 2 ? '#8a3ae8' : '#1e1828';
        ctx.fillStyle = c; ctx.beginPath();
        ctx.moveTo(cx, Y - 20); ctx.lineTo(X - 4 + i * (W + 8) / 8, Y - 4); ctx.lineTo(X - 4 + (i + 1) * (W + 8) / 8, Y - 4); ctx.fill();
      }
      P(X - 4, Y - 4, W + 8, 3, '#ffd23f');
      for (let i = 0; i < 9; i++) P(X - 4 + i * (W + 8) / 8 - 1, Y - 1, 3, 3, i % 2 ? '#ffd23f' : '#ffffff');   // little bells
      P(cx - 3, Y - 26, 6, 6, '#ffd23f'); P(cx - 1, Y - 24, 2, 2, '#8a3ae8');                              // star on top
      // jester-hat seats going round and round
      for (let i = 0; i < 4; i++) {
        const a = t / 40 + i * Math.PI / 2, sx = cx + Math.cos(a) * (W / 2 - 6), front = Math.sin(a) > 0;
        const sy = Y + 14 + Math.sin(t / 10 + i) * 3;
        P(sx, Y + 2, 1, sy - Y, '#c8c8d8');
        ctx.globalAlpha = front ? 1 : 0.6;
        P(sx - 5, sy, 10, 6, i % 2 ? '#8a3ae8' : '#1e1828'); P(sx - 7, sy - 3, 4, 4, i % 2 ? '#1e1828' : '#8a3ae8'); P(sx + 3, sy - 3, 4, 4, i % 2 ? '#8a3ae8' : '#1e1828');
        P(sx - 8, sy - 5, 2, 2, '#ffd23f'); P(sx + 6, sy - 5, 2, 2, '#ffd23f');
        ctx.globalAlpha = 1;
      }
    } else if (o.type === 'pit') {   // a deep dark pit in the floor, something echoing below
      const X = o.x * TILE + 8, Y = o.y * TILE + 8;
      ctx.fillStyle = '#2a2a34'; ctx.beginPath(); ctx.ellipse(X, Y, 15, 10, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#121218'; ctx.beginPath(); ctx.ellipse(X, Y, 13, 8.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(X, Y + 1, 10, 6.5, 0, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 4; i++) {   // little echo rings drifting up out of the dark
        const p = ((this.t + i * 30) % 120) / 120;
        ctx.strokeStyle = `rgba(170,150,255,${0.5 * (1 - p)})`; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.ellipse(X, Y - p * 10, 4 + p * 9, 2 + p * 5, 0, 0, Math.PI * 2); ctx.stroke();
      }
    } else if (o.type === 'hatch') {   // a metal hatch in the floor
      const X = o.x * TILE, Y = o.y * TILE;
      ctx.fillStyle = OUTLINE; ctx.fillRect(X + 1, Y + 2, 14, 12);
      ctx.fillStyle = '#6a6e7a'; ctx.fillRect(X + 2, Y + 3, 12, 10);
      ctx.fillStyle = '#8a8e9a'; ctx.fillRect(X + 2, Y + 3, 12, 1);
      ctx.fillStyle = '#3a3e4a'; ctx.fillRect(X + 4, Y + 7, 8, 2);
      ctx.fillStyle = (this.t >> 4) % 2 ? '#ff5ad8' : '#3ae0ff'; ctx.fillRect(X + 12, Y + 4, 1, 1);
    } else if (o.type === 'generator') {   // the GIANT power core, crackling with lightning
      const X = o.x * TILE, Y = o.y * TILE, W = o.w * TILE, H = o.h * TILE, cx = X + W / 2, t = this.t;
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); };
      // cables running up into the ceiling
      for (let i = 0; i < 4; i++) { P(X + 8 + i * (W - 16) / 3 - 2, Y - 40, 4, 44, '#2a2a34'); P(X + 8 + i * (W - 16) / 3 - 1, Y - 40, 1, 44, '#4a4a5a'); }
      P(X - 1, Y + H - 13, W + 2, 14, OUTLINE); P(X, Y + H - 12, W, 12, '#4a4a5a'); P(X, Y + H - 12, W, 2, '#6a6a7a');   // base
      P(cx - 19, Y - 7, 38, H - 4, OUTLINE); P(cx - 18, Y - 6, 36, H - 6, '#1a2a3a');                                    // glass core
      const pulse = 0.6 + 0.4 * Math.sin(t / 8);
      const g = ctx.createRadialGradient(cx, Y + H / 2 - 8, 2, cx, Y + H / 2 - 8, 26);
      g.addColorStop(0, `rgba(200,255,255,${pulse})`); g.addColorStop(0.5, `rgba(80,200,255,${pulse * 0.6})`); g.addColorStop(1, 'rgba(40,120,255,0)');
      ctx.fillStyle = g; ctx.fillRect(cx - 18, Y - 6, 36, H - 6);
      P(cx - 4, Y + 2, 8, H - 22, '#e0ffff');                                                                             // bright centre rod
      // lightning bolts zapping around inside
      ctx.strokeStyle = '#fff8a0'; ctx.lineWidth = 1;
      for (let k = 0; k < 2; k++) {
        if ((t + k * 7) % 14 < 6) {
          ctx.beginPath(); let lx = cx + (k ? 10 : -10), ly = Y - 4; ctx.moveTo(lx, ly);
          for (let s = 0; s < 5; s++) { lx += Math.sin(t * 3 + s * 7 + k) * 6; ly += (H - 12) / 5; ctx.lineTo(lx, ly); }
          ctx.stroke();
        }
      }
      P(cx - 19, Y - 9, 38, 3, '#8a8a9a'); P(cx - 19, Y + H - 15, 38, 3, '#8a8a9a');                                      // metal rings
      P(X + 4, Y + H - 8, 4, 3, (t >> 4) % 2 ? '#ff3a3a' : '#5aff8a'); P(X + W - 8, Y + H - 8, 4, 3, (t >> 4) % 2 ? '#5aff8a' : '#ff3a3a');
    } else if (o.type === 'sofa') {   // a comfy sofa (o.color for the fabric)
      const X = o.x * TILE, Y = o.y * TILE, W = o.w * TILE, c = o.color || '#8a3ae8', d = o.dark || '#5a1aa8';
      ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(X + 2, Y + 15, W - 4, 2);
      ctx.fillStyle = OUTLINE; ctx.fillRect(X, Y - 7, W, 23);
      ctx.fillStyle = d; ctx.fillRect(X + 1, Y - 6, W - 2, 10);                 // back
      ctx.fillStyle = c; ctx.fillRect(X + 1, Y + 4, W - 2, 8);                  // seat
      ctx.fillStyle = d; ctx.fillRect(X + 1, Y - 2, 4, 14); ctx.fillRect(X + W - 5, Y - 2, 4, 14);   // arms
      ctx.fillStyle = c; ctx.fillRect(X + 6, Y - 4, W / 2 - 7, 7); ctx.fillRect(X + W / 2 + 1, Y - 4, W / 2 - 7, 7);   // cushions
      ctx.fillStyle = '#ffffff33'; ctx.fillRect(X + 6, Y + 5, W - 12, 1);
      ctx.fillStyle = '#3a2418'; ctx.fillRect(X + 2, Y + 12, 2, 4); ctx.fillRect(X + W - 4, Y + 12, 2, 4);   // legs
    } else if (o.type === 'tvconsole') {   // a TV on a little console table, showing something fun
      const X = o.x * TILE, Y = o.y * TILE, W = o.w * TILE, t = this.t;
      ctx.fillStyle = OUTLINE; ctx.fillRect(X + 1, Y + 2, W - 2, 14);
      ctx.fillStyle = '#5a3a22'; ctx.fillRect(X + 2, Y + 3, W - 4, 12);          // console table
      ctx.fillStyle = '#3a2418'; ctx.fillRect(X + 4, Y + 6, W / 2 - 6, 6); ctx.fillRect(X + W / 2 + 2, Y + 6, W / 2 - 6, 6);
      ctx.fillStyle = '#e8b02a'; ctx.fillRect(X + W / 2 - 4, Y + 8, 2, 2); ctx.fillRect(X + W / 2 + 2, Y + 8, 2, 2);
      ctx.fillStyle = OUTLINE; ctx.fillRect(X + 5, Y - 15, W - 10, 18);          // the TV
      ctx.fillStyle = '#3a3448'; ctx.fillRect(X + 6, Y - 14, W - 12, 16);
      const sx = X + 8, sy = Y - 12, sw = W - 16, sh = 11, show = o.show || 'stars';
      ctx.fillStyle = '#0a1a2a'; ctx.fillRect(sx, sy, sw, sh);
      if (show === 'stars') { for (let i = 0; i < 6; i++) { ctx.fillStyle = (t / 10 + i) % 3 < 1.5 ? '#ffe14d' : '#5aff8a'; ctx.fillRect(sx + (i * 5 + t / 4) % sw, sy + (i * 3) % sh, 1, 1); } }
      if (show === 'annet') { ctx.fillStyle = '#c58bff'; ctx.fillRect(sx, sy, sw, sh); ctx.fillStyle = '#2a0f4a'; ctx.fillRect(sx + sw / 2 - 4, sy + 3, 2, 2); ctx.fillRect(sx + sw / 2 + 2, sy + 3, 2, 2); ctx.fillRect(sx + sw / 2 - 3, sy + 7, 6, 1); }
      if (show === 'game') { ctx.fillStyle = '#1a1a2a'; ctx.fillRect(sx, sy, sw, sh); ctx.fillStyle = '#ff3a5a'; ctx.fillRect(sx + 4 + Math.round(Math.sin(t / 15) * 4), sy + 5, 3, 3); ctx.fillStyle = '#fff'; for (let i = 0; i < 3; i++) ctx.fillRect(sx + ((i * 7 + t / 3) % sw), sy + 2 + i * 3, 2, 1); }
      ctx.fillStyle = '#c0c0d0'; ctx.fillRect(X + W / 2 - 4, Y - 19, 1, 4); ctx.fillRect(X + W / 2 + 3, Y - 19, 1, 4);   // antennas
    } else if (o.type === 'heropedestal') {   // a golden statue of a hero, with a star above it
      const X = o.px, Y = o.py;
      ctx.fillStyle = OUTLINE; ctx.fillRect(X - 10, Y - 5, 20, 7);
      ctx.fillStyle = '#c8a030'; ctx.fillRect(X - 9, Y - 4, 18, 5); ctx.fillStyle = '#ffe07a'; ctx.fillRect(X - 9, Y - 4, 18, 1);
      Sprites.drawHero(ctx, o.hero, X, Y - 5, 'down', 0);
      ctx.fillStyle = `rgba(255,220,90,${0.25 + 0.1 * Math.sin(this.t / 10)})`; ctx.fillRect(X - 10, Y - 40, 20, 36);   // golden glow
      const sy = Y - 46 + Math.round(Math.sin(this.t / 12) * 2);
      ctx.fillStyle = '#ffe14d'; ctx.fillRect(X - 1, sy - 3, 2, 8); ctx.fillRect(X - 4, sy, 8, 2); ctx.fillRect(X - 2, sy - 1, 4, 4);
    } else if (o.type === 'keypad') {   // a little keypad on the wall
      const X = o.x * TILE, Y = o.y * TILE;
      ctx.fillStyle = '#1a1a24'; ctx.fillRect(X + 3, Y + 1, 10, 13);
      ctx.fillStyle = '#4a4a5a'; ctx.fillRect(X + 4, Y + 2, 8, 11);
      ctx.fillStyle = '#5aff8a'; ctx.fillRect(X + 5, Y + 3, 6, 2);
      ctx.fillStyle = '#aaa'; for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) ctx.fillRect(X + 5 + i * 2, Y + 7 + j * 3, 1, 1);
      ctx.fillStyle = Math.floor(this.t / 30) % 2 ? '#ff5a5a' : '#8a2a2a'; ctx.fillRect(X + 7, Y + 12, 2, 1);
    } else if (o.type === 'smallcastle') {   // a little castle in the mist
      const X = o.x * TILE, Y = o.y * TILE, W = o.w * TILE, H = o.h * TILE;
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(X + x, Y + y, w, h); };
      P(0, -6, W, H + 6, '#1a2440'); P(1, -5, W - 2, H + 4, '#5a6a9a');                       // main wall
      for (let i = 0; i < W; i += 8) P(i + 1, -10, 5, 5, '#5a6a9a');                           // battlements
      for (let j = 0; j < H; j += 6) for (let i = (j / 6) % 2 ? 4 : 0; i < W - 2; i += 10) P(i + 2, j - 2, 8, 1, '#4a5a88');
      [[-6, -34], [W - 10, -34]].forEach(([tx, ty]) => {                                    // two towers with pointy roofs
        P(tx, ty + 10, 16, H + 30 - 10, '#1a2440'); P(tx + 1, ty + 11, 14, H + 18, '#6a7aaa');
        for (let k = 0; k < 8; k++) P(tx + 8 - k, ty + 3 + k, k * 2 + 1, 1, k % 2 ? '#3a7ab0' : '#4a8ac8');
        P(tx + 6, ty + 18, 4, 6, '#ffe07a');                                                 // glowing window
        P(tx + 8, ty - 4, 1, 7, '#ddd'); P(tx + 9, ty - 4, 5, 3, Math.floor(this.t / 20) % 2 ? '#3ae0d8' : '#2ac0b8');   // flag
      });
      P(W / 2 - 9, H - 22, 18, 22, '#1a1020'); P(W / 2 - 8, H - 21, 16, 21, '#4a2a18');        // big door
      P(W / 2 - 8, H - 24, 16, 3, '#1a1020'); P(W / 2, H - 21, 1, 21, '#2a1810'); P(W / 2 + 4, H - 11, 2, 2, '#e8b02a');
      P(W / 2 - 3, -2, 6, 6, '#ffe07a');                                                    // round window
    } else if (o.type === 'sign') {
      Sprites.drawOther(ctx, 'sign', o.px, o.py);
    } else {
      ctx.fillRect(o.px - 7, o.py - 1, 14, 2);
      Sprites.drawOther(ctx, o.sprite, o.px, o.py, o.sprite === 'mics' ? Math.floor(this.t / 45) % 3 : f, 0, o.scale || 1);
    }
  }

  drawDarkness(ctx, cx, cy) {
    const d = this.map.darkness || 0;
    if (!d) return;
    const dc = this.darkCanvas.getContext('2d');
    dc.globalCompositeOperation = 'source-over';
    dc.clearRect(0, 0, VIEW_W, VIEW_H);
    dc.fillStyle = this.game.flags.villain ? `rgba(30,0,8,${Math.min(0.85, d + 0.1)})` : `rgba(6,2,18,${d})`;
    dc.fillRect(0, 0, VIEW_W, VIEW_H);
    dc.globalCompositeOperation = 'destination-out';
    const holes = this.lights.concat([{ x: this.x, y: this.y - 12, r: 64 }]);
    for (const l of holes) {
      const sx = l.x - cx, sy = l.y - cy;
      if (sx < -100 || sx > VIEW_W + 100 || sy < -100 || sy > VIEW_H + 100) continue;
      const r = l.r * (l.flicker ? 0.95 + Math.sin(this.t / 6 + l.x) * 0.05 : 1);
      const g = dc.createRadialGradient(sx, sy, 0, sx, sy, r);
      g.addColorStop(0, 'rgba(0,0,0,0.9)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      dc.fillStyle = g;
      dc.fillRect(sx - r, sy - r, r * 2, r * 2);
    }
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(this.darkCanvas, 0, 0, SCREEN_W, SCREEN_H);
    ctx.imageSmoothingEnabled = false;
  }
}

// Things you see when you press Z next to certain tiles.
const DEFAULT_TILE_TEXT = {
  'm': ['A glowing mushroom. It hums very quietly.'],
  '~': ['The water is cold and perfectly clear.'],
  'o': ['Just a rock. It looks like it is thinking about something.'],
  'W': ['Warm light spills out of the window. It smells like soup in there.'],
  'D': ['The door is locked.'],
  'L': ['A lantern. A tiny moth is having the best day of its life.'],
  '#': null,
};

// Little paintings for the secret gallery.
function drawPainting(ctx, art, X, Y) {
  const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(X + x, Y + y, w, h); };
  P(0, 1, 16, 14, '#8a6a20'); P(1, 2, 14, 12, '#e8c050');      // gold frame
  P(2, 3, 12, 10, '#000');
  if (art === 'mountain') {
    P(2, 3, 12, 6, '#e07a5a'); P(2, 3, 12, 2, '#6a3a8a');
    for (let i = 0; i < 6; i++) P(8 - i, 6 + i, i * 2 + 1, 1, '#2a1548');
    P(7, 6, 3, 1, '#fff');
  } else if (art === 'partners') {
    P(2, 3, 12, 10, '#3a2a4a');
    P(3, 5, 4, 4, '#c58bff'); P(4, 6, 1, 1, '#000'); P(6, 6, 1, 1, '#000'); P(3, 9, 4, 4, '#d8283a');
    P(9, 4, 4, 1, '#25222e'); P(9, 5, 4, 3, '#f4f2ee'); P(10, 6, 1, 1, '#000'); P(9, 8, 4, 5, '#1e1e26');
    P(7, 10, 2, 1, '#f2c7a5');
  } else if (art === 'jester') {
    P(2, 3, 6, 10, '#7a2fd0'); P(8, 3, 6, 10, '#3a3048');
    P(5, 5, 6, 6, '#f7f3ff'); P(6, 7, 1, 1, '#000'); P(9, 7, 1, 1, '#000'); P(6, 9, 4, 1, '#000');
  } else if (art === 'shadow') {
    P(2, 3, 12, 10, '#0a0612'); P(6, 7, 1, 1, '#fff'); P(9, 7, 1, 1, '#fff');
  } else if (art === 'wedding') {   // Wingding Jester and Coralie
    P(2, 3, 12, 10, '#ffe8f0');
    P(3, 6, 4, 4, '#f7f3ff'); P(3, 4, 2, 2, '#7a2fd0'); P(5, 4, 2, 2, '#3a3048'); P(4, 8, 2, 1, '#000'); P(3, 10, 4, 3, '#7a2fd0');
    P(9, 6, 4, 4, '#3ac8c0'); P(10, 7, 1, 1, '#000'); P(12, 7, 1, 1, '#000'); P(9, 4, 5, 2, '#ffffff'); P(9, 10, 4, 3, '#ffffff');
    P(7, 5, 2, 2, '#ff5a7a');   // a heart
  } else if (art === 'covered') {
    P(2, 3, 12, 10, '#8a8a9a'); P(4, 3, 1, 10, '#6a6a7a'); P(8, 3, 1, 10, '#6a6a7a'); P(11, 3, 1, 10, '#6a6a7a');
  }
}

function F_TREE(f) { return f.treePainted ? 'painted' : f.eggInTree ? 'egg' : 'bare'; }

// The tree in the secret painted room.
function drawTree(ctx, x, y, look, t) {
  const P = (dx, dy, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x + dx), Math.round(y + dy), w, h); };
  P(-4, -26, 8, 26, OUTLINE); P(-3, -26, 6, 25, look === 'painted' ? '#8a5a2a' : '#8a8a8a');
  P(-10, 0 - 2, 20, 2, 'rgba(0,0,0,0.2)');
  if (look === 'painted') {
    const cols = ['#3aa04a', '#5ac85a', '#2a8a3a'];
    for (let i = 0; i < 14; i++) {
      const a = i * 0.9, r = 6 + (i % 4) * 4;
      P(Math.cos(a) * r - 7, -40 + Math.sin(a) * r * 0.7 - 6, 14, 12, cols[i % 3]);
    }
    const fruit = ['#ff4a5a', '#ffd23f', '#5ab8ff', '#c58bff'];
    for (let i = 0; i < 8; i++) P(Math.cos(i * 2.1) * 14 - 2, -42 + Math.sin(i * 1.7) * 10, 4, 4, fruit[i % 4]);
  } else {
    // bare grey branches
    const B = (dx, dy, w, h) => P(dx, dy, w, h, '#6a6a6a');
    B(-14, -36, 12, 2); B(2, -40, 14, 2); B(-2, -48, 2, 22); B(-12, -44, 2, 8); B(12, -46, 2, 8); B(-6, -52, 10, 2);
    if (look === 'egg') {
      P(-3, -56, 7, 8, OUTLINE); P(-2, -55, 5, 7, '#fffbe8');
      if (Math.floor(t / 40) % 5 === 0) P(-1, -54, 1, 2, '#e8d8a8');   // did it wobble?
    }
  }
}

// Dark copies of the heroes (the Royal Replacements).
const _mirrorCache = {};
function mirrorSprite(key) {
  if (_mirrorCache[key]) return _mirrorCache[key];
  const c = makeCanvas(20, 30), x = c.getContext('2d');
  x.drawImage(Sprites.hero(key, 'down', 0), 0, 0);
  x.globalCompositeOperation = 'source-atop';
  x.fillStyle = 'rgba(30,0,40,0.62)';
  x.fillRect(0, 0, 20, 30);
  x.globalCompositeOperation = 'source-over';
  x.fillStyle = '#ff2a4a';   // glowing red eyes
  if (key === 'annet') { x.fillRect(7, 10, 2, 2); x.fillRect(11, 10, 2, 2); }
  else { x.fillRect(7, 11, 2, 1); x.fillRect(11, 11, 2, 1); }
  _mirrorCache[key] = c;
  return c;
}
