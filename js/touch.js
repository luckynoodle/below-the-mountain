// ============================================================
//  TOUCH CONTROLS: buttons on the screen for phones and iPads.
//  They only show up on touch screens. A keyboard still works too.
// ============================================================
const Touch = (() => {
  const isTouch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;

  function press(k) {
    Sound.unlock();
    if (!Input.down[k]) Input.pressed[k] = true;
    Input.down[k] = true;
  }
  function release(k) { Input.down[k] = false; }

  function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; }

  // ---- the D-PAD: one round pad. Slide your thumb around it (diagonals work too!) ----
  function makePad() {
    const pad = el('div', 'tc-dpad');
    pad.innerHTML = '<span class="up">▲</span><span class="down">▼</span><span class="left">◀</span><span class="right">▶</span><i></i>';
    let id = null;
    const dirs = ['up', 'down', 'left', 'right'];
    const set = (on) => {
      for (const d of dirs) {
        if (on.includes(d)) press(d); else release(d);
        pad.querySelector('.' + d).classList.toggle('on', on.includes(d));
      }
    };
    const move = e => {
      const r = pad.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      const dead = r.width * 0.14;
      if (Math.hypot(dx, dy) < dead) return set([]);
      const a = Math.atan2(dy, dx) * 180 / Math.PI;   // -180..180, 0 = right, 90 = down
      const on = [];
      if (a > -67.5 && a < 67.5) on.push('right');
      if (a > 112.5 || a < -112.5) on.push('left');
      if (a > 22.5 && a < 157.5) on.push('down');
      if (a < -22.5 && a > -157.5) on.push('up');
      set(on);
    };
    pad.addEventListener('pointerdown', e => { e.preventDefault(); id = e.pointerId; pad.setPointerCapture(id); move(e); });
    pad.addEventListener('pointermove', e => { if (e.pointerId === id) { e.preventDefault(); move(e); } });
    const end = e => { if (e.pointerId === id) { id = null; set([]); } };
    pad.addEventListener('pointerup', end);
    pad.addEventListener('pointercancel', end);
    return pad;
  }

  // ---- a round button: Z (talk/OK), X (back, hold to run), C (menu) ----
  function makeButton(label, sub, key, cls, extra) {
    const b = el('div', 'tc-btn ' + cls, `<b>${label}</b><small>${sub}</small>`);
    const down = e => { e.preventDefault(); b.setPointerCapture(e.pointerId); b.classList.add('on'); press(key); if (extra) extra(); };
    const up = () => { b.classList.remove('on'); release(key); };
    b.addEventListener('pointerdown', down);
    b.addEventListener('pointerup', up);
    b.addEventListener('pointercancel', up);
    return b;
  }

  // ---- the SECRET CODE keypad needs letters, so we open the phone's own keyboard ----
  function makeCodeBar() {
    const bar = el('div', 'tc-codebar');
    const input = el('input');
    input.type = 'text'; input.autocapitalize = 'off'; input.autocomplete = 'off'; input.spellcheck = false;
    input.setAttribute('autocorrect', 'off'); input.className = 'tc-hidden';
    input.addEventListener('keydown', e => {
      e.stopPropagation();   // don't let the game see it twice
      if (e.key === 'Enter') { e.preventDefault(); Input.typed.push('Enter'); }
      else if (e.key === 'Backspace' && !input.value) { e.preventDefault(); Input.typed.push('Backspace'); }
    });
    input.addEventListener('input', () => {
      for (const ch of input.value) Input.typed.push(ch);
      input.value = '';
    });
    const kb = el('button', '', '⌨ TYPE');
    kb.addEventListener('click', () => { input.focus(); });
    const del = el('button', '', '⌫');
    del.addEventListener('click', () => Input.typed.push('Backspace'));
    const ok = el('button', 'ok', 'ENTER');
    ok.addEventListener('click', () => { Input.typed.push('Enter'); input.blur(); });
    const quit = el('button', '', 'LEAVE');
    quit.addEventListener('click', () => { Input.typed.push('Escape'); input.blur(); });
    bar.append(input, kb, del, ok, quit);
    return { bar, input };
  }

  function init() {
    if (!isTouch) return;
    document.body.classList.add('touch');
    const ui = el('div', 'tc');
    const left = el('div', 'tc-left'), right = el('div', 'tc-right');
    left.append(makePad());
    right.append(
      makeButton('C', 'menu', 'menu', 'c'),
      makeButton('X', 'back · run', 'cancel', 'x', () => Input.typed.push('Escape')),
      makeButton('Z', 'talk · OK', 'confirm', 'z'),
    );
    ui.append(left, right);
    document.body.append(ui);

    const code = makeCodeBar();
    document.body.append(code.bar);
    // show the code bar only while a secret code keypad is open
    let wasOpen = false;
    setInterval(() => {
      const open = !!(window.Game && Game.scene && Game.scene.codeEntry);
      if (open !== wasOpen) { code.bar.classList.toggle('show', open); if (!open) code.input.blur(); wasOpen = open; }
    }, 150);

    // no zooming, scrolling or text-selecting while playing
    document.addEventListener('touchmove', e => { if (!e.target.closest('input')) e.preventDefault(); }, { passive: false });
    document.addEventListener('gesturestart', e => e.preventDefault());
    document.addEventListener('dblclick', e => e.preventDefault());
    document.getElementById('game').addEventListener('pointerdown', () => Sound.unlock());
  }

  return { init, isTouch };
})();

window.addEventListener('load', () => Touch.init());
