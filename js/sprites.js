// ============================================================
//  SPRITES: every character is drawn with tiny squares of colour.
//  Each hero is 16 pixels wide and 24 tall, then shown 2x bigger.
// ============================================================
const OUTLINE = '#140c1c';

const Sprites = (() => {
  const cache = {};

  // Draws rectangles [x, y, w, h, colour] with one shared dark outline.
  function shape(ctx, rects) {
    ctx.fillStyle = OUTLINE;
    for (const r of rects) ctx.fillRect(r[0] - 1, r[1] - 1, r[2] + 2, r[3] + 2);
    for (const r of rects) { ctx.fillStyle = r[4]; ctx.fillRect(r[0], r[1], r[2], r[3]); }
  }

  // ---------- Heroes ----------
  // Sprite canvas is 20x30. The body's top-left corner is at (2, 5).
  const OX = 2, OY = 5;

  function body(c, dir, frame, cols) {
    // c = { skin, top, arm, legs, shoes, puppet }
    // WALK CYCLE (frames 0-3): 0 = standing, 1 = left foot forward, 2 = passing, 3 = right foot forward.
    // A PUPPET (Le Spam) walks with stiff, jerky, kicked-out legs instead.
    const R = (x, y, w, h, col) => [OX + x, OY + y, w, h, col];
    const rects = [];
    const step = frame === 1 ? 1 : frame === 3 ? -1 : 0;
    const pup = c.puppet;
    if (dir === 'side') {
      const st = step * (pup ? 3 : 2);                         // stride length
      const lift = pup ? (step ? 2 : 0) : 0;                    // puppets lift their whole leg up
      rects.push(R(6 + st, 19 - (step > 0 ? lift : 0), 2, 4, c.legs), R(8 - st, 19 - (step < 0 ? lift : 0), 2, 4, c.legs));
      rects.push(R(6 + st, 23 - (step > 0 ? lift : 0), 3, 1, c.shoes), R(8 - st, 23 - (step < 0 ? lift : 0), 3, 1, c.shoes));
      if (frame === 2 && !pup) rects.push(R(7, 22, 2, 1, c.legs));   // knees passing each other
      rects.push(R(5, 12, 6, 7, c.top));
    } else {
      const l = step === 1 ? (pup ? 3 : 2) : 0, r = step === -1 ? (pup ? 3 : 2) : 0;
      const lx = pup && l ? -1 : 0, rx = pup && r ? 1 : 0;      // puppet legs kick OUT to the side
      rects.push(R(5 + lx, 19, 2, 4 - l, c.legs), R(9 + rx, 19, 2, 4 - r, c.legs));
      rects.push(R(5 + lx * 2, 23 - l, 2, 1, c.shoes), R(9 + rx * 2, 23 - r, 2, 1, c.shoes));
      rects.push(R(4, 12, 8, 7, c.top));
      // arms swing opposite to the legs (a puppet's arms jerk UP instead)
      const al = pup ? (r ? -3 : 0) : (r ? 1 : l ? -1 : 0), ar = pup ? (l ? -3 : 0) : (l ? 1 : r ? -1 : 0);
      rects.push(R(3, 12 + Math.min(0, al), 1, 6 + Math.max(0, al) - Math.max(0, -al) + Math.max(0, -al), c.arm), R(12, 12 + Math.min(0, ar), 1, 6 + Math.max(0, ar), c.arm));
      rects.push(R(3, 18 + al, 1, 1, c.skin), R(12, 18 + ar, 1, 1, c.skin));
    }
    rects.push(R(4, 4, 8, 8, c.skin));
    if (dir === 'side') {
      const sw = pup ? step * 3 : step * 2;
      const ay = pup && step ? -2 : 0;
      rects.push(R(7 + sw, 13 + ay, 2, 5, c.arm), R(7 + sw, 18 + ay, 2, 1, c.skin));
    }
    return { rects, R };
  }

  const heroLooks = {
    kaard(ctx, dir, frame) {   // Wingding Kaard uses his own tall sprite (see 'others' below)
      ctx.translate(-2, 3); others.kaard(ctx, frame % 2);
    },
    annet(ctx, dir, frame) {
      const k = HEROES.annet.colors;
      const { rects, R } = body({ skin: k.skin, top: k.suit, arm: k.suitShade, legs: k.pants, shoes: k.shoes }, dir, frame);
      // antennas, then the TV head
      if (dir === 'side') rects.push(R(6, -2, 1, 5, k.antenna), R(5, -3, 2, 1, k.antenna));
      else rects.push(R(5, -1, 1, 4, k.antenna), R(10, -1, 1, 4, k.antenna), R(4, -2, 1, 1, k.antenna), R(11, -2, 1, 1, k.antenna));
      if (dir === 'side') rects.push(R(3, 2, 10, 10, k.tv));
      else rects.push(R(2, 2, 12, 10, k.tv));
      if (dir === 'down') rects.push(R(13, 14, 2, 2, '#3a3a48'), R(13, 16, 1, 3, '#9aa0a6'));   // microphone
      if (dir === 'side') rects.push(R(11, 13, 2, 2, '#3a3a48'));
      shape(ctx, rects);
      const P = (x, y, w, h, col) => { ctx.fillStyle = col; ctx.fillRect(OX + x, OY + y, w, h); };
      if (dir === 'down') {
        P(2, 10, 12, 2, k.tvShade);
        P(3, 3, 10, 7, k.screen);                          // the screen
        P(4, 4, 1, 1, '#f3e4ff');                          // screen shine
        P(5, 5, 2, 2, k.screenFace); P(9, 5, 2, 2, k.screenFace);   // eyes
        P(6, 8, 4, 1, k.screenFace); P(5, 7, 1, 1, k.screenFace); P(10, 7, 1, 1, k.screenFace); // smile
        P(12, 10, 1, 1, '#ff4f5a'); P(10, 10, 1, 1, '#5aff8a');      // knobs
        P(6, 12, 4, 1, '#fff'); P(7, 13, 2, 3, '#1a1a22');           // shirt and black tie
        P(5, 15, 1, 1, '#ffe14d');                                    // gold star pin
        if (HEROES.annet.form === 'star') {   // the TRUE STAR shines on the screen, and a gold crown-star on top
          P(5, 5, 2, 2, '#ffe14d'); P(9, 5, 2, 2, '#ffe14d');
          P(7, 0, 2, 1, '#ffe14d'); P(6, 1, 4, 1, '#ffe14d'); P(7, 2, 2, 1, '#ffe14d');
          P(2, 2, 12, 1, '#ffd23f'); P(4, 14, 1, 3, '#ffd23f'); P(11, 14, 1, 3, '#ffd23f');   // gold trim
        }
      }
      if (dir === 'side') {
        P(3, 10, 10, 2, k.tvShade);
        P(10, 3, 3, 7, k.screen); P(11, 5, 1, 2, k.screenFace);
        P(4, 4, 5, 1, k.tvShade); P(4, 6, 5, 1, k.tvShade);          // side vents
      }
      if (dir === 'up') {
        P(2, 10, 12, 2, k.tvShade);
        P(4, 4, 8, 1, k.tvShade); P(4, 6, 8, 1, k.tvShade); P(4, 8, 8, 1, k.tvShade);   // back vents
      }
    },

    lespam(ctx, dir, frame) {
      const wired = HEROES.lespam.form === 'wired';
      const grand = HEROES.lespam.form === 'grand' || wired;
      const k = grand ? HEROES.lespam.grand.colors : HEROES.lespam.colors;
      if (grand) {   // blue and green WINGS behind him
        const W = (x, y, w, h, c) => [OX + x, OY + y, w, h, c];
        const flap = frame % 2;
        const wings = dir === 'side'
          ? [W(0, 9 - flap, 4, 3, k.wingTop), W(-1, 12 - flap, 4, 3, k.wingTop), W(0, 15, 3, 3, k.wingBottom)]
          : [W(-2, 8 - flap, 4, 3, k.wingTop), W(-2, 11 - flap, 3, 4, k.wingBottom), W(-1, 15, 2, 3, k.wingBottom),
             W(14, 8 - flap, 4, 3, k.wingTop), W(15, 11 - flap, 3, 4, k.wingBottom), W(15, 15, 2, 3, k.wingBottom)];
        shape(ctx, wings);
        ctx.fillStyle = '#c8f0ff';
        if (dir !== 'side') { ctx.fillRect(OX - 1, OY + 9 - flap, 2, 1); ctx.fillRect(OX + 15, OY + 9 - flap, 2, 1); }
      }
      // white puppet legs, black shorts drawn over the top
      const { rects, R } = body({ skin: k.skin, top: k.suit, arm: k.suitShade, legs: k.skin, shoes: k.shoes, puppet: true }, dir, frame);
      if (dir === 'side') rects.push(R(5, 18, 6, 2, k.shorts));
      else rects.push(R(4, 18, 8, 2, k.shorts));
      // top hat
      rects.push(R(2, 3, 12, 1, k.hat), R(4, -2, 8, 5, k.hat), R(4, 1, 8, 1, k.hatBand));
      if (dir !== 'up') rects.push(R(dir === 'side' ? 3 : 12, 1, 2, 3, '#ffffff'));   // price tag
      // puppet strings going up (not in his GRAND form - he cut them!)
      ctx.fillStyle = k.strings;
      if (grand) { /* free! */ }
      else if (dir !== 'side') { ctx.fillRect(OX + 3, 0, 1, OY + 12); ctx.fillRect(OX + 12, 0, 1, OY + 12); }
      else ctx.fillRect(OX + 8, 0, 1, OY + 13);
      shape(ctx, rects);
      const P = (x, y, w, h, col) => { ctx.fillStyle = col; ctx.fillRect(OX + x, OY + y, w, h); };
      if (dir === 'down') {
        P(5, 6, 2, 2, OUTLINE);                                               // left eye
        P(8, 5, 4, 4, k.monocle); P(9, 6, 2, 2, k.skin); P(9, 6, 1, 1, OUTLINE); // monocle eye
        P(11, 9, 1, 3, k.monocle);                                            // monocle chain
        P(5, 9, 6, 1, OUTLINE); P(6, 10, 4, 1, '#fff');                       // big grin
        P(5, 10, 1, 2, k.joints); P(10, 10, 1, 2, k.joints);                  // puppet jaw lines
        P(6, 12, 1, 2, k.tie); P(9, 12, 1, 2, k.tie); P(7, 12, 2, 1, k.tie);  // bow tie
        P(7, 14, 2, 4, '#fff'); P(7, 15, 2, 1, OUTLINE);                      // shirt front
        P(5, 21, 1, 1, k.joints); P(10, 21, 1, 1, k.joints);                  // knee joints
        P(12, 2, 1, 1, '#e0283a');                                            // tag dot
      }
      if (dir === 'side') {
        P(9, 5, 3, 3, k.monocle); P(10, 6, 1, 1, OUTLINE);
        P(9, 9, 3, 1, OUTLINE); P(9, 10, 1, 2, k.joints);
        P(10, 12, 1, 2, k.tie);
        P(4, 2, 1, 1, '#e0283a');
      }
      if (dir === 'up') {
        P(5, 21, 1, 1, k.joints); P(10, 21, 1, 1, k.joints);
      }
      if (wired) {   // WIRES: thick black cables plugged into his back and hat, trailing off above him
        ctx.fillStyle = '#1a1a22';
        const cab = dir === 'side' ? [[2, 4], [1, 12]] : [[3, 4], [12, 4], [1, 12], [14, 12]];
        for (const [x, y] of cab) {
          ctx.fillRect(OX + x, 0, 1, OY + y);
          ctx.fillRect(OX + x - (x < 8 ? 1 : 0), OY + y - 1, 2, 2);   // the plug
        }
        ctx.fillStyle = '#3a3a48'; ctx.fillRect(OX + 6, OY - 4, 4, 2); ctx.fillRect(OX + 7, 0, 2, OY - 4);   // a big cable in the top of his hat
        ctx.fillStyle = frame % 2 ? '#ffe14d' : '#ff5ab4';                                                    // little sparks
        ctx.fillRect(OX + (dir === 'side' ? 3 : 4), OY + 3 - frame, 1, 1); ctx.fillRect(OX + (dir === 'side' ? 2 : 13), OY + 11 + frame, 1, 1);
        if (dir === 'down') { P(8, 5, 4, 4, '#ff3a5a'); P(9, 6, 2, 2, '#ffd0d8'); }                          // the monocle glows RED now...
      }
    },

    jester(ctx, dir, frame) {
      const k = HEROES.jester.colors;
      if (HEROES.jester.form === 'styled') return jesterStyled(ctx, dir, frame, k);
      const { rects, R } = body({ skin: k.face, top: k.left, arm: k.right, legs: k.pants, shoes: k.shoes }, dir, frame);
      // two-pointed jester hat with bells
      rects.push(R(3, 1, 5, 4, k.left), R(1, -1, 3, 3, k.left), R(8, 1, 5, 4, k.right), R(12, -1, 3, 3, k.right));
      rects.push(R(-1, -3, 2, 2, k.bells), R(15, -3, 2, 2, k.bells));
      rects.push(R(3, 11, 10, 2, '#ffffff'));          // ruffle collar
      shape(ctx, rects);
      const P = (x, y, w, h, col) => { ctx.fillStyle = col; ctx.fillRect(OX + x, OY + y, w, h); };
      if (dir !== 'side') { P(8, 13, 4, 6, k.right); P(12, 12, 1, 6, k.left); }   // split outfit
      else { P(8, 13, 3, 6, k.right); }
      if (dir === 'down') {
        P(6, 6, 1, 3, k.eyes); P(5, 7, 3, 1, k.eyes);    // + shaped eye
        P(9, 6, 1, 1, k.eyes); P(8, 7, 3, 1, k.eyes); P(9, 8, 1, 1, k.eyes);  // diamond eye
        P(5, 9, 6, 1, k.eyes); P(5, 8, 1, 1, k.eyes); P(10, 8, 1, 1, k.eyes); // grin
        P(7, 15, 2, 2, k.buttons);                        // diamond button
      }
      if (dir === 'side') {
        P(10, 6, 1, 3, k.eyes); P(9, 7, 3, 1, k.eyes);
        P(9, 9, 3, 1, k.eyes); P(11, 8, 1, 1, k.eyes);
      }
    },
  };

  // WINGDING JESTER after riding the JESTER'S CAROUSEL: more detailed and styled!
  function jesterStyled(ctx, dir, frame, k) {
    const G = k.gold || '#ffd23f';
    const { rects, R } = body({ skin: k.face, top: k.left, arm: k.right, legs: k.pants, shoes: k.shoes }, dir, frame);
    // a little cape flowing behind (drawn first, so it is at the back)
    const capeWave = frame % 2;
    if (dir !== 'up') rects.unshift(R(3, 12, 10, 9 + capeWave, k.right));
    else rects.push(R(3, 12, 10, 10 + capeWave, k.right));
    // THREE-pointed hat with gold bells
    if (dir === 'side') {
      rects.push(R(3, 1, 9, 4, k.left), R(10, -1, 4, 3, k.right), R(2, -2, 3, 4, k.left), R(6, -4, 3, 5, k.right));
      rects.push(R(14, -3, 2, 2, G), R(1, -4, 2, 2, G), R(6, -6, 2, 2, G));
    } else {
      rects.push(R(3, 1, 5, 4, k.left), R(1, -1, 3, 3, k.left), R(8, 1, 5, 4, k.right), R(12, -1, 3, 3, k.right), R(6, -3, 4, 5, k.left));
      rects.push(R(-1, -3, 2, 2, G), R(15, -3, 2, 2, G), R(7, -5, 2, 2, G));
    }
    rects.push(R(2, 11, 12, 2, '#ffffff'));            // big ruffle collar
    shape(ctx, rects);
    const P = (x, y, w, h, col) => { ctx.fillStyle = col; ctx.fillRect(OX + x, OY + y, w, h); };
    // gold trim on the hat and collar
    if (dir !== 'side') { P(3, 4, 10, 1, G); P(7, -1, 2, 1, G); } else P(3, 4, 9, 1, G);
    P(2, 12, 12, 1, G);
    if (dir !== 'up') { P(3, 11, 1, 1, k.left); P(6, 11, 1, 1, k.left); P(9, 11, 1, 1, k.left); P(12, 11, 1, 1, k.left); }   // collar points
    if (dir !== 'side') {
      // harlequin diamonds on the outfit
      P(8, 13, 4, 6, k.right);
      for (const [x, y, c] of [[5, 14, k.right], [6, 16, k.right], [9, 14, k.left], [10, 16, k.left], [5, 18, k.right], [10, 18, k.left]]) P(x, y, 1, 1, c);
      P(4, 18, 8, 1, G);                                  // gold belt
      P(5, 23, 1, 1, G); P(10, 23, 1, 1, G);              // bells on the shoes
    } else { P(8, 13, 3, 6, k.right); P(5, 14, 1, 1, k.right); P(6, 16, 1, 1, k.right); }
    if (dir === 'down') {
      P(6, 6, 1, 3, k.eyes); P(5, 7, 3, 1, k.eyes);            // + shaped eye
      P(9, 6, 1, 1, k.glow); P(8, 7, 3, 1, k.glow); P(9, 8, 1, 1, k.glow);   // GLOWING diamond eye
      P(5, 9, 6, 1, k.eyes); P(5, 8, 1, 1, k.eyes); P(10, 8, 1, 1, k.eyes);  // grin
      P(6, 10, 1, 1, k.left); P(9, 10, 1, 1, k.left);           // painted tear-drops
      P(7, 15, 2, 2, G); P(7, 18, 2, 1, G);                      // gold diamond buttons
    }
    if (dir === 'side') {
      P(10, 6, 1, 3, k.eyes); P(9, 7, 3, 1, k.eyes);
      P(9, 9, 3, 1, k.eyes); P(11, 8, 1, 1, k.eyes); P(4, 5, 8, 1, G);
    }
    if (dir === 'up') { P(5, 14, 6, 1, k.left); P(7, 16, 2, 2, G); }   // a purple diamond on the cape
  }

  // ---------- SPAM EMAIL NEW 2.0: a big, extra-detailed sprite (drawn at double detail) ----------
  function spamHD(dir, frame) {
    const id = `spamHD:${dir}:${frame}`;
    if (cache[id]) return cache[id];
    const c = makeCanvas(60, 90), ctx = c.getContext('2d');
    const k = HEROES.lespam.grand.colors;
    const PK = '#ff5ab4', PKd = '#d83a94', PU = '#5a1a8a', PUl = '#8a3ad8', W = '#f4f2ee', Wd = '#cfc8d8', CY = '#3ae8e8', GO = '#ffd23f', CAB = '#16161e', CABl = '#3a3a4a', RED = '#ff3a5a';
    const R = (x, y, w, h, col) => { ctx.fillStyle = col; ctx.fillRect(x, y, w, h); };
    const shapeO = list => { list.forEach(([x, y, w, h]) => R(x - 1, y - 1, w + 2, h + 2, OUTLINE)); list.forEach(([x, y, w, h, col]) => R(x, y, w, h, col)); };
    if (dir === 'battle') {   // BATTLE POSE: side-on face, long nose, a BLASTER on his hand, 8-frame animation
      const f = frame % 8, bob = [0, 0, 1, 1, 2, 1, 1, 0][f], fl = [0, 1, 2, 3, 3, 2, 1, 0][f];
      const fire = f === 6, recoil = f === 6 ? 2 : f === 7 ? 1 : 0, glow = [0.4, 0.5, 0.6, 0.75, 0.9, 1, 1, 0.5][f];
      const B = y => y + bob;
      // cables from above, swaying, plugged into his back and head
      for (const [x, y, sw] of [[18, 40, 1], [22, 30, -1], [14, 52, 1]]) {
        const s = Math.round(Math.sin((f + x) / 8 * Math.PI * 2) * sw);
        R(x + s, 0, 2, B(y), CAB); R(x + s, 0, 1, B(y), CABl);
        shapeO([[x - 1, B(y) - 2, 4, 4, CABl]]); R(x, B(y) - 1, 2, 2, GO);
      }
      // big wings behind him, flapping
      shapeO([[2, B(24) - fl, 18, 9, k.wingTop], [0, B(32) - fl, 20, 10, k.wingTop], [3, B(41) - fl / 2, 17, 9, k.wingBottom], [6, B(49), 13, 9, k.wingBottom], [10, B(57), 8, 7, k.wingBottom]]);
      R(4, B(25) - fl, 13, 2, '#8ac8ff'); R(3, B(34) - fl, 14, 1, '#8ac8ff'); R(7, B(43) - fl / 2, 11, 1, '#8affb8'); R(9, B(51), 8, 1, '#8affb8');
      R(11, B(26) - fl, 1, 34, '#ffe14d');                                                    // glowing wire vein
      // legs in a battle stance (back leg, then front leg)
      shapeO([[22, B(64), 6, 19, Wd], [20, 83, 10, 5, PU]]); R(23, B(72), 4, 3, k.joints);
      shapeO([[31, B(64), 6, 19, W], [30, 83, 12, 5, PUl]]); R(35, B(64), 2, 19, Wd); R(32, B(72), 4, 3, k.joints); R(30, 86, 12, 1, PU);
      // shorts + torso (side on)
      shapeO([[21, B(58), 18, 8, PU]]); R(21, B(58), 18, 1, PUl);
      shapeO([[21, B(36), 18, 24, PK]]); R(21, B(36), 2, 24, '#ff8ad0'); R(21, B(56), 18, 2, PKd);
      R(34, B(37), 5, 15, W); for (let i = 0; i < 3; i++) R(35, B(44) + i * 4, 2, 2, GO);
      shapeO([[36, B(36), 6, 4, CY]]); R(38, B(37), 2, 2, '#1aa8a8');                         // bow tie
      // HEAD in profile: no hat now, a cable plugged in the top
      shapeO([[23, B(13), 19, 22, W], [22, B(16), 21, 17, W]]);
      R(23, B(14), 6, 2, '#ffffff'); R(22, B(28), 4, 6, Wd);
      shapeO([[29, B(10), 5, 4, CABl]]); R(30, B(7), 3, 4, CAB); R(31, 0, 1, B(8), CAB); R(30, B(12), 3, 1, GO);
      R(27, B(18), 1, 12, Wd);                                                                 // a seam on the side of his head
      // a MULLET: top slicked super far back, long at the back
      const HR = '#2a1838', HRl = '#6a3a9a', HRs = '#9a6ad8';
      const wave = [0, 1, 1, 0, -1, -1, 0, 0][f];
      shapeO([[22, B(10), 21, 6, HR], [16, B(11), 8, 6, HR], [17, B(16), 8, 14, HR], [15, B(29) + wave, 9, 8, HR], [12, B(35) + wave, 6, 4, HR]]);
      R(25, B(11), 16, 1, HRs); R(19, B(12), 6, 1, HRl); R(28, B(13), 14, 1, HRl);          // slick shine, combed back
      R(18, B(18), 1, 11, HRl); R(16, B(31) + wave, 6, 1, HRl); R(13, B(36) + wave, 3, 1, HRl);
      R(42, B(14), 2, 2, HR);                                                                  // the very front, swept back
      // a LONG pointy nose
      shapeO([[42, B(21), 6, 4, W], [48, B(22), 4, 3, W], [52, B(23), 3, 2, W]]);
      R(42, B(24), 13, 1, Wd);
      // RED glowing monocle (his eye) + chain
      // GLASSES: near lens PINK, far lens YELLOW, arm going back to his ear
      R(24, B(18), 8, 1, OUTLINE);                                                             // glasses arm
      R(41, B(16), 5, 7, OUTLINE); R(42, B(17), 3, 5, '#ffe14d'); R(42, B(17), 1, 1, '#fff8c0'); // far lens (yellow)
      R(31, B(15), 10, 9, OUTLINE); R(32, B(16), 8, 7, '#ff6ac8'); R(33, B(17), 2, 2, '#ffd0ee'); R(40, B(18), 2, 1, OUTLINE);   // near lens (pink) + bridge
      // a neat, friendly smile (no more creepy teeth)
      R(36, B(29), 5, 1, OUTLINE); R(41, B(28), 1, 1, OUTLINE); R(35, B(28), 1, 1, OUTLINE);
      R(34, B(30), 1, 4, k.joints);                                                            // puppet jaw line
      R(38, B(26), 2, 1, '#ffb0d0');                                                           // rosy cheek
      // arm reaching forward with the BLASTER
      const ax = 34 - recoil;
      shapeO([[ax, B(39), 12, 6, PUl]]); R(ax, B(43), 12, 2, PU); R(ax + 10, B(39), 2, 6, PK);
      shapeO([[ax + 11, B(35), 14, 9, PUl], [ax + 24, B(36), 4, 7, '#3a3a4a'], [ax + 15, B(44), 4, 5, PU]]);   // blaster body, muzzle, grip
      R(ax + 12, B(36), 12, 2, '#c08aff'); R(ax + 13, B(40), 10, 1, PK); R(ax + 17, B(38), 3, 1, GO);
      ctx.globalAlpha = glow; R(ax + 25, B(37), 2, 5, CY); R(ax + 13, B(41), 9, 1, CY); ctx.globalAlpha = 1;   // charging glow
      if (fire) {   // BLAM! muzzle flash
        R(ax + 28, B(36), 4, 7, '#ffffff'); R(ax + 30, B(33), 2, 13, '#c8ffff'); R(ax + 27, B(39), 6, 1, '#ffffff');
      }
      // sparks on the wires
      const spc = f % 2 ? '#ffe14d' : '#ff5ab4';
      for (const [x, y] of [[19, 10 + f * 3], [23, 34 - f * 2]]) { R(x - 1, y, 3, 1, spc); R(x, y - 1, 1, 3, spc); }
      cache[id] = c;
      return c;
    }
    const side = dir === 'side', up = dir === 'up';
    const lift = [0, 2, 0, 2][frame], lL = frame === 1 ? 3 : 0, lR = frame === 3 ? 3 : 0, flap = frame % 2;
    const swing = frame === 1 ? 2 : frame === 3 ? -2 : 0;

    // --- CABLES behind him, hanging down from above (they look a LOT like strings...)
    const cables = side ? [[14, 40], [18, 50]] : [[12, 40], [47, 40], [16, 52], [43, 52]];
    for (const [x, y] of cables) {
      R(x, 0, 2, y, CAB); R(x, 0, 1, y, CABl);
      shapeO([[x - 1, y - 2, 4, 4, CABl]]); R(x, y - 1, 2, 2, GO);   // the plug
    }
    // --- WINGS: blue fading to green, with glowing wire veins
    const wing = (x0, m) => {
      const fx = (x, w) => m > 0 ? x0 + x : x0 - x - w;
      shapeO([[fx(0, 12), 30 - flap * 2, 12, 8, k.wingTop], [fx(2, 12), 37 - flap * 2, 12, 9, k.wingTop], [fx(1, 10), 45 - flap, 10, 8, k.wingBottom], [fx(3, 7), 52, 7, 8, k.wingBottom]]);
      R(fx(2, 8), 31 - flap * 2, 8, 2, '#8ac8ff'); R(fx(4, 6), 47 - flap, 6, 1, '#8affb8');
      R(fx(5, 1), 33 - flap * 2, 1, 22, '#ffe14d');                                  // a glowing wire vein
    };
    if (side) wing(22, -1);
    else { wing(17, -1); wing(43, 1); }

    // --- LEGS: white puppet legs with ball joints, purple shoes
    const leg = (x, l) => {
      shapeO([[x, 64 - l, 6, 20, W], [x - 2, 83 - l, 10, 5, PUl]]);
      R(x + 4, 64 - l, 2, 20, Wd); R(x + 1, 72 - l, 4, 3, k.joints); R(x - 1, 86 - l, 10, 1, PU);
    };
    if (side) { leg(25, lL); leg(31, lR); }
    else { leg(21, lL); leg(33, lR); }
    // --- SHORTS
    shapeO([[side ? 22 : 19, 58, side ? 18 : 22, 8, PU]]); R(side ? 22 : 19, 58, side ? 18 : 22, 1, PUl);
    // --- ARMS (back arm first)
    const arm = (x, s) => {
      shapeO([[x, 37 + s, 7, 18, PUl], [x, 55 + s, 7, 6, W]]);
      R(x + 5, 37 + s, 2, 18, PU); R(x, 52 + s, 7, 2, PK); R(x + 1, 59 + s, 1, 2, Wd); R(x + 4, 59 + s, 1, 2, Wd);
    };
    if (!side) arm(11, swing);
    // --- TORSO: pink suit, white shirt, gold buttons
    const tx = side ? 21 : 18, tw = side ? 18 : 24;
    shapeO([[tx, 36, tw, 24, PK]]);
    R(tx, 36, 2, 24, '#ff8ad0'); R(tx + tw - 3, 36, 3, 24, PKd); R(tx, 56, tw, 2, PKd);
    if (dir === 'down') {
      R(26, 37, 8, 16, W); R(26, 37, 2, 16, '#ffffff');
      R(24, 37, 3, 10, PKd); R(33, 37, 3, 10, PKd);                                  // lapels
      R(23, 37, 5, 4, CY); R(32, 37, 5, 4, CY); R(28, 38, 4, 3, '#1aa8a8');           // big bow tie
      for (let i = 0; i < 3; i++) R(29, 44 + i * 4, 2, 2, GO);
      R(36, 43, 4, 3, '#ffffff'); R(37, 44, 1, 1, '#e0283a');                         // pocket price tag
    } else if (side) {
      R(34, 37, 4, 14, W); R(35, 37, 5, 4, CY); for (let i = 0; i < 3; i++) R(35, 44 + i * 4, 2, 2, GO);
    } else {
      R(22, 40, 16, 1, PKd); R(29, 40, 2, 16, PKd);                                  // back seam
      R(24, 44, 3, 3, CAB); R(33, 44, 3, 3, CAB); R(25, 45, 1, 1, GO); R(34, 45, 1, 1, GO);   // sockets in his back
    }
    if (side) arm(28, swing); else arm(42, -swing);

    // --- HEAD: white puppet head
    const hx = side ? 21 : 18, hw = side ? 20 : 24;
    shapeO([[hx + 1, 14, hw - 2, 23, W], [hx, 16, hw, 19, W]]);
    R(hx + hw - 4, 16, 3, 19, Wd); R(hx + 2, 15, 6, 2, '#ffffff');
    if (dir === 'down') {
      R(18, 20, 24, 1, OUTLINE);                                                      // glasses frame + arms
      R(19, 17, 10, 9, OUTLINE); R(20, 18, 8, 7, '#ff6ac8'); R(21, 19, 2, 2, '#ffd0ee');   // PINK lens
      R(31, 17, 10, 9, OUTLINE); R(32, 18, 8, 7, '#ffe14d'); R(33, 19, 2, 2, '#fff8c0');   // YELLOW lens
      R(21, 29, 18, 2, OUTLINE); R(23, 31, 14, 2, '#ffffff'); R(23, 33, 14, 1, OUTLINE); // huge grin
      for (let i = 0; i < 4; i++) R(25 + i * 3, 31, 1, 2, Wd);                       // teeth gaps
      R(21, 31, 1, 5, k.joints); R(38, 31, 1, 5, k.joints);                          // puppet jaw lines
      R(19, 26, 2, 2, '#ffb0d0'); R(39, 26, 1, 2, '#ffb0d0');                        // rosy cheeks
    } else if (side) {
      R(24, 21, 8, 1, OUTLINE); R(40, 19, 3, 6, OUTLINE); R(41, 20, 1, 4, '#ffe14d');
      R(31, 18, 10, 9, OUTLINE); R(32, 19, 8, 7, '#ff6ac8'); R(33, 20, 2, 2, '#ffd0ee');
      R(30, 29, 11, 2, OUTLINE); R(32, 31, 8, 2, '#ffffff'); R(30, 31, 1, 5, k.joints);
    }
    // --- no hat any more: a cable plugged straight into the top of his head
    shapeO([[28, 10, 5, 4, CABl]]); R(29, 0, 3, 11, CAB); R(29, 12, 3, 1, GO);
    { // a MULLET: slicked-back top, long at the back
      const HR = '#2a1838', HRl = '#6a3a9a', HRs = '#9a6ad8';
      if (side) {
        shapeO([[22, 11, 20, 5, HR], [17, 12, 7, 18, HR], [15, 28, 8, 9, HR]]);
        R(25, 12, 15, 1, HRs); R(19, 15, 1, 12, HRl); R(16, 32, 5, 1, HRl);
      } else if (up) {
        shapeO([[18, 11, 24, 8, HR], [17, 18, 26, 14, HR], [19, 31, 22, 8, HR]]);
        R(22, 12, 16, 1, HRs); for (let i = 0; i < 4; i++) R(21 + i * 5, 20, 1, 16, HRl);
      } else {
        shapeO([[18, 11, 24, 6, HR], [15, 15, 4, 20, HR], [41, 15, 4, 20, HR], [14, 32, 4, 6, HR], [42, 32, 4, 6, HR]]);
        R(21, 12, 18, 1, HRs); R(23, 14, 14, 1, HRl); R(16, 18, 1, 14, HRl); R(43, 18, 1, 14, HRl);
      }
      R(29, 0, 3, 11, CAB); R(29, 12, 3, 1, GO);   // the cable pokes through the hair
    }
    // --- SPARKS crackling on the wires
    const sp = frame % 2 ? '#ffe14d' : '#ff5ab4';
    for (const [x, y] of side ? [[16, 30 + frame * 3]] : [[13, 26 + frame * 3], [48, 34 - frame * 3], [30, 0 + frame]]) { R(x - 1, y, 3, 1, sp); R(x, y - 1, 1, 3, sp); }
    cache[id] = c;
    return c;
  }

  // Returns a little canvas for a hero facing 'down', 'up', 'left' or 'right', walk frame 0-3.
  function hero(key, facing, frame) {
    const dir = facing === 'left' || facing === 'right' ? 'side' : facing;
    const id = `hero:${key}:${HEROES[key].form || ''}:${dir}:${frame}`;
    if (!cache[id]) {
      const c = makeCanvas(20, 30);
      heroLooks[key](c.getContext('2d'), dir, frame);
      cache[id] = c;
    }
    return cache[id];
  }

  // Draw a hero with feet at (x, y). Left-facing sprites are mirrored.
  function drawHero(ctx, key, x, y, facing, frame, bob = 0) {
    const hd = key === 'lespam' && HEROES.lespam.form === 'wired';
    const img = hd ? spamHD(facing === 'left' || facing === 'right' ? 'side' : facing, frame) : hero(key, facing, frame);
    const s = HEROES[key].scale || 1;
    // LE SPAM walks like a PUPPET on strings: he swings from the top and hops jerkily
    if (key === 'lespam' && frame && facing !== 'battle') {
      const ang = [0, 0.14, -0.05, -0.14][frame % 4], hop = [0, -3, 0, -3][frame % 4];
      ctx.save();
      ctx.translate(x, y - 29 * s); ctx.rotate(facing === 'left' ? -ang : ang); ctx.translate(-x, -(y - 29 * s) - hop);
      drawHeroRaw(ctx, key, x, y, facing, frame, bob, img, s);
      ctx.restore();
      return;
    }
    drawHeroRaw(ctx, key, x, y, facing, frame, bob, img, s);
  }
  function drawHeroRaw(ctx, key, x, y, facing, frame, bob, img, s) {
    if (s !== 1) {   // a BIG hero (like Superstar Annet)
      const w = Math.round(20 * s), h = Math.round(30 * s);
      const dx = Math.round(x - 10 * s), dy = Math.round(y - 29 * s) + bob;
      ctx.save();
      if (facing === 'left') { ctx.translate(dx + w, dy); ctx.scale(-1, 1); ctx.drawImage(img, 0, 0, w, h); }
      else ctx.drawImage(img, dx, dy, w, h);
      ctx.restore();
      return;
    }
    const dx = Math.round(x) - 10, dy = Math.round(y) - 29 + bob;
    if (facing === 'left') {
      ctx.save();
      ctx.translate(dx + 20, dy);
      ctx.scale(-1, 1);
      ctx.drawImage(img, 0, 0);
      ctx.restore();
    } else ctx.drawImage(img, dx, dy);
  }

  // A tall futuristic robot in a hoodie with the hood up (Annet's mum in pink, and Klucky in blue)
  function hoodieBot(ctx, f, k) {
      const b = f ? 1 : 0;
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      const HO = k.HO, HO2 = k.HO2, NE = k.NE, PA = '#101018';
      shape(ctx, [[9, 17, 2, 8, PA], [13, 17, 2, 8, PA],                                   // long legs in black trousers
                  [8, 25, 4, 2, '#e8ecf4'], [12, 25, 4, 2, '#e8ecf4'],                     // sneakers
                  [7, 9 + b, 10, 9, HO], [5, 10 + b, 2, 7, HO], [17, 10 + b, 2, 7, HO],   // slim hoodie + sleeves
                  [6, 0 + b, 12, 10, HO]]);                                                // hood
      P(8, 9 + b, 8, 9, HO2); P(11, 10 + b, 1, 7, k.zip);                               // hoodie front + glowing zip
      P(7, 16 + b, 10, 2, k.band);                                                       // waistband
      P(9, 26, 3, 1, '#3ae0ff'); P(13, 26, 3, 1, '#3ae0ff');                               // glowing soles
      P(9, 18, 1, 6, '#3ae0ff'); P(14, 18, 1, 6, '#3ae0ff');                               // neon stripes on the trousers
      P(6, 1 + b, 1, 9, NE); P(17, 1 + b, 1, 9, NE); P(7, 0 + b, 10, 1, NE);                // neon hood outline
      P(7, 1 + b, 10, 8, '#08040c');                                                       // inside the hood
      P(8, 2 + b, 8, 7, k.face); P(8, 2 + b, 8, 1, k.faceTop);                           // PINK screen face
      // HAPPY face: smiling ^ ^ eyes (one blue, one white), rosy cheeks, a big smile
      P(9, 4 + b, 1, 1, k.eyeL); P(10, 3 + b, 1, 1, k.eyeL); P(11, 4 + b, 1, 1, k.eyeL);
      P(12, 4 + b, 1, 1, k.eyeR); P(13, 3 + b, 1, 1, k.eyeR); P(14, 4 + b, 1, 1, k.eyeR);
      P(8, 5 + b, 1, 1, k.cheek); P(15, 5 + b, 1, 1, k.cheek);
      P(9, 6 + b, 1, 1, k.mouth); P(14, 6 + b, 1, 1, k.mouth); P(10, 7 + b, 4, 1, k.mouth);   // big smile
      P(9, 10 + b, 1, 3, '#ffffff'); P(14, 10 + b, 1, 3, '#ffffff');                       // drawstrings
      P(5, 17 + b, 2, 1, '#3ae0ff'); P(17, 17 + b, 2, 1, '#3ae0ff');                       // glowing cuffs
      P(5, 18 + b, 1, 2, '#d8e0f0'); P(18, 18 + b, 1, 2, '#d8e0f0');                       // chrome fingers
      P(13, 12 + b, 2, 2, k.logo);                                                       // a little heart logo
  }

  // ---------- OLD IRONSHELL, painted in ULTRA detail (96 x 112 canvas, shown 1:1 on screen) ----------
  function ironshellPainted(frame) {
    const id = 'ironHD2:' + frame;
    if (cache[id]) return cache[id];
    const c = makeCanvas(96, 112), g = c.getContext('2d');
    const b = frame ? 1 : 0, sway = frame ? 1.5 : -0.5;
    const OL = '#1a1420';
    const lin = (x0, y0, x1, y1, stops) => { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, col]) => gr.addColorStop(o, col)); return gr; };
    const rad = (x, y, r0, r1, stops) => { const gr = g.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([o, col]) => gr.addColorStop(o, col)); return gr; };
    const rr = (x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
    const ell = (x, y, rx, ry) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); };
    const fillOut = (fill, lw = 1.6) => { g.fillStyle = fill; g.fill(); g.strokeStyle = OL; g.lineWidth = lw; g.stroke(); };
    const METAL = (x0, y0, x1, y1) => lin(x0, y0, x1, y1, [[0, '#e8eef8'], [0.25, '#a8b0c0'], [0.6, '#6a7284'], [1, '#3a4050']]);
    const rivet = (x, y) => { ell(x, y, 1.6, 1.6); g.fillStyle = rad(x - 0.5, y - 0.5, 0, 2, [[0, '#ffffff'], [1, '#4a5262']]); g.fill(); };
    g.lineJoin = 'round'; g.lineCap = 'round';

    // shadow
    ell(42, 108, 30, 4); g.fillStyle = 'rgba(0,0,0,0.35)'; g.fill();

    // ===== GIANT HAMMER =====
    rr(73, 26, 8, 82, 3); fillOut(lin(73, 0, 81, 0, [[0, '#c08048'], [0.5, '#8a5630'], [1, '#4a2a14']]));
    for (let y = 58; y < 104; y += 5) { g.strokeStyle = '#3a1e0c'; g.lineWidth = 1; g.beginPath(); g.moveTo(73.5, y); g.lineTo(80.5, y + 2); g.stroke(); }   // leather grip
    rr(56, 3, 39, 26, 5); fillOut(METAL(0, 3, 0, 29), 2);
    rr(58, 5, 35, 4, 2); g.fillStyle = 'rgba(255,255,255,0.55)'; g.fill();                 // top shine
    g.fillStyle = lin(56, 0, 95, 0, [[0, '#c83a8a'], [0.5, '#ff8ac8'], [1, '#a8306a']]); g.fillRect(56.8, 14, 37.4, 5);   // pink band
    g.fillStyle = 'rgba(255,220,240,0.7)'; g.fillRect(57, 14, 37, 1);
    for (const x of [61, 75.5, 90]) { rivet(x, 9.5); rivet(x, 24); }
    g.strokeStyle = 'rgba(30,30,40,0.6)'; g.lineWidth = 1; g.beginPath(); g.arc(68, 25, 2.5, Math.PI, 0); g.stroke(); g.beginPath(); g.moveTo(84, 21); g.lineTo(89, 23); g.stroke();   // dents

    // ===== LONG PINK HAIR down his back =====
    g.beginPath(); g.moveTo(26, 12 + b); g.bezierCurveTo(8, 22, 4, 50, 8 + sway, 84);
    g.bezierCurveTo(10, 92, 18, 92, 22 + sway, 86); g.bezierCurveTo(22, 60, 30, 36, 40, 20 + b); g.closePath();
    fillOut(lin(0, 10, 0, 92, [[0, '#ffb0dc'], [0.5, '#ff7ac0'], [1, '#c8488e']]));
    for (const [x0, x1, w, col] of [[22, 9, 1.4, '#ffd6ee'], [26, 14, 1, '#ffd6ee'], [30, 19, 1.2, '#d8508e'], [24, 12, 1, '#c8488e']]) {
      g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(x0, 18 + b); g.bezierCurveTo(x0 - 12, 40, x1 - 2, 60, x1 + sway, 86); g.stroke();
    }

    // ===== TURTLE SHELL rim =====
    ell(41, 72 + b, 31, 27); fillOut(lin(10, 0, 72, 0, [[0, '#4a8a34'], [0.5, '#2e6020'], [1, '#1e4214']]));
    g.strokeStyle = '#7ab85a'; g.lineWidth = 1;
    for (let i = 0; i < 7; i++) { const a = Math.PI * (0.15 + i * 0.12); g.beginPath(); g.moveTo(41 + Math.cos(a) * 31, 72 + b + Math.sin(a) * 27); g.lineTo(41 + Math.cos(a) * 25, 72 + b + Math.sin(a) * 21); g.stroke(); }

    // ===== LEGS =====
    for (const x of [24, 46]) {
      rr(x, 88, 15, 18, 6); fillOut(lin(x, 0, x + 15, 0, [[0, '#a8e088'], [0.5, '#6aa84a'], [1, '#3a7024']]));
      g.strokeStyle = '#3a7024'; g.lineWidth = 1;
      for (const [sx, sy] of [[4, 93], [9, 97], [5, 101]]) { g.beginPath(); g.arc(x + sx, sy, 2, Math.PI, 0); g.stroke(); }
      for (const cx of [2, 7.5, 13]) { ell(x + cx, 106.5, 2.2, 1.6); fillOut('#f0e8d0', 1); }
    }

    // ===== IRON ARMOUR =====
    rr(18, 46 + b, 48, 46, 16); fillOut(METAL(18, 46, 66, 92), 2);
    ell(30, 56 + b, 10, 6); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fill();               // big shine
    g.strokeStyle = 'rgba(30,34,44,0.75)'; g.lineWidth = 1.2;
    for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(22, 62 + i * 7 + b); g.quadraticCurveTo(42, 66 + i * 7 + b, 62, 62 + i * 7 + b); g.stroke(); }
    g.strokeStyle = 'rgba(255,255,255,0.4)'; g.lineWidth = 0.8;
    for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(22, 63 + i * 7 + b); g.quadraticCurveTo(42, 67 + i * 7 + b, 62, 63 + i * 7 + b); g.stroke(); }
    for (let i = 0; i < 5; i++) { rivet(23, 55 + i * 7 + b); rivet(61, 55 + i * 7 + b); }
    g.strokeStyle = 'rgba(20,20,30,0.7)'; g.lineWidth = 1; g.beginPath(); g.moveTo(28, 80 + b); g.lineTo(33, 84 + b); g.stroke(); g.beginPath(); g.arc(54, 74 + b, 2, 0, Math.PI); g.stroke();   // battle scratches
    // pink gem crest
    g.save(); g.shadowColor = '#ff6ac0'; g.shadowBlur = 8;
    g.beginPath(); g.moveTo(42, 60 + b); g.lineTo(49, 68 + b); g.lineTo(42, 76 + b); g.lineTo(35, 68 + b); g.closePath();
    fillOut(rad(40, 66 + b, 0, 9, [[0, '#ffe0f4'], [0.4, '#ff7ac8'], [1, '#a82a6a']]), 1.4); g.restore();
    g.fillStyle = '#ffffff'; g.fillRect(39, 64 + b, 2, 2);

    // ===== SHOULDER PAULDRONS =====
    for (const [x, d] of [[10, -1], [58, 1]]) {
      g.beginPath(); g.ellipse(x + 8, 50 + b, 12, 8, d * 0.2, Math.PI, Math.PI * 2.05); g.closePath();
      fillOut(METAL(0, 42, 0, 58));
      rivet(x + 3, 48 + b); rivet(x + 8, 45 + b); rivet(x + 13, 48 + b);
    }

    // ===== ARMS + GAUNTLETS =====
    rr(9, 52 + b, 10, 22, 5); fillOut(lin(9, 0, 19, 0, [[0, '#a8e088'], [1, '#4a8030']]));
    rr(6, 70 + b, 15, 11, 4); fillOut(METAL(0, 70, 0, 81)); rivet(10, 75 + b); rivet(17, 75 + b);
    rr(62, 52 + b, 10, 14, 5); fillOut(lin(62, 0, 72, 0, [[0, '#a8e088'], [1, '#4a8030']]));
    rr(68, 58 + b, 18, 12, 4); fillOut(METAL(0, 58, 0, 70)); rivet(72, 64 + b); rivet(82, 64 + b);   // gauntlet gripping the hammer

    // ===== OLD TURTLE HEAD =====
    ell(42, 32 + b, 20, 18); fillOut(rad(36, 24 + b, 2, 24, [[0, '#b8ec98'], [0.5, '#7ab85a'], [1, '#3e7428']]), 2);
    g.strokeStyle = 'rgba(40,80,30,0.6)'; g.lineWidth = 1;                                // wrinkles
    for (const [x, y, r, a0, a1] of [[30, 38, 5, 0.2, 1.2], [54, 38, 5, 1.9, 2.9], [42, 47, 7, 0.3, 2.8], [33, 23, 4, 3.6, 4.6], [51, 23, 4, 4.8, 5.8]]) { g.beginPath(); g.arc(x, y + b, r, a0, a1); g.stroke(); }
    // eyes: old, kind, heavy-lidded; they blink on frame 1
    for (const ex of [34, 50]) {
      ell(ex, 31 + b, 5, 4.2); fillOut('#fffaf0', 1.2);
      {
        ell(ex + 0.5, 32 + b, 3, 3.2); g.fillStyle = '#6a3a20'; g.fill(); ell(ex + 0.5, 32.4 + b, 1.8, 2); g.fillStyle = '#140a10'; g.fill();
        ell(ex - 0.6, 31 + b, 1.1, 1.1); g.fillStyle = '#ffffff'; g.fill();
        g.beginPath(); g.ellipse(ex, 29.5 + b, 5.4, 2.2, 0, Math.PI, Math.PI * 2); g.closePath(); g.fillStyle = '#5a9a40'; g.fill(); g.strokeStyle = OL; g.lineWidth = 1; g.stroke();   // droopy lids
      }
    }
    // big bushy PINK eyebrows
    for (const [ex, d] of [[34, -1], [50, 1]]) {
      for (let i = 0; i < 5; i++) { ell(ex - 5 + i * 2.6, 23.5 + b - Math.abs(i - 2) * 0.6, 2.6, 2.2); g.fillStyle = i % 2 ? '#ff8ac8' : '#ffb0dc'; g.fill(); }
      g.strokeStyle = '#c8488e'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(ex - 6, 25 + b); g.quadraticCurveTo(ex, 21 + b, ex + 7 * d / Math.abs(d), 26 + b); g.stroke();
    }
    // nostrils + a warm old smile
    ell(40, 37 + b, 0.9, 0.7); g.fillStyle = OL; g.fill(); ell(44, 37 + b, 0.9, 0.7); g.fill();
    g.strokeStyle = OL; g.lineWidth = 1.4; g.beginPath(); g.arc(42, 38 + b, 7, 0.35, Math.PI - 0.35); g.stroke();
    // ===== little PINK BEARD with an iron ring =====
    g.beginPath(); g.moveTo(35, 44 + b); g.quadraticCurveTo(42, 48 + b, 49, 44 + b); g.quadraticCurveTo(48, 52 + b, 44 + sway, 58 + b); g.lineTo(40 + sway, 58 + b); g.quadraticCurveTo(36, 52 + b, 35, 44 + b); g.closePath();
    fillOut(lin(0, 44, 0, 58, [[0, '#ffb0dc'], [1, '#d8609a']]), 1.2);
    g.strokeStyle = '#ffe0f2'; g.lineWidth = 0.8; for (const x of [39, 42, 45]) { g.beginPath(); g.moveTo(x, 46 + b); g.lineTo(x + sway * 0.5, 55 + b); g.stroke(); }
    rr(39 + sway, 53 + b, 6, 3, 1.5); fillOut(METAL(0, 53, 0, 56), 0.8);
    // ===== pink hair on top, swept back =====
    g.beginPath(); g.moveTo(22, 26 + b); g.bezierCurveTo(22, 8 + b, 40, 6 + b, 58, 12 + b); g.bezierCurveTo(62, 14 + b, 62, 18 + b, 58, 18 + b);
    g.bezierCurveTo(46, 13 + b, 32, 14 + b, 26, 24 + b); g.closePath();
    fillOut(lin(0, 6, 0, 26, [[0, '#ffd0ec'], [0.5, '#ff8ac8'], [1, '#c8488e']]), 1.4);
    g.strokeStyle = 'rgba(255,240,250,0.9)'; g.lineWidth = 1; g.beginPath(); g.moveTo(28, 15 + b); g.quadraticCurveTo(42, 8 + b, 55, 13 + b); g.stroke();
    g.strokeStyle = '#c8488e'; g.beginPath(); g.moveTo(30, 19 + b); g.quadraticCurveTo(42, 12 + b, 54, 16 + b); g.stroke();
    cache[id] = c;
    return c;
  }

  const IRON_PAL = [[26, 20, 32], [255, 255, 255], [255, 240, 248], [255, 208, 236], [255, 138, 200], [216, 96, 154], [168, 48, 106], [184, 236, 152], [122, 184, 90], [74, 138, 52], [46, 96, 32], [232, 238, 248], [184, 192, 208], [138, 146, 164], [90, 98, 116], [58, 64, 80], [192, 128, 72], [138, 86, 48], [74, 42, 20], [106, 58, 32], [240, 232, 208]];
  // Turns the painted Old Ironshell into chunky PIXEL ART: shrink to 48 x 56, snap the colours, add a crisp outline.
  function ironshellHD(frame) {
    const id = 'ironPix:' + frame;
    if (cache[id]) return cache[id];
    const src = ironshellPainted(frame);
    const c = makeCanvas(48, 56), g = c.getContext('2d');
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    g.drawImage(src, 0, 0, 48, 56);
    const img = g.getImageData(0, 0, 48, 56), d = img.data;
    const solid = new Uint8Array(48 * 56);
    for (let i = 0; i < 48 * 56; i++) {
      const a = d[i * 4 + 3];
      if (a < 110) { d[i * 4 + 3] = 0; continue; }
      solid[i] = 1; d[i * 4 + 3] = 255;
      // snap every pixel to the nearest colour in a small hand-picked palette = clean pixel art
      let best = 0, bd = 1e9;
      for (let p = 0; p < IRON_PAL.length; p++) {
        const q = IRON_PAL[p], dr = d[i * 4] - q[0], dg = d[i * 4 + 1] - q[1], db = d[i * 4 + 2] - q[2];
        const dist = dr * dr * 0.9 + dg * dg * 1.2 + db * db * 0.8;
        if (dist < bd) { bd = dist; best = p; }
      }
      d[i * 4] = IRON_PAL[best][0]; d[i * 4 + 1] = IRON_PAL[best][1]; d[i * 4 + 2] = IRON_PAL[best][2];
    }
    // a 1-pixel dark outline around the whole sprite
    for (let y = 0; y < 56; y++) for (let x = 0; x < 48; x++) {
      const i = y * 48 + x;
      if (solid[i]) continue;
      if ((x > 0 && solid[i - 1]) || (x < 47 && solid[i + 1]) || (y > 0 && solid[i - 48]) || (y < 55 && solid[i + 48])) {
        d[i * 4] = 26; d[i * 4 + 1] = 20; d[i * 4 + 2] = 32; d[i * 4 + 3] = 255;
      }
    }
    g.putImageData(img, 0, 0);
    cache[id] = c;
    return c;
  }

  // ---------- Other characters and objects (24x28 canvases, feet at bottom centre) ----------
  const others = {
    mossblob(ctx, f) {
      const b = f ? 1 : 0;
      shape(ctx, [[5, 12 + b, 14, 12 - b, '#4f9a4a'], [7, 9 + b, 10, 4, '#4f9a4a'], [9, 7 + b, 6, 3, '#4f9a4a']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(9, 8 + b, 3, 1, '#7fd36f'); P(7, 11 + b, 2, 2, '#7fd36f');
      P(9, 15 + b, 2, 2, '#fff'); P(14, 15 + b, 2, 2, '#fff');
      P(10, 16 + b, 1, 1, OUTLINE); P(15, 16 + b, 1, 1, OUTLINE);
      P(11, 19 + b, 3, 1, OUTLINE);
      P(6, 22, 12, 2, '#3a7a38');
      P(12, 5 + b, 1, 2, '#9fe38f'); P(14, 6 + b, 1, 1, '#9fe38f');
    },
    mole(ctx, f) {
      const b = f ? 1 : 0;
      shape(ctx, [
        [6, 10 + b, 12, 14 - b, '#8a5a3a'], [7, 6 + b, 10, 5, '#8a5a3a'],
        [6, 3 + b, 12, 4, '#e8b02a'], [10, 1 + b, 4, 2, '#e8b02a'],
        [4, 16, 3, 3, '#e0a090'], [17, 16, 3, 3, '#e0a090'],
        [7, 24, 4, 2, '#5a3a22'], [13, 24, 4, 2, '#5a3a22'],
      ]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(11, 2 + b, 2, 1, '#fff9c4');                  // helmet lamp
      P(9, 8 + b, 2, 1, OUTLINE); P(13, 8 + b, 2, 1, OUTLINE);  // squinty eyes
      P(11, 10 + b, 2, 2, '#f08a9a');                 // nose
      P(8, 12 + b, 8, 3, '#c9a07a');                  // whiskers patch / beard
      P(9, 17, 6, 6, '#a87a55');                      // belly
    },
    pebble(ctx, f) {
      const b = f ? 2 : 0;
      shape(ctx, [[7, 12 - b, 10, 12, '#9a98ac'], [6, 15 - b, 12, 7, '#9a98ac']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(8, 13 - b, 3, 2, '#c0bed0');
      P(9, 17 - b, 2, 2, OUTLINE); P(14, 17 - b, 2, 2, OUTLINE);
      P(9, 17 - b, 1, 1, '#fff'); P(14, 17 - b, 1, 1, '#fff');
      P(11, 20 - b, 3, 1, OUTLINE);
      P(13, 22 - b, 3, 1, '#7a788c');
    },
    capella(ctx, f) {
      const b = f ? 1 : 0;
      shape(ctx, [
        [8, 14, 8, 10, '#c86aa0'], [4, 3 + b, 16, 6, '#ff6fae'], [6, 1 + b, 12, 2, '#ff6fae'],
        [8, 9 + b, 8, 6, '#f3e1d0'],
      ]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(7, 4 + b, 2, 2, '#ffd0e6'); P(13, 3 + b, 2, 2, '#ffd0e6'); P(17, 6 + b, 2, 1, '#ffd0e6');
      P(10, 11 + b, 1, 1, OUTLINE); P(13, 11 + b, 1, 1, OUTLINE);
      P(11, 13 + b, 2, 1, '#c84a7a');
      P(8, 18, 8, 1, '#a04a80');
    },
    cooler(ctx, f) {
      const b = f ? 1 : 0;
      shape(ctx, [[7, 2 + b, 10, 8, '#7ad0ff'], [10, 10 + b, 4, 2, '#5ab0e0'], [6, 12, 12, 13, '#e8eef5'], [4, 15, 2, 3, '#3a7aff'], [18, 15, 2, 3, '#ff4a4a']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(8, 5 + b, 8, 5, '#3aa0f0'); P(8, 3 + b, 1, 5, '#c8f0ff');
      P(9, 15, 1, 1, '#1a2a3a'); P(14, 15, 1, 1, '#1a2a3a');
      P(9, 18, 6, 1, '#1a2a3a');
      P(15, 12, 3, 13, '#c0c8d4');
    },
    toaster(ctx, f) {
      const b = f ? 1 : 0;
      shape(ctx, [[4, 9, 16, 15, '#c8ccd8'], [10, 3 + b, 4, 4, '#e0283a'], [20, 13, 2, 4, '#e0283a'], [5, 24, 3, 2, '#3a3a48'], [16, 24, 3, 2, '#3a3a48']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(6, 7 - b, 5, 2, '#e8b06a'); P(13, 7 - b, 5, 2, '#e8b06a');
      P(5, 9, 14, 1, '#3a3a48');
      P(5, 10, 2, 13, '#ffffff'); P(16, 10, 3, 13, '#9aa0b0');
      P(8, 14, 2, 2, '#1a1a24'); P(14, 14, 2, 2, '#1a1a24');
      P(9, 19, 6, 1, '#1a1a24');
    },
    fizz(ctx, f) {
      const b = f ? 1 : 0;
      shape(ctx, [[7, 12, 10, 12, '#ff6a1a'], [9, 6 - b, 6, 7, '#ff6a1a'], [11, 2 - b, 3, 5, '#ff6a1a'], [6, 9 + b, 3, 5, '#ff6a1a'], [16, 8, 3, 5, '#ff6a1a']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(9, 14, 6, 9, '#ffb03a'); P(10, 9 - b, 4, 5, '#ffd23f');
      P(9, 15, 2, 2, '#2a0a00'); P(13, 15, 2, 2, '#2a0a00');
      P(10, 19, 4, 1, '#2a0a00');
    },
    brushwick(ctx, f) {
      const b = f ? 1 : 0;
      shape(ctx, [[10, 12, 4, 13, '#c8904a'], [8, 6 + b, 8, 7, '#e8e0d0'], [7, 2 + b, 10, 4, '#3a8a5a'], [9, 0 + b, 3, 2, '#3a8a5a']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(10, 8 + b, 1, 1, OUTLINE); P(13, 8 + b, 1, 1, OUTLINE); P(10, 10 + b, 4, 1, OUTLINE);
      P(8, 12, 8, 2, '#8a8a9a');
      P(3, 14, 6, 2, '#c8904a'); P(2, 13, 2, 4, '#ff5a7a');
      P(17, 15, 2, 2, '#5ab8ff'); P(19, 16, 2, 2, '#ffd23f');
    },
    robot(ctx, f) {
      const b = f ? 1 : 0;
      shape(ctx, [[6, 6, 12, 10, '#9aa0b0'], [8, 16, 8, 7, '#7a8090'], [8, 23, 3, 3, '#4a4a58'], [13, 23, 3, 3, '#4a4a58'], [11, 1, 2, 5, '#4a4a58'], [4, 16, 3, 5, '#7a8090'], [17, 16, 3, 5, '#7a8090']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(10, 0, 4, 2, b ? '#ff4a5a' : '#ff9aa0');      // blinking antenna light
      P(8, 9, 8, 3, '#1a1a24'); P(9 + b * 4, 10, 2, 1, '#5aff8a');   // visor with scanning eye
      P(10, 18, 4, 2, '#ffd23f');
    },
    easel(ctx) {
      shape(ctx, [[6, 10, 2, 16, '#8a5a2a'], [16, 10, 2, 16, '#8a5a2a'], [4, 4, 16, 13, '#f8f2e4']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(11, 9, 2, 6, '#8a8a8a'); P(8, 7, 8, 1, '#8a8a8a'); P(9, 5, 1, 3, '#8a8a8a'); P(14, 5, 1, 3, '#8a8a8a');
    },
    breadking(ctx, f) {
      const b = f ? 1 : 0;
      shape(ctx, [[3, 9, 18, 16, '#c8803a'], [5, 7, 14, 3, '#c8803a'], [7, 2 + b, 10, 5, '#ffd23f']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(5, 11, 14, 12, '#e8b06a');
      P(7, 2 + b, 2, 2, '#ffd23f'); P(11, 1 + b, 2, 3, '#ffd23f'); P(15, 2 + b, 2, 2, '#ffd23f'); P(11, 4 + b, 2, 1, '#e0283a');
      P(8, 14, 2, 2, '#3a1a08'); P(14, 14, 2, 2, '#3a1a08'); P(9, 19, 6, 1, '#3a1a08');
      P(7, 8, 2, 1, '#a8602a'); P(11, 8, 2, 1, '#a8602a'); P(15, 8, 2, 1, '#a8602a');
    },
    snowman(ctx, f) {   // Mr. Flurry, the shopkeeper
      const b = f ? 1 : 0;
      shape(ctx, [[5, 15, 14, 11, '#f4f8ff'], [7, 7 + b, 10, 9, '#f4f8ff'], [8, 1 + b, 8, 4, '#2a2a3a'], [6, 5 + b, 12, 2, '#2a2a3a'], [6, 14, 12, 3, '#d83a4a']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(8, 2 + b, 8, 1, '#d83a4a');                                  // hat band
      P(9, 9 + b, 2, 2, OUTLINE); P(13, 9 + b, 2, 2, OUTLINE);        // coal eyes
      P(11, 11 + b, 4, 1, '#ff8a2a'); P(11, 12 + b, 2, 1, '#ff8a2a');  // carrot nose
      P(15, 15, 2, 5, '#d83a4a');                                     // scarf end
      P(11, 19, 2, 2, OUTLINE); P(11, 23, 2, 2, OUTLINE);             // buttons
      P(6, 17, 3, 2, '#c8d4e8');
    },
    penguin(ctx, f) {
      const b = f ? 1 : 0;
      shape(ctx, [[6, 6 + b, 12, 19 - b, '#2a3048'], [4, 12, 3, 7, '#2a3048'], [17, 12, 3, 7, '#2a3048'], [7, 25, 4, 2, '#ff9a2a'], [13, 25, 4, 2, '#ff9a2a']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(8, 11 + b, 8, 13 - b, '#f4f8ff');
      P(9, 8 + b, 2, 2, '#fff'); P(13, 8 + b, 2, 2, '#fff'); P(10, 9 + b, 1, 1, OUTLINE); P(14, 9 + b, 1, 1, OUTLINE);
      P(11, 11 + b, 2, 2, '#ff9a2a');
      P(7, 15, 10, 2, '#5ab8ff');   // little blue scarf
    },
    bunny(ctx, f) {
      const b = f ? 2 : 0;
      shape(ctx, [[8, 1 - b, 3, 8, '#fff4f8'], [13, 1 - b, 3, 8, '#fff4f8'], [6, 8 - b, 12, 9, '#fff4f8'], [8, 16, 8, 8, '#ff8ab0'], [7, 24, 4, 2, '#fff4f8'], [13, 24, 4, 2, '#fff4f8']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(9, 2 - b, 1, 6, '#ffb8d0'); P(14, 2 - b, 1, 6, '#ffb8d0');
      P(9, 11 - b, 2, 2, OUTLINE); P(13, 11 - b, 2, 2, OUTLINE);
      P(11, 14 - b, 2, 1, '#ff8ab0');
      P(8, 16, 8, 2, '#ffd23f');   // yellow woolly scarf
    },
    mics(ctx, f) {   // the Mic Check: frame 0 short, 1 tall, 2 cat (it swaps!)
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      if (f === 0) {
        shape(ctx, [[10, 17, 5, 9, '#e0283a'], [7, 9, 11, 9, '#a8a8b8']]);
        P(9, 12, 2, 2, OUTLINE); P(14, 12, 2, 2, OUTLINE); P(11, 15, 3, 1, OUTLINE);
      } else if (f === 1) {
        shape(ctx, [[11, 8, 2, 17, '#5a5a6a'], [8, 0, 8, 8, '#c0c0d0'], [7, 24, 10, 2, '#3a3a48']]);
        P(9, 3, 2, 2, OUTLINE); P(13, 3, 2, 2, OUTLINE); P(10, 6, 4, 1, OUTLINE);
      } else {
        shape(ctx, [[10, 17, 5, 9, '#ff8ab0'], [7, 8, 11, 10, '#f0c890'], [7, 5, 3, 3, '#f0c890'], [15, 5, 3, 3, '#f0c890']]);
        P(9, 11, 2, 2, '#2a8a4a'); P(14, 11, 2, 2, '#2a8a4a'); P(12, 14, 1, 1, '#ff6a9a');
        P(3, 13, 4, 1, '#fff'); P(18, 13, 4, 1, '#fff');
      }
    },
    bunkerkey(ctx, f) {   // a steel key sticking out of the snow
      shape(ctx, [[6, 20, 12, 5, '#ffffff'], [9, 10, 4, 4, '#9aa0b0'], [10, 14, 2, 7, '#9aa0b0'], [12, 17, 3, 2, '#9aa0b0']]);
      ctx.fillStyle = '#1a1424'; ctx.fillRect(10, 11, 2, 2);
      ctx.fillStyle = f ? '#ffffff' : '#c8e0ff'; ctx.fillRect(8, 8, 2, 2); ctx.fillRect(14, 12, 1, 1);   // glint
    },
    klucky(ctx, f) {    // Klucky Noodle (overworld): tall, BLUE neon hoodie, blue screen face, one pink eye and one blue eye
      hoodieBot(ctx, f, { HO: '#0e1636', HO2: '#18245a', NE: '#3a8aff', zip: '#3ae0ff', band: '#0a1028', face: '#2a5aff', faceTop: '#1438c8',
        eyeL: '#ff3ac8', eyeR: '#3ae0ff', cheek: '#2a5aff', mouth: '#9ad8ff', logo: '#ff3ac8' });
    },
    kungpao(ctx, f) {   // Kungpao Noodle: yellow lizard in a lab suit
      const b = f ? 1 : 0;
      shape(ctx, [[16, 18 - b, 6, 3, '#ffd84a'], [7, 22, 4, 4, '#3a3a48'], [13, 22, 4, 4, '#3a3a48'], [6, 11 + b, 12, 12, '#f4f6fa'], [7, 2 + b, 10, 10, '#ffd84a'], [10, 0 + b, 3, 3, '#ff8a2a']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(7, 3 + b, 10, 2, '#3a3a48'); P(8, 3 + b, 3, 1, '#7af0ff'); P(13, 3 + b, 3, 1, '#7af0ff');   // goggles
      P(9, 7 + b, 2, 2, OUTLINE); P(13, 7 + b, 2, 2, OUTLINE); P(10, 10 + b, 4, 1, '#a86a1a');
      P(12, 11 + b, 1, 12, '#c4c8d4'); P(8, 14 + b, 2, 3, '#5aa0ff'); P(14, 14 + b, 3, 2, '#ffe14d');
    },
    powerpanel(ctx, f) {   // a control panel with blinking lights
      shape(ctx, [[3, 6, 18, 18, '#5a5a6a'], [5, 24, 3, 2, '#3a3a48'], [16, 24, 3, 2, '#3a3a48']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(5, 8, 14, 6, '#0a1a14'); P(6, 12 - f * 2, 1, 1, '#5aff8a'); P(9, 10 + f, 1, 1, '#5aff8a'); P(12, 11 - f, 1, 1, '#5aff8a'); P(15, 9 + f * 2, 1, 1, '#5aff8a');
      P(5, 16, 3, 3, f ? '#ff3a3a' : '#8a1a1a'); P(10, 16, 3, 3, '#ffe14d'); P(15, 16, 3, 3, f ? '#3aa0ff' : '#1a4a8a');
      P(5, 21, 14, 1, '#3a3a48');
    },
    battery(ctx, f) {      // a HUGE battery
      shape(ctx, [[10, 2, 4, 3, '#c0c0d0'], [5, 5, 14, 20, '#2a2a34']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(6, 6, 12, 18, '#2a2a34'); for (let i = 0; i < 4; i++) P(7, 20 - i * 4, 10, 3, i < 3 || f ? '#5aff8a' : '#1a4a2a');
      P(11, 8, 2, 1, '#ffe14d'); P(10, 9, 4, 1, '#ffe14d');
    },
    kaard(ctx, f) {   // Wingding Kaard: the Jester's tall blue brother, with a big swoopy curled hairdo
      const b = f ? 1 : 0;
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      shape(ctx, [[9, 21, 2, 5, '#1a1a3a'], [13, 21, 2, 5, '#1a1a3a'],          // long thin legs
                  [8, 10 + b, 8, 12, '#2a2a6a'],                                  // tall navy coat
                  [9, 4 + b, 6, 7, '#4a7aff'],                                    // blue face
                  [6, 0 + b, 11, 5, '#e8ecff'], [15, 2 + b, 4, 4, '#e8ecff'], [17, 5 + b, 3, 3, '#e8ecff']]);   // swoopy hair + curl
      P(8, 25, 3, 1, '#0a0a1a'); P(13, 25, 3, 1, '#0a0a1a');                        // pointy shoes
      P(7, 1 + b, 3, 2, '#ffffff'); P(10, 0 + b, 5, 1, '#ffffff'); P(18, 6 + b, 1, 1, '#b8c0ff'); P(16, 3 + b, 2, 1, '#b8c0ff');
      P(9, 4 + b, 6, 1, '#c8d0ff');                                                 // fringe swoop
      P(10, 6 + b, 1, 2, OUTLINE); P(13, 6 + b, 1, 2, OUTLINE); P(10, 6 + b, 1, 1, '#fff'); P(13, 6 + b, 1, 1, '#fff');
      P(11, 9 + b, 2, 1, '#1a2a8a');                                                 // a smug little smile
      P(7, 10 + b, 10, 2, '#8a4ad8'); P(7, 12 + b, 2, 1, '#ffd23f'); P(15, 12 + b, 2, 1, '#ffd23f');   // purple jester collar with bells
      P(11, 13 + b, 2, 8, '#4a4a9a'); P(11, 14 + b, 2, 1, '#ffd23f'); P(11, 17 + b, 2, 1, '#ffd23f');   // coat buttons
      P(6, 11 + b, 2, 8, '#2a2a6a'); P(16, 11 + b - (f ? 2 : 0), 2, 8, '#2a2a6a');                     // long arms
      P(6, 19 + b, 2, 2, '#4a7aff'); P(16, 19 + b - (f ? 2 : 0), 2, 2, '#4a7aff');
    },
    coffin(ctx, f) {   // a tall old coffin, wrapped in chains, with a big PADLOCK
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      shape(ctx, [[7, 1, 10, 4, '#4a2a1a'], [5, 5, 14, 8, '#4a2a1a'], [7, 13, 10, 13, '#4a2a1a']]);
      P(8, 2, 8, 3, '#6a3c24'); P(6, 6, 12, 6, '#6a3c24'); P(8, 13, 8, 12, '#6a3c24');
      P(11, 4, 2, 10, '#c8a060'); P(8, 7, 8, 2, '#c8a060');                                  // a gold cross-shaped trim
      P(5, 10, 14, 1, '#a8b0c0'); P(6, 17, 12, 1, '#a8b0c0');                                // chains
      P(9, 15, 6, 6, f ? '#ffe680' : '#e8b02a'); P(10, 12, 4, 4, '#a8b0c0'); P(11, 13, 2, 3, '#6a3c24'); P(11, 17, 2, 2, '#4a2a1a');   // padlock
    },
    coffinopen(ctx, f) {   // the coffin, wide OPEN. The lock is broken. Inside... a glowing keyhole going DOWN.
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      shape(ctx, [[7, 1, 10, 4, '#4a2a1a'], [5, 5, 14, 8, '#4a2a1a'], [7, 13, 10, 13, '#4a2a1a']]);
      P(8, 2, 8, 3, '#0a0408'); P(6, 6, 12, 6, '#0a0408'); P(8, 13, 8, 12, '#0a0408');
      P(10, 8, 4, 4, f ? '#ff4a5a' : '#c81a3a'); P(11, 12, 2, 7, f ? '#ff4a5a' : '#c81a3a');   // a red glowing keyhole
      P(18, 20, 4, 3, '#e8b02a'); P(19, 18, 2, 2, '#a8b0c0'); P(2, 22, 5, 1, '#a8b0c0');     // the broken padlock + chain on the floor
    },
    goldfeather(ctx, f) {   // a GOLDEN FEATHER lying on the floor. It glows a little.
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      shape(ctx, [[6, 22, 3, 3, '#c89a20'], [8, 19, 4, 4, '#f0c040'], [11, 16, 4, 5, '#f0c040'], [14, 14, 4, 4, '#ffd23f'], [17, 13, 2, 2, '#ffe680']]);
      P(8, 23, 9, 1, '#c89a20'); P(9, 21, 1, 1, '#c89a20'); P(12, 18, 1, 1, '#c89a20'); P(15, 15, 1, 1, '#c89a20');   // the stem down the middle
      P(9, 19, 2, 1, '#fff4c0'); P(12, 16, 2, 1, '#fff4c0');
      if (f) { P(18, 9, 1, 3, '#ffffff'); P(17, 10, 3, 1, '#ffffff'); P(5, 17, 1, 1, '#fff4c0'); }   // twinkle!
    },
    omnio(ctx, f) {   // OMNIO, GOD OF EVERYTHING: a robe of light, a starry face, a golden halo and floating hands
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      const b = f ? 1 : 0;
      shape(ctx, [[5, 23, 14, 4, '#f4f0ff'],                                    // a little cloud
                  [7, 14 + b, 10, 10, '#f4f0ff'], [8, 11 + b, 8, 4, '#f4f0ff'],    // robe of light
                  [8, 4 + b, 8, 8, '#f4f0ff'],                                    // hood
                  [1, 13 - b, 3, 3, '#ffe8a0'], [20, 13 + b, 3, 3, '#ffe8a0']]); // floating hands
      P(9, 5 + b, 6, 6, '#1a1448');                                               // the face: night sky
      P(10, 7 + b, 1, 1, '#ffd23f'); P(13, 7 + b, 1, 1, '#ffd23f');               // glowing gold eyes
      P(14, 5 + b, 1, 1, f ? '#ffffff' : '#8a80ff'); P(9, 10 + b, 1, 1, f ? '#8a80ff' : '#ffffff');   // tiny stars
      P(11, 9 + b, 2, 1, '#ffe680');                                              // a starry smile
      P(11, 12 + b, 2, 12, '#ffd23f'); P(7, 22 + b, 10, 1, '#ffd23f');            // gold trim
      P(15, 14 + b, 1, 9, '#c8c0f0');
      P(7, 1 + b, 10, 1, '#ffd23f'); P(6, 2 + b, 1, 1, '#ffd23f'); P(17, 2 + b, 1, 1, '#ffd23f'); P(7, 3 + b, 10, 1, '#c89a20');   // HALO
      P(f ? 5 : 18, f ? 1 : 3, 1, 1, '#5ab8ff'); P(f ? 18 : 5, f ? 2 : 1, 1, 1, '#ff8a5a');   // tiny planets going round
    },
    giantlock(ctx, f) {   // a GIANT padlock with a glowing red keyhole
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      shape(ctx, [[6, 2, 3, 12, '#8a92a8'], [15, 2, 3, 12, '#8a92a8'], [6, 1, 12, 3, '#8a92a8'], [3, 12, 18, 14, '#c8a030']]);
      P(7, 2, 1, 11, '#c8d0e0'); P(7, 1, 10, 1, '#c8d0e0');
      P(4, 13, 16, 2, '#ffe080'); P(4, 24, 16, 1, '#8a6a10');
      P(10, 16, 4, 4, f ? '#ff4a5a' : '#c81a3a'); P(11, 20, 2, 4, f ? '#ff4a5a' : '#c81a3a');   // keyhole
    },
    bigdoor(ctx, f) {   // a huge locked door with a tower and padlock carved on it
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      shape(ctx, [[2, 2, 20, 24, '#4e2e18']]);
      P(3, 3, 18, 22, '#6a3c1c'); P(11, 3, 1, 22, '#3a200e');
      P(8, 6, 8, 14, '#8a5a2a'); P(10, 4, 4, 3, '#8a5a2a'); P(11, 3, 2, 1, '#8a5a2a');   // carved tower
      P(9, 8, 1, 2, '#3a200e'); P(14, 8, 1, 2, '#3a200e'); P(11, 12, 2, 2, '#3a200e');
      P(3, 10, 18, 1, '#a8b0c0'); P(3, 16, 18, 1, '#a8b0c0');                              // chains
      P(9, 14, 6, 6, f ? '#ffe680' : '#e8b02a'); P(10, 11, 4, 4, '#a8b0c0'); P(11, 12, 2, 3, '#6a3c1c'); P(11, 16, 2, 2, '#4e2e18');   // padlock
    },
    fhara(ctx, f) {   // FHARA: a human mechanic with messy orange hair, welding goggles, green overalls and a big wrench
      const b = f ? 1 : 0;
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      shape(ctx, [[8, 20, 3, 5, '#2a5a3a'], [13, 20, 3, 5, '#2a5a3a'],          // legs
                  [7, 11 + b, 10, 10, '#3a8a4a'],                                // overalls
                  [5, 12 + b, 2, 7, '#e8e0d0'], [17, 12 + b, 2, 7, '#e8e0d0'],   // rolled-up sleeves
                  [8, 3 + b, 8, 8, '#f0c090'],                                   // face
                  [7, 1 + b, 10, 4, '#ff7a2a'], [6, 3 + b, 2, 4, '#ff7a2a'], [16, 3 + b, 2, 3, '#ff7a2a']]);   // messy hair
      P(7, 25, 4, 1, '#3a2a1a'); P(13, 25, 4, 1, '#3a2a1a');                    // boots
      P(8, 0 + b, 2, 1, '#ff9a4a'); P(13, 0 + b, 2, 1, '#ff9a4a');              // spiky bits
      P(8, 4 + b, 8, 2, '#3a3a48'); P(9, 4 + b, 2, 2, '#7af0ff'); P(13, 4 + b, 2, 2, '#7af0ff');   // goggles on forehead
      P(10, 7 + b, 1, 1, OUTLINE); P(13, 7 + b, 1, 1, OUTLINE); P(11, 9 + b, 2, 1, '#a0503a');     // eyes + grin
      P(8, 11 + b, 8, 1, '#e8e0d0'); P(9, 13 + b, 6, 4, '#4aa05a'); P(11, 14 + b, 2, 1, '#ffd23f');  // shirt collar, bib + button
      P(5, 19 + b, 2, 2, '#f0c090'); P(17, 19 + b, 2, 2, '#f0c090');            // hands
      P(18, 13 + b - (f ? 1 : 0), 2, 9, '#a8b0c0'); P(17, 12 + b - (f ? 1 : 0), 4, 2, '#a8b0c0');  // big wrench
    },
    kaarla(ctx, f) {   // WINGDING KAARLA: Kaard's twin sister. Blue, VERY stylish, long swoopy white hair and star sunglasses
      const b = f ? 1 : 0;
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      shape(ctx, [[9, 21, 2, 5, '#1a1a3a'], [13, 21, 2, 5, '#1a1a3a'],          // long legs
                  [7, 15 + b, 10, 7, '#8a3ad8'],                                 // flared purple coat-dress
                  [8, 10 + b, 8, 6, '#2a2a6a'],                                  // navy top
                  [9, 4 + b, 6, 7, '#4a7aff'],                                   // blue face
                  [6, 0 + b, 12, 5, '#e8ecff'], [4, 3 + b, 3, 13, '#e8ecff'], [16, 2 + b, 3, 5, '#e8ecff']]);   // long swoopy hair
      P(8, 25, 3, 1, '#ff5ab4'); P(13, 25, 3, 1, '#ff5ab4');                    // pink pointy shoes
      P(7, 1 + b, 4, 1, '#ffffff'); P(4, 14 + b, 2, 3, '#e8ecff'); P(3, 16 + b, 2, 1, '#b8c0ff');   // shine + curl at the end
      P(9, 4 + b, 6, 1, '#c8d0ff');                                              // fringe swoop
      P(9, 6 + b, 3, 2, '#ff5ab4'); P(13, 6 + b, 3, 2, '#ff5ab4'); P(12, 6 + b, 1, 1, '#ff5ab4');   // pink star sunglasses
      P(10, 6 + b, 1, 1, '#ffd0ec'); P(14, 6 + b, 1, 1, '#ffd0ec');
      P(11, 9 + b, 2, 1, '#1a2a8a');                                             // cool smile
      P(7, 10 + b, 10, 2, '#ffd23f'); P(11, 12 + b, 2, 2, '#ff5ab4');            // gold collar + pink bow
      P(7, 17 + b, 10, 1, '#ffd23f'); P(8, 21 + b, 8, 1, '#ffd23f');              // gold trim
      P(6, 11 + b, 2, 7, '#2a2a6a'); P(16, 11 + b - (f ? 2 : 0), 2, 7, '#2a2a6a');
      P(6, 18 + b, 2, 2, '#4a7aff'); P(16, 18 + b - (f ? 2 : 0), 2, 2, '#4a7aff');
      P(17, 14 + b - (f ? 2 : 0), 4, 6, '#ffffff'); P(18, 15 + b - (f ? 2 : 0), 2, 4, '#4a7aff');   // a BLUE playing card
    },
    annetmum(ctx, f) {   // Annet's MUM: tall, PINK neon hoodie, happy pink screen face
      hoodieBot(ctx, f, { HO: '#c81a8a', HO2: '#ff3ab4', NE: '#ff8ad8', zip: '#ffe0f4', band: '#a01070', face: '#ff7ad0', faceTop: '#c83a9a',
        eyeL: '#1a8aff', eyeR: '#ffffff', cheek: '#ffc0ec', mouth: '#6a0a4a', logo: '#3ae0ff' });
    },
    spamdad(ctx, f) {   // Le Spam's DAD: an old puppet in a green suit, bowler hat, bushy moustache, round glasses
      const b = f ? 1 : 0;
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(8, 0, 1, 6 + b, '#d8d8e8'); P(15, 0, 1, 12 + b, '#d8d8e8');                 // his old puppet strings
      shape(ctx, [[8, 21, 3, 5, '#f4f2ee'], [13, 21, 3, 5, '#f4f2ee'], [7, 12 + b, 10, 10, '#2a5a3a'], [5, 13 + b, 2, 7, '#1a4a2a'], [17, 13 + b, 2, 7, '#1a4a2a'],
                  [7, 4 + b, 10, 9, '#f4f2ee'], [6, 3 + b, 12, 2, '#6a4a2a'], [8, 0 + b, 8, 4, '#6a4a2a']]);
      P(7, 25, 4, 1, '#3a2a1a'); P(13, 25, 4, 1, '#3a2a1a');                         // shoes
      P(8, 6 + b, 3, 3, OUTLINE); P(13, 6 + b, 3, 3, OUTLINE); P(9, 7 + b, 1, 1, '#c8e8ff'); P(14, 7 + b, 1, 1, '#c8e8ff'); P(11, 7 + b, 2, 1, OUTLINE);   // round glasses
      P(8, 10 + b, 8, 2, '#9a9aa8'); P(7, 11 + b, 2, 1, '#9a9aa8'); P(15, 11 + b, 2, 1, '#9a9aa8');   // bushy grey moustache
      P(8, 12 + b, 1, 1, '#c8a0e0'); P(15, 12 + b, 1, 1, '#c8a0e0');                 // puppet jaw lines
      P(11, 13 + b, 2, 2, '#e0283a'); P(11, 15 + b, 2, 6, '#f4f2ee'); P(11, 16 + b, 2, 1, '#ffd23f'); P(11, 19 + b, 2, 1, '#ffd23f');   // red bow tie, shirt, buttons
      P(5, 20 + b, 2, 2, '#f4f2ee'); P(17, 20 + b, 2, 2, '#f4f2ee');
      P(8, 2 + b, 8, 1, '#3a2a1a');                                                   // hat band
    },
    spammum(ctx, f) {   // Le Spam's MUM: a puppet with curly lavender hair, a purple dress and pearls
      const b = f ? 1 : 0;
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(8, 0, 1, 6 + b, '#d8d8e8'); P(15, 0, 1, 12 + b, '#d8d8e8');
      shape(ctx, [[9, 22, 2, 4, '#f4f2ee'], [13, 22, 2, 4, '#f4f2ee'], [6, 13 + b, 12, 10, '#8a3ad8'], [5, 20 + b, 14, 3, '#8a3ad8'],
                  [4, 14 + b, 2, 6, '#8a3ad8'], [18, 14 + b, 2, 6, '#8a3ad8'],
                  [7, 4 + b, 10, 9, '#f4f2ee'], [5, 1 + b, 14, 5, '#c8b0f0'], [5, 5 + b, 3, 6, '#c8b0f0'], [16, 5 + b, 3, 6, '#c8b0f0']]);
      P(6, 2 + b, 2, 2, '#e0d0ff'); P(10, 1 + b, 2, 2, '#e0d0ff'); P(14, 2 + b, 2, 2, '#e0d0ff');   // curls
      P(9, 7 + b, 2, 2, OUTLINE); P(13, 7 + b, 2, 2, OUTLINE); P(8, 6 + b, 1, 1, OUTLINE); P(15, 6 + b, 1, 1, OUTLINE);   // eyes + lashes
      P(10, 10 + b, 4, 1, '#ff3a8a'); P(9, 9 + b, 1, 1, '#ff3a8a'); P(14, 9 + b, 1, 1, '#ff3a8a');    // pink lipstick smile
      P(8, 9 + b, 1, 1, '#ffb0d0'); P(15, 9 + b, 1, 1, '#ffb0d0');                                    // rosy cheeks
      for (let i = 0; i < 5; i++) P(8 + i * 2, 13 + b, 1, 1, '#ffffff');                              // pearl necklace
      P(6, 18 + b, 12, 1, '#ff5ab4'); P(4, 20 + b, 2, 2, '#f4f2ee'); P(18, 20 + b, 2, 2, '#f4f2ee');
      P(8, 25, 4, 1, '#5a1a8a'); P(12, 25, 4, 1, '#5a1a8a');
    },
    starkeeper(ctx, f) {   // Twinkle, the star-shaped shopkeeper
      const b = f ? 1 : 0;
      shape(ctx, [[9, 2 + b, 6, 6, '#3ad86a'], [3, 8 + b, 18, 6, '#3ad86a'], [7, 14 + b, 10, 5, '#3ad86a'], [5, 19 + b, 5, 6, '#3ad86a'], [14, 19 + b, 5, 6, '#3ad86a']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(9, 9 + b, 2, 3, '#0a2a14'); P(13, 9 + b, 2, 3, '#0a2a14'); P(10, 13 + b, 4, 1, '#0a2a14');
      P(8, 1 + b, 8, 2, '#ffd23f'); P(7, 0 + b, 2, 2, '#ffd23f'); P(15, 0 + b, 2, 2, '#ffd23f');   // a little crown
      P(4, 9 + b, 2, 1, '#8affb0'); P(10, 3 + b, 2, 1, '#8affb0');
    },
    launchtube(ctx, f) {   // the blue launch tube in the floor
      shape(ctx, [[3, 16, 18, 9, '#6a6a7a']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(5, 18, 14, 5, '#0a1a3a'); P(6, 19, 12, 3, f ? '#3aa0ff' : '#2a70c8');
      P(8, 8 + f * 2, 1, 6, 'rgba(160,220,255,0.7)'); P(15, 6 + f * 3, 1, 8, 'rgba(160,220,255,0.7)'); P(12, 10 - f, 1, 5, 'rgba(160,220,255,0.7)');
    },
    bluetank(ctx, f) {   // looks like the green tanks... but it's BLUE inside (camouflaged!)
      shape(ctx, [[4, 2, 16, 3, '#6a6a7a'], [5, 5, 14, 17, '#2a5a4a'], [4, 22, 16, 4, '#6a6a7a']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(6, 8, 12, 14, '#3ab88a'); P(6, 5, 1, 17, '#c8ffe8');
      P(8, 12, 8, 8, '#3aa0c8');                       // a little patch of BLUE showing through
      P(9 + f, 18 - f * 3, 2, 2, '#c8f0ff'); P(14 - f, 12 + f * 2, 1, 1, '#c8f0ff');
    },
    redtube(ctx, f) {   // the RED TUBE (don't touch it!)
      shape(ctx, [[4, 0, 16, 3, '#6a6a7a'], [5, 3, 14, 20, '#5a1a1a'], [4, 23, 16, 3, '#6a6a7a']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(6, 5, 12, 18, f ? '#ff3a3a' : '#e02a2a'); P(6, 3, 1, 20, '#ffc8c8');
      P(10, 18 - f * 4, 2, 2, '#ffc8c8'); P(14, 10 + f * 3, 1, 1, '#ffc8c8');
    },
    brokentube(ctx) {   // a smashed old test tube
      shape(ctx, [[4, 20, 16, 5, '#5a5a6a'], [5, 12, 3, 8, '#8ab0c0'], [15, 9, 3, 11, '#8ab0c0'], [9, 16, 3, 4, '#8ab0c0']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(2, 24, 2, 1, '#c8e0f0'); P(20, 23, 2, 1, '#c8e0f0'); P(12, 25, 1, 1, '#c8e0f0');   // glass bits
      P(15, 9, 1, 1, '#ffffff'); P(5, 12, 1, 1, '#ffffff');
      P(6, 18, 2, 6, '#3a8a3a'); P(5, 15, 1, 4, '#3a8a3a');   // a vine growing out
    },
    vines(ctx, f) {     // vines growing out of the floor
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      for (const [x, h] of [[4, 14], [9, 20], [14, 11], [18, 17]]) {
        P(x, 26 - h, 2, h, '#2a7a2a');
        for (let y = 26 - h; y < 26; y += 4) P(x + ((y / 4) % 2 ? 2 : -2), y + (f ? 1 : 0), 2, 2, '#4ab84a');
      }
      P(9, 6, 2, 2, '#ffffff');   // a little white flower
    },
    ropeladder(ctx) {   // an old rope ladder
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(7, 0, 1, 26, '#8a6a3a'); P(16, 0, 1, 26, '#8a6a3a');
      for (let y = 2; y < 26; y += 4) P(7, y, 10, 1, '#a88a5a');
    },
    labtank(ctx, f) {   // a glass tank of bubbling green liquid
      shape(ctx, [[4, 2, 16, 3, '#6a6a7a'], [5, 5, 14, 17, '#2a5a3a'], [4, 22, 16, 4, '#6a6a7a']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(6, 8, 12, 14, '#3ac86a'); P(6, 5, 1, 17, '#c8ffe0');
      P(9 + f, 18 - f * 3, 2, 2, '#c8ffe0'); P(14 - f, 12 + f * 2, 1, 1, '#c8ffe0'); P(11, 9 + f, 1, 1, '#c8ffe0');
    },
    ironshell(ctx, f) {   // OLD IRONSHELL: an old turtle in iron armour, long pink hair, a little beard, and a GIANT hammer
      const b = f ? 1 : 0;
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      const SK = '#7ab85a', SKd = '#5a9040', IR = '#8a92a4', IRd = '#5a6274', IRl = '#c0c8d8', PK = '#ff8ac8', PKd = '#d8609a';
      shape(ctx, [[18, 6, 2, 20, '#6a4a2a'], [14, 0, 10, 7, IRd],                                     // giant hammer (behind)
                  [4, 9 + b, 4, 14, PK],                                                              // long pink hair down his back
                  [5, 12 + b, 12, 11, IR], [3, 14 + b, 3, 7, IRd], [16, 14 + b, 3, 6, SK],             // iron armour shell + arms
                  [7, 22, 3, 4, SK], [12, 22, 3, 4, SK],                                              // stubby turtle legs
                  [6, 4 + b, 10, 9, SK]]);                                                            // old turtle head
      P(14, 1, 10, 1, IRl); P(15, 2, 1, 4, IRl); P(22, 2, 1, 4, '#3a4252');                          // hammer shine
      P(5, 3 + b, 12, 3, PK); P(5, 5 + b, 3, 6, PK); P(7, 3 + b, 8, 1, '#ffb8e0');                    // long pink hair on top
      P(8, 7 + b, 2, 2, OUTLINE); P(12, 7 + b, 2, 2, OUTLINE); P(8, 6 + b, 2, 1, PKd); P(12, 6 + b, 2, 1, PKd);   // eyes + bushy brows
      P(9, 10 + b, 4, 1, SKd);                                                                        // wrinkly smile
      P(9, 11 + b, 4, 2, PK); P(10, 13 + b, 2, 1, PK);                                                // a little pink beard
      for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) P(7 + i * 3, 15 + j * 4 + b, 1, 1, IRl);   // rivets on the armour
      P(5, 12 + b, 12, 1, IRl); P(6, 18 + b, 10, 1, IRd);                                             // armour plates
      P(17, 16 + b, 2, 2, SKd);                                                                       // hand on the hammer
    },
    scythehammer(ctx, f) {   // looks like an old HAMMER leaning on the wall... but a SCYTHE blade is hiding inside
      shape(ctx, [[11, 6, 3, 20, '#7a5030'], [5, 2, 15, 7, '#8a92a4']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(5, 2, 15, 2, '#c8d0e0'); P(5, 7, 15, 2, '#5a6274'); P(12, 6, 1, 20, '#a8703a');
      P(4, 4, 1, 3, '#e8f0ff'); P(3, 5, 1, 3, '#e8f0ff'); P(2, 7, 1, 2, '#e8f0ff');   // a sneaky curved blade peeking out
      P(11, 10, 3, 1, '#4a2a14'); P(11, 14, 3, 1, '#4a2a14'); P(11, 18, 3, 1, '#4a2a14');
      if (f) P(4, 5, 1, 1, '#ffffff');                                               // glint!
    },
    workbench(ctx, f) {   // a messy workbench covered in tools, wires and robot bits
      shape(ctx, [[1, 12, 22, 4, '#8a5a2a'], [2, 16, 2, 10, '#5a3a1a'], [20, 16, 2, 10, '#5a3a1a']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(1, 12, 22, 1, '#b07a3a');
      P(3, 9, 5, 3, '#c0c8d8'); P(4, 8, 1, 1, '#c0c8d8');                       // a spanner
      P(10, 8, 4, 4, '#3a3a48'); P(11, 9, 2, 2, f ? '#ff5ad8' : '#3ae0ff');      // a glowing robot eye
      P(16, 10, 6, 2, '#ff3ab4'); P(16, 9, 2, 1, '#3ae0ff');                     // a neon glove, half finished
      P(6, 11, 1, 1, '#ffe14d'); P(14, 11, 1, 1, '#ffe14d');                     // screws
      P(8, 16, 10, 1, '#1a1a22'); P(17, 17, 1, 6, '#1a1a22');                    // a dangling cable
    },
    robotframe(ctx, f) {   // a half-built robot body on a stand
      shape(ctx, [[10, 22, 4, 4, '#3a3a48'], [11, 14, 2, 8, '#6a6e7a'], [7, 8, 10, 7, '#9aa2b4'], [8, 1, 8, 7, '#c0c8d8']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(9, 3, 6, 3, '#1a1a2a'); if (f) { P(10, 4, 1, 1, '#3ae0ff'); P(13, 4, 1, 1, '#3ae0ff'); }   // screen face flickering on
      P(8, 9, 8, 1, '#6a6e7a'); P(10, 11, 4, 2, '#3a3a48'); P(11, 11, 2, 2, f ? '#ffe14d' : '#5a4a1a');
      P(5, 9, 2, 1, '#ff3a3a'); P(17, 10, 2, 1, '#3aa0ff');                       // loose wires
    },
    labpc(ctx, f) {     // a big old computer
      shape(ctx, [[3, 6, 18, 14, '#8a8a9a'], [5, 20, 14, 6, '#5a5a6a']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(5, 8, 14, 10, '#0a2a1a'); P(6, 9, 8, 1, '#5aff8a'); P(6, 11, 10, 1, '#5aff8a'); P(6, 13, 5, 1, '#5aff8a');
      if (f) P(12, 13, 2, 1, '#5aff8a');
      P(7, 22, 10, 1, '#3a3a48'); P(7, 24, 10, 1, '#3a3a48');
    },
    goldkey(ctx, f) {   // a little gold key lying on the ground
      shape(ctx, [[7, 18, 5, 5, '#ffd23f'], [12, 20, 7, 2, '#ffd23f'], [16, 22, 2, 2, '#ffd23f'], [18, 22, 1, 2, '#ffd23f']]);
      ctx.fillStyle = '#8a6a10'; ctx.fillRect(9, 20, 1, 1);
      ctx.fillStyle = f ? '#ffffff' : '#fff8c0'; ctx.fillRect(8, 18, 1, 1); ctx.fillRect(15, 20, 1, 1);
    },
    oldtv(ctx, f) {   // Channel Zero, small
      shape(ctx, [[3, 8, 18, 15, '#6a4a2a'], [10, 2, 1, 6, '#c0c0d0'], [14, 3, 1, 5, '#c0c0d0'], [5, 23, 2, 3, '#3a2a18'], [17, 23, 2, 3, '#3a2a18']]);
      ctx.fillStyle = '#8a8a9a'; ctx.fillRect(5, 10, 11, 11);
      ctx.fillStyle = '#ccc'; for (let i = 0; i < 12; i++) ctx.fillRect(5 + ((i * 7 + f * 3) % 11), 10 + ((i * 5 + f) % 11), 1, 1);
      ctx.fillStyle = '#e8b02a'; ctx.fillRect(17, 11, 2, 2); ctx.fillRect(17, 15, 2, 2);
    },
    turqtree(ctx, f) {   // the SECRET turquoise tree in Frostfold
      shape(ctx, [[10, 20, 4, 7, '#5a3a22'], [3, 13, 18, 8, '#2ac8c0'], [6, 7, 12, 7, '#3ae0d8'], [9, 2, 6, 6, '#3ae0d8']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(3, 13, 18, 1, '#ffffff'); P(6, 7, 12, 1, '#ffffff'); P(9, 2, 6, 1, '#ffffff');   // snow on top
      P(7, 16, 2, 2, f ? '#c8fff8' : '#7af0e8'); P(15, 10, 2, 2, f ? '#7af0e8' : '#c8fff8');   // sparkles
    },
    fishgirl(ctx, f) {   // Coralie, Wingding Jester's wife
      const b = f ? 1 : 0;
      shape(ctx, [[6, 3 + b, 12, 11, '#3ac8c0'], [3, 6 + b, 3, 5, '#2aa8a0'], [18, 6 + b, 3, 5, '#2aa8a0'], [11, 0 + b, 4, 3, '#2aa8a0'],
        [7, 14, 10, 10, '#c86ad8'], [5, 24, 6, 2, '#3ac8c0'], [13, 24, 6, 2, '#3ac8c0']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(8, 6 + b, 3, 3, '#fff'); P(13, 6 + b, 3, 3, '#fff'); P(9, 7 + b, 2, 2, OUTLINE); P(14, 7 + b, 2, 2, OUTLINE);   // big eyes
      P(10, 11 + b, 4, 1, '#ff6a9a');                       // smile
      P(7, 9 + b, 2, 1, '#ff9ac8'); P(15, 9 + b, 2, 1, '#ff9ac8');   // blush
      P(15, 3 + b, 3, 2, '#ffe8f0'); P(16, 2 + b, 1, 1, '#ffffff');   // seashell hairclip
      P(8, 4 + b, 2, 1, '#7af0e8'); P(12, 12 + b, 2, 1, '#7af0e8');  // scale sparkles
      P(7, 14, 10, 1, '#e8a0f0'); P(11, 17, 2, 2, '#ffd23f');        // dress and a little star
    },
    grandspam(ctx, f) {   // Le Grand Spam, small (hanging on strings)
      const k = HEROES.lespam.colors, j = f ? 1 : 0;
      ctx.fillStyle = 'rgba(230,230,250,0.7)'; ctx.fillRect(3, 0, 1, 12 + j); ctx.fillRect(20, 0, 1, 12 - j); ctx.fillRect(12, 0, 1, 2);
      shape(ctx, [[8, 2, 8, 4, k.hat], [7, 6, 10, 7, k.skin], [6, 13, 12, 7, k.suit], [2, 12 + j, 4, 2, k.suit], [18, 12 - j, 4, 2, k.suit],
        [7, 20, 10, 2, k.shorts], [8, 22, 2, 4, k.skin], [14, 22, 2, 4, k.skin]]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(13, 8, 2, 2, k.monocle); P(9, 8, 1, 1, OUTLINE); P(9, 11, 6, 1, OUTLINE); P(10, 13, 4, 1, k.tie); P(8, 3, 8, 1, k.hatBand);
    },
    nerida(ctx, f) {   // Nerida, Coralie's big sister
      const b = f ? 1 : 0;
      shape(ctx, [[5, 4 + b, 14, 16, '#1a2a6a'], [6, 3 + b, 12, 11, '#2a4a9a'], [3, 6 + b, 3, 5, '#1a2a6a'], [18, 6 + b, 3, 5, '#1a2a6a'],
        [7, 14, 10, 11, '#1a6a7a'], [21, 2, 2, 24, '#ffd23f']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(8, 6 + b, 3, 2, '#ffe680'); P(13, 6 + b, 3, 2, '#ffe680'); P(9, 6 + b, 1, 2, OUTLINE); P(14, 6 + b, 1, 2, OUTLINE);
      P(10, 11 + b, 4, 1, OUTLINE);
      P(7, 1 + b, 2, 3, '#ff6a4a'); P(11, 0 + b, 2, 4, '#ff6a4a'); P(15, 1 + b, 2, 3, '#ff6a4a');   // coral crown
      P(20, 1, 4, 1, '#ffd23f');
    },
    puddlepup(ctx, f) {
      const b = f ? 1 : 0;
      shape(ctx, [[5, 16, 14, 9, '#5ab8ff'], [6, 7 + b, 12, 10, '#5ab8ff'], [4, 6 + b, 3, 6, '#3a8ae0'], [17, 6 + b, 3, 6, '#3a8ae0'], [19, 15 - b, 3, 2, '#3a8ae0']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(9, 10 + b, 2, 2, OUTLINE); P(14, 10 + b, 2, 2, OUTLINE); P(11, 13 + b, 2, 1, OUTLINE); P(12, 14 + b, 1, 2, '#ff8ab0');
    },
    jellybelle(ctx, f) {
      const b = f ? 1 : 0;
      ctx.fillStyle = '#ff9ac8';
      for (let i = 0; i < 4; i++) ctx.fillRect(7 + i * 3 + (i % 2 ? b : -b), 14, 2, 11);
      shape(ctx, [[5, 5 + b, 14, 9, '#ff8ab8'], [8, 3 + b, 8, 3, '#ff8ab8']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(9, 8 + b, 2, 2, OUTLINE); P(14, 8 + b, 2, 2, OUTLINE); P(11, 11 + b, 3, 1, '#c84a7a');
    },
    shellby(ctx, f) {
      const b = f ? 1 : 0;
      shape(ctx, [[3, 12, 15, 11, '#3a7a3a'], [17, 12 + b, 6, 6, '#a8c87a'], [4, 23, 3, 3, '#a8c87a'], [14, 23, 3, 3, '#a8c87a']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(5, 14, 4, 3, '#5a9a4a'); P(11, 14, 4, 3, '#5a9a4a'); P(8, 18, 4, 3, '#5a9a4a');
      P(19, 13 + b, 1, 1, OUTLINE); P(21, 13 + b, 1, 1, OUTLINE); P(18, 16 + b, 4, 2, '#ffffff');
    },
    monsterkid(ctx, f) {   // Tiny Tok: round orange kid, one curly horn, big green scarf
      const b = f ? 1 : 0;
      shape(ctx, [[8, 22, 3, 4, '#c86a1a'], [14, 22, 3, 4, '#c86a1a'], [6, 9 + b, 13, 14, '#ffa040'], [3, 15 + b, 4, 3, '#ffa040'], [18, 15 - b, 4, 3, '#ffa040'],
        [13, 4 + b, 3, 5, '#ffe07a'], [15, 3 + b, 3, 2, '#ffe07a'], [5, 17 + b, 15, 3, '#3ac86a'], [16, 19 + b, 3, 5, '#3ac86a']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(8, 12 + b, 3, 3, '#fff'); P(13, 12 + b, 3, 3, '#fff'); P(9, 13 + b, 2, 2, OUTLINE); P(14, 13 + b, 2, 2, OUTLINE);
      P(11, 16 + b, 2, 1, OUTLINE); P(6, 20 + b, 13, 1, '#2a9a4a');
    },
    bookshelf(ctx, f) {
      shape(ctx, [[2, 2, 20, 23, '#6a3c1c']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(3, 3, 18, 21, '#3a200e');
      P(3, 9, 18, 2, '#6a3c1c'); P(3, 17, 18, 2, '#6a3c1c');   // shelves
      const books = [[4,'#c84a4a'],[6,'#4a7ac8'],[8,'#e8b02a'],[10,'#5ab05a'],[13,'#a85ac8'],[15,'#c87a3a'],[17,'#4ab0b0']];
      for (const [x, c] of books) { P(x, 4, 2, 5, c); P(x + 1, 12, 2, 5, c); }
      P(5, 20, 3, 4, '#8a6a4a'); P(9, 21, 6, 3, '#c8a878');   // a teapot-ish lump and a stack of paper
      // the SECRET book: pink, sticking out a little, and twinkling
      P(16, 19, 3, 5, f ? '#ffb0dc' : '#ff6ab0'); P(16, 21, 3, 1, '#ffe680');
      if (f) { P(20, 18, 1, 1, '#fff6c0'); P(15, 17, 1, 1, '#fff6c0'); }
    },
    chest(ctx) {
      shape(ctx, [[4, 12, 16, 12, '#8a5a2a'], [4, 8, 16, 5, '#a8703a']]);
      ctx.fillStyle = '#e8b02a'; ctx.fillRect(4, 13, 16, 2); ctx.fillRect(11, 12, 2, 5);
      ctx.fillStyle = '#c8e8ff'; ctx.fillRect(5, 8, 14, 1);   // frost on the lid
    },
    blueprint(ctx) {
      shape(ctx, [[6, 10, 2, 16, '#8a5a2a'], [16, 10, 2, 16, '#8a5a2a'], [3, 3, 18, 14, '#2a5aa8']]);
      const P = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
      P(9, 5, 6, 5, '#c8e0ff'); P(10, 6, 4, 3, '#2a5aa8');   // drawing of a padlock
      P(8, 9, 8, 6, '#c8e0ff'); P(11, 11, 2, 2, '#2a5aa8');
      P(4, 15, 6, 1, '#c8e0ff'); P(14, 4, 5, 1, '#c8e0ff');
    },
    sign(ctx) {
      shape(ctx, [[11, 16, 2, 9, '#6a3c1c'], [4, 9, 16, 8, '#9a6a3a']]);
      ctx.fillStyle = '#6a3c1c';
      ctx.fillRect(6, 11, 12, 1); ctx.fillRect(6, 14, 9, 1);
    },
    save(ctx, f) {
      const g = ['#ffe680', '#fff6c0'][f];
      shape(ctx, [[10, 4, 4, 2, g], [8, 6, 8, 4, g], [6, 10, 12, 4, g], [8, 14, 8, 4, g], [10, 18, 4, 2, g]]);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(9, 8, 2, 4);
      ctx.fillStyle = '#e8b02a';
      ctx.fillRect(14, 12, 2, 4);
    },
  };

  function other(key, frame = 0) {
    const id = `obj:${key}:${frame}`;
    if (!cache[id]) {
      const c = makeCanvas(24, 28);
      others[key](c.getContext('2d'), frame);
      cache[id] = c;
    }
    return cache[id];
  }

  // Draw an object with feet at (x, y).
  function drawOther(ctx, key, x, y, frame = 0, bob = 0, scale = 1) {
    if (key === 'ironshell') {   // drawn in ULTRA detail
      const w = Math.round(24 * scale), h = Math.round(28 * scale);
      ctx.save(); ctx.imageSmoothingEnabled = false;   // crisp pixels
      ctx.drawImage(ironshellHD(frame), Math.round(x - 12 * scale), Math.round(y - 27 * scale) + bob, w, h);
      ctx.restore();
      return;
    }
    if (scale !== 1) {   // a TALL character (like Annet's mum)
      const w = Math.round(24 * scale), h = Math.round(28 * scale);
      ctx.drawImage(other(key, frame), Math.round(x - 12 * scale), Math.round(y - 27 * scale) + bob, w, h);
      return;
    }
    ctx.drawImage(other(key, frame), Math.round(x) - 12, Math.round(y) - 27 + bob);
  }

  return { hero, drawHero, other, drawOther, shape };
})();
