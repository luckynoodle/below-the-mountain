// ============================================================
//  BATTLES: pick moves, then dodge attacks with your yellow SOUL and block them with its SPADE.
// ============================================================

// ---------- Big battle drawings ----------
function drawBigEnemy(ctx, key, X, Y, s, mood, t) {
  const r = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(X + x * s), Math.round(Y + y * s), Math.ceil(w * s), Math.ceil(h * s)); };
  const o = (x, y, w, h, c) => { r(x - 1, y - 1, w + 2, h + 2, OUTLINE); };
  if (key === 'cooler') {
    const parts = [
      [-8, -41, 16, 15, '#7ad0ff'], [-3, -26, 6, 3, '#5ab0e0'],
      [-10, -23, 20, 22, '#e8eef5'], [-13, -17, 3, 4, '#3a7aff'], [10, -17, 3, 4, '#ff4a4a'],
      [-10, -2, 20, 2, '#8a92a0'],
    ];
    parts.forEach(p => o(...p));
    parts.forEach(p => r(...p));
    const level = -36 + Math.sin(t / 15) * 1.5;
    r(-7, level, 14, -26 - level - 1 + 0, '#3aa0f0');
    r(-6, -40, 2, 10, '#c8f0ff');                         // jug shine
    for (let i = 0; i < 3; i++) r(-4 + i * 3, level + 3 + ((t / 6 + i * 4) % 8), 1, 1, '#e0f8ff');  // bubbles
    r(6, -22, 3, 20, '#c0c8d4');                          // body shade
    const e = '#1a2a3a';
    if (mood === 'evil') {
      r(-7, -19, 4, 1, e); r(3, -19, 4, 1, e);
      r(-6, -18, 2, 2, '#ff2a4a'); r(4, -18, 2, 2, '#ff2a4a');
      r(-6, -12, 12, 3, e); r(-5, -12, 1, 1, '#fff'); r(-2, -12, 1, 1, '#fff'); r(1, -12, 1, 1, '#fff'); r(4, -12, 1, 1, '#fff');
    } else {
      r(-6, -18, 1, 1, e); r(-5, -19, 1, 1, e); r(-4, -18, 1, 1, e);
      r(4, -18, 1, 1, e); r(5, -19, 1, 1, e); r(6, -18, 1, 1, e);
      r(-4, -13, 8, 1, e); r(-5, -14, 1, 1, e); r(4, -14, 1, 1, e);
    }
    r(-9, -6, 18, 1, '#c0c8d4');
  }
  if (key === 'toaster') {
    const parts = [
      [-15, -24, 30, 23, '#c8ccd8'], [-12, -1, 4, 2, '#3a3a48'], [8, -1, 4, 2, '#3a3a48'],
      [15, -18, 4, 2, '#3a3a48'], [17, -20, 3, 6, '#e0283a'],
      [-2, -36, 4, 6, '#e0283a'], [-4, -32, 8, 3, '#e0283a'],
    ];
    parts.forEach(p => o(...p));
    parts.forEach(p => r(...p));
    const pop = mood === 'evil' ? 0 : Math.max(0, Math.sin(t / 25)) * 4;
    r(-11, -29 - pop, 9, 6, '#e8b06a'); r(2, -29 - pop, 9, 6, '#e8b06a');      // toast poking out
    r(-11, -29 - pop, 9, 1, '#5a3418'); r(2, -29 - pop, 9, 1, '#5a3418');
    r(-13, -24, 26, 2, '#3a3a48');                                         // slots
    r(-14, -22, 3, 20, '#ffffff');                                        // shine
    r(9, -22, 5, 20, '#9aa0b0');
    const e = '#1a1a24';
    r(-8, -16, 4, 1, e); r(4, -16, 4, 1, e);                              // stern brows
    r(-7, -14, 2, 2, e); r(5, -14, 2, 2, e);
    r(-5, -8, 10, 1, e); r(-6, -9, 1, 1, e); r(5, -9, 1, 1, e);
  }
  if (key === 'breadking') {
    const toasted = mood === 'toasted';
    const crust = toasted ? '#7a3a10' : '#c8803a', inside = toasted ? '#b8702a' : '#e8b06a';
    const parts = [[-22, -34, 44, 34, crust], [-18, -38, 36, 6, crust], [-26, -16, 5, 10, crust], [21, -16, 5, 10, crust]];
    parts.forEach(p => o(...p)); parts.forEach(p => r(...p));
    r(-18, -32, 36, 28, inside);
    for (let i = 0; i < 3; i++) r(-14 + i * 12, -37, 6, 2, toasted ? '#5a2a08' : '#a8602a');   // slash marks
    // crown
    const g = '#ffd23f';
    o(-12, -50, 24, 10, g); r(-12, -46, 24, 6, g); r(-12, -50, 4, 4, g); r(-2, -52, 4, 6, g); r(8, -50, 4, 4, g);
    r(-1, -45, 2, 2, '#e0283a');
    // face
    const e = '#3a1a08';
    if (toasted) {
      r(-10, -24, 6, 2, e); r(4, -24, 6, 2, e);                       // happy closed eyes
      r(-6, -14, 12, 2, e); r(-8, -16, 2, 2, e); r(6, -16, 2, 2, e);
      r(-16, -36, 32, 4, '#ffe680'); r(-6, -32, 4, 6, '#ffe680'); r(8, -32, 3, 4, '#ffe680');   // melting butter
    } else {
      r(-11, -27, 7, 1, e); r(4, -27, 7, 1, e);
      r(-9, -25, 3, 3, e); r(6, -25, 3, 3, e);
      r(-6, -14, 12, 2, e); r(-7, -13, 1, 2, e); r(6, -13, 1, 2, e);
    }
    r(24, -30, 2, 18, '#c0c0d0'); r(23, -32, 4, 3, '#ffd23f');           // butter-knife sceptre
  }
  if (key === 'mirrorcrew') {
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    [['lespam', -34, -6], ['annet', 0, 0], ['jester', 34, -6]].forEach(([k, dx, dy], i) => {
      const bob = Math.floor(t / 15 + i) % 2;
      ctx.drawImage(mirrorSprite(k), X + dx * s / 3.2 * 2 - 30, Y - 90 + dy - bob * 3, 60, 90);
    });
    ctx.restore();
  }
  if (key === 'ironshell') {   // OLD IRONSHELL: his detailed pixel-art sprite, big, with a little bounce
    const bob = Math.round(Math.sin(t / 14) * 2);
    Sprites.drawOther(ctx, 'ironshell', X, Y + bob, Math.floor(t / 30) % 2, 0, 5.5);
  }
  if (key === 'kaard') {   // WINGDING KAARD: tall blue jester brother with a huge swoopy curled hairdo
    s *= 0.46;
    const b = Math.round(Math.sin(t / 12) * 1.5), arm = Math.round(Math.sin(t / 8) * 3);
    const BL = '#4a7aff', BLd = '#2a4ac8', N = '#2a2a6a', Nd = '#1a1a4a', H = '#eef0ff', Hd = '#b8c0ff', P = '#8a4ad8', G = '#ffd23f';
    const parts = [[-9, -34, 6, 34, '#1a1a3a'], [3, -34, 6, 34, '#1a1a3a'],                  // long thin legs
      [-14, -4, 12, 4, '#0a0a1a'], [2, -4, 14, 4, '#0a0a1a'],                                 // pointy shoes
      [-14, -80 + b, 28, 48, N],                                                              // tall coat
      [-22, -78 + b, 8, 34, N], [14, -78 + b - arm, 8, 34, N],                                 // long arms
      [-11, -104 + b, 22, 24, BL],                                                            // blue face
      [-18, -122 + b, 34, 18, H], [12, -118 + b, 14, 12, H], [20, -108 + b, 10, 12, H], [16, -98 + b, 8, 6, H]];   // swoopy hair + curl
    parts.forEach(p => o(...p)); parts.forEach(p => r(...p));
    r(-16, -120 + b, 8, 4, '#ffffff'); r(-6, -124 + b, 14, 3, '#ffffff');                  // hair shine
    r(22, -104 + b, 4, 4, Hd); r(18, -100 + b, 4, 2, Hd); r(-12, -106 + b, 22, 3, Hd);     // the curl + fringe swoop
    r(-11, -82 + b, 22, 2, BLd);                                                            // chin shadow
    r(-7, -96 + b, 4, 5, '#0a0a1a'); r(4, -96 + b, 4, 5, '#0a0a1a'); r(-6, -96 + b, 1, 1, '#fff'); r(5, -96 + b, 1, 1, '#fff');
    if (mood === 'evil') { r(-8, -99 + b, 6, 1, '#0a0a1a'); r(3, -99 + b, 6, 1, '#0a0a1a'); }
    r(-4, -87 + b, 8, 1, '#0a0a3a'); r(3, -88 + b, 2, 1, '#0a0a3a');                       // smug smirk
    r(-18, -82 + b, 36, 6, P); r(-18, -76 + b, 6, 4, P); r(12, -76 + b, 6, 4, P);         // purple jester collar
    r(-17, -72 + b, 3, 3, G); r(14, -72 + b, 3, 3, G);                                     // bells
    r(-2, -74 + b, 4, 40, Nd); for (let i = 0; i < 4; i++) r(-1, -70 + b + i * 9, 2, 2, G);   // buttons
    r(-22, -44 + b, 8, 5, BL); r(14, -44 + b - arm, 8, 5, BL);                              // hands
    r(18, -56 + b - arm, 10, 14, '#ffffff'); r(19, -55 + b - arm, 8, 12, '#ff4a6a');       // a playing card
    r(21, -51 + b - arm, 4, 4, '#ffffff');
  }
  if (key === 'omnio') {   // OMNIO, GOD OF EVERYTHING: a robe of light, a face full of stars, a halo with planets
    s *= 0.44;
    const b = Math.round(Math.sin(t / 20) * 3), hb = Math.round(Math.sin(t / 14) * 4);
    const L = '#f4f0ff', Ld = '#c8c0f0', G = '#ffd23f', Gd = '#c89a20', SKY = '#1a1448';
    const P = (x, y) => [X + x * s, Y + y * s];
    ctx.save();
    // golden light rays slowly turning behind them
    ctx.globalAlpha = 0.18;
    for (let i = 0; i < 8; i++) {
      const a = t / 120 + i * Math.PI / 4, [cx, cy] = P(0, -80 + b);
      ctx.fillStyle = i % 2 ? '#ffe680' : '#fff8d8';
      ctx.beginPath(); ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a - 0.12) * 120 * s, cy + Math.sin(a - 0.12) * 120 * s);
      ctx.lineTo(cx + Math.cos(a + 0.12) * 120 * s, cy + Math.sin(a + 0.12) * 120 * s); ctx.fill();
    }
    ctx.restore();
    // a cloud to float on
    const puffs = [[-30, -14, 14], [-12, -10, 16], [10, -10, 16], [28, -14, 14], [0, -20, 14]];
    ctx.fillStyle = OUTLINE; for (const [x, y, rr] of puffs) { const [cx, cy] = P(x, y); ctx.beginPath(); ctx.arc(cx, cy, (rr + 1) * s, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = L; for (const [x, y, rr] of puffs) { const [cx, cy] = P(x, y); ctx.beginPath(); ctx.arc(cx, cy, rr * s, 0, Math.PI * 2); ctx.fill(); }
    // the robe of light, wider at the bottom
    const robe = [[-22, -40 + b, 44, 20, L], [-18, -60 + b, 36, 22, L], [-15, -82 + b, 30, 24, L],
      [-34, -82 + b, 14, 22, L], [20, -82 + b, 14, 22, L]];   // big sleeves
    robe.forEach(p => o(...p)); robe.forEach(p => r(...p));
    r(-2, -82 + b, 4, 62, G); r(-22, -22 + b, 44, 3, G);                    // gold trim
    r(-34, -62 + b, 14, 2, G); r(20, -62 + b, 14, 2, G);
    r(12, -80 + b, 3, 58, Ld); r(-20, -38 + b, 6, 16, Ld);                  // robe shading
    // the face: a little piece of the night sky
    o(-14, -110 + b, 28, 30); r(-16, -112 + b, 32, 10, L); r(-18, -104 + b, 6, 22, L); r(12, -104 + b, 6, 22, L);   // hood
    r(-12, -104 + b, 24, 24, SKY);
    for (let i = 0; i < 9; i++) r(-11 + Math.floor(hash(i, 3, 1) * 22), -103 + b + Math.floor(hash(i, 4, 1) * 22), 1, 1, (t / 8 + i) % 6 < 3 ? '#ffffff' : '#8a80ff');
    if (mood === 'evil') {   // serious god eyes
      r(-9, -96 + b, 7, 2, G); r(2, -96 + b, 7, 2, G); r(-8, -94 + b, 5, 2, '#fff8c0'); r(3, -94 + b, 5, 2, '#fff8c0');
    } else {
      r(-8, -97 + b, 5, 5, G); r(3, -97 + b, 5, 5, G); r(-7, -96 + b, 2, 2, '#ffffff'); r(4, -96 + b, 2, 2, '#ffffff');
    }
    r(-5, -87 + b, 2, 1, '#ffe680'); r(-3, -86 + b, 6, 1, '#ffe680'); r(3, -87 + b, 2, 1, '#ffe680');   // a starry smile
    // floating hands (not attached to anything!)
    const hands = [[-50, -66 + hb], [40, -66 - hb]];
    for (const [x, y] of hands) { o(x, y, 10, 12); r(x, y, 10, 12, '#ffe8a0'); r(x, y, 10, 2, '#fff8d8'); r(x + 2, y - 4, 2, 4, '#ffe8a0'); r(x + 5, y - 5, 2, 5, '#ffe8a0'); }
    // the HALO, with tiny planets going round it
    const [hx, hy] = P(0, -122 + b);
    ctx.strokeStyle = OUTLINE; ctx.lineWidth = 6 * s; ctx.beginPath(); ctx.ellipse(hx, hy, 24 * s, 6 * s, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = G; ctx.lineWidth = 4 * s; ctx.beginPath(); ctx.ellipse(hx, hy, 24 * s, 6 * s, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#fff8c0'; ctx.lineWidth = 1.5 * s; ctx.beginPath(); ctx.ellipse(hx, hy - 1 * s, 23 * s, 5 * s, 0, Math.PI, Math.PI * 2); ctx.stroke();
    ['#5ab8ff', '#ff8a5a', '#8ae07a'].forEach((c, i) => {
      const a = t / 40 + i * Math.PI * 2 / 3;
      ctx.fillStyle = OUTLINE; ctx.beginPath(); ctx.arc(hx + Math.cos(a) * 34 * s, hy + Math.sin(a) * 12 * s, 4 * s, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(hx + Math.cos(a) * 34 * s, hy + Math.sin(a) * 12 * s, 3 * s, 0, Math.PI * 2); ctx.fill();
    });
  }
  if (key === 'jestervillain') {   // VILLAIN ROUTE FINAL BOSS: Wingding Jester, standing inside the GIANT LOCK
    const b = Math.round(Math.sin(t / 14) * 3);
    ctx.save();
    // the giant lock behind him
    ctx.fillStyle = '#5a6070'; ctx.fillRect(X - 70, Y - 250, 18, 110); ctx.fillRect(X + 52, Y - 250, 18, 110); ctx.fillRect(X - 70, Y - 262, 140, 18);
    ctx.fillStyle = '#8a92a8'; ctx.fillRect(X - 66, Y - 258, 6, 110); ctx.fillRect(X - 66, Y - 258, 130, 5);
    ctx.fillStyle = '#7a5a10'; ctx.fillRect(X - 100, Y - 160, 200, 165);
    ctx.fillStyle = '#c8a030'; ctx.fillRect(X - 94, Y - 154, 188, 153);
    ctx.fillStyle = '#ffe080'; ctx.fillRect(X - 94, Y - 154, 188, 6);
    // the glowing red keyhole he stands in
    const glow = 0.55 + Math.sin(t / 10) * 0.2;
    ctx.fillStyle = `rgba(255,40,70,${glow})`; ctx.beginPath(); ctx.arc(X, Y - 110, 34, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(X - 22, Y - 110, 44, 112);
    ctx.fillStyle = '#1a0408'; ctx.beginPath(); ctx.arc(X, Y - 110, 26, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(X - 16, Y - 110, 32, 108);
    // red cards spinning round him
    for (let i = 0; i < 4; i++) {
      const a = t / 30 + i * Math.PI / 2, cx = X + Math.cos(a) * 80, cy = Y - 90 + Math.sin(a) * 26;
      ctx.fillStyle = '#ffffff'; ctx.fillRect(cx - 7, cy - 10, 14, 20); ctx.fillStyle = '#c81a3a'; ctx.fillRect(cx - 5, cy - 8, 10, 16);
    }
    // the Jester himself, big
    ctx.imageSmoothingEnabled = false;
    ctx.translate(X, Y); ctx.scale(4.2, 4.2);
    Sprites.drawHero(ctx, 'jester', 0, 0, 'down', 0, b / 4);
    // glowing red eyes when he's angry
    if (mood === 'evil' || Math.floor(t / 40) % 3 === 0) { ctx.fillStyle = '#ff2a4a'; ctx.fillRect(-4, -20, 2, 2); ctx.fillRect(2, -20, 2, 2); }
    ctx.restore();
  }
  if (key === 'fharaduo') {   // FHARA (human mechanic) and WINGDING KAARLA (Kaard's stylish twin sister), side by side
    s *= 0.4;
    const b = Math.round(Math.sin(t / 12) * 1.5), b2 = Math.round(Math.sin(t / 12 + 2) * 1.5), arm = Math.round(Math.sin(t / 8) * 3);
    const evil = mood === 'evil';
    // --- Fhara, on the left ---
    { const F = -30, SK = '#f0c090', OV = '#3a8a4a', OVd = '#2a6a3a', HR = '#ff7a2a', HRd = '#d85a1a', W = '#a8b0c0';
      const parts = [[F - 12, -40, 10, 36, OVd], [F + 2, -40, 10, 36, OVd], [F - 14, -6, 13, 6, '#3a2a1a'], [F + 1, -6, 13, 6, '#3a2a1a'],
        [F - 18, -82 + b, 36, 44, OV], [F - 26, -80 + b, 9, 30, '#e8e0d0'], [F + 17, -80 + b - arm, 9, 30, '#e8e0d0'],
        [F - 14, -110 + b, 28, 28, SK], [F - 18, -118 + b, 36, 12, HR], [F - 20, -110 + b, 8, 14, HR], [F + 14, -112 + b, 8, 10, HR]];
      parts.forEach(p => o(...p)); parts.forEach(p => r(...p));
      r(F - 12, -122 + b, 6, 5, HR); r(F - 2, -124 + b, 6, 7, HR); r(F + 8, -121 + b, 6, 4, HR); r(F - 8, -116 + b, 14, 3, HRd);   // spikes
      r(F - 16, -106 + b, 32, 7, '#3a3a48'); r(F - 12, -105 + b, 9, 5, '#7af0ff'); r(F + 3, -105 + b, 9, 5, '#7af0ff');           // goggles
      r(F - 10, -104 + b, 2, 2, '#ffffff'); r(F + 5, -104 + b, 2, 2, '#ffffff');
      r(F - 8, -96 + b, 4, 5, '#1a1424'); r(F + 4, -96 + b, 4, 5, '#1a1424');
      if (evil) { r(F - 9, -98 + b, 6, 1, '#1a1424'); r(F + 3, -98 + b, 6, 1, '#1a1424'); }
      r(F - 5, -88 + b, 10, 2, '#a0503a'); r(F - 3, -86 + b, 6, 1, '#ffffff');                // big grin
      r(F - 11, -92 + b, 3, 2, '#ffa0a0'); r(F + 8, -92 + b, 3, 2, '#ffa0a0');               // freckly cheeks
      r(F - 18, -82 + b, 36, 4, '#e8e0d0'); r(F - 12, -76 + b, 24, 18, '#4aa05a');           // collar + bib
      r(F - 12, -78 + b, 3, 36, OVd); r(F + 9, -78 + b, 3, 36, OVd); r(F - 3, -70 + b, 6, 5, '#ffd23f');   // straps + badge
      r(F - 26, -52 + b, 9, 6, SK); r(F + 17, -52 + b - arm, 9, 6, SK);                      // hands
      o(F + 22, -92 + b - arm, 6, 44); r(F + 22, -92 + b - arm, 6, 44, W);                    // the BIG wrench
      o(F + 16, -100 + b - arm, 18, 10); r(F + 16, -100 + b - arm, 18, 10, W); r(F + 22, -100 + b - arm, 6, 5, '#000');
      r(F - 20, -40 + b, 6, 8, '#3a3a48'); r(F - 19, -38 + b, 4, 1, '#ffd23f');              // tool pouch
    }
    // --- Wingding Kaarla, on the right ---
    { const K = 64, BL = '#4a7aff', BLd = '#2a4ac8', N = '#2a2a6a', PU = '#8a3ad8', H = '#eef0ff', Hd = '#b8c0ff', G = '#ffd23f', PK = '#ff5ab4';
      const parts = [[K - 8, -34, 6, 34, '#1a1a3a'], [K + 3, -34, 6, 34, '#1a1a3a'], [K - 12, -4, 11, 4, PK], [K + 2, -4, 12, 4, PK],
        [K - 22, -52 + b2, 44, 20, PU], [K - 14, -80 + b2, 28, 30, N], [K - 22, -78 + b2, 8, 30, N], [K + 14, -78 + b2 + arm, 8, 30, N],
        [K - 11, -104 + b2, 22, 24, BL], [K - 20, -124 + b2, 38, 18, H], [K - 28, -116 + b2, 12, 60, H], [K + 12, -118 + b2, 12, 16, H]];
      parts.forEach(p => o(...p)); parts.forEach(p => r(...p));
      r(K - 32, -62 + b2, 10, 8, H); r(K - 34, -58 + b2, 6, 6, Hd);                              // swoopy curl at the end of her hair
      r(K - 16, -122 + b2, 10, 4, '#ffffff'); r(K - 4, -126 + b2, 16, 3, '#ffffff'); r(K - 26, -110 + b2, 3, 40, '#ffffff');   // shine
      r(K - 11, -106 + b2, 22, 3, Hd);                                                          // fringe
      r(K - 10, -98 + b2, 9, 6, PK); r(K + 2, -98 + b2, 9, 6, PK); r(K - 1, -97 + b2, 3, 2, PK);  // star sunglasses
      r(K - 9, -97 + b2, 3, 2, '#ffd0ec'); r(K + 3, -97 + b2, 3, 2, '#ffd0ec');
      if (evil) { r(K - 10, -100 + b2, 8, 1, '#0a0a1a'); r(K + 3, -100 + b2, 8, 1, '#0a0a1a'); }
      r(K - 4, -87 + b2, 8, 1, '#0a0a3a'); r(K + 3, -88 + b2, 2, 1, '#0a0a3a');               // smug smirk
      r(K - 14, -82 + b2, 28, 5, G); r(K - 4, -78 + b2, 8, 6, PK); r(K - 1, -76 + b2, 2, 2, '#ffd0ec');   // gold collar + pink bow
      r(K - 22, -34 + b2, 44, 3, G); r(K - 14, -52 + b2, 28, 2, G);                               // gold trim on the dress
      for (let i = 0; i < 4; i++) r(K - 18 + i * 11, -44 + b2, 3, 3, i % 2 ? PK : G);              // sparkly sequins
      r(K - 22, -48 + b2, 8, 5, BL); r(K + 14, -48 + b2 + arm, 8, 5, BL);                         // hands
      r(K + 18, -62 + b2 + arm, 10, 14, '#ffffff'); r(K + 19, -61 + b2 + arm, 8, 12, BLd); r(K + 21, -57 + b2 + arm, 4, 4, '#ffffff');   // blue card
    }
  }
  if (key === 'kungpao') {   // KUNGPAO NOODLE: a yellow lizard scientist in a lab suit
    s *= 0.72;
    const b = Math.round(Math.sin(t / 12) * 1.5), tail = Math.round(Math.sin(t / 9) * 3);
    const Y = '#ffd84a', Yd = '#d8a82a', C = '#f4f6fa', Cd = '#c4c8d4';
    const parts = [[14, -16 + tail, 18, 6, Y], [28, -20 + tail, 6, 6, Y],      // curly tail
      [-12, -8, 8, 8, '#3a3a48'], [4, -8, 8, 8, '#3a3a48'],                     // boots
      [-16, -44 + b, 32, 38, C],                                               // lab suit
      [-22, -40 + b, 8, 22, C], [14, -40 + b, 8, 22, C],                        // sleeves
      [-13, -70 + b, 26, 26, Y], [-4, -76 + b, 6, 7, '#ff8a2a'], [4, -74 + b, 5, 5, '#ff8a2a']];   // head + crest
    parts.forEach(p => o(...p)); parts.forEach(p => r(...p));
    r(-22, -20 + b, 8, 4, Y); r(14, -20 + b, 8, 4, Y);                      // claws
    r(-16, -20 + b, 32, 2, Cd); r(-1, -44 + b, 2, 38, Cd);                  // suit seams
    r(-12, -38 + b, 6, 7, '#5aa0ff'); r(-11, -37 + b, 1, 5, '#c8e0ff');    // pocket with pens
    r(6, -38 + b, 7, 5, '#ffe14d'); r(7, -36 + b, 5, 1, '#3a3a48');         // name badge
    r(-14, -66 + b, 28, 5, '#3a3a48'); r(-10, -65 + b, 7, 3, '#7af0ff'); r(3, -65 + b, 7, 3, '#7af0ff');   // goggles on forehead
    r(-8, -56 + b, 4, 5, '#0a1424'); r(4, -56 + b, 4, 5, '#0a1424'); r(-7, -56 + b, 1, 1, '#fff'); r(5, -56 + b, 1, 1, '#fff');
    r(-6, -48 + b, 12, 2, '#a86a1a'); r(-4, -46 + b, 3, 2, '#fff');        // grin with one fang
    r(18, -30 + b, 3, 14, '#a8602a'); r(22, -30 + b, 3, 14, '#a8602a');    // chopsticks!
    r(17, -24 + b + Math.round(Math.sin(t / 5) * 2), 9, 2, '#ffe07a');      // a noodle dangling
  }
  if (key === 'ningen') {   // the GIANT NINGEN: a huge smooth white sea creature
    const b = Math.round(Math.sin(t / 18) * 2), arm = Math.round(Math.sin(t / 10) * 3);
    const W = '#f4f6fa', S = '#c8ccd8';
    const parts = [[-30, -14, 60, 14, W], [-36, -8, 10, 8, W], [26, -8, 10, 8, W],        // big tail fin
      [-18, -52 + b, 36, 40, W],                                                           // body
      [-32, -46 + b + arm, 14, 8, W], [-38, -40 + b + arm, 8, 22, W],                      // long left arm
      [18, -46 + b - arm, 14, 8, W], [30, -40 + b - arm, 8, 22, W],                        // long right arm
      [-14, -76 + b, 28, 26, W]];                                                          // round head
    parts.forEach(p => o(...p)); parts.forEach(p => r(...p));
    r(-38, -20 + b + arm, 2, 4, S); r(-34, -20 + b + arm, 2, 4, S); r(30, -20 + b - arm, 2, 4, S); r(34, -20 + b - arm, 2, 4, S);   // fingers
    r(-16, -30 + b, 32, 2, S); r(-14, -20, 28, 2, S); r(-12, -10, 24, 2, S);               // shading
    r(-8, -66 + b, 4, 5, '#0a1424'); r(4, -66 + b, 4, 5, '#0a1424');                       // tiny black eyes
    if (Math.floor(t / 60) % 4 === 0) { r(-8, -64 + b, 4, 2, W); r(4, -64 + b, 4, 2, W); }   // blink
    r(-3, -56 + b, 6, 2, '#5a5a6a');                                                       // small mouth
  }
  if (key === 'oldtv') {   // Channel Zero: a giant old TV full of static
    const b = Math.round(Math.sin(t / 14) * 2);
    const parts = [[-24, -46 + b, 48, 38, '#6a4a2a'], [-20, -8, 5, 8, '#3a2a18'], [15, -8, 5, 8, '#3a2a18'], [-5, -53 + b, 2, 7, '#c0c0d0'], [4, -52 + b, 2, 6, '#c0c0d0']];
    parts.forEach(p => o(...p)); parts.forEach(p => r(...p));
    r(-7, -55 + b, 5, 2, '#ff5a5a'); r(3, -54 + b, 5, 2, '#5aff8a');
    r(-20, -42 + b, 32, 30, '#1a1a24');
    for (let i = 0; i < 45; i++) { const sx = (i * 37 + t * 13) % 31, sy = (i * 23 + t * 7) % 30; r(-20 + sx, -42 + b + sy, 2, 1, i % 3 ? '#9a9aaa' : '#ffffff'); }
    if (Math.floor(t / 40) % 3 === 0) {   // sometimes a face tunes in
      r(-15, -35 + b, 6, 6, '#fff'); r(1, -35 + b, 6, 6, '#fff'); r(-13, -33 + b, 3, 3, '#0a1424'); r(3, -33 + b, 3, 3, '#0a1424'); r(-11, -22 + b, 14, 2, '#fff');
    }
    r(15, -40 + b, 6, 6, '#e8b02a'); r(15, -30 + b, 6, 6, '#e8b02a'); r(16, -38 + b, 4, 1, '#3a2a18'); r(17, -29 + b, 1, 4, '#3a2a18');
    r(14, -19 + b, 8, 4, '#3a2a18');
  }
  if (key === 'monsterkid') {   // Tiny Tok
    const b = Math.round(Math.sin(t / 8) * 2), wave = Math.round(Math.sin(t / 4) * 3);
    const parts = [[-12, -10, 8, 10, '#c86a1a'], [4, -10, 8, 10, '#c86a1a'], [-18, -46 + b, 36, 38, '#ffa040'],
      [-26, -30 + b, 9, 7, '#ffa040'], [17, -34 + b + wave, 9, 7, '#ffa040'], [2, -54 + b, 7, 9, '#ffe07a'], [7, -57 + b, 8, 6, '#ffe07a']];
    parts.forEach(p => o(...p)); parts.forEach(p => r(...p));
    r(-12, -38 + b, 9, 9, '#fff'); r(3, -38 + b, 9, 9, '#fff'); r(-9, -35 + b, 5, 5, '#0a1424'); r(6, -35 + b, 5, 5, '#0a1424');
    r(-8, -35 + b, 2, 2, '#fff'); r(7, -35 + b, 2, 2, '#fff');
    r(-4, -24 + b, 8, 3, '#0a1424'); r(-2, -22 + b, 4, 2, '#ff6a8a');
    o(-20, -19 + b, 40, 8, '#3ac86a'); r(-20, -19 + b, 40, 8, '#3ac86a'); r(-20, -13 + b, 40, 2, '#2a9a4a');
    o(10, -13 + b, 8, 16, '#3ac86a'); r(10, -13 + b, 8, 16, '#3ac86a'); r(10, 1 + b, 8, 2, '#2a9a4a');
  }
  if (key === 'puddlepup') {   // a puppy made of water
    const wag = Math.round(Math.sin(t / 5) * 3), b = Math.round(Math.sin(t / 12));
    const parts = [[-18, -22, 36, 20, '#5ab8ff'], [-6, -4, 6, 4, '#3a8ae0'], [8, -4, 6, 4, '#3a8ae0'], [-14, -42 + b, 28, 22, '#5ab8ff'],
      [-17, -46 + b, 7, 14, '#3a8ae0'], [10, -46 + b, 7, 14, '#3a8ae0'], [18, -20 + wag, 6, 4, '#3a8ae0']];
    parts.forEach(p => o(...p)); parts.forEach(p => r(...p));
    r(-8, -36 + b, 4, 4, '#0a1424'); r(4, -36 + b, 4, 4, '#0a1424'); r(-7, -36 + b, 1, 1, '#fff'); r(5, -36 + b, 1, 1, '#fff');
    r(-2, -30 + b, 4, 3, '#0a1424'); r(-1, -26 + b, 3, 4, '#ff8ab0');
    r(-14, -20, 10, 3, '#c8ecff'); r(-12, -40 + b, 6, 2, '#c8ecff');
  }
  if (key === 'jellybelle') {  // a pink jellyfish
    for (let i = 0; i < 5; i++) {
      for (let j = 0; j < 5; j++) r(-14 + i * 7 + Math.sin(t / 10 + i + j * 0.6) * 2, -24 + j * 5, 3, 5, i % 2 ? '#ff9ac8' : '#ffc8e0');
    }
    const parts = [[-20, -44, 40, 20, '#ff8ab8'], [-14, -49, 28, 6, '#ff8ab8']];
    parts.forEach(p => o(...p)); parts.forEach(p => r(...p));
    r(-16, -46, 8, 3, '#ffd8ec');
    r(-8, -38, 4, 4, '#0a1424'); r(4, -38, 4, 4, '#0a1424'); r(-3, -31, 6, 2, '#c84a7a');
    r(-14, -33, 4, 2, '#ff5a9a'); r(10, -33, 4, 2, '#ff5a9a');
    r(8, -53, 6, 4, '#ffe14d');   // a little bow
  }
  if (key === 'shellby') {     // a very old turtle
    const b = Math.round(Math.sin(t / 30));
    const parts = [[-22, -8, 8, 8, '#a8c87a'], [12, -8, 8, 8, '#a8c87a'], [-26, -36, 46, 30, '#3a7a3a'], [18, -34 + b, 16, 14, '#a8c87a']];
    parts.forEach(p => o(...p)); parts.forEach(p => r(...p));
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) r(-22 + i * 14, -32 + j * 12, 10, 8, '#5a9a4a');
    r(-26, -10, 46, 4, '#e8d8a8');
    r(22, -30 + b, 4, 4, '#fff'); r(28, -30 + b, 4, 4, '#fff'); r(23, -29 + b, 2, 2, '#0a1424'); r(29, -29 + b, 2, 2, '#0a1424');
    r(21, -31 + b, 12, 1, '#3a3a48');   // glasses
    r(22, -22 + b, 10, 5, '#ffffff');   // long white beard
  }
  if (key === 'nerida' || key === 'coralie') {   // the fish sisters
    const big = key === 'nerida';
    if (big) s *= 0.72; else s *= 0.75;
    const scale = big ? '#2a4a9a' : '#3ac8c0', dark = big ? '#1a2a6a' : '#2aa8a0', dress = big ? '#1a6a7a' : '#c86ad8';
    const bob = Math.round(Math.sin(t / 15) * 1.5);
    const parts = [
      [-10, -10, 8, 10, scale], [2, -10, 8, 10, scale],                 // feet / tail fins
      [-14, -40, 28, 32, dress],                                       // dress
      [-13, -66 + bob, 26, 26, scale],                                 // head
      [-19, -60 + bob, 6, 12, dark], [13, -60 + bob, 6, 12, dark],     // side fins
      [-3, -72 + bob, 6, 7, dark],                                     // top fin
    ];
    if (big) parts.unshift([-16, -60 + bob, 32, 40, dark]);            // long flowing fin-hair
    parts.forEach(p => o(...p)); parts.forEach(p => r(...p));
    if (big) {
      // stern eyes, coral crown and a golden trident
      r(-9, -56 + bob, 7, 2, '#0a1424'); r(2, -56 + bob, 7, 2, '#0a1424');
      r(-8, -54 + bob, 5, 4, '#ffe680'); r(3, -54 + bob, 5, 4, '#ffe680'); r(-6, -53 + bob, 2, 3, '#0a1424'); r(5, -53 + bob, 2, 3, '#0a1424');
      r(-5, -46 + bob, 10, 2, '#0a1424');
      for (let i = 0; i < 4; i++) { r(-11 + i * 7, -74 + bob - (i % 2) * 4, 3, 8 + (i % 2) * 4, '#ff6a4a'); }
      r(22, -70, 3, 70, '#ffd23f'); r(17, -74, 13, 3, '#ffd23f'); r(17, -80, 3, 7, '#ffd23f'); r(22, -82, 3, 9, '#ffd23f'); r(27, -80, 3, 7, '#ffd23f');
      r(-12, -38, 24, 2, '#3aa8b8');
    } else {
      r(-9, -58 + bob, 7, 7, '#fff'); r(2, -58 + bob, 7, 7, '#fff'); r(-6, -56 + bob, 3, 4, '#0a1424'); r(5, -56 + bob, 3, 4, '#0a1424');
      r(-4, -46 + bob, 8, 2, '#ff6a9a'); r(-11, -50 + bob, 4, 2, '#ff9ac8'); r(7, -50 + bob, 4, 2, '#ff9ac8');
      r(6, -66 + bob, 6, 4, '#ffe8f0');                                // seashell hairclip
      r(-2, -30, 4, 4, '#ffd23f');
    }
  }
  if (key === 'mics' && mood === 'group') {   // GROUP ATTACK: all three shapes at once!
    drawBigEnemy(ctx, 'mics', X - 50, Y, s * 0.7, 'short', t);
    drawBigEnemy(ctx, 'mics', X + 10, Y, s * 0.9, 'tall', t + 20);
    drawBigEnemy(ctx, 'mics', X + 70, Y, s * 0.7, 'cat', t + 40);
    return;
  }
  if (key === 'mics') {   // THE MIC CHECK: one mic that SWAPS between short, tall and a cat
    const form = mood === 'tall' || mood === 'cat' ? mood : 'short';
    const b = Math.round(Math.sin(t / 12) * 1.5);
    const grille = (x, y, w, h, c) => {   // a mic head with little holes
      o(x, y, w, h, c); r(x, y, w, h, c);
      for (let i = 1; i < w; i += 3) for (let j = 1; j < h; j += 3) r(x + i, y + j, 1, 1, '#5a5a6a');
      r(x, y, w, 2, '#ffffff');
    };
    if (form === 'short') {   // MINI MIC - short and grumpy
      o(-6, -20 + b, 12, 20, '#e0283a'); r(-6, -20 + b, 12, 20, '#e0283a'); r(-6, -20 + b, 3, 20, '#ff6a7a');
      grille(-12, -40 + b, 24, 20, '#a8a8b8');
      r(-8, -33 + b, 4, 4, '#1a1a24'); r(4, -33 + b, 4, 4, '#1a1a24'); r(-9, -35 + b, 6, 1, '#1a1a24'); r(3, -35 + b, 6, 1, '#1a1a24');
      r(-4, -25 + b, 8, 2, '#1a1a24');
    } else if (form === 'tall') {   // BIG BOOM - a tall mic on a stand
      s *= 0.62;   // shrink a bit so the tall mic fits on screen
      o(-16, -4, 32, 4, '#3a3a48'); r(-16, -4, 32, 4, '#3a3a48');
      o(-2, -62 + b, 4, 60, '#5a5a6a'); r(-2, -62 + b, 4, 60, '#5a5a6a');
      o(-5, -67 + b, 10, 6, '#2a2a34'); r(-5, -67 + b, 10, 6, '#2a2a34');
      grille(-11, -88 + b, 22, 22, '#c0c0d0');
      r(-7, -81 + b, 4, 5, '#1a1a24'); r(3, -81 + b, 4, 5, '#1a1a24'); r(-6, -80 + b, 1, 1, '#fff'); r(4, -80 + b, 1, 1, '#fff');
      r(-5, -73 + b, 10, 3, '#1a1a24');
    } else {   // MEOWCROPHONE - a cat mic
      o(-5, -20 + b, 10, 20, '#ff8ab0'); r(-5, -20 + b, 10, 20, '#ff8ab0'); r(-5, -20 + b, 3, 20, '#ffc8d8');
      grille(-12, -42 + b, 24, 22, '#f0c890');
      o(-12, -48 + b, 7, 7, '#f0c890'); r(-12, -48 + b, 7, 7, '#f0c890'); r(-11, -47 + b, 5, 5, '#ff8ab0');   // ears
      o(5, -48 + b, 7, 7, '#f0c890'); r(5, -48 + b, 7, 7, '#f0c890'); r(6, -47 + b, 5, 5, '#ff8ab0');
      r(-8, -35 + b, 4, 4, '#2a8a4a'); r(4, -35 + b, 4, 4, '#2a8a4a'); r(-7, -35 + b, 1, 4, '#1a1a24'); r(5, -35 + b, 1, 4, '#1a1a24');
      r(-2, -29 + b, 4, 2, '#ff6a9a'); r(-3, -27 + b, 1, 1, '#1a1a24'); r(2, -27 + b, 1, 1, '#1a1a24');
      r(-20, -31 + b, 8, 1, '#fff'); r(12, -31 + b, 8, 1, '#fff'); r(-20, -28 + b, 8, 1, '#fff'); r(12, -28 + b, 8, 1, '#fff');   // whiskers
      const tw = Math.round(Math.sin(t / 10) * 3);
      r(5, -8, 8, 2, '#f0c890'); r(12, -14 + tw, 2, 7, '#f0c890');   // tail
    }
  }
  if (key === 'shadow') {
    const wob = n => Math.sin(t / 10 + n) * 1.5;
    for (let y = -36; y < 0; y += 2) {
      const w = 10 + (y + 36) * 0.5;
      r(-w / 2 + wob(y), y, w, 2, '#0a0612');
    }
    r(-6, -48, 12, 13, '#0a0612');
    r(-7, -46, 14, 9, '#0a0612');
    r(-4, -43, 3, 1, '#ffffff'); r(2, -43, 3, 1, '#ffffff');
    for (let i = 0; i < 10; i++) {
      const a = t / 20 + i;
      r(Math.cos(a) * (14 + i), -20 + Math.sin(a * 1.3) * 22, 2, 2, 'rgba(90,60,140,0.6)');
    }
  }
}

// ---------- Attack patterns ----------
// Each one is called every frame with the battle (b), the time (t) and the box.
const PATTERNS = {
  // BLUE SOUL: your SOUL is stuck in the middle. Turn your SHIELD (arrow keys) to BLOCK arrows from all four sides!
  blueblock(b, t, box) {
    const every = Math.max(22, 46 - Math.floor(t / 60) * 6);
    if (t % every === 0) {
      const d = ['up', 'down', 'left', 'right'][Math.floor(Math.random() * 4)];
      const [dx, dy] = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[d];
      const sp = 1.5 + Math.min(1.2, t / 500);
      b.spawn({ x: b.heart.x + dx * 74, y: b.heart.y + dy * 74, vx: -dx * sp, vy: -dy * sp, kind: 'bluearrow', dmg: 6, life: 200 });
    }
  },
  drops(b, t, box) {
    if (t % 14 === 0) b.spawn({ x: box.l + 8 + Math.random() * (box.w - 16), y: box.t - 6, vy: 1.8 + Math.random(), kind: 'drop', dmg: 2 });
  },
  pellets(b, t, box) {
    if (t % 10 === 0) {
      const a = Math.random() * Math.PI * 2;
      const cx = b.heart.x + Math.cos(a) * 120, cy = b.heart.y + Math.sin(a) * 120;
      const d = Math.hypot(b.heart.x - cx, b.heart.y - cy);
      b.spawn({ x: cx, y: cy, vx: (b.heart.x - cx) / d * 1.6, vy: (b.heart.y - cy) / d * 1.6, kind: 'pellet', dmg: 5, life: 160 });
    }
  },
  icecubes(b, t, box) {
    if (t % 24 === 0) {
      const left = (t / 24) % 2 === 0;
      const gap = box.t + 10 + Math.random() * (box.h - 40);
      for (let y = box.t + 6; y < box.b; y += 14) {
        if (y > gap && y < gap + 30) continue;
        b.spawn({ x: left ? box.l - 8 : box.r + 8, y, vx: left ? 2.2 : -2.2, kind: 'cube', dmg: 4 });
      }
    }
  },
  bubbles(b, t, box) {
    if (t % 12 === 0) b.spawn({ x: box.l + Math.random() * box.w, y: box.b + 8, vy: -1.4, wobble: Math.random() * 6, kind: 'bubble', dmg: 3 });
  },
  fountain(b, t, box) {
    if (t % 6 === 0) b.spawn({ x: (box.l + box.r) / 2, y: box.b, vx: (Math.random() - 0.5) * 3.2, vy: -4 - Math.random() * 1.5, ay: 0.09, kind: 'drop', dmg: 3 });
  },
  toast(b, t, box) {
    if (t % 22 === 0) {
      const fromLeft = Math.random() < 0.5;
      b.spawn({ x: fromLeft ? box.l + 10 : box.r - 10, y: box.b, vx: (fromLeft ? 1 : -1) * (1 + Math.random() * 1.5), vy: -4.2 - Math.random(), ay: 0.1, kind: 'toast', dmg: 4 });
    }
  },
  embers(b, t, box) {
    if (t % 7 === 0) b.spawn({ x: box.l + Math.random() * box.w, y: box.b + 6, vy: -1.6 - Math.random(), wobble: Math.random() * 6, kind: 'ember', dmg: 3 });
  },
  barrage(b, t, box) {
    PATTERNS.toast(b, t, box);
    if (t % 40 === 0) {
      const fromTop = (t / 40) % 2 === 0;
      for (let x = box.l + 10; x < box.r; x += 22) b.spawn({ x, y: fromTop ? box.t - 8 : box.b + 8, vy: fromTop ? 1.6 : -1.6, kind: 'ember', dmg: 3 });
    }
  },
  crumbs(b, t, box) {
    if (t % 6 === 0) b.spawn({ x: box.l + Math.random() * box.w, y: box.t - 6, vx: (Math.random() - 0.5) * 0.8, vy: 1.5 + Math.random() * 1.5, kind: 'crumb', dmg: 3 });
  },
  baguettes(b, t, box) {
    if (t % 50 === 0) {
      const fromLeft = (t / 50) % 2 === 0;
      const y = box.t + 15 + Math.random() * (box.h - 30);
      for (let i = 0; i < 6; i++) b.spawn({ x: (fromLeft ? box.l - 20 : box.r + 20) + (fromLeft ? -i * 10 : i * 10), y, vx: fromLeft ? 2.6 : -2.6, kind: 'baguette', dmg: 5 });
    }
    if (t % 18 === 0) PATTERNS.crumbs(b, 0, box);
  },
  static(b, t, box) {
    // rows of TV fuzz sweep down with a gap to slip through
    if (t % 45 === 0) {
      const gap = box.l + 20 + Math.random() * (box.w - 60);
      for (let x = box.l + 6; x < box.r; x += 12) if (x < gap || x > gap + 36) b.spawn({ x, y: box.t - 6, vy: 1.7, kind: 'fuzz', dmg: 4 });
    }
  },
  lasers(b, t, box) {   // KLUCKY NOODLE: a warning line flashes... then a LASER fires there!
    if (t % 55 === 0) {
      b.laserX = box.l + 12 + Math.random() * (box.w - 24);
      for (let y = box.t; y < box.b; y += 10) b.spawn({ x: b.laserX, y, kind: 'warn', ghost: true, life: 28 });
    }
    if (t % 55 === 28) for (let y = box.t; y < box.b; y += 6) b.spawn({ x: b.laserX, y, kind: 'laser', dmg: 8, life: 14, unblockable: true });
  },
  gears(b, t, box) {    // KLUCKY NOODLE: spinning gears bounce across the box
    if (t % 30 === 0) {
      const left = Math.random() < 0.5;
      b.spawn({ x: left ? box.l - 8 : box.r + 8, y: box.t + 10, vx: left ? 1.8 : -1.8, vy: 0, ay: 0.12, kind: 'gear', dmg: 7, bouncy: true, life: 260 });
    }
    for (const bl of b.bullets) if (bl.bouncy && bl.y > box.b - 8 && bl.vy > 0) bl.vy = -bl.vy * 0.95;
  },
  showtime(b, t, box) { if (t < 150) PATTERNS.lasers(b, t, box); else PATTERNS.gears(b, t, box); if (t % 40 === 0) PATTERNS.sparks(b, 0, box); },
  noodles(b, t, box) {   // KUNGPAO NOODLE: wiggly noodles slurp across the box
    if (t % 26 === 0) {
      const left = (t / 26) % 2 < 1, y = box.t + 12 + Math.random() * (box.h - 24);
      b.spawn({ x: left ? box.l - 14 : box.r + 14, y, vx: left ? 2.2 : -2.2, kind: 'noodle', dmg: 5 });
      b.spawn({ x: left ? box.l - 40 : box.r + 40, y: y + (y > box.cy ? -30 : 30), vx: left ? 2.2 : -2.2, kind: 'noodle', dmg: 5 });
    }
  },
  sparks(b, t, box) {    // KUNGPAO NOODLE: lightning bolts zap down from the power cables
    if (t % 14 === 0) {
      const x = box.l + 10 + Math.random() * (box.w - 20);
      b.spawn({ x, y: box.t - 8, vy: 2.6, vx: 0, kind: 'bolt', dmg: 6, wobble: Math.random() * 6 });
    }
  },
  channelsurf(b, t, box) {   // CHANNEL ZERO: TV fuzz from the top AND zig-zagging from the sides
    PATTERNS.static(b, t, box);
    if (t % 28 === 14) {
      const left = (t / 28) % 2 < 1, y = box.t + 10 + Math.random() * (box.h - 20);
      b.spawn({ x: left ? box.l - 8 : box.r + 8, y, vx: left ? 2 : -2, vy: 1.2, ay: 0, kind: 'fuzz', dmg: 5, wave: true });
    }
    for (const bl of b.bullets) if (bl.wave && bl.age % 20 === 0) bl.vy = -bl.vy;
  },
  deals(b, t, box) {
    if (t % 16 === 0) {
      const y = box.t + Math.random() * box.h;
      const d = Math.hypot(b.heart.x - (box.r + 20), b.heart.y - y);
      b.spawn({ x: box.r + 20, y, vx: (b.heart.x - box.r - 20) / d * 2.4, vy: (b.heart.y - y) / d * 2.4, kind: 'coin', dmg: 5 });
    }
  },
  chaos(b, t, box) {
    if (t % 30 === 0) {
      const cx = (box.l + box.r) / 2, cy = (box.t + box.b) / 2, off = t / 30;
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4 + off * 0.4;
        b.spawn({ x: cx + Math.cos(a) * 130, y: cy + Math.sin(a) * 130, vx: -Math.cos(a) * 1.5, vy: -Math.sin(a) * 1.5, kind: 'diamond', dmg: 5, life: 200 });
      }
    }
  },
  combo(b, t, box) {
    if (t < 130) PATTERNS.static(b, t, box);
    else if (t < 260) PATTERNS.deals(b, t, box);
    else PATTERNS.chaos(b, t, box);
  },
  notes(b, t, box) {   // MINI MIC: music notes wiggle in from the right
    if (t % 14 === 0) b.spawn({ x: box.r + 10, y: box.t + 10 + Math.random() * (box.h - 20), vx: -2 - Math.random(), wobble: Math.random() * 6, kind: 'note', dmg: 5 });
  },
  boom(b, t, box) {    // BIG BOOM: the box becomes a WIDE line and paws stomp down. SHOOT them with Z!
    b.lineMode = 'tall';
    if (t % 24 === 8) b.spawn({ x: 210 + Math.random() * 220, y: 30, vy: 1.4 + Math.random() * 0.5, kind: 'bigpaw', dmg: 5, life: 400, unblockable: true });
  },
  meows(b, t, box) {   // MEOWCROPHONE: the box becomes a thin line and cats run at you. SHOOT them with Z!
    b.lineMode = 'cat';
    if (t % 26 === 10) b.spawn({ x: 470, y: 120 + Math.random() * 140, vx: -1.5 - Math.random() * 0.6, kind: 'cat', dmg: 5, life: 400, unblockable: true });
  },
  // THE MIC CHECK swaps shape over time, and attacks the way its current shape does.
  swapper(b, t, box, every = 110) {
    const forms = ['short', 'tall', 'cat'];
    const form = forms[(Math.floor(t / every) + b.turn) % 3];
    if (b.enemyMood !== form) {
      b.enemyMood = form; b.swapFx = 14; Sound.tone(500, 0.15, 'square', 0.04, 0, 1000);
      b.bullets = b.bullets.filter(bl => bl.kind !== 'cat' && bl.kind !== 'bigpaw');   // leftover cats and paws run away
    }
    const local = t % every;
    if (form === 'short') PATTERNS.notes(b, local, box);
    if (form === 'tall') PATTERNS.boom(b, local, box);
    if (form === 'cat') PATTERNS.meows(b, local, box);
  },
  tags(b, t, box) {    // price tags fly at you from the top corners (not used yet - try it on a new enemy!)
    if (t % 15 === 0) {
      const x = Math.random() < 0.5 ? box.l - 20 : box.r + 20, y = box.t - 20;
      const d = Math.hypot(b.heart.x - x, b.heart.y - y);
      b.spawn({ x, y, vx: (b.heart.x - x) / d * 2.2, vy: (b.heart.y - y) / d * 2.2, kind: 'tag', dmg: 6 });
    }
  },
  strings(b, t, box) { // puppet strings sweep across with a gap to slip through
    if (t % 34 === 0) {
      const left = (t / 34) % 2 === 0, gap = box.t + 10 + Math.random() * (box.h - 50);
      for (let y = box.t + 4; y < box.b; y += 9) if (y < gap || y > gap + 34) b.spawn({ x: left ? box.l - 6 : box.r + 6, y, vx: left ? 2 : -2, kind: 'string', dmg: 6 });
    }
  },
  bigsale(b, t, box) {
    PATTERNS.strings(b, t, box);
    if (t % 2 === 0) PATTERNS.tags(b, t / 2, box);
  },
  tidal(b, t, box) {   // NERIDA: walls of water rush in from the sides, with a gap
    if (t % 32 === 0) {
      const left = (t / 32) % 2 === 0, gap = box.t + 10 + Math.random() * (box.h - 50);
      for (let y = box.t + 6; y < box.b; y += 12) if (y < gap || y > gap + 34) b.spawn({ x: left ? box.l - 8 : box.r + 8, y, vx: left ? 2.3 : -2.3, kind: 'water', dmg: 6 });
    }
  },
  spears(b, t, box) {  // NERIDA: water spears drop right where you are
    if (t % 12 === 0) b.spawn({ x: clamp(b.heart.x + (Math.random() - 0.5) * 60, box.l + 6, box.r - 6), y: box.t - 10, vy: 3.2, kind: 'spear', dmg: 6 });
  },
  storm(b, t, box) {
    PATTERNS.bubbles(b, t, box);
    if (t % 2 === 0) PATTERNS.spears(b, t / 2, box);
  },
  group(b, t, box) {   // GROUP ATTACK: all three at once. Catch GREEN CATS to get MERCY!
    b.enemyMood = 'group';
    b.groupMode = true;
    if (t % 28 === 0) {
      const left = Math.random() < 0.5;
      b.spawn({ x: left ? box.l - 10 : box.r + 10, y: box.t + 15 + Math.random() * (box.h - 30), vx: (left ? 1 : -1) * (0.9 + Math.random() * 0.6), wobble: Math.random() * 6, kind: 'greencat', good: true, unblockable: true, life: 400 });
    }
    if (t % 22 === 5) PATTERNS.notes(b, 0, box);
    if (t % 70 === 30) PATTERNS.boom(b, 0, box);
    b.lineMode = null;   // (boom sets the line, but not in the group attack)
  },
  encore(b, t, box) {  // swapping REALLY fast!
    PATTERNS.swapper(b, t, box, 50);
  },
  // ---- OMNIO, GOD OF EVERYTHING ----
  starfall(b, t, box) {   // stars rain down at an angle
    const lean = Math.floor(t / 120) % 2 ? 1 : -1;
    if (t % 9 === 0) b.spawn({ x: box.l - 30 + Math.random() * (box.w + 60), y: box.t - 8, vx: lean * 0.9, vy: 2 + Math.random() * 0.6, kind: 'star', dmg: 5 });
  },
  planets(b, t, box) {    // little planets roll across the box (with their moons!)
    if (t % 34 === 0) {
      const left = (t / 34) % 2 === 0, y = box.t + 14 + Math.random() * (box.h - 28), vx = left ? 1.7 : -1.7;
      b.spawn({ x: left ? box.l - 12 : box.r + 12, y, vx, vy: (Math.random() - 0.5) * 0.6, kind: 'planet', dmg: 6, hue: Math.floor(Math.random() * 4) });
      b.spawn({ x: left ? box.l - 34 : box.r + 34, y: y + (Math.random() < 0.5 ? -20 : 20), vx, vy: 0, kind: 'moon', dmg: 4, wobble: Math.random() * 6 });
    }
  },
  halo(b, t, box) {       // a golden HALO shrinks around you. Find the GAP!
    if (t % 55 === 0) {
      const cx = b.heart.x, cy = b.heart.y, gap = Math.floor(Math.random() * 20);
      for (let i = 0; i < 20; i++) {
        if ((i - gap + 20) % 20 < 4) continue;
        const a = i * Math.PI / 10;
        b.spawn({ x: cx + Math.cos(a) * 110, y: cy + Math.sin(a) * 110, vx: -Math.cos(a) * 1.25, vy: -Math.sin(a) * 1.25, kind: 'halo', dmg: 6, life: 86 });
      }
    }
  },
  heavenly(b, t, box) {   // EVERYTHING at once. Well... a lot of things.
    if (t % 2 === 0) PATTERNS.starfall(b, t / 2, box);
    PATTERNS.halo(b, t, box);
  },
  icetrap(b, t) {
    if (t === 0) {
      b.trapX = b.heart.x; b.trapY = b.heart.y;
      for (let i = 0; i < 16; i++) b.spawn({ kind: 'cube', dmg: 4, ring: i * Math.PI / 8, life: 9999, unblockable: true });
    }
    const rad = Math.max(10, 90 - t * 0.7);
    for (const bl of b.bullets) if (bl.ring !== undefined) {
      const a = bl.ring + t / 40;
      bl.x = b.trapX + Math.cos(a) * rad;
      bl.y = b.trapY + Math.sin(a) * rad;
    }
  },
};

// ---------- THE GIANT NINGEN, drawn HUGE in the background ----------
// It is painted on a small canvas (160 x 75) and then blown up 4 times, so it looks like pixel art.
const titanCanvas = document.createElement('canvas');
titanCanvas.width = 160; titanCanvas.height = 75;
function drawTitanNingen(ctx, t, shake, hurt, mouth = 0, glow = 0, fade = 0) {
  const c = titanCanvas.getContext('2d');
  c.clearRect(0, 0, 160, 75);
  const cx = 118, breathe = Math.sin(t / 40) * 1.2, sway = Math.sin(t / 70) * 1.5;
  // deep-sea glow and light rays
  let g = c.createRadialGradient(cx, 30, 4, cx, 30, 80);
  g.addColorStop(0, 'rgba(60,160,200,0.35)'); g.addColorStop(1, 'rgba(0,20,40,0)');
  c.fillStyle = g; c.fillRect(0, 0, 160, 75);
  for (let i = 0; i < 5; i++) {
    const x = 70 + i * 22 + Math.sin(t / 60 + i) * 4;
    c.fillStyle = `rgba(150,220,255,${0.05 + 0.03 * Math.sin(t / 30 + i)})`;
    c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 6, 0); c.lineTo(x + 16, 75); c.lineTo(x + 8, 75); c.fill();
  }
  // tattered fin-mane flowing out behind the head
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI * 0.95 + i * Math.PI * 0.24 / 2.4, len = 26 + (i % 3) * 6;
    const wv = Math.sin(t / 25 + i) * 3;
    c.fillStyle = i % 2 ? 'rgba(90,170,230,0.55)' : 'rgba(120,210,255,0.45)';
    c.beginPath();
    c.moveTo(cx + sway, 20);
    c.quadraticCurveTo(cx + sway + Math.cos(a) * len * 0.6 + wv, 20 + Math.sin(a) * len * 0.6, cx + sway + Math.cos(a) * len + wv, 20 + Math.sin(a) * len + 6);
    c.lineTo(cx + sway + Math.cos(a + 0.15) * len * 0.8 + wv, 20 + Math.sin(a + 0.15) * len * 0.8 + 8);
    c.fill();
    c.beginPath();   // mirror on the right
    c.moveTo(cx + sway, 20);
    c.quadraticCurveTo(cx + sway - Math.cos(a) * len * 0.6 - wv, 20 + Math.sin(a) * len * 0.6, cx + sway - Math.cos(a) * len - wv, 20 + Math.sin(a) * len + 6);
    c.lineTo(cx + sway - Math.cos(a + 0.15) * len * 0.8 - wv, 20 + Math.sin(a + 0.15) * len * 0.8 + 8);
    c.fill();
  }
  // glowing coral-ice spires (a crown)
  for (let i = -3; i <= 3; i++) {
    const h = 12 - Math.abs(i) * 2.5 + Math.sin(t / 20 + i) * 0.8, x = cx + sway + i * 5;
    c.fillStyle = Math.abs(i) % 2 ? '#3ae0d8' : '#8af0ff';
    c.beginPath(); c.moveTo(x - 2, 8); c.lineTo(x, 8 - h); c.lineTo(x + 2, 8); c.fill();
  }
  // the huge body and shoulders
  const body = c.createLinearGradient(0, 28, 0, 75);
  body.addColorStop(0, '#f6f8fc'); body.addColorStop(0.6, '#c4cee0'); body.addColorStop(1, '#5a6a88');
  c.fillStyle = body;
  c.beginPath();
  c.moveTo(cx - 14 + sway, 30);
  c.bezierCurveTo(cx - 40, 30 + breathe, cx - 46, 40, cx - 44, 75);
  c.lineTo(cx + 44, 75);
  c.bezierCurveTo(cx + 46, 40, cx + 40, 30 + breathe, cx + 14 + sway, 30);
  c.fill();
  // ribs / chest plates
  c.strokeStyle = 'rgba(90,110,150,0.6)'; c.lineWidth = 1;
  for (let i = 0; i < 5; i++) {
    c.beginPath(); c.ellipse(cx + sway * 0.5, 42 + i * 6 + breathe * 0.5, 22 - i, 4, 0, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
  }
  // glowing core in the chest
  const pulse = 0.6 + 0.4 * Math.sin(t / 12);
  g = c.createRadialGradient(cx + sway * 0.5, 44, 0, cx + sway * 0.5, 44, 9);
  g.addColorStop(0, `rgba(160,255,250,${pulse})`); g.addColorStop(1, 'rgba(60,200,220,0)');
  c.fillStyle = g; c.fillRect(cx - 12, 32, 24, 24);
  c.fillStyle = '#e0fffc'; c.beginPath(); c.moveTo(cx + sway * 0.5, 40); c.lineTo(cx + 3 + sway * 0.5, 44); c.lineTo(cx + sway * 0.5, 48); c.lineTo(cx - 3 + sway * 0.5, 44); c.fill();
  // glowing dots down the sides (like deep-sea fish)
  for (let i = 0; i < 7; i++) {
    const on = (Math.floor(t / 8) + i) % 7 < 3;
    c.fillStyle = on ? '#7af8ff' : '#3a7a9a';
    c.fillRect(cx - 34 + i, 40 + i * 4, 1.5, 1.5); c.fillRect(cx + 33 - i, 40 + i * 4, 1.5, 1.5);
  }
  // barnacles on the shoulders
  c.fillStyle = '#8a8a9a';
  [[-30, 34], [-27, 36], [-33, 37], [28, 35], [31, 33]].forEach(([x, y]) => { c.beginPath(); c.arc(cx + x, y + breathe, 1.6, 0, Math.PI * 2); c.fill(); });
  // long arms hanging down both sides, with long fingers
  c.strokeStyle = '#dfe6f2'; c.lineCap = 'round';
  for (const side of [-1, 1]) {
    const ax = cx + side * 36, reach = Math.sin(t / 50 + side) * 3;
    c.lineWidth = 7;
    c.beginPath(); c.moveTo(ax, 36 + breathe); c.quadraticCurveTo(ax + side * 14, 52, ax + side * 6 + reach, 68); c.stroke();
    c.lineWidth = 1.5;
    for (let f = -2; f <= 2; f++) {
      c.beginPath(); c.moveTo(ax + side * 6 + reach, 69); c.lineTo(ax + side * 6 + reach + f * 2.5, 75); c.stroke();
    }
  }
  // the head: a smooth white dome
  g = c.createRadialGradient(cx - 5 + sway, 12, 2, cx + sway, 20, 20);
  g.addColorStop(0, '#ffffff'); g.addColorStop(0.7, '#e2e8f4'); g.addColorStop(1, '#9aa6c0');
  c.fillStyle = g;
  c.beginPath(); c.ellipse(cx + sway, 20, 15, 17, 0, 0, Math.PI * 2); c.fill();
  // gill slits on its cheeks
  c.strokeStyle = 'rgba(120,140,180,0.8)'; c.lineWidth = 0.8;
  for (let i = 0; i < 3; i++) {
    c.beginPath(); c.moveTo(cx - 12 + sway, 22 + i * 3); c.lineTo(cx - 8 + sway, 23 + i * 3); c.stroke();
    c.beginPath(); c.moveTo(cx + 12 + sway, 22 + i * 3); c.lineTo(cx + 8 + sway, 23 + i * 3); c.stroke();
  }
  // tiny black eyes with a cold glow, and a thin mouth
  const blink = Math.floor(t / 90) % 5 === 0 && t % 90 < 8;
  c.fillStyle = 'rgba(120,240,255,0.5)'; c.fillRect(cx - 7 + sway, 16, 5, 5); c.fillRect(cx + 2 + sway, 16, 5, 5);
  c.fillStyle = '#050812';
  if (blink) { c.fillRect(cx - 6 + sway, 18, 3, 1); c.fillRect(cx + 3 + sway, 18, 3, 1); }
  else { c.fillRect(cx - 6 + sway, 17, 3, 3); c.fillRect(cx + 3 + sway, 17, 3, 3); c.fillStyle = '#9af8ff'; c.fillRect(cx - 5 + sway, 17, 1, 1); c.fillRect(cx + 4 + sway, 17, 1, 1); }
  if (mouth > 0) {   // its mouth opens WIDE
    c.fillStyle = '#4a5068'; c.beginPath(); c.ellipse(cx + sway, 28, 3 + mouth * 5, 0.5 + mouth * 5, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#050812'; c.beginPath(); c.ellipse(cx + sway, 28, 2 + mouth * 4.5, mouth * 4.5, 0, 0, Math.PI * 2); c.fill();
  } else { c.fillStyle = '#4a5068'; c.fillRect(cx - 3 + sway, 28, 6, 1); }
  if (glow > 0) {   // light bursting out from inside!
    const lg = c.createRadialGradient(cx, 40, 0, cx, 40, 70 * glow);
    lg.addColorStop(0, `rgba(180,255,250,${glow})`); lg.addColorStop(1, 'rgba(120,220,255,0)');
    c.fillStyle = lg; c.fillRect(0, 0, 160, 75);
  }
  // bubbles floating up
  c.fillStyle = 'rgba(200,240,255,0.7)';
  for (let i = 0; i < 12; i++) {
    const bx = 70 + ((i * 37) % 90) + Math.sin(t / 20 + i) * 2, by = 75 - ((t * 0.3 + i * 23) % 80);
    c.fillRect(bx, by, 1, 1);
  }
  if (hurt) { c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(0, 0, 160, 75); c.globalCompositeOperation = 'source-over'; }
  ctx.save(); ctx.imageSmoothingEnabled = false;
  ctx.globalAlpha = 1 - fade;
  ctx.drawImage(titanCanvas, shake, 0 + fade * 120, 640, 300);
  ctx.restore();
}

// ---------- KLUCKY NOODLE, the secret robot boss (Annet's dad!) ----------
// Super futuristic: neon dark blue hoodie (hood up), black trousers, robot legs,
// a blue screen face with one PINK eye and one BLUE eye. Painted on a 320 x 150
// canvas with lots of detail, then drawn at enemy size with a dance animation.
const kluckyCanvas = document.createElement('canvas');
kluckyCanvas.width = 320; kluckyCanvas.height = 150;
function drawKlucky(ctx, t, shake, hurt, mood, ex = 500, ey = 262) {
  const c = kluckyCanvas.getContext('2d');
  c.clearRect(0, 0, 320, 150);
  const cx = 238, bob = Math.abs(Math.sin(t / 12)) * 2, Y = -bob;
  const pose = Math.max(0, Math.sin(t / 35)) ** 4;            // big "arms up" pose now and then
  const step = Math.sin(t / 12) * (1 - pose);                  // little dance steps
  const HOOD = '#0e1636', HOOD2 = '#18245a', NEON = '#3a8aff', CYAN = '#3ae0ff', PINK = '#ff3ac8', PANTS = '#101018';
  const rr = (x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
  const glow = (col, blur) => { c.shadowColor = col; c.shadowBlur = blur; };
  const noGlow = () => { c.shadowBlur = 0; };
  const chrome = (x0, x1) => { const g = c.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, '#4a5264'); g.addColorStop(0.4, '#e8f0ff'); g.addColorStop(1, '#3a4050'); return g; };

  // ---- a holographic ring spinning around him ----
  const ring = (front) => {
    c.strokeStyle = 'rgba(58,224,255,0.55)'; c.lineWidth = 1;
    for (let i = 0; i < 18; i++) {
      const a = t / 30 + i * Math.PI / 9, s = Math.sin(a);
      if ((s > 0) !== front) continue;
      const x = cx + Math.cos(a) * 46, y = 92 + Y + s * 8;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a + 0.2) * 3, y + 0.5); c.stroke();
    }
  };
  ring(false);

  // ---- LEGS: black trousers with neon side stripes, chrome knees, glowing sneakers ----
  for (const s of [-1, 1]) {
    const lift = Math.max(0, s * step) * 4, kx = cx + s * 9 + s * pose * 3;
    const hipY = 94 + Y, kneeY = 116 + Y - lift, footY = 140 - lift * 1.2;
    c.fillStyle = PANTS;
    c.beginPath(); c.moveTo(kx - 7, hipY); c.lineTo(kx + 7, hipY); c.lineTo(kx + 6, kneeY); c.lineTo(kx + 5, footY); c.lineTo(kx - 5, footY); c.lineTo(kx - 6, kneeY); c.closePath(); c.fill();
    c.fillStyle = '#22222e'; c.fillRect(kx - 6 + (s > 0 ? 0 : 9), hipY + 2, 2, footY - hipY - 4);   // fabric shine
    glow(CYAN, 4); c.fillStyle = CYAN; c.fillRect(kx + s * 5.5 - 0.5, hipY + 3, 1, footY - hipY - 6); noGlow();   // neon stripe
    c.fillStyle = chrome(kx - 5, kx + 5); rr(kx - 5, kneeY - 3, 10, 6, 2); c.fill();                                // knee plate
    c.fillStyle = PINK; c.fillRect(kx - 1, kneeY - 1, 2, 2);
    // futuristic sneakers
    c.fillStyle = '#e8ecf4'; rr(kx - 7, footY - 1, 14 + s * 2, 7, 3); c.fill();
    c.fillStyle = '#9aa2b4'; c.fillRect(kx - 5, footY + 1, 8, 1);
    glow(PINK, 6); c.fillStyle = PINK; c.fillRect(kx - 7, footY + 5, 14 + s * 2, 2); noGlow();                  // glowing soles
  }

  // ---- HOODIE body ----
  const hoodG = c.createLinearGradient(cx - 30, 0, cx + 30, 0);
  hoodG.addColorStop(0, '#0a1028'); hoodG.addColorStop(0.45, HOOD2); hoodG.addColorStop(1, '#080c20');
  c.fillStyle = hoodG;
  c.beginPath(); c.moveTo(cx - 26, 44 + Y); c.quadraticCurveTo(cx, 38 + Y, cx + 26, 44 + Y);
  c.lineTo(cx + 24, 98 + Y); c.lineTo(cx - 24, 98 + Y); c.closePath(); c.fill();
  // ribbed waistband
  c.fillStyle = '#0a1028'; c.fillRect(cx - 24, 92 + Y, 48, 6);
  for (let i = 0; i < 12; i++) { c.fillStyle = '#16204a'; c.fillRect(cx - 23 + i * 4, 92 + Y, 1, 6); }
  // neon outline on the hoodie
  glow(NEON, 6); c.strokeStyle = NEON; c.lineWidth = 1;
  c.beginPath(); c.moveTo(cx - 26, 44 + Y); c.lineTo(cx - 24, 98 + Y); c.lineTo(cx + 24, 98 + Y); c.lineTo(cx + 26, 44 + Y); c.stroke();
  // glowing zip down the middle
  c.strokeStyle = CYAN; c.beginPath(); c.moveTo(cx, 46 + Y); c.lineTo(cx, 92 + Y); c.stroke(); noGlow();
  for (let i = 0; i < 10; i++) { c.fillStyle = (Math.floor(t / 4) - i) % 10 === 0 ? '#ffffff' : '#7ac8ff'; c.fillRect(cx - 1, 48 + Y + i * 4.4, 2, 1); }
  // kangaroo pocket
  c.strokeStyle = '#2a3a7a'; c.lineWidth = 1; c.beginPath(); c.moveTo(cx - 16, 90 + Y); c.lineTo(cx - 12, 76 + Y); c.lineTo(cx + 12, 76 + Y); c.lineTo(cx + 16, 90 + Y); c.stroke();
  // chest logo: a glowing pink noodle-lightning bolt
  glow(PINK, 8); c.strokeStyle = PINK; c.lineWidth = 1.5;
  c.beginPath(); c.moveTo(cx - 16, 54 + Y); c.lineTo(cx - 10, 60 + Y); c.lineTo(cx - 14, 62 + Y); c.lineTo(cx - 7, 69 + Y); c.stroke(); noGlow();
  // tech panel lights on the chest
  for (let i = 0; i < 4; i++) { c.fillStyle = (Math.floor(t / 8) + i) % 4 === 0 ? CYAN : '#1a3a6a'; c.fillRect(cx + 7 + i * 4, 56 + Y, 2, 2); }
  // drawstrings with glowing tips
  for (const s of [-1, 1]) {
    const sw = Math.sin(t / 10 + s) * 1.5;
    c.strokeStyle = '#c8d0e0'; c.lineWidth = 1; c.beginPath(); c.moveTo(cx + s * 6, 44 + Y); c.lineTo(cx + s * 7 + sw, 60 + Y); c.stroke();
    glow(s < 0 ? PINK : CYAN, 5); c.fillStyle = s < 0 ? PINK : CYAN; c.fillRect(cx + s * 7 + sw - 1, 60 + Y, 2, 3); noGlow();
  }

  // ---- ARMS: hoodie sleeves with glowing cuffs and chrome robot hands ----
  const wave = Math.sin(t / 18);
  for (const s of [-1, 1]) {
    const sx = cx + s * 24, sy = 48 + Y;
    const elx = sx + s * (10 + pose * 4), ely = 70 + Y + (s > 0 ? wave * 3 : -wave * 2) - pose * 30;
    const hx = elx + s * (2 + pose * 6), hy = ely + 20 - pose * 36;
    c.strokeStyle = HOOD2; c.lineCap = 'round'; c.lineWidth = 10;
    c.beginPath(); c.moveTo(sx, sy); c.lineTo(elx, ely); c.lineTo(hx, hy - (pose > 0.5 ? -4 : 4)); c.stroke();
    c.strokeStyle = 'rgba(58,138,255,0.6)'; c.lineWidth = 1;                                           // neon seam on the sleeve
    c.beginPath(); c.moveTo(sx + s * 4, sy); c.lineTo(elx + s * 4, ely); c.lineTo(hx + s * 4, hy); c.stroke();
    glow(CYAN, 6); c.fillStyle = CYAN; c.beginPath(); c.arc(hx, hy, 5, 0, Math.PI * 2); c.fill(); noGlow();   // glowing cuff
    c.fillStyle = '#0a1028'; c.beginPath(); c.arc(hx, hy, 3.5, 0, Math.PI * 2); c.fill();
    // chrome robot fingers
    c.strokeStyle = '#d8e0f0'; c.lineWidth = 1.6;
    const dir = pose > 0.5 ? -1 : 1;
    for (let f = -1; f <= 1; f++) { c.beginPath(); c.moveTo(hx + f * 2, hy + dir * 3); c.lineTo(hx + f * 3.5, hy + dir * 8); c.stroke(); }
  }
  // a neon microphone in his right hand
  const mhx = cx + 24 + 10 + pose * 4 + 2 + pose * 6, mhy = 70 + Y + wave * 3 - pose * 30 + 20 - pose * 36;
  c.fillStyle = '#20243a'; c.fillRect(mhx + 3, mhy - 8, 2, 9);
  glow(PINK, 8); c.fillStyle = PINK; c.beginPath(); c.arc(mhx + 4, mhy - 10, 3.5, 0, Math.PI * 2); c.fill(); noGlow();
  c.fillStyle = '#ffd0f4'; c.fillRect(mhx + 3, mhy - 12, 1, 1);

  // ---- HEAD: hood up, with a blue screen face inside ----
  const tilt = Math.sin(t / 25) * 0.07 * (1 - pose);
  c.save(); c.translate(cx, 24 + Y); c.rotate(tilt);
  // the hood
  c.fillStyle = HOOD;
  c.beginPath(); c.moveTo(-22, 20); c.quadraticCurveTo(-26, -20, 0, -24); c.quadraticCurveTo(26, -20, 22, 20); c.quadraticCurveTo(0, 26, -22, 20); c.fill();
  c.fillStyle = HOOD2; c.beginPath(); c.moveTo(-14, -18); c.quadraticCurveTo(0, -24, 14, -18); c.quadraticCurveTo(0, -20, -14, -18); c.fill();   // hood shine
  glow(NEON, 8); c.strokeStyle = NEON; c.lineWidth = 1.2;
  c.beginPath(); c.moveTo(-22, 20); c.quadraticCurveTo(-26, -20, 0, -24); c.quadraticCurveTo(26, -20, 22, 20); c.stroke(); noGlow();
  // the face opening (dark inside the hood)
  c.fillStyle = '#04060e'; rr(-15, -13, 30, 28, 10); c.fill();
  // BLUE screen face
  const fg = c.createLinearGradient(0, -11, 0, 13);
  fg.addColorStop(0, '#2a5aff'); fg.addColorStop(1, '#1438c8');
  c.fillStyle = fg; rr(-13, -10, 26, 23, 8); c.fill();
  // scanlines
  for (let i = -9; i < 13; i += 2) { c.fillStyle = 'rgba(0,10,60,0.25)'; c.fillRect(-13, i, 26, 1); }
  // hood shadow over the top of the face
  c.fillStyle = 'rgba(4,6,14,0.55)'; rr(-13, -10, 26, 5, 4); c.fill();
  // the eyes: LEFT pink, RIGHT blue
  const blink = t % 130 < 5, angry = mood === 'evil';
  const eye = (x, col) => {
    glow(col, 10); c.fillStyle = col;
    if (blink) c.fillRect(x - 4, 1, 8, 1.5);
    else if (angry) { c.beginPath(); c.moveTo(x - 4, -2 + (x < 0 ? 0 : 2)); c.lineTo(x + 4, -2 + (x < 0 ? 2 : 0)); c.lineTo(x + 4, 4); c.lineTo(x - 4, 4); c.fill(); }
    else { rr(x - 4, -3, 8, 8, 3); c.fill(); }
    noGlow();
    if (!blink) { c.fillStyle = '#ffffff'; c.fillRect(x - 2, -1, 2, 2); }
  };
  eye(-6, PINK); eye(6, CYAN);
  // a little digital smile
  c.fillStyle = '#9ad8ff';
  if (mood === 'evil') c.fillRect(-4, 9, 8, 1);
  else { c.fillRect(-4, 8, 1, 1); c.fillRect(-3, 9, 6, 1); c.fillRect(3, 8, 1, 1); }
  // tiny antenna lights poking out of the hood
  for (const s of [-1, 1]) { glow(s < 0 ? PINK : CYAN, 6); c.fillStyle = s < 0 ? PINK : CYAN; c.fillRect(s * 17 - 1, -16, 2, 2); noGlow(); }
  c.restore();

  ring(true);

  // ---- floating holo-sparkles ----
  for (let i = 0; i < 10; i++) {
    const p = (t / 40 + i * 0.29) % 1, sx = cx - 40 + ((i * 37) % 80), sy = 140 - p * 130;
    const a = Math.sin(p * Math.PI);
    c.fillStyle = i % 2 ? `rgba(58,224,255,${a * 0.8})` : `rgba(255,58,200,${a * 0.8})`;
    c.fillRect(sx, sy, 1.5, 1.5);
  }
  if (hurt) { c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(255,255,255,0.55)'; c.fillRect(0, 0, 320, 150); c.globalCompositeOperation = 'source-over'; }
  // draw him at enemy size, swaying and bouncing to the music
  ctx.save(); ctx.imageSmoothingEnabled = false;
  ctx.translate(ex + shake, ey);
  ctx.rotate(Math.sin(t / 18) * 0.05 * (1 - pose));
  ctx.scale(1 - Math.sin(t / 6) * 0.015, 1 + Math.sin(t / 6) * 0.02);
  ctx.drawImage(kluckyCanvas, 168, 0, 140, 150, -84, -180, 168, 180);
  ctx.restore();
}

// ---------- The battle itself ----------
class Battle {
  constructor(game, enemyKey, onEnd) {
    this.game = game;
    this.onEnd = onEnd;
    this.e = ENEMIES[enemyKey];
    this.ehp = this.e.hp;
    this.hitCount = 0; this.dodgeFx = 0;
    this.mercy = 0;
    this.turn = 0;
    this.t = 0;
    this.party = this.e && this.e.solo ? [this.e.solo] : game.party.slice();   // 'solo': only one hero fights, the others watch
    this.bullets = [];
    this.floaters = [];
    this.heart = { x: 320, y: 190 };
    this.box = { cx: 320, cy: 190, w: 0, h: 0 };
    this.enemyShake = 0;
    this.enemyMood = 'happy';
    this.enemyX = 500;
    this.hitT = 0;
    this.choices = [];
    this.defending = {};
    this.allyN = 0;
    this.tp = 0;          // TENSION POINTS: get them by GRAZING (going close to bullets without getting hit)
    this.flavor = this.e.intro;
    this.setState('flash');
    Sound.tone(880, 0.1, 'square', 0.06); Sound.tone(660, 0.1, 'square', 0.06, 0.1); Sound.tone(990, 0.2, 'square', 0.06, 0.2);
  }

  setState(s) { this.state = s; this.st = 0; }
  alive(k) { return this.game.hp[k] > 0; }
  commandsFor(k) { return k === 'jester' ? ['FIGHT', 'SUPPORT', 'ITEM', 'SPARE', 'DEFEND'] : ['FIGHT', 'ACT', 'ITEM', 'SPARE', 'DEFEND']; }

  spawn(b) { this.bullets.push(Object.assign({ x: 0, y: 0, vx: 0, vy: 0, ax: 0, ay: 0, life: 400, age: 0 }, b)); }

  float(text, x, y, color) { this.floaters.push({ text, x, y, color, t: 0 }); }

  heroPos(i) { return [{ x: 150, y: 120 }, { x: 80, y: 196 }, { x: 150, y: 272 }][i] || { x: 80, y: 272 }; }

  // ---------- Update ----------
  update() {
    this.t++; this.st++;
    if (this.enemyShake > 0) this.enemyShake--;
    if (this.dodgeFx > 0) this.dodgeFx--;
    this.floaters.forEach(f => f.t++);
    this.floaters = this.floaters.filter(f => f.t < 60);
    const fn = this['u_' + this.state];
    if (fn) fn.call(this);
  }

  u_flash() {
    if (this.st > 45) {
      if (this.e.introSay) this.talk(this.e.introSay, () => this.startChoose());
      else this.startChoose();
    }
  }

  allyTalk(lines) {
    this.bubble = new Dialogue(lines, () => { this.bubble = null; this.afterMessages(); });
    this.setState('talk');
  }
  talk(lines, then) {
    this.bubble = new Dialogue(lines.map(l => ({ who: this.e.name, text: l })), () => { this.bubble = null; then(); });
    this.setState('talk');
  }
  u_talk() { if (this.bubble) this.bubble.update(); }

  // ----- choosing moves -----
  startChoose() {
    this.choices = [];
    this.defending = {};
    this.ci = -1;
    this.nextHero();
  }
  nextHero() {
    do { this.ci++; } while (this.ci < this.party.length && !this.alive(this.party[this.ci]));
    if (this.ci >= this.party.length) return this.startFights();
    this.menu = { level: 'main', sel: 0 };
    this.setState('choose');
  }
  prevHero() {
    let i = this.ci;
    do { i--; } while (i >= 0 && !this.alive(this.party[i]));
    if (i < 0) return;
    this.ci = i;
    const c = this.choices[i];
    if (c && c.item) this.game.items.push(c.item);   // give the item back
    if (c && c.tpPaid) this.tp += c.tpPaid;           // give the TP back
    this.choices[i] = null;
    this.menu = { level: 'main', sel: 0 };
    Sound.back();
  }
  choose(choice) {
    const cost = choice.cmd === 'support' ? choice.move.tp || 0 : 0;
    if (cost > this.tp) {   // not enough TP!
      Sound.back();
      this.flavor = `Not enough TP! ${choice.move.name} needs ${cost}% TP. Go close to bullets to get more.`;
      this.menu = { level: 'main', sel: 1 };
      return;
    }
    if (cost) { this.tp -= cost; choice.tpPaid = cost; }
    this.choices[this.ci] = choice;
    Sound.select();
    this.nextHero();
  }

  u_choose() {
    const m = this.menu, hero = this.party[this.ci];
    if (m.level === 'main') {
      const cmds = this.commandsFor(hero);
      if (Input.hit('left')) { m.sel = (m.sel + cmds.length - 1) % cmds.length; Sound.move(); }
      if (Input.hit('right')) { m.sel = (m.sel + 1) % cmds.length; Sound.move(); }
      if (Input.hit('cancel')) this.prevHero();
      if (Input.hit('confirm')) {
        const c = cmds[m.sel];
        if (c === 'FIGHT' && this.e.onlyFighter && hero !== this.e.onlyFighter) { Sound.back(); this.flavor = this.e.onlyFighterText || 'Only one hero can FIGHT here!'; }
        else if (c === 'FIGHT') this.choose({ cmd: 'fight' });
        if (c === 'SPARE') this.choose({ cmd: 'spare' });
        if (c === 'DEFEND') this.choose({ cmd: 'defend' });
        if (c === 'ACT') this.openList('act', this.e.acts.filter(a => !a.by || a.by === hero).map(a => ({ label: a.name, value: a })));
        if (c === 'SUPPORT') this.openList('support', SUPPORT_MOVES.map(s => ({ label: s.name, value: s })));
        if (c === 'ITEM') {
          if (!this.game.items.length) { Sound.back(); this.flavor = 'Your bag is empty!'; }
          else this.openList('item', this.game.items.map((k, i) => ({ label: ITEMS[k].name, value: i })));
        }
      }
    } else {
      const n = m.options.length;
      if (Input.hit('up')) { m.sel = (m.sel + n - 2) % n; if (m.sel < 0) m.sel = 0; Sound.move(); }
      if (Input.hit('down')) { m.sel = Math.min(n - 1, m.sel + 2); Sound.move(); }
      if (Input.hit('left') && m.sel % 2 === 1) { m.sel--; Sound.move(); }
      if (Input.hit('right') && m.sel % 2 === 0 && m.sel + 1 < n) { m.sel++; Sound.move(); }
      if (Input.hit('cancel')) { Sound.back(); this.menu = m.parent || { level: 'main', sel: 0 }; return; }
      if (Input.hit('confirm')) {
        const v = m.options[m.sel].value;
        if (m.level === 'act') this.choose({ cmd: 'act', act: v });
        else if (m.level === 'support') {
          if (v.target === 'all' || v.target === 'enemy') this.choose({ cmd: 'support', move: v });
          else this.openList('target', this.party.map(k => ({ label: HEROES[k].name, value: k })), { cmd: 'support', move: v });
        } else if (m.level === 'item') {
          this.openList('target', this.party.map(k => ({ label: HEROES[k].name, value: k })), { cmd: 'item', index: v });
        } else if (m.level === 'target') {
          const c = Object.assign({}, m.pending, { target: v });
          if (c.cmd === 'item') { c.item = this.game.items.splice(c.index, 1)[0]; }
          this.choose(c);
        }
      }
    }
  }
  openList(level, options, pending) {
    Sound.select();
    this.menu = { level, options, sel: 0, pending, parent: this.menu };
  }

  // ----- FIGHT: press Z when the line is in the middle -----
  startFights() {
    this.fighters = this.party.map((k, i) => ({ k, c: this.choices[i] })).filter(f => f.c && f.c.cmd === 'fight');
    this.messages = [];
    this.fi = 0;
    if (!this.fighters.length) return this.startMessages();
    this.bar = { pos: 0, done: false };
    this.setState('fight');
  }
  u_fight() {
    const bar = this.bar;
    if (!bar.done) {
      bar.pos += 0.018;
      if (Input.hit('confirm') || bar.pos >= 1) {
        bar.done = true; bar.doneT = 0;
        const acc = bar.pos >= 1 ? 0 : 1 - Math.abs(bar.pos - 0.8) / 0.8;
        const f = this.fighters[this.fi];
        const atk = heroAttack(f.k);
        const dmg = acc <= 0.05 ? 0 : Math.max(1, Math.round(atk * 3 * (0.4 + acc) - this.e.defense));
        if (dmg && this.e.dodgeEvery && ++this.hitCount % this.e.dodgeEvery === 0) {   // he DODGES this one!
          this.dodgeFx = 36;
          Sound.tone(900, 0.12, 'triangle', 0.05, 0, 1400);
          this.float('DODGED!', this.enemyX, 150, '#b98cff');
          if (this.e.dodgeLines) this.messages.push({ who: this.e.name, text: this.e.dodgeLines[Math.floor(Math.random() * this.e.dodgeLines.length)] });
        } else if (dmg) {
          this.ehp -= dmg; this.enemyShake = 20;
          Sound.tone(220, 0.15, 'square', 0.08, 0, 80);
          this.float(String(dmg), this.enemyX, 150, HEROES[f.k].textColor);
          if (this.e.hurtLines && this.ehp > 0) this.messages.push({ who: this.e.name, text: this.e.hurtLines[Math.floor(Math.random() * this.e.hurtLines.length)] });
        } else {
          this.float('MISS', this.enemyX, 150, '#aaa');
        }
      }
    } else if (++bar.doneT > 40) {
      this.fi++;
      if (this.fi >= this.fighters.length) return this.startMessages();
      this.bar = { pos: 0, done: false };
    }
  }

  // ----- what everyone did -----
  startMessages() {
    const msgs = this.messages;
    this.party.forEach((k, i) => {
      const c = this.choices[i], name = HEROES[k].name;
      if (!c) return;
      if (c.cmd === 'act') {
        const lines = Array.isArray(c.act.text) ? c.act.text : [c.act.text];
        lines.forEach((l, n) => msgs.push({ text: l, fx: n === 0 ? () => { this.mercy = Math.min(100, this.mercy + (c.act.mercy || 0)); } : null }));
      }
      if (c.cmd === 'defend') msgs.push({ text: `${name} is defending.`, fx: () => { this.defending[k] = true; } });
      if (c.cmd === 'spare') {
        if (this.mercy >= 100) msgs.push({ text: `${name} spared ${this.e.name}!`, fx: () => { this.spared = true; } });
        else msgs.push(`${name} tried to spare ${this.e.name}... but its MERCY is only ${this.mercy}%.`);
      }
      if (c.cmd === 'item') {
        const it = ITEMS[c.item];
        msgs.push({ text: `${name} gave ${HEROES[c.target].name} the ${it.name}. ${it.text} Recovered ${it.heal} HP!`, fx: () => this.heal(c.target, it.heal) });
      }
      if (c.cmd === 'support' && c.move.target === 'enemy') {
        // a special attack move, like Toastingbuttery
        const weak = this.e.weakTo === c.move.name;
        const dmg = weak ? c.move.superDamage : c.move.damage;
        msgs.push({ text: c.move.text, fx: () => {
          this.ehp -= dmg; this.enemyShake = 40;
          if (weak) this.enemyMood = 'toasted';
          Sound.tone(300, 0.6, 'sawtooth', 0.06, 0, 900);
          this.float(String(dmg), this.enemyX, 150, '#ffd23f');
        }});
        msgs.push(weak ? (c.move.weakText || 'It\'s SUPER effective!') : 'It made a nice smell. Not much else.');
      } else if (c.cmd === 'support') {
        msgs.push({ text: c.move.text, fx: () => {
          if (c.move.target === 'all') this.party.forEach(p => this.heal(p, c.move.heal));
          else this.heal(c.target, c.move.heal);
          Sound.save();
        }});
      }
    });
    this.messages = msgs.map(m => typeof m === 'string' ? { text: m } : m);
    this.ehp = Math.max(0, this.ehp);
    this.mi = -1;
    this.nextMessage();
  }
  nextMessage() {
    this.mi++;
    if (this.mi >= this.messages.length) return this.afterMessages();
    const m = this.messages[this.mi];
    if (m.fx) m.fx();
    this.msg = new Dialogue([m.who ? [m.who, m.text] : m.text], () => this.nextMessage());
    this.setState('msg');
  }
  u_msg() { this.msg.update(); }

  heal(k, amt) {
    const was = this.game.hp[k];
    this.game.hp[k] = Math.min(HEROES[k].hp, Math.max(0, was) + amt);
    const i = this.party.indexOf(k), p = this.heroPos(i);
    this.float('+' + (this.game.hp[k] - Math.max(0, was)), p.x, p.y - 40, '#7aff8a');
  }

  afterMessages() {
    // the DIVE: Coralie and Nerida jump into the Ningen's mouth to end the fight (see diveLines in enemies.js)
    if ((this.spared || this.ehp <= 0) && this.e.diveLines && !this.dived) {
      this.dived = true; this.alliesHere = true; this.diveT = 0;
      const how = this.spared ? 'spared' : 'defeated';
      this.setState('dive');
      this.msg = new Dialogue(this.e.diveLines, () => { this.game.healParty(); this.finish(how); });
      return;
    }
    if (this.spared) return this.finish('spared');
    if (this.ehp <= 0) {
      if (this.e.defeatLines) return this.defeatScene();
      return this.finish('defeated');
    }
    // ALLIES: friends who jump into the fight to help (see 'allies' on the Ningen in enemies.js)
    const al = this.e.allies;
    if (al) {
      if (!this.alliesHere && this.turn >= (al.arriveTurn || 0)) {
        this.alliesHere = true; this.allyTurn = this.turn; Sound.thud();
        return this.allyTalk(al.arriveLines);
      }
      if (this.alliesHere && this.allyTurn !== this.turn) {
        this.allyTurn = this.turn;
        const act = al.actions[this.allyN++ % al.actions.length];
        if (act.dmg) {
          this.ehp = Math.max(1, this.ehp - act.dmg); this.enemyShake = 20;
          this.float(String(act.dmg), this.enemyX, 120, '#5ad8ff');
        }
        if (act.heal) for (const k of this.party) if (this.alive(k)) this.heal(k, act.heal);
        return this.allyTalk(act.text);
      }
    }
    const turns = this.e.turns;
    this.cur = this.e.tutorial ? turns[Math.min(this.turn, turns.length - 1)] : turns[this.turn % turns.length];
    if (this.cur.mood) this.enemyMood = this.cur.mood;
    if (this.cur.then === 'rescue') this.enemyMood = 'evil';
    this.talk(this.cur.say || [], () => this.startDodge());
  }

  // ----- dodging -----
  startDodge() {
    this.bullets = [];
    this.box = { cx: 320, cy: 190, w: 20, h: 20 };
    this.heart = { x: 320, y: 190 };
    this.spadeDir = 'up';
    this.sparks = [];
    this.aqua = !!this.game.flags.aquaSoul;   // the AQUA SOUL can fire the Annet Blaster
    this.blast = null; this.blastCd = 0;
    this.lineMode = null; this.shots = [];
    this.groupMode = false; this.greenCats = 0;
    this.blue = !!(this.cur && this.cur.blue);   // BLUE SOUL: you can't move, you BLOCK with a shield
    this.setState('dodge');
  }
  boxRect() {
    const b = this.box;
    return { l: b.cx - b.w / 2, r: b.cx + b.w / 2, t: b.cy - b.h / 2, b: b.cy + b.h / 2, w: b.w, h: b.h };
  }
  u_dodge() {
    const b = this.box;
    // in CAT MODE the box squeezes into a thin line
    // and when BIG BOOM is out it stretches into a wide line
    const wantW = this.blue ? 150 : ({ cat: 24, tall: 260 }[this.lineMode] || 180), wantH = this.blue ? 150 : ({ cat: 160, tall: 24 }[this.lineMode] || 140);
    b.w += (wantW - b.w) * 0.2; b.h += (wantH - b.h) * 0.2;
    if (this.st < 20) return;
    const t = this.st - 20, box = this.boxRect();
    this.lineMode = null;
    PATTERNS[this.cur.pattern](this, t, box);   // (the meows and boom patterns set lineMode)
    // move the heart
    const sp = this.blue ? 0 : (Input.held('cancel') ? 1.3 : 2.6);   // the BLUE SOUL stays still
    if (this.blue) { this.heart.x = b.cx; this.heart.y = b.cy; }
    if (this.lineMode !== 'cat' && Input.held('left')) this.heart.x -= sp;
    if (this.lineMode !== 'cat' && Input.held('right')) this.heart.x += sp;
    if (this.lineMode !== 'tall' && Input.held('up')) this.heart.y -= sp;
    if (this.lineMode !== 'tall' && Input.held('down')) this.heart.y += sp;
    // the spade points the way you last pressed
    for (const d of ['up', 'down', 'left', 'right']) if (Input.hit(d)) this.spadeDir = d;
    // AQUA SOUL: press Z to fire the ANNET BLASTER the way the spade points
    if (this.blastCd > 0) this.blastCd--;
    // CAT MODE: press Z to shoot at the cats
    this.shots = this.shots || [];
    if (this.lineMode && Input.hit('confirm') && !(this.shotCd > 0)) {
      if (this.lineMode === 'cat') this.shots.push({ x: this.heart.x + 8, y: this.heart.y, dx: 7, dy: 0 });   // shoot right
      else this.shots.push({ x: this.heart.x, y: this.heart.y - 8, dx: 0, dy: -7 });                          // shoot up
      this.shotCd = 8;
      Sound.tone(1200, 0.05, 'square', 0.03, 0, 600);
    }
    if (this.shotCd > 0) this.shotCd--;
    for (const s of this.shots) {
      s.x += s.dx; s.y += s.dy;
      for (const bl of this.bullets) if ((bl.kind === 'cat' || bl.kind === 'bigpaw') && !bl.dead && Math.abs(bl.x - s.x) < 10 && Math.abs(bl.y - s.y) < 10) {
        bl.dead = true; s.dead = true;
        this.sparks.push({ x: bl.x, y: bl.y, t: 0 });
        Sound.tone(900, 0.12, 'triangle', 0.05, 0, 1600);   // "mew!"
      }
    }
    this.shots = this.shots.filter(s => !s.dead && s.x < 660 && s.y > -20);
    if (this.aqua && !this.lineMode && Input.hit('confirm') && this.blastCd === 0) {
      this.blast = { dir: this.spadeDir, t: 0 };
      this.blastCd = 60;
      Sound.tone(300, 0.35, 'sawtooth', 0.05, 0, 1200); Sound.tone(900, 0.3, 'square', 0.03, 0.1, 200);
    }
    if (this.blast) {
      const bm = this.blastBeam();
      if (this.blast.t > 8) for (const bl of this.bullets) {
        if (bl.unblockable) continue;
        const hit = bm.dx ? Math.abs(bl.y - bm.y) < 10 && (bl.x - bm.x) * bm.dx > 0 : Math.abs(bl.x - bm.x) < 10 && (bl.y - bm.y) * bm.dy > 0;
        if (hit) { bl.dead = true; this.sparks.push({ x: bl.x, y: bl.y, t: 0, aqua: true }); }
      }
      if (++this.blast.t > 30) this.blast = null;
    }
    this.heart.x = clamp(this.heart.x, box.l + 8, box.r - 8);
    this.heart.y = clamp(this.heart.y, box.t + 8, box.b - 8);
    if (this.hitT > 0) this.hitT--;
    if (this.grazeT > 0) this.grazeT--;
    if (this.needRescue) { this.needRescue = false; this.bullets = []; this.box.w = 0; return this.rescue(); }
    for (const bl of this.bullets) {
      bl.age++;
      if (bl.ghost) continue;   // only a warning, it can't hurt you
      if (bl.ring === undefined) {
        bl.vx += bl.ax; bl.vy += bl.ay;
        bl.x += bl.vx + (bl.wobble ? Math.sin(bl.age / 10 + bl.wobble) * 0.6 : 0);
        bl.y += bl.vy;
      }
      const inside = bl.x > box.l && bl.x < box.r && bl.y > box.t && bl.y < box.b;
      const sp2 = this.spadePos();
      if (inside && !bl.unblockable && Math.hypot(bl.x - sp2.x, bl.y - sp2.y) < (this.blue ? 16 : 12)) {
        bl.dead = true;                                   // blocked by the spade!
        Sound.tone(1400, 0.05, 'square', 0.04);
        this.sparks.push({ x: bl.x, y: bl.y, t: 0 });
        continue;
      }
      if (bl.good) {   // a GREEN CAT! Catch it for MERCY
        if (inside && Math.hypot(bl.x - this.heart.x, bl.y - this.heart.y) < 13) {
          bl.dead = true;
          this.greenCats = (this.greenCats || 0) + 1;
          this.mercy = Math.min(100, this.mercy + 5);
          this.float('+5% MERCY', bl.x, bl.y - 10, '#5aff8a');
          Sound.tone(1000, 0.08, 'square', 0.04); Sound.tone(1500, 0.1, 'square', 0.04, 0.08);
        }
        continue;
      }
      const dist = Math.hypot(bl.x - this.heart.x, bl.y - this.heart.y);
      if (inside && this.hitT === 0 && dist < 9) this.hurt(bl);
      else if (inside && !bl.grazed && dist < 24) {   // GRAZE! Close call = TP
        bl.grazed = true;
        this.tp = Math.min(100, this.tp + 4);
        this.grazeT = 10;
        Sound.tone(1800, 0.03, 'square', 0.02);
      }
    }
    this.sparks = this.sparks.filter(k => ++k.t < 12);
    this.bullets = this.bullets.filter(bl => !bl.dead && bl.age < bl.life && bl.x > box.l - 160 && bl.x < box.r + 160 && bl.y > box.t - 160 && bl.y < box.b + 160);
    if (t >= this.cur.time) this.endDodge();
    if (this.party.every(k => !this.alive(k))) this.endDodge();
  }
  // Where the Annet Blaster sits (behind the SOUL) and which way the beam goes.
  blastBeam() {
    const [dx, dy] = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[this.blast.dir];
    return { dx, dy, x: this.heart.x - dx * 34, y: this.heart.y - dy * 34 };
  }
  spadePos() {
    const [dx, dy] = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[this.spadeDir || 'up'];
    const r = this.blue ? 20 : 18;
    return { x: this.heart.x + dx * r, y: this.heart.y + dy * r };
  }
  hurt(bl) {
    const targets = this.party.filter(k => this.alive(k));
    if (!targets.length) return;
    const k = targets[Math.floor(Math.random() * targets.length)];
    let dmg = Math.max(1, (bl.dmg || this.e.attack * 2) + this.e.attack - heroDefense(k));
    if (this.defending[k]) dmg = Math.ceil(dmg / 2);
    let hp = this.game.hp[k] - dmg;
    if (this.e.training) hp = Math.max(1, hp);   // TRAINING: you can't get knocked out
    // someone saves you when you are ABOUT TO DIE (see rescueLines in enemies.js)
    if (this.e.rescueLines && hp <= 0) this.needRescue = true;
    if (this.e.noKill || this.e.rescueLines) hp = Math.max(1, hp);
    this.game.hp[k] = hp;
    this.hitT = 40;
    Sound.tone(160, 0.2, 'sawtooth', 0.08, 0, 60);
    const p = this.heroPos(this.party.indexOf(k));
    this.float(String(dmg), p.x, p.y - 40, '#ff5a5a');
    if (hp <= 0) this.float('DOWN', p.x, p.y - 20, '#ff5a5a');
  }
  endDodge() {
    this.bullets = [];
    this.box.w = 0;
    if (this.party.every(k => !this.alive(k))) return this.game.setScene(new GameOverScene(this.game));
    if (this.cur.then === 'rescue') return this.rescue();
    this.turn++;
    // some fights only last a little while (endAfter = how many turns, then endLines play)
    if (this.e.endAfter && this.turn >= this.e.endAfter) {
      this.msg = new Dialogue(this.e.endLines || ['The fight stops.'], () => this.finish('stopped'));
      return this.setState('endmsg');
    }
    this.flavor = this.e.flavor[Math.floor(Math.random() * this.e.flavor.length)];
    this.startChoose();
  }

  // ----- a special ending when you beat it -----
  defeatScene() {
    this.shadowT = 0;
    this.shadowLines = this.e.defeatShadow || [-1, -1];
    this.enemyMood = 'evil';
    this.enemyShake = 40;
    Sound.tone(500, 0.8, 'sawtooth', 0.06, 0, 60);
    this.setState('defeat');
    this.msg = new Dialogue(this.e.defeatLines, () => { this.game.healParty(); this.finish('defeated'); });
  }
  u_defeat() {
    this.shadowT++;
    this.msg.update();
    if (this.msg.i >= 2) this.enemyFade = Math.min(1, (this.enemyFade || 0) + 0.02);
  }

  u_dive() {
    this.diveT++;
    this.msg.update();
  }

  // ----- the shadowy figure saves you (tutorial ending) -----
  rescue() {
    this.shadowLines = this.e.rescueShow || [1, 8];
    this.helper = this.e.rescueHelper || 'shadow';
    this.shadowT = 0;
    this.setState('rescue');
    Sound.thud();
    if (this.e.rescueLines) {
      this.msg = new Dialogue(this.e.rescueLines, () => { this.game.healParty(); this.finish('rescued'); });
      return;
    }
    this.msg = new Dialogue([
      'The ice cubes suddenly shatter!',
      ['???', '...That is enough.'],
      ['Freshener Cold', 'YOU?! What are YOU doing here?!'],
      ['???', 'Leave. Now.'],
      ['Freshener Cold', 'Ugh! FINE! But this isn\'t over, new hires! I\'ll keep your SOULS on ice yet!'],
      'Freshener Cold gurgles away into the dark.',
      ['???', 'Travellers from the surface. It has been a long time since anyone fell.'],
      ['???', 'Go east, to Burrowby. You will be safe there... for now.'],
      'The shadowy figure melts into the darkness.',
      ['Wingding Jester', 'Ooooh! A mysterious stranger! This game has a BUDGET!'],
      ['Le Spam', 'Partner... I think that shadow just saved our whole business.'],
      ['Annet', 'And our lives, darling. Let\'s get to that village.'],
    ], () => {
      this.game.healParty();
      this.finish('rescued');
    });
  }
  u_rescue() {
    this.shadowT++;
    this.msg.update();
    const i = this.msg.i;
    if (i >= (this.e.rescueLeaveAt || 5)) this.enemyX += (900 - this.enemyX) * 0.05;   // the enemy runs away
    if (i === 0 && this.shadowT === 1) this.enemyShake = 30;
  }

  finish(how) {
    this.setState('end');
    const lines = how === 'spared' ? [`You spared ${this.e.name}! Everyone feels good about it.`]
      : how === 'defeated' && !this.e.defeatLines ? [`You beat ${this.e.name}!`] : null;
    const done = () => Fade.to(1, '#000', 0.05, () => { this.onEnd(how); Fade.to(0, '#000', 0.05); });
    if (lines) { this.msg = new Dialogue(lines, done); this.setState('endmsg'); }
    else done();
  }
  u_endmsg() { this.msg.update(); }

  // ---------- Drawing ----------
  draw(ctx) {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
    if (this.state === 'flash') {
      if (Math.floor(this.st / 6) % 2 === 0) { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, SCREEN_W, SCREEN_H); }
      return;
    }
    // background grid
    ctx.strokeStyle = this.state === 'rescue' ? 'rgba(60,20,90,0.5)' : 'rgba(110,60,170,0.35)';
    ctx.lineWidth = 1;
    const off = (this.t / 2) % 40;
    for (let x = -40; x < SCREEN_W + 40; x += 40) { ctx.beginPath(); ctx.moveTo(x + off, 0); ctx.lineTo(x + off, 300); ctx.stroke(); }
    for (let y = 0; y < 300; y += 40) { ctx.beginPath(); ctx.moveTo(0, y + off); ctx.lineTo(SCREEN_W, y + off); ctx.stroke(); }
    // a TITAN-sized enemy is drawn huge, behind everything
    if (this.e.titan && this.e.titan !== 'klucky') {
      // during the DIVE the mouth opens, the sisters jump in, light bursts out and the Ningen sinks away
      const d = this.e.dive || {}, i = this.state === 'dive' ? this.msg.i : this.state === 'end' || this.state === 'endmsg' ? 99 : -1;
      const mouth = i >= (d.mouthAt ?? 1) ? Math.min(1, (this.mouthO = Math.min(1, (this.mouthO || 0) + 0.03))) : 0;
      const glow = i >= (d.glowAt ?? 4) ? (this.glowO = Math.min(1, (this.glowO || 0) + 0.02)) : 0;
      const fade = i >= (d.sinkAt ?? 6) ? (this.sinkO = Math.min(1, (this.sinkO || 0) + 0.015)) : 0;
      if (fade < 1) drawTitanNingen(ctx, this.t, this.enemyShake ? Math.random() * 8 - 4 : 0, this.enemyShake > 10, mouth, glow, fade);
    }

    // in a SOLO fight, the other heroes stand at the side and WATCH
    if (this.e.solo) {
      ctx.save(); ctx.imageSmoothingEnabled = false;
      this.game.party.filter(k => k !== this.e.solo).forEach((k, i) => {
        const p = this.heroPos(i + 1);
        ctx.save(); ctx.globalAlpha = 0.75; ctx.translate(p.x, p.y); ctx.scale(2.4, 2.4);
        ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(-6, -1, 12, 2);
        Sprites.drawHero(ctx, k, 0, 0, 'right', 0, Math.floor((this.t / 18 + i) % 2) ? -1 : 0);
        ctx.restore();
      });
      ctx.font = FONT_SMALL; ctx.fillStyle = '#9a8ac0'; ctx.textAlign = 'center';
      ctx.fillText('(watching)', 115, 286); ctx.textAlign = 'left';
      ctx.restore();
    }
    // heroes
    ctx.save(); ctx.imageSmoothingEnabled = false;
    this.party.forEach((k, i) => {
      let p = this.heroPos(i), sc = 3;
      const hj = this.heroJump ? Math.max(0, Math.min(1, this.heroJump * 1.6 - i * 0.3)) : 0;
      if (hj >= 1) return;   // already inside the Ningen!
      if (hj > 0) {          // leaping in an arc into the Ningen's mouth (472, 112)
        p = { x: p.x + (472 - p.x) * hj, y: p.y + (112 - p.y) * hj - Math.sin(hj * Math.PI) * 80 };
        sc = 3 * (1 - hj * 0.85);
      }
      const active = this.state === 'choose' && i === this.ci;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.scale(sc, sc);
      if (!this.alive(k)) { ctx.globalAlpha = 0.5; ctx.rotate(Math.PI / 2); ctx.translate(0, -8); }
      const bob = active ? -Math.floor(this.t / 12) % 2 : 0;
      ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(-6, -1, 12, 2);
      if (k === 'lespam' && HEROES.lespam.form === 'wired') Sprites.drawHero(ctx, k, 0, 5, 'battle', Math.floor(this.t / 7) % 8, bob);   // his battle animation
      else Sprites.drawHero(ctx, k, 0, 0, 'down', 0, bob);
      ctx.restore();
    });
    // enemy
    const sh = this.enemyShake ? (Math.random() * 6 - 3) : 0;
    ctx.globalAlpha = 1 - (this.enemyFade || 0);
    if (this.e.titan === 'klucky') drawKlucky(ctx, this.t, sh, this.enemyShake > 10, this.enemyMood, this.enemyX, 262);
    else if (!this.e.titan) drawBigEnemy(ctx, this.e.sprite, this.enemyX + sh + (this.dodgeFx ? Math.sin(this.dodgeFx / 36 * Math.PI) * 70 : 0), 250, 3.2, this.enemyMood, this.t);
    if (this.alliesHere) {   // the friends who came to help stand on each side
      const d = this.e.dive || {}, i = this.state === 'dive' ? this.msg.i : -1;
      // the HEROES jump into the mouth (the sisters stay and watch)
      if (i >= (d.jumpAt ?? 2)) this.heroJump = Math.min(1.6, (this.heroJump || 0) + 0.02);
      if (i >= (d.outAt ?? 99)) this.heroJump = 0;   // ...and they all pop back out!
      const j = 0;
      if (j < 1) for (const [who, sx] of [['coralie', 410], ['nerida', 615]]) {
        // they leap up in an arc into the mouth (472, 112), getting smaller
        const x = sx + (472 - sx) * j, y = 292 + (112 - 292) * j - Math.sin(j * Math.PI) * 90;
        drawBigEnemy(ctx, who, x, y, 1.7 * (1 - j * 0.85), null, this.t);
      }
    }
    if (this.swapFx > 0) {   // a POOF when the Mic Check swaps shape
      this.swapFx--;
      ctx.fillStyle = `rgba(255,255,255,${this.swapFx / 14})`;
      for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, d = (14 - this.swapFx) * 5; ctx.fillRect(this.enemyX + Math.cos(a) * d - 4, 180 + Math.sin(a) * d - 4, 8, 8); }
    }
    if (this.enemyFade) {   // ice cubes left behind
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#bfefff';
      for (let i = 0; i < 9; i++) ctx.fillRect(this.enemyX - 40 + i * 9, 240 - (i % 3) * 6, 10 * (1 - this.enemyFade * 0.5), 10 * (1 - this.enemyFade * 0.5));
    }
    ctx.globalAlpha = 1;
    if (this.state === 'rescue' || this.state === 'defeat') {
      ctx.fillStyle = `rgba(0,0,0,${Math.min(0.5, this.shadowT / 60)})`;
      ctx.fillRect(0, 0, SCREEN_W, 300);
      const [a, b] = this.shadowLines;
      const who = this.state === 'rescue' ? this.helper || 'shadow' : 'shadow';
      if (this.msg.i >= a && this.msg.i < b) drawBigEnemy(ctx, who, 330, 270, 3.4, null, this.t);
      else if (this.msg.i === b) { ctx.globalAlpha = Math.max(0, 1 - this.msg.shown / 30); drawBigEnemy(ctx, who, 330, 270, 3.4, null, this.t); ctx.globalAlpha = 1; }
    }
    ctx.restore();

    // bullet box
    if (this.state === 'dodge') this.drawDodge(ctx);

    // the TP bar on the left
    ctx.fillStyle = '#2a1a0a'; ctx.fillRect(14, 80, 18, 180);
    ctx.fillStyle = this.tp >= 100 ? '#ffe14d' : '#ff8a2a'; ctx.fillRect(14, 80 + 180 * (1 - this.tp / 100), 18, 180 * this.tp / 100);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.strokeRect(14, 80, 18, 180);
    ctx.font = FONT_SMALL; ctx.textBaseline = 'top'; ctx.fillStyle = '#ff8a2a';
    ctx.fillText('TP', 12, 58); ctx.fillStyle = '#fff'; ctx.fillText(`${this.tp}%`, 8, 266);

    // enemy name, HP and mercy
    ctx.font = FONT_SMALL; ctx.textBaseline = 'top';
    if (this.e.titan) { ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fillRect(412, 8, 216, 58); }   // so you can read it over a giant
    ctx.fillStyle = '#fff';
    ctx.fillText(this.e.name, 420, 14);
    ctx.fillStyle = '#ffe14d';
    ctx.fillText(`MERCY ${this.mercy}%`, 420, 34);
    ctx.fillStyle = '#5a4a1a'; ctx.fillRect(540, 38, 80, 10);
    ctx.fillStyle = '#ffe14d'; ctx.fillRect(540, 38, 80 * this.mercy / 100, 10);
    if (!this.e.hideHP) {
      ctx.fillStyle = '#7aff8a';
      ctx.fillText(`HP ${Math.max(0, this.ehp)}/${this.e.hp}`, 420, 54);
    }

    // floating numbers
    ctx.font = 'bold 24px Menlo, Monaco, Consolas, monospace';
    for (const f of this.floaters) {
      ctx.globalAlpha = 1 - f.t / 60;
      ctx.fillStyle = '#000'; ctx.fillText(f.text, f.x + 2, f.y - f.t * 0.6 + 2);
      ctx.fillStyle = f.color; ctx.fillText(f.text, f.x, f.y - f.t * 0.6);
    }
    ctx.globalAlpha = 1;

    // speech bubble
    if (this.bubble && this.state === 'talk') this.drawBubble(ctx);

    this.drawPanels(ctx);
  }

  drawDodge(ctx) {
    const box = this.boxRect();
    ctx.fillStyle = '#000';
    ctx.fillRect(box.l, box.t, box.w, box.h);
    ctx.save();
    ctx.beginPath(); ctx.rect(box.l, box.t, box.w, box.h); ctx.clip();
    for (const bl of this.bullets) {
      const x = Math.round(bl.x), y = Math.round(bl.y);
      if (bl.kind === 'drop') {
        ctx.fillStyle = '#5ab8ff';
        ctx.beginPath(); ctx.arc(x, y + 2, 5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(x - 4, y); ctx.lineTo(x, y - 8); ctx.lineTo(x + 4, y); ctx.fill();
        ctx.fillStyle = '#d0f0ff'; ctx.fillRect(x - 2, y, 2, 2);
      } else if (bl.kind === 'pellet') {
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.moveTo(x, y - 6); ctx.lineTo(x + 6, y); ctx.lineTo(x, y + 6); ctx.lineTo(x - 6, y); ctx.fill();
      } else if (bl.kind === 'cube') {
        ctx.fillStyle = '#bfefff'; ctx.fillRect(x - 6, y - 6, 12, 12);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 4, y - 4, 4, 3);
        ctx.strokeStyle = '#5ab8ff'; ctx.lineWidth = 2; ctx.strokeRect(x - 6, y - 6, 12, 12);
      } else if (bl.kind === 'crumb') {
        ctx.fillStyle = '#c8803a'; ctx.fillRect(x - 3, y - 3, 6, 5);
        ctx.fillStyle = '#e8b06a'; ctx.fillRect(x - 2, y - 2, 3, 2);
      } else if (bl.kind === 'baguette') {
        ctx.fillStyle = '#a8602a'; ctx.fillRect(x - 6, y - 5, 12, 10);
        ctx.fillStyle = '#e8b06a'; ctx.fillRect(x - 6, y - 3, 12, 2);
      } else if (bl.kind === 'warn') {     // laser warning
        ctx.fillStyle = bl.age % 6 < 3 ? 'rgba(255,90,220,0.8)' : 'rgba(255,90,220,0.3)'; ctx.fillRect(x - 1, y - 4, 2, 8);
      } else if (bl.kind === 'laser') {    // the LASER
        ctx.fillStyle = '#ff5ad8'; ctx.fillRect(x - 5, y - 4, 10, 8); ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 2, y - 4, 4, 8);
      } else if (bl.kind === 'gear') {     // a spinning gear
        ctx.save(); ctx.translate(x, y); ctx.rotate(bl.age / 6);
        ctx.fillStyle = '#c8d0e0'; for (let i = 0; i < 6; i++) { ctx.rotate(Math.PI / 3); ctx.fillRect(-2, -8, 4, 4); }
        ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#3a4050'; ctx.beginPath(); ctx.arc(0, 0, 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      } else if (bl.kind === 'noodle') {   // a wiggly yellow noodle
        ctx.fillStyle = '#ffe07a';
        for (let i = 0; i < 6; i++) ctx.fillRect(x - 12 + i * 4, y + Math.round(Math.sin(bl.age / 4 + i) * 3) - 1, 4, 3);
        ctx.fillStyle = '#c89a2a'; ctx.fillRect(x - 12, y + Math.round(Math.sin(bl.age / 4) * 3) + 1, 3, 1);
      } else if (bl.kind === 'bolt') {     // a little lightning bolt
        ctx.fillStyle = bl.age % 6 < 3 ? '#fff8a0' : '#ffd23f';
        ctx.fillRect(x - 1, y - 7, 4, 5); ctx.fillRect(x - 3, y - 2, 6, 2); ctx.fillRect(x - 1, y, 3, 6);
      } else if (bl.kind === 'fuzz') {
        for (let i = 0; i < 4; i++) { ctx.fillStyle = (bl.age + i) % 3 ? '#e8e8f0' : '#6a6a7a'; ctx.fillRect(x - 5 + (i % 2) * 5, y - 5 + Math.floor(i / 2) * 5, 5, 5); }
      } else if (bl.kind === 'coin') {
        ctx.fillStyle = '#c8901a'; ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#c8901a'; ctx.fillRect(x - 1, y - 3, 2, 6);
      } else if (bl.kind === 'diamond') {
        ctx.save(); ctx.translate(x, y); ctx.rotate(bl.age / 8);
        ctx.fillStyle = '#b98cff'; ctx.beginPath(); ctx.moveTo(0, -7); ctx.lineTo(5, 0); ctx.lineTo(0, 7); ctx.lineTo(-5, 0); ctx.fill();
        ctx.restore();
      } else if (bl.kind === 'toast') {
        ctx.fillStyle = '#5a3418'; ctx.fillRect(x - 7, y - 7, 14, 14);
        ctx.fillStyle = '#e8b06a'; ctx.fillRect(x - 5, y - 5, 10, 10);
        ctx.fillStyle = '#c8803a'; ctx.fillRect(x - 3, y - 1, 6, 2);
      } else if (bl.kind === 'ember') {
        ctx.fillStyle = '#ff5a1a'; ctx.fillRect(x - 4, y - 4, 8, 8);
        ctx.fillStyle = '#ffd23f'; ctx.fillRect(x - 2, y - 2, 4, 4);
      } else if (bl.kind === 'water') {
        ctx.fillStyle = '#3a8ae0'; ctx.fillRect(x - 6, y - 5, 12, 10);
        ctx.fillStyle = '#c8ecff'; ctx.fillRect(x - 4, y - 3, 4, 2);
      } else if (bl.kind === 'bluearrow') {   // BLUE SOUL arrows, pointing the way they fly
        ctx.save(); ctx.translate(x, y); ctx.rotate(Math.atan2(bl.vy, bl.vx));
        ctx.fillStyle = '#3a8aff'; ctx.fillRect(-14, -1.5, 12, 3);
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(-2, -6); ctx.lineTo(8, 0); ctx.lineTo(-2, 6); ctx.fill();
        ctx.fillStyle = '#9ad8ff'; ctx.fillRect(-16, -4, 3, 3); ctx.fillRect(-16, 1, 3, 3);
        ctx.restore();
      } else if (bl.kind === 'spear') {
        ctx.fillStyle = '#9ad8ff'; ctx.fillRect(x - 1, y - 12, 3, 14);
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(x - 4, y + 2); ctx.lineTo(x + 5, y + 2); ctx.lineTo(x + 0.5, y + 9); ctx.fill();
      } else if (bl.kind === 'tag') {
        ctx.fillStyle = '#ffe14d'; ctx.fillRect(x - 6, y - 4, 12, 8); ctx.fillRect(x + 6, y - 2, 2, 4);
        ctx.fillStyle = '#000'; ctx.fillRect(x - 4, y - 1, 2, 2); ctx.fillStyle = '#e0283a'; ctx.fillRect(x, y - 2, 4, 4);
      } else if (bl.kind === 'string') {
        ctx.fillStyle = '#e8e8f8'; ctx.fillRect(x - 1, y - 5, 2, 10);
      } else if (bl.kind === 'greencat') {
        drawCat(ctx, x, y, bl.age, '#5ad85a', '#ffffff');
      } else if (bl.kind === 'note') {
        ctx.fillStyle = '#ff5a7a';
        ctx.beginPath(); ctx.ellipse(x - 2, y + 4, 4, 3, -0.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillRect(x + 1, y - 7, 2, 11); ctx.fillRect(x + 1, y - 7, 6, 2);
      } else if (bl.kind === 'wave') {
        ctx.strokeStyle = '#c0c0ff'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(x, y - 4, 6, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
        ctx.beginPath(); ctx.arc(x, y - 7, 9, 0.25 * Math.PI, 0.75 * Math.PI); ctx.stroke();
      } else if (bl.kind === 'paw') {
        ctx.fillStyle = '#ff8ab0';
        ctx.beginPath(); ctx.arc(x, y + 2, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillRect(x - 6, y - 5, 3, 3); ctx.fillRect(x - 2, y - 7, 3, 3); ctx.fillRect(x + 3, y - 5, 3, 3);
      } else if (bl.kind === 'star') {      // OMNIO's falling stars
        ctx.fillStyle = '#ffe680'; ctx.fillRect(x - 1, y - 6, 3, 13); ctx.fillRect(x - 6, y - 1, 13, 3);
        ctx.fillRect(x - 3, y - 3, 7, 7); ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 1, y - 1, 3, 3);
      } else if (bl.kind === 'planet') {    // a little planet with a ring
        ctx.fillStyle = ['#5ab8ff', '#ff8a5a', '#8ae07a', '#c88aff'][bl.hue || 0];
        ctx.beginPath(); ctx.arc(x, y, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(x - 4, y - 5, 3, 3);
        ctx.strokeStyle = '#ffe680'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x, y, 13, 4, -0.3, 0, Math.PI * 2); ctx.stroke();
      } else if (bl.kind === 'moon') {
        ctx.fillStyle = '#d8d8e8'; ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#a8a8b8'; ctx.fillRect(x, y - 1, 2, 2);
      } else if (bl.kind === 'halo') {      // a piece of the golden halo
        ctx.fillStyle = '#c89a20'; ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = bl.age % 10 < 5 ? '#fff4c0' : '#ffe680'; ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
      } else if (bl.kind === 'bubble') {
        ctx.strokeStyle = '#9ad8ff'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.fillRect(x - 3, y - 4, 2, 2);
      }
    }
    ctx.restore();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 4;
    ctx.strokeRect(box.l - 2, box.t - 2, box.w + 4, box.h + 4);
    if (this.groupMode) {   // green cat counter for the GROUP ATTACK
      ctx.font = FONT_SMALL; ctx.fillStyle = '#5aff8a'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText(`GREEN CATS: ${this.greenCats}`, 320, box.t - 26);
      ctx.textAlign = 'left';
    }
    // cats and your shots are drawn outside the box (they run in from the right)
    for (const bl of this.bullets) if (bl.kind === 'cat') drawCat(ctx, bl.x, bl.y, bl.age);
    for (const bl of this.bullets) if (bl.kind === 'bigpaw') drawBigPaw(ctx, bl.x, bl.y);
    for (const s of this.shots || []) {
      ctx.fillStyle = '#ffe14d';
      if (s.dx) { ctx.fillRect(s.x - 5, s.y - 1, 10, 3); ctx.fillStyle = '#fff'; ctx.fillRect(s.x + 2, s.y - 1, 3, 3); }
      else { ctx.fillRect(s.x - 1, s.y - 5, 3, 10); ctx.fillStyle = '#fff'; ctx.fillRect(s.x - 1, s.y - 5, 3, 3); }
    }
    // the SOUL
    if (this.st > 20) {
      for (const k of this.sparks) {
        ctx.fillStyle = k.aqua ? `rgba(120,255,255,${1 - k.t / 12})` : `rgba(255,240,150,${1 - k.t / 12})`;
        for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + k.t / 4; ctx.fillRect(k.x + Math.cos(a) * k.t * 1.5 - 1, k.y + Math.sin(a) * k.t * 1.5 - 1, 3, 3); }
      }
      if (this.blast) this.drawBlaster(ctx);
      const sp = this.spadePos();
      if (this.blue) {   // a ring around the BLUE SOUL and a big blue SHIELD
        ctx.strokeStyle = 'rgba(90,160,255,0.35)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(this.heart.x, this.heart.y, 20, 0, Math.PI * 2); ctx.stroke();
        const a = { up: -Math.PI / 2, down: Math.PI / 2, left: Math.PI, right: 0 }[this.spadeDir];
        ctx.strokeStyle = '#5aa0ff'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(this.heart.x, this.heart.y, 20, a - 0.7, a + 0.7); ctx.stroke();
        ctx.strokeStyle = '#d8ecff'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(this.heart.x, this.heart.y, 20, a - 0.6, a + 0.6); ctx.stroke();
      } else if (!this.lineMode) drawSpade(ctx, sp.x, sp.y, this.spadeDir);   // no spade in CAT or BOOM mode, shoot instead!
      if (this.grazeT > 0) {   // a white ring when you GRAZE a bullet
        ctx.strokeStyle = `rgba(255,255,255,${this.grazeT / 10})`; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(this.heart.x, this.heart.y, 12 + (10 - this.grazeT), 0, Math.PI * 2); ctx.stroke();
      }
      if (!(this.hitT > 0 && Math.floor(this.hitT / 4) % 2)) drawHeart(ctx, this.heart.x, this.heart.y, this.blue ? '#3a6aff' : this.aqua ? '#3ae8e8' : '#ffd23f');
      if (this.aqua) {   // blaster charge meter under the box
        const box = this.boxRect();
        ctx.fillStyle = '#123'; ctx.fillRect(box.l, box.b + 8, box.w, 5);
        ctx.fillStyle = this.blastCd ? '#2a8a8a' : '#3ae8e8'; ctx.fillRect(box.l, box.b + 8, box.w * (1 - this.blastCd / 60), 5);
      }
    }
  }

  // The ANNET BLASTER: a little Annet TV head that fires a big aqua beam.
  drawBlaster(ctx) {
    const bm = this.blastBeam(), t = this.blast.t, box = this.boxRect();
    ctx.save();
    ctx.beginPath(); ctx.rect(box.l, box.t, box.w, box.h); ctx.clip();
    if (t > 8) {
      const w = (t < 14 ? (t - 8) * 3 : Math.max(0, 18 - (t - 14) * 1.1));
      const len = 400;
      ctx.fillStyle = 'rgba(58,232,232,0.85)';
      if (bm.dx) ctx.fillRect(bm.dx > 0 ? bm.x : bm.x - len, bm.y - w / 2, len, w); else ctx.fillRect(bm.x - w / 2, bm.dy > 0 ? bm.y : bm.y - len, w, len);
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      const c = w / 3;
      if (bm.dx) ctx.fillRect(bm.dx > 0 ? bm.x : bm.x - len, bm.y - c / 2, len, c); else ctx.fillRect(bm.x - c / 2, bm.dy > 0 ? bm.y : bm.y - len, c, len);
    }
    ctx.restore();
    // the blaster head (always drawn, even just outside the box)
    ctx.save();
    ctx.translate(Math.round(bm.x), Math.round(bm.y));
    ctx.rotate({ up: 0, right: Math.PI / 2, down: Math.PI, left: -Math.PI / 2 }[this.blast.dir]);
    const a = Math.min(1, t / 6);
    ctx.globalAlpha = t > 24 ? Math.max(0, 1 - (t - 24) / 6) : 1;
    ctx.scale(a, a);
    const R = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
    R(-12, -10, 24, 20, '#1a1424'); R(-11, -9, 22, 18, '#3a3448');       // TV box
    R(-8, -7, 16, 12, '#c58bff');                                         // purple screen
    R(-5, -4, 3, 3, '#2a0f4a'); R(2, -4, 3, 3, '#2a0f4a');                // eyes
    R(-4, 1, 8, t > 8 ? 4 : 1, t > 8 ? '#3ae8e8' : '#2a0f4a');            // mouth opens and fires!
    R(-8, -15, 2, 6, '#c0c0d0'); R(6, -15, 2, 6, '#c0c0d0');              // antennae
    R(-9, 9, 18, 3, '#d8283a');                                           // little red collar
    ctx.restore();
  }

  drawBubble(ctx) {
    const d = this.bubble, line = d.line;
    const x = this.enemyX - 290, y = 70, w = 230;
    ctx.font = FONT_SMALL;
    const lines = wrapText(ctx, line.text, w - 24);
    const h = lines.length * 20 + 20;
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x + w, y + 20); ctx.lineTo(x + w + 18, y + 30); ctx.lineTo(x + w, y + 36); ctx.fill();
    ctx.fillStyle = '#000'; ctx.textBaseline = 'top';
    let left = Math.floor(d.shown);
    lines.forEach((l, n) => {
      if (left <= 0) return;
      ctx.fillText(l.slice(0, left), x + 12, y + 10 + n * 20);
      left -= l.length + 1;
    });
  }

  drawPanels(ctx) {
    // hero panels
    const py = 304;
    const PW = this.party.length > 3 ? 147 : 200, PS = PW + 10;
    this.party.forEach((k, i) => {
      const h = HEROES[k], x = 10 + i * PS, active = this.state === 'choose' && i === this.ci;
      ctx.fillStyle = '#000'; ctx.fillRect(x, py, PW, 40);
      ctx.strokeStyle = active ? h.textColor : '#555'; ctx.lineWidth = 3;
      ctx.strokeRect(x, py, PW, 40);
      ctx.font = FONT_SMALL; ctx.textBaseline = 'top';
      ctx.fillStyle = h.textColor;
      ctx.fillText(h.short || h.name, x + 8, py + 4);
      const hp = this.game.hp[k];
      ctx.fillStyle = hp > 0 ? '#fff' : '#ff5a5a';
      if (PW < 200) { ctx.textAlign = 'right'; ctx.fillText(`${Math.max(0, hp)}`, x + PW - 6, py + 4); ctx.textAlign = 'left'; }
      else ctx.fillText(`${Math.max(0, hp)}/${h.hp}`, x + 120, py + 4);
      ctx.fillStyle = '#5a1a1a'; ctx.fillRect(x + 8, py + 26, PW - 16, 6);
      ctx.fillStyle = hp <= 0 ? '#ff5a5a' : this.defending[k] ? '#7ab8ff' : '#ffe14d';
      ctx.fillRect(x + 8, py + 26, (PW - 16) * Math.max(0, hp) / h.hp, 6);
    });

    // command buttons
    const by = 350;
    if (this.state === 'choose' && this.menu.level === 'main') {
      const cmds = this.commandsFor(this.party[this.ci]);
      cmds.forEach((c, i) => {
        const x = 10 + i * 126, sel = i === this.menu.sel;
        ctx.fillStyle = '#000'; ctx.fillRect(x, by, 116, 30);
        ctx.strokeStyle = sel ? '#ffe14d' : '#ff8a3a'; ctx.lineWidth = 2; ctx.strokeRect(x, by, 116, 30);
        ctx.fillStyle = sel ? '#ffe14d' : '#ff8a3a';
        ctx.font = FONT_SMALL; ctx.textAlign = 'center';
        ctx.fillText((sel ? '♥ ' : '') + c, x + 58, by + 7);
        ctx.textAlign = 'left';
      });
    }

    // text area
    const tx = 10, ty = 388, tw = SCREEN_W - 20, th = 84;
    drawBox(ctx, tx, ty, tw, th);
    ctx.font = FONT_SMALL; ctx.fillStyle = '#fff'; ctx.textBaseline = 'top';
    if (this.state === 'choose') {
      const m = this.menu;
      if (m.level === 'main') {
        wrapText(ctx, '* ' + this.flavor, tw - 40).forEach((l, n) => ctx.fillText(l, tx + 20, ty + 16 + n * 22));
      } else {
        m.options.forEach((o, i) => {
          const x = tx + 40 + (i % 2) * 290, y = ty + 14 + Math.floor(i / 2) * 22;
          ctx.fillStyle = i === m.sel ? '#ffe14d' : '#fff';
          ctx.fillText((i === m.sel ? '♥ ' : '  ') + o.label, x, y);
        });
        const cur = m.options[m.sel] && m.options[m.sel].value;
        let hint = '';
        if (m.level === 'support' && cur) hint = (cur.target === 'enemy' ? 'Special attack!' : cur.target === 'all' ? `Heals everyone ${cur.heal} HP` : `Heals one friend ${cur.heal} HP`) + (cur.tp ? `  (${cur.tp}% TP)` : '');
        if (m.level === 'item') hint = `Heals ${ITEMS[this.game.items[cur]].heal} HP`;
        if (hint) { ctx.fillStyle = '#888'; ctx.fillText(hint, tx + tw - 250, ty + th - 26); }
      }
    } else if (this.state === 'fight') {
      const f = this.fighters[this.fi];
      ctx.fillStyle = HEROES[f.k].textColor;
      ctx.fillText(`${HEROES[f.k].name}: press Z when the line hits the target!`, tx + 20, ty + 12);
      const bx = tx + 40, bw = tw - 80, byy = ty + 40;
      ctx.fillStyle = '#222'; ctx.fillRect(bx, byy, bw, 26);
      ctx.fillStyle = '#3a5aaa'; ctx.fillRect(bx + bw * 0.7, byy, bw * 0.2, 26);
      ctx.fillStyle = '#7aa0ff'; ctx.fillRect(bx + bw * 0.78, byy, bw * 0.04, 26);
      ctx.fillStyle = this.bar.done ? '#ffe14d' : '#fff';
      ctx.fillRect(bx + bw * Math.min(1, this.bar.pos) - 2, byy - 4, 4, 34);
    } else if ((this.state === 'msg' || this.state === 'rescue' || this.state === 'defeat' || this.state === 'endmsg' || this.state === 'dive') && this.msg) {
      const d = this.msg, line = d.line;
      if (line) {
        let y = ty + 12;
        if (line.who) { ctx.fillStyle = speakerInfo(line.who).color; ctx.fillText(line.who, tx + 20, y); y += 22; }
        ctx.fillStyle = '#fff';
        const lines = wrapText(ctx, line.text, tw - 60);
        let left = Math.floor(d.shown);
        lines.forEach((l, n) => {
          if (left <= 0) return;
          ctx.fillText((n === 0 ? '* ' : '  ') + l.slice(0, left), tx + 20, y + n * 20);
          left -= l.length + 1;
        });
      }
    } else if (this.state === 'talk') {
      ctx.fillStyle = '#888';
      ctx.fillText('(Z to continue)', tx + 20, ty + 16);
    } else if (this.state === 'dodge') {
      ctx.fillStyle = '#888';
      if (this.groupMode) ctx.fillText('GROUP ATTACK! Touch the GREEN cats for MERCY!', tx + 20, ty + 16); else
      if (this.lineMode === 'cat') ctx.fillText('CAT MODE! Up/Down to move. Z to shoot the cats!', tx + 20, ty + 16); else
      if (this.lineMode === 'tall') ctx.fillText('BOOM MODE! Left/Right to move. Z to shoot the paws!', tx + 20, ty + 16); else
      ctx.fillText(this.blue ? 'BLUE SOUL! You can\'t move. Arrows turn your SHIELD!' : this.aqua ? 'Arrows: move and point. Z: ANNET BLASTER! X: go slow.' : 'Arrows move your SOUL and point its SPADE. Hold X to go slow.', tx + 20, ty + 16);
    }
  }
}

// The SPADE that blocks attacks. It points the way the SOUL is facing.
function drawSpade(ctx, x, y, dir) {
  const rows = ['....#....', '...###...', '..#####..', '.#######.', '#########', '#########', '.##.#.##.', '....#....', '...###...'];
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.rotate({ up: 0, right: Math.PI / 2, down: Math.PI, left: -Math.PI / 2 }[dir || 'up']);
  ctx.fillStyle = '#1a1424';
  rows.forEach((r, j) => [...r].forEach((c, i) => { if (c === '#') ctx.fillRect(-10 + i * 2, -10 + j * 2, 4, 4); }));
  ctx.fillStyle = '#d8dce8';   // silver spade
  rows.forEach((r, j) => [...r].forEach((c, i) => { if (c === '#') ctx.fillRect(-9 + i * 2, -9 + j * 2, 2, 2); }));
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(-3, -5, 2, 4);
  ctx.restore();
}

// A little running cat (Meowcrophone's attack).
function drawCat(ctx, x, y, age, fur = '#f0c890', eyes = '#2a8a4a') {
  const R = (dx, dy, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x + dx), Math.round(y + dy), w, h); };
  const leg = Math.floor(age / 6) % 2;
  R(-9, -6, 18, 12, '#1a1424');
  R(-8, -5, 16, 10, fur);                             // body
  R(-8, -9, 4, 4, fur); R(-2, -9, 4, 4, fur);         // ears
  R(-7, -8, 2, 2, '#ff8ab0'); R(-1, -8, 2, 2, '#ff8ab0');
  R(-6, -3, 2, 2, eyes); R(-1, -3, 2, 2, eyes); R(-4, 0, 2, 1, '#ff6a9a');
  R(8, -4 + leg, 5, 2, fur);                          // tail
  R(-7, 5, 3, 3 - leg, fur); R(4, 5, 3, 2 + leg, fur);   // legs
}

// A big paw stomping down (Big Boom's attack).
function drawBigPaw(ctx, x, y) {
  const R = (dx, dy, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x + dx), Math.round(y + dy), w, h); };
  R(-9, -6, 18, 14, '#1a1424'); R(-8, -5, 16, 12, '#c0c0d0');       // paw
  R(-5, 0, 10, 5, '#ff8ab0');                                      // big pad
  R(-7, -4, 3, 3, '#ff8ab0'); R(-2, -5, 3, 3, '#ff8ab0'); R(4, -4, 3, 3, '#ff8ab0');   // toe beans
  R(-6, -14, 12, 8, '#c0c0d0'); R(-6, -14, 2, 8, '#e8e8f0');        // arm
}

// The yellow heart SOUL.
function drawHeart(ctx, x, y, color = '#ffd23f') {
  const rows = ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'];
  const s = 2;
  ctx.fillStyle = color;
  rows.forEach((r, j) => [...r].forEach((c, i) => { if (c === '#') ctx.fillRect(Math.round(x) - 7 + i * s, Math.round(y) - 6 + j * s, s, s); }));
}

// ---------- Game over ----------
class GameOverScene {
  constructor(game) { this.game = game; this.t = 0; Sound.tone(300, 1.2, 'triangle', 0.08, 0, 80); }
  update() {
    this.t++;
    if (this.t > 90 && Input.hit('confirm')) {
      Fade.to(1, '#000', 0.04, () => {
        if (SaveGame.read()) this.game.continueGame(); else this.game.newGame();
        Fade.to(0, '#000', 0.04);
      });
    }
  }
  draw(ctx) {
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
    ctx.globalAlpha = Math.min(1, this.t / 60);
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.font = 'bold 56px Menlo, Monaco, Consolas, monospace';
    ctx.fillStyle = '#fff'; ctx.fillText('GAME OVER', SCREEN_W / 2, 150);
    ctx.font = FONT_SMALL; ctx.fillStyle = '#d9c8ff';
    ctx.fillText('Don\'t give up! The partners still have a show to make!', SCREEN_W / 2, 250);
    if (this.t > 90) ctx.fillText('Press Z to try again', SCREEN_W / 2, 320);
    ctx.textAlign = 'left'; ctx.globalAlpha = 1;
  }
}
