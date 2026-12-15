// ============================================================
//  TILES: draws the cave floors, walls, water and houses.
// ============================================================
const SOLID = new Set(['#', ' ', '~', 'm', 'o', 'R', 'H', 'W', 'D', 'g', 'L', 'v', 'T', 'w']);
const WALKABLE_LOOK = new Set(['.', ',', '*', '=', 'f']);

const Tiles = (() => {
  let darkWindows = false;   // on the VILLAIN ROUTE the snow town's windows go dark
  function px(ctx, x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); }

  function floor(ctx, X, Y, tx, ty) {
    px(ctx, X, Y, 16, 16, '#2a1c3f');
    for (let i = 0; i < 4; i++) {
      const sx = Math.floor(hash(tx, ty, i) * 15), sy = Math.floor(hash(tx, ty, i + 9) * 15);
      px(ctx, X + sx, Y + sy, 1 + (i % 2), 1, i < 2 ? '#35264d' : '#21152f');
    }
  }
  function moss(ctx, X, Y, tx, ty) {
    px(ctx, X, Y, 16, 16, '#24372f');
    for (let i = 0; i < 7; i++) {
      const sx = Math.floor(hash(tx, ty, i + 3) * 15), sy = Math.floor(hash(tx, ty, i + 21) * 14);
      px(ctx, X + sx, Y + sy, 1, 2, i % 3 ? '#3a6a45' : '#5a9a55');
    }
  }

  function snow(ctx, X, Y, tx, ty) {
    px(ctx, X, Y, 16, 16, '#dfe8f5');
    for (let i = 0; i < 4; i++) {
      const sx = Math.floor(hash(tx, ty, i) * 14), sy = Math.floor(hash(tx, ty, i + 9) * 15);
      px(ctx, X + sx, Y + sy, 2, 1, i < 2 ? '#c8d4e8' : '#ffffff');
    }
  }

  // The snowy look for Frostfold (theme: 'snow').
  function drawSnow(ctx, map, ch, below, above, X, Y, tx, ty, anim) {
    switch (ch) {
      case '#':
        if (below !== '#' && below !== ' ' && below !== 'T') {
          px(ctx, X, Y, 16, 16, '#6a7a98'); px(ctx, X, Y, 16, 3, '#ffffff');
          px(ctx, X, Y + 8, 16, 1, '#55647e'); px(ctx, X + (tx % 2 ? 4 : 11), Y + 3, 1, 13, '#55647e');
        } else {
          px(ctx, X, Y, 16, 16, '#1a2234');
          if (hash(tx, ty, 2) > 0.6) px(ctx, X + Math.floor(hash(tx, ty, 3) * 13), Y + Math.floor(hash(tx, ty, 4) * 13), 2, 1, '#2a3450');
        }
        return true;
      case '.': snow(ctx, X, Y, tx, ty); return true;
      case 'L':
        if (map.indoor) { px(ctx, X, Y, 16, 16, '#7a4a2a'); for (let i = 0; i < 4; i++) px(ctx, X, Y + i * 4 + 3, 16, 1, '#4e2e18'); }
        else snow(ctx, X, Y, tx, ty);
        return false;
      case 'i':
        px(ctx, X, Y, 16, 16, '#9ad0f0');
        px(ctx, X + 2 + (tx * 5 + ty * 3) % 8, Y + 3, 5, 1, '#e0f4ff');
        px(ctx, X + (tx * 3 + ty * 7) % 10, Y + 10, 4, 1, anim ? '#e0f4ff' : '#c0e4fa');
        return true;
      case 'T':   // snowy pine tree
        snow(ctx, X, Y, tx, ty);
        px(ctx, X + 7, Y + 12, 2, 4, '#5a3a22');
        px(ctx, X + 2, Y + 8, 12, 5, '#1f5a3a'); px(ctx, X + 4, Y + 4, 8, 5, '#2a6a44'); px(ctx, X + 6, Y + 1, 4, 4, '#2a6a44');
        px(ctx, X + 2, Y + 8, 12, 1, '#ffffff'); px(ctx, X + 4, Y + 4, 8, 1, '#ffffff'); px(ctx, X + 6, Y + 1, 4, 1, '#ffffff');
        return true;
      case 'R':
        px(ctx, X, Y, 16, 16, '#5a7aa8');
        for (let i = 0; i < 4; i++) px(ctx, X, Y + i * 4 + 3, 16, 1, '#40608a');
        if (above !== 'R') { px(ctx, X, Y, 16, 5, '#ffffff'); px(ctx, X + (tx * 5) % 13, Y + 5, 3, 2, '#ffffff'); }
        return true;
    }
    return false;
  }

  // The look for the sky ABOVE the mountain, where OMNIO lives (theme: 'heaven').
  //   #  open sky (you can't walk on it)    z  fluffy cloud    q  golden road
  function drawHeaven(ctx, ch, below, above, X, Y, tx, ty, anim) {
    const cloud = c => c === 'z' || c === 'q';
    switch (ch) {
      case '#': case ' ': {
        px(ctx, X, Y, 16, 16, ty < 4 ? '#1a1448' : ty < 8 ? '#2a1e66' : '#3a2a7a');   // the sky gets lighter lower down
        if (hash(tx, ty, 5) > 0.7) px(ctx, X + Math.floor(hash(tx, ty, 6) * 14), Y + Math.floor(hash(tx, ty, 7) * 14), 1, 1, anim ? '#fff8c0' : '#c8c0ff');
        if (cloud(below)) {   // the fluffy top edge of a cloud
          for (let i = 0; i < 3; i++) { const r = 4 + Math.floor(hash(tx, ty, 20 + i) * 3); ctx.fillStyle = '#f4f0ff'; ctx.beginPath(); ctx.arc(X + 3 + i * 5, Y + 16, r, Math.PI, 0); ctx.fill(); }
        }
        if (cloud(above)) {   // the shadowy underside of a cloud
          px(ctx, X, Y, 16, 3, '#c8c0f0'); px(ctx, X + 2 + Math.floor(hash(tx, ty, 9) * 8), Y + 3, 5, 2, '#c8c0f0');
        }
        return true;
      }
      case 'z':   // a soft, fluffy cloud
        px(ctx, X, Y, 16, 16, '#f4f0ff');
        for (let i = 0; i < 3; i++) px(ctx, X + Math.floor(hash(tx, ty, i) * 12), Y + Math.floor(hash(tx, ty, i + 9) * 13), 4, 2, i ? '#e4dcfa' : '#ffffff');
        return true;
      case 'q':   // the golden road
        px(ctx, X, Y, 16, 16, '#f0c040');
        px(ctx, X, Y, 16, 1, '#ffe890'); px(ctx, X, Y + 8, 16, 1, '#c89a20');
        px(ctx, X + (ty % 2 ? 5 : 11), Y, 1, 8, '#c89a20'); px(ctx, X + (ty % 2 ? 11 : 5), Y + 8, 1, 8, '#c89a20');
        if (hash(tx, ty, 3) > 0.7) px(ctx, X + 3, Y + 3, 2, 2, anim ? '#ffffff' : '#fff4c0');   // a sparkle
        return true;
    }
    return false;
  }

  // The watery look for Glimmerfalls (theme: 'falls').
  function drawFalls(ctx, ch, below, X, Y, tx, ty, anim) {
    switch (ch) {
      case '#':
        if (below !== '#' && below !== ' ' && below !== 'w') {
          px(ctx, X, Y, 16, 16, '#24406a'); px(ctx, X, Y, 16, 2, '#3a5a8a'); px(ctx, X, Y + 14, 16, 2, '#142844');
          if (hash(tx, ty, 5) > 0.6) px(ctx, X + 5, Y + 7, 2, 2, '#5ab8ff');   // glowing crystal
        } else px(ctx, X, Y, 16, 16, '#08101e');
        return true;
      case '.':
        px(ctx, X, Y, 16, 16, '#16243e');
        for (let i = 0; i < 3; i++) px(ctx, X + Math.floor(hash(tx, ty, i) * 14), Y + Math.floor(hash(tx, ty, i + 9) * 14), 2, 1, '#22345a');
        return true;
      case ',':
        px(ctx, X, Y, 16, 16, '#143a48');
        for (let i = 0; i < 6; i++) px(ctx, X + Math.floor(hash(tx, ty, i + 3) * 15), Y + Math.floor(hash(tx, ty, i + 21) * 14), 1, 2, '#2a7a8a');
        return true;
      case 'f':
        px(ctx, X, Y, 16, 16, '#16243e');
        px(ctx, X + 7, Y + 8, 1, 5, '#2a7a8a');
        px(ctx, X + 5, Y + 5, 5, 4, anim ? '#a8e8ff' : '#5ab8ff'); px(ctx, X + 7, Y + 6, 1, 1, '#ffffff');
        return true;
      case 'y':     // waterfall you can walk through (same look as 'w')
      case 'w': {   // falling water
        px(ctx, X, Y, 16, 16, '#3a8ae0');
        for (let i = 0; i < 4; i++) {
          const sx = (tx * 5 + i * 4) % 16, sy = (Math.floor(hash(tx, ty, i) * 16) + anim * 8) % 16;
          px(ctx, X + sx, Y + sy, 1, 6, '#c8ecff');
        }
        px(ctx, X + (tx * 7) % 14, Y, 2, 16, '#5aa8f0');
        return true;
      }
    }
    return false;
  }

  function draw(ctx, map, tx, ty, anim) {
    const t = map.tiles;
    const ch = (t[ty] || '')[tx] || ' ';
    const below = (t[ty + 1] || '')[tx] || ' ';
    const X = tx * 16, Y = ty * 16;
    if (map.theme === 'heaven' && drawHeaven(ctx, ch, below, (t[ty - 1] || '')[tx] || ' ', X, Y, tx, ty, anim)) return;
    if (map.theme === 'falls' && drawFalls(ctx, ch, below, X, Y, tx, ty, anim)) return;
    if (map.theme === 'snow' && drawSnow(ctx, map, ch, below, (t[ty - 1] || '')[tx] || ' ', X, Y, tx, ty, anim)) return;
    const hot = map.theme === 'scorch';
    const art = map.theme === 'gallery';
    if (map.theme === 'castle' && (ch === '#' || ch === 'D')) {
      const below3 = (t[ty + 1] || '')[tx] || ' ';
      const front = below3 !== '#' && below3 !== ' ';
      if (ch === 'D') {
        px(ctx, X, Y, 16, 16, '#3a2418'); px(ctx, X + 1, Y + 1, 14, 15, '#5a3418');
        for (let i = 0; i < 3; i++) px(ctx, X + 1, Y + 3 + i * 5, 14, 1, '#2a1a10');
        px(ctx, X + (tx % 2 ? 1 : 13), Y + 8, 2, 2, '#e8b02a');
      } else if (front) {
        const W = map.wallColors || {};   // a map can have its own wall colours (like the green Star Heroes Room)
        px(ctx, X, Y, 16, 16, W.face || '#6a6a7a'); px(ctx, X, Y, 16, 2, W.light || '#8a8a9a');
        px(ctx, X, Y + 7, 16, 1, W.line || '#4a4a58'); px(ctx, X + (tx % 2 ? 4 : 11), Y, 1, 7, W.line || '#4a4a58');
      } else {
        const W = map.wallColors || {};
        px(ctx, X, Y, 16, 16, ty < 3 && ty > 0 ? W.top || '#585868' : W.dark || '#121218');
        if (ty < 3 && ty > 0) { px(ctx, X, Y + 7, 16, 1, W.line || '#40404e'); px(ctx, X + (tx + ty) % 2 * 8 + 3, Y, 1, 16, W.line || '#40404e'); }
      }
      return;
    }
    if (map.theme === 'paper' && ch === '#') {
      const below2 = (t[ty + 1] || '')[tx] || ' ';
      px(ctx, X, Y, 16, 16, below2 === 'p' ? '#c8bca0' : '#f8f2e4');
      if (below2 === 'p') { px(ctx, X, Y + 15, 16, 1, '#2a2a2a'); if (hash(tx, ty, 1) > 0.5) px(ctx, X + 3, Y + 6, 8, 1, '#a89c80'); }
      return;
    }
    switch (ch) {
      case 'p':   // paper floor (inside a painting)
        px(ctx, X, Y, 16, 16, '#efe6d2');
        if (hash(tx, ty, 4) > 0.6) px(ctx, X + Math.floor(hash(tx, ty, 5) * 10), Y + Math.floor(hash(tx, ty, 6) * 14), 5, 1, '#d8ccb0');
        break;
      case 's':   // castle stone
        px(ctx, X, Y, 16, 16, '#4a4a5a');
        px(ctx, X, Y + 7, 16, 1, '#3a3a48'); px(ctx, X, Y + 15, 16, 1, '#3a3a48');
        px(ctx, X + (ty % 2 ? 4 : 11), Y, 1, 7, '#3a3a48'); px(ctx, X + (ty % 2 ? 11 : 4), Y + 8, 1, 7, '#3a3a48');
        if (hash(tx, ty, 9) > 0.8) px(ctx, X + 6, Y + 3, 2, 1, '#5a5a6a');
        break;
      case 'u':   // WET stone floor with puddles (the wet half of the split room)
        px(ctx, X, Y, 16, 16, '#2a4a6a');
        px(ctx, X, Y + 7, 16, 1, '#1e3a58'); px(ctx, X + (ty % 2 ? 4 : 11), Y, 1, 7, '#1e3a58');
        if (hash(tx, ty, 11) > 0.5) px(ctx, X + Math.floor(hash(tx, ty, 12) * 9), Y + Math.floor(hash(tx, ty, 13) * 11), 6, 3, anim ? '#4a8ac8' : '#3a7ab8');
        if (hash(tx, ty, 14) > 0.75) px(ctx, X + Math.floor(hash(tx, ty, 15) * 14), Y + Math.floor(hash(tx, ty, 16) * 14), 1, 1, '#a8e0ff');
        break;
      case '^':   // STAIRS going up (lighter at the top step)
        px(ctx, X, Y, 16, 16, '#3a3a48');
        for (let i = 0; i < 4; i++) { px(ctx, X, Y + i * 4, 16, 3, ['#6a6a7a', '#5e5e6e', '#52525f', '#464654'][i]); px(ctx, X, Y + i * 4, 16, 1, '#8a8a9a'); }
        px(ctx, X, Y, 1, 16, '#2a2a36'); px(ctx, X + 15, Y, 1, 16, '#2a2a36');
        break;
      case 'k':   // metal bunker floor
        px(ctx, X, Y, 16, 16, '#3a3e4a');
        px(ctx, X, Y, 16, 1, '#4a4e5a'); px(ctx, X, Y, 1, 16, '#4a4e5a'); px(ctx, X + 15, Y, 1, 16, '#2a2e38'); px(ctx, X, Y + 15, 16, 1, '#2a2e38');
        px(ctx, X + 2, Y + 2, 1, 1, '#6a6e7a'); px(ctx, X + 13, Y + 2, 1, 1, '#6a6e7a'); px(ctx, X + 2, Y + 13, 1, 1, '#6a6e7a'); px(ctx, X + 13, Y + 13, 1, 1, '#6a6e7a');
        break;
      case 'c':   // red gallery carpet
        px(ctx, X, Y, 16, 16, '#6a1a2a');
        px(ctx, X, Y + 7, 16, 2, '#7a2a3a');
        if (hash(tx, ty, 3) > 0.5) px(ctx, X + 4, Y + 3, 2, 2, '#8a3a4a');
        break;
      case 'b':
        px(ctx, X, Y, 16, 16, '#3a1a14');
        for (let i = 0; i < 5; i++) {
          const sx = Math.floor(hash(tx, ty, i) * 15), sy = Math.floor(hash(tx, ty, i + 9) * 15);
          px(ctx, X + sx, Y + sy, 2, 1, i < 2 ? '#4a2418' : '#2a120e');
        }
        if (hash(tx, ty, 77) > 0.85) px(ctx, X + Math.floor(hash(tx, ty, 78) * 14), Y + Math.floor(hash(tx, ty, 79) * 14), 1, 1, anim ? '#ff8a3a' : '#ff5a1a');
        break;
      case 'v': {
        px(ctx, X, Y, 16, 16, '#ff5a1a');
        for (let i = 0; i < 4; i++) {
          const bx = Math.floor(hash(tx, ty, i + anim * 5) * 12), by = Math.floor(hash(tx, ty, i + 30 + anim * 5) * 12);
          px(ctx, X + bx, Y + by, 4, 3, i % 2 ? '#ffb03a' : '#ff8a2a');
        }
        px(ctx, X + Math.floor(hash(tx, ty, 50) * 12), Y + Math.floor(hash(tx, ty, 51) * 12), 3, 2, '#c02a0a');
        break;
      }
      case 'x':
        px(ctx, X, Y, 16, 16, '#3a1a14');
        px(ctx, X + 3, Y + 4, 10, 8, '#140806');
        for (let i = 0; i < 4; i++) px(ctx, X + 4 + i * 2 + i, Y + 5, 1, 6, '#5a3020');
        break;
      case ' ': px(ctx, X, Y, 16, 16, '#000'); break;
      case '.': floor(ctx, X, Y, tx, ty); break;
      case ',': moss(ctx, X, Y, tx, ty); break;
      case '#':
        if (below !== '#' && below !== ' ' && below !== 'R') {
          // the front face of a wall
          px(ctx, X, Y, 16, 16, art ? '#4a3a2a' : hot ? '#6a2a1a' : '#45305f');
          px(ctx, X, Y, 16, 2, art ? '#6a5040' : hot ? '#8a3a22' : '#5c4580');
          px(ctx, X, Y + 14, 16, 2, art ? '#2a1a10' : hot ? '#3a140c' : '#2c1d40');
          const off = (tx % 2) * 6;
          px(ctx, X, Y + 6, 16, 1, '#36254d');
          px(ctx, X + ((off + 3) % 16), Y + 2, 1, 4, '#36254d');
          px(ctx, X + ((off + 10) % 16), Y + 7, 1, 7, '#36254d');
          if (hash(tx, ty, 5) > 0.7) px(ctx, X + 4, Y + 9, 2, 2, '#6b5590');
        } else {
          // the top of a wall (the dark rock above)
          px(ctx, X, Y, 16, 16, art ? '#140c08' : hot ? '#200a06' : '#150d22');
          if (hash(tx, ty, 2) > 0.6) px(ctx, X + Math.floor(hash(tx, ty, 3) * 13), Y + Math.floor(hash(tx, ty, 4) * 13), 2, 1, '#22173a');
        }
        break;
      case '~': {
        px(ctx, X, Y, 16, 16, '#17337a');
        for (let i = 0; i < 3; i++) {
          const wy = (Math.floor(hash(tx, ty, i) * 14) + anim * 3 + i * 5) % 16;
          const wx = Math.floor(hash(tx, ty, i + 7) * 10);
          px(ctx, X + wx, Y + wy, 5, 1, anim ? '#3a70d0' : '#2c5cb8');
        }
        break;
      }
      case '=':
        px(ctx, X, Y, 16, 16, '#7a4a2a');
        for (let i = 0; i < 4; i++) px(ctx, X, Y + i * 4 + 3, 16, 1, '#4e2e18');
        px(ctx, X, Y, 1, 16, '#4e2e18'); px(ctx, X + 15, Y, 1, 16, '#4e2e18');
        break;
      case 'm': {
        floor(ctx, X, Y, tx, ty);
        const cap = anim ? '#6ff5e6' : '#3ee0d0';
        px(ctx, X + 6, Y + 9, 4, 6, '#e8dcc8');
        px(ctx, X + 2, Y + 4, 12, 5, OUTLINE);
        px(ctx, X + 3, Y + 3, 10, 5, cap);
        px(ctx, X + 5, Y + 2, 6, 1, cap);
        px(ctx, X + 5, Y + 4, 2, 2, '#d6fffb'); px(ctx, X + 10, Y + 5, 1, 1, '#d6fffb');
        break;
      }
      case 'o':
        floor(ctx, X, Y, tx, ty);
        px(ctx, X + 2, Y + 4, 12, 11, OUTLINE);
        px(ctx, X + 3, Y + 5, 10, 9, '#5c5470');
        px(ctx, X + 4, Y + 6, 4, 2, '#7a7290');
        px(ctx, X + 3, Y + 12, 10, 2, '#463f58');
        break;
      case '*':
        moss(ctx, X, Y, tx, ty);
        for (let i = 0; i < 9; i++) {
          const sx = Math.floor(hash(tx, ty, i + 40) * 13), sy = Math.floor(hash(tx, ty, i + 50) * 13);
          px(ctx, X + sx, Y + sy, 3, 2, ['#c8662a', '#e09a3a', '#8a4a20'][i % 3]);
        }
        break;
      case 'f':
        moss(ctx, X, Y, tx, ty);
        px(ctx, X + 4, Y + 6, 2, 2, anim ? '#a8d8ff' : '#7ab8ff');
        px(ctx, X + 10, Y + 10, 2, 2, anim ? '#7ab8ff' : '#a8d8ff');
        break;
      case 'R':
        px(ctx, X, Y, 16, 16, '#8a3b3b');
        for (let i = 0; i < 4; i++) px(ctx, X, Y + i * 4 + 3, 16, 1, '#5e2424');
        px(ctx, X + ((ty % 2) * 8) + 3, Y, 1, 16, '#6e2c2c');
        if (((t[ty - 1] || '')[tx] || ' ') !== 'R') px(ctx, X, Y, 16, 2, '#b55555');
        break;
      case 'H': case 'W': case 'D':
        px(ctx, X, Y, 16, 16, '#b8946a');
        for (let i = 0; i < 4; i++) px(ctx, X, Y + i * 4, 16, 1, '#8c6a46');
        if (ch === 'W') { px(ctx, X + 3, Y + 3, 10, 8, '#2a1a10'); px(ctx, X + 4, Y + 4, 8, 6, darkWindows ? '#1a2234' : anim ? '#ffe08a' : '#ffd86b'); px(ctx, X + 7, Y + 4, 1, 6, '#2a1a10'); }
        if (ch === 'D') { px(ctx, X + 3, Y + 1, 10, 15, '#4e2e18'); px(ctx, X + 4, Y + 2, 8, 14, '#6a3c1c'); px(ctx, X + 10, Y + 9, 1, 2, '#e8b02a'); }
        break;
      case 'L':
        if (map.theme === 'castle') { px(ctx, X, Y, 16, 16, '#4a4a5a'); px(ctx, X, Y + 7, 16, 1, '#3a3a48'); }
        else if (map.theme === 'snow') { if (!map.indoor) snow(ctx, X, Y, tx, ty); }
        else floor(ctx, X, Y, tx, ty);
        px(ctx, X + 7, Y + 4, 2, 11, '#2a2a36');
        px(ctx, X + 5, Y + 14, 6, 2, '#2a2a36');
        px(ctx, X + 4, Y - 2, 8, 7, '#2a2a36');
        px(ctx, X + 5, Y - 1, 6, 5, anim ? '#ffe08a' : '#ffc94a');
        break;
      case 'g':
        floor(ctx, X, Y, tx, ty);
        for (let i = 0; i < 4; i++) px(ctx, X + i * 4 + 1, Y, 2, 16, '#6b6b80');
        px(ctx, X, Y + 3, 16, 2, '#4e4e60'); px(ctx, X, Y + 11, 16, 2, '#4e4e60');
        break;
      default:
        floor(ctx, X, Y, tx, ty);
    }
  }

  // Draws the whole map onto a canvas once (two copies for animation).
  function render(map, villain) {
    darkWindows = !!(villain && map.theme === 'snow');
    const h = map.tiles.length, w = map.tiles[0].length;
    return [0, 1].map(anim => {
      const c = makeCanvas(w * 16, h * 16);
      const ctx = c.getContext('2d');
      // lanterns poke up into the tile above, so draw row by row
      for (let ty = 0; ty < h; ty++) for (let tx = 0; tx < w; tx++) draw(ctx, map, tx, ty, anim);
      return c;
    });
  }

  return { render };
})();
