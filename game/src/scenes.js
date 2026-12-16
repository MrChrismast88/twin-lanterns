// The three hand-drawn scenes. Each draw(ctx, changed) paints the picture;
// `changed` holds the ids of differences applied to the twin panel, so a
// difference is a designed mutation of one element, never random noise.
import {
  W, H, sky, circle, ellipse, rect, poly, line, cloud, bird, star,
  windowPane, pineTree, lanternBall, cat,
} from './paint.js';

function drawHarbor(ctx, ch) {
  sky(ctx, [[0, '#7fb2dd'], [0.45, '#f6c98b'], [0.62, '#f9e3ae'], [1, '#f9e3ae']]);
  // Sun, top right — difference: rays.
  if (!ch.has('sun-rays')) {
    ctx.strokeStyle = 'rgba(255,180,80,0.85)';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    for (let i = 0; i < 8; i += 1) {
      const a = (i * Math.PI) / 4 + 0.4;
      ctx.beginPath();
      ctx.moveTo(472 + Math.cos(a) * 40, 64 + Math.sin(a) * 40);
      ctx.lineTo(472 + Math.cos(a) * 54, 64 + Math.sin(a) * 54);
      ctx.stroke();
    }
  }
  circle(ctx, 472, 64, 34, '#ffd166');
  circle(ctx, 472, 64, 27, '#ffe29a');
  cloud(ctx, 120, 56, 1.1, 'rgba(255,246,230,0.95)');
  cloud(ctx, 300, 40, 0.8, 'rgba(255,240,220,0.9)');
  cloud(ctx, 395, 104, 0.65, 'rgba(255,244,226,0.85)');
  bird(ctx, 210, 92, 1, '#33506e');
  bird(ctx, 248, 116, 0.8, '#33506e');
  if (!ch.has('gull')) bird(ctx, 356, 72, 1.15, '#26425e');
  // Far headland and shore houses.
  poly(ctx, [[0, 252], [150, 196], [330, 238], [560, 214], [560, 268], [0, 268]], '#7d9bb5');
  poly(ctx, [[0, 262], [200, 226], [420, 252], [560, 240], [560, 282], [0, 282]], '#5d7f9c');
  const houses = [
    [196, 232, '#f2e3c6', '#b5533c'], [248, 240, '#f7d9b0', '#8a4b6e'],
    [300, 230, '#e8eef2', '#3e6e8e'], [352, 242, '#f2e3c6', '#b5533c'],
    [404, 234, '#f7d9b0', '#4d7a52'],
  ];
  houses.forEach(([x, y, wall, roof], i) => {
    rect(ctx, x, y, 44, 38, wall);
    poly(ctx, [[x - 5, y], [x + 49, y], [x + 22, y - 20]], roof);
    const lit = i === 2 ? !ch.has('house-window') : i % 2 === 0;
    windowPane(ctx, x + 6, y + 8, lit);
    windowPane(ctx, x + 26, y + 8, i % 2 === 1);
    rect(ctx, x + 17, y + 24, 11, 14, '#5b3a1e');
  });
  // Chimney smoke — difference: one ring fewer.
  rect(ctx, 428, 208, 9, 16, '#8a5a4a');
  const rings = ch.has('smoke') ? 2 : 3;
  for (let i = 0; i < rings; i += 1) {
    circle(ctx, 433 + i * 9, 198 - i * 15, 6 + i * 2.5, 'rgba(255,255,255,0.75)');
  }
  // Sea.
  const sea = ctx.createLinearGradient(0, 268, 0, H);
  sea.addColorStop(0, '#4d93b8');
  sea.addColorStop(1, '#256a8f');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 268, W, H - 268);
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 26; i += 1) {
    const x = (i * 67) % 540 + 8;
    const y = 282 + ((i * 37) % 118);
    ctx.beginPath();
    ctx.arc(x, y, 9, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();
  }
  ellipse(ctx, 472, 300, 30, 6, 'rgba(255,209,102,0.55)');
  ellipse(ctx, 472, 322, 22, 5, 'rgba(255,209,102,0.4)');
  ellipse(ctx, 472, 342, 15, 4, 'rgba(255,209,102,0.3)');
  // Lighthouse on its rock — difference: stripe count and lamp colour.
  poly(ctx, [[18, 300], [70, 252], [128, 268], [142, 306], [120, 330], [30, 330]], '#5a6672');
  poly(ctx, [[30, 306], [80, 268], [132, 300], [118, 326], [44, 326]], '#6e7c89');
  const stripes = ch.has('lighthouse') ? 3 : 4;
  for (let i = 0; i < stripes; i += 1) {
    const y = 252 - i * (86 / stripes);
    const wTop = 15 - i * 1.6;
    const wBot = 17 - i * 1.6;
    poly(ctx, [[86 - wBot, y], [86 + wBot, y], [86 + wTop, y - 86 / stripes], [86 - wTop, y - 86 / stripes]],
      i % 2 === 0 ? '#e8eef2' : '#c94f42');
  }
  rect(ctx, 72, 152, 28, 16, '#2e2a33');
  circle(ctx, 86, 160, 6, ch.has('lighthouse') ? '#8fd0ff' : '#ffe29a');
  poly(ctx, [[68, 152], [104, 152], [86, 134]], '#2e2a33');
  windowPane(ctx, 79, 196, true, '#2e2a33');
  rect(ctx, 79, 232, 14, 20, '#5b3a1e');
  // Sailboat — difference: sail colour.
  poly(ctx, [[286, 330], [352, 330], [338, 348], [298, 348]], '#7a4a16');
  line(ctx, 318, 330, 318, 252, '#5b3a1e', 4);
  poly(ctx, [[322, 256], [322, 326], [356, 326]], ch.has('sail') ? '#2a9d8f' : '#e2703a');
  poly(ctx, [[314, 264], [314, 326], [288, 326]], '#fff6dd');
  circle(ctx, 318, 246, 5, '#c94f42');
  ellipse(ctx, 318, 356, 42, 5, 'rgba(255,255,255,0.35)');
  // Small rowboat and buoy — difference: buoy stripes.
  poly(ctx, [[150, 356], [206, 356], [196, 368], [160, 368]], '#3e6e8e');
  line(ctx, 168, 354, 146, 340, '#8a5a2b', 3.5);
  circle(ctx, 474, 362, 13, ch.has('buoy') ? '#2a9d8f' : '#e23b3b');
  rect(ctx, 461, 358, 26, 7, '#fff6dd');
  circle(ctx, 474, 346, 4, '#2e2a33');
  ellipse(ctx, 474, 380, 20, 4, 'rgba(255,255,255,0.35)');
  // Pier in the foreground, flag and the harbour cat.
  rect(ctx, 0, 384, 250, 12, '#8a5a2b');
  for (let x = 8; x < 250; x += 34) rect(ctx, x, 384, 7, 36, '#6e4520');
  for (let x = 0; x < 250; x += 42) line(ctx, x, 384, x, 396, '#6e4520', 2);
  line(ctx, 214, 384, 214, 322, '#5b3a1e', 4);
  if (!ch.has('flag')) {
    poly(ctx, [[214, 322], [248, 331], [214, 342]], '#c94f42');
    circle(ctx, 226, 332, 4, '#ffe29a');
  }
  rect(ctx, 36, 356, 30, 28, '#b07a3f');
  line(ctx, 36, 356, 66, 384, '#8a5a2b', 3);
  line(ctx, 66, 356, 36, 384, '#8a5a2b', 3);
  rect(ctx, 70, 364, 24, 20, '#c98f4e');
  if (!ch.has('cat')) cat(ctx, 128, 374, 1.15);
}

function stall(ctx, x, awningA, awningB, goods) {
  rect(ctx, x, 238, 118, 96, '#4a3220');
  rect(ctx, x + 6, 246, 106, 62, '#6e4a26');
  for (let i = 0; i < 6; i += 1) {
    poly(ctx, [[x - 8 + i * 23, 238], [x + 15 + i * 23, 238], [x + 8 + i * 23, 206], [x - 15 + i * 23, 206]],
      i % 2 === 0 ? awningA : awningB);
  }
  rect(ctx, x - 6, 334, 130, 10, '#8a5a2b');
  goods(ctx, x);
}

function drawMarket(ctx, ch) {
  sky(ctx, [[0, '#131c3f'], [0.55, '#27356b'], [1, '#3a2c5e']]);
  for (let i = 0; i < 60; i += 1) {
    const x = (i * 89) % 556 + 2;
    const y = (i * 53) % 150 + 6;
    circle(ctx, x, y, i % 5 === 0 ? 2 : 1.2, 'rgba(255,246,220,0.9)');
  }
  // Moon — difference: crescent flips.
  circle(ctx, 492, 58, 26, '#f7ead0');
  circle(ctx, ch.has('moon') ? 480 : 504, 50, 22, '#1a2450');
  if (!ch.has('big-star')) star(ctx, 92, 52, 11, '#ffe29a');
  star(ctx, 210, 34, 7, '#fff3b0');
  star(ctx, 352, 66, 8, '#ffe29a');
  // Rooftops behind the stalls.
  poly(ctx, [[0, 210], [90, 150], [190, 210]], '#1d2748');
  poly(ctx, [[150, 214], [290, 138], [430, 214]], '#232f57');
  poly(ctx, [[380, 212], [480, 152], [560, 212]], '#1d2748');
  windowPane(ctx, 262, 176, true, '#141c38');
  windowPane(ctx, 300, 190, !ch.has('roof-window'), '#141c38');
  windowPane(ctx, 96, 186, true, '#141c38');
  // Strings of lanterns — difference: one lantern's colour.
  const strings = [
    { y: 96, sag: 34, colors: ['#e2703a', '#ffd166', '#2a9d8f', '#e88bb0', '#ffd166', '#e2703a', '#8fd0ff'] },
    { y: 140, sag: 26, colors: ['#ffd166', '#e88bb0', '#e2703a', '#8fd0ff', '#2a9d8f', '#ffd166'] },
  ];
  strings.forEach((s, si) => {
    ctx.strokeStyle = 'rgba(10,10,24,0.8)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-6, s.y);
    ctx.quadraticCurveTo(W / 2, s.y + s.sag * 2, W + 6, s.y - 6);
    ctx.stroke();
    s.colors.forEach((color, i) => {
      const t = (i + 0.7) / (s.colors.length + 0.4);
      const x = t * W;
      const y = (1 - t) * (1 - t) * s.y + 2 * (1 - t) * t * (s.y + s.sag * 2) + t * t * (s.y - 6);
      let c = color;
      if (si === 0 && i === 3 && ch.has('lantern-color')) c = '#7ee08a';
      line(ctx, x, y, x, y + 12, 'rgba(10,10,24,0.8)', 2);
      lanternBall(ctx, x, y + 30, 15, c);
    });
  });
  // Three stalls.
  stall(ctx, 26, ch.has('awning') ? '#2a9d8f' : '#c94f42', '#fff6dd', (c, x) => {
    // Fruit pyramids.
    const fruits = [['#e23b3b', 0], ['#ffb84d', 38], ['#7ee08a', 76]];
    for (const [color, dx] of fruits) {
      for (let row = 0; row < 3; row += 1) {
        for (let i = 0; i < 3 - row; i += 1) {
          circle(c, x + 16 + dx + i * 13 + row * 6.5, 322 - row * 11, 7, color);
        }
      }
    }
  });
  stall(ctx, 221, '#3e6e8e', '#ffe9b8', (c, x) => {
    // Stacked bowls — difference: top bowl colour.
    for (let i = 0; i < 4; i += 1) {
      const color = i === 3 && ch.has('bowl') ? '#e88bb0' : '#8fd0ff';
      poly(c, [[x + 18, 326 - i * 13], [x + 58, 326 - i * 13], [x + 50, 314 - i * 13], [x + 26, 314 - i * 13]], color);
    }
    for (let i = 0; i < 3; i += 1) {
      poly(c, [[x + 70, 326 - i * 13], [x + 104, 326 - i * 13], [x + 97, 314 - i * 13], [x + 77, 314 - i * 13]], '#ffd166');
    }
    lanternBall(c, x + 59, 272, 13, '#e2703a');
  });
  stall(ctx, 416, '#8a4b6e', '#fff6dd', (c, x) => {
    // Hanging cloth bolts.
    const bolts = ['#2a9d8f', '#e2703a', '#3e6e8e', '#e88bb0'];
    bolts.forEach((color, i) => {
      rect(c, x + 12 + i * 26, 252, 20, 62, color);
      rect(c, x + 12 + i * 26, 252, 20, 8, 'rgba(255,255,255,0.35)');
    });
  });
  // Ground, crates and the market cat.
  rect(ctx, 0, 344, W, H - 344, '#2c2145');
  ellipse(ctx, 280, 396, 270, 20, 'rgba(255,190,90,0.13)');
  const crates = ch.has('crates') ? 2 : 3;
  for (let i = 0; i < crates; i += 1) {
    rect(ctx, 44 + i * 34, 372, 30, 26, i % 2 ? '#c98f4e' : '#b07a3f');
    line(ctx, 44 + i * 34, 372, 74 + i * 34, 398, '#8a5a2b', 3);
  }
  rect(ctx, 452, 366, 34, 30, '#b07a3f');
  circle(ctx, 469, 362, 12, '#e2703a');
  circle(ctx, 458, 366, 9, '#ffb84d');
  circle(ctx, 480, 366, 9, '#e23b3b');
  if (!ch.has('cat')) cat(ctx, 392, 392, 1.2, '#17131f');
  // Sign board — difference: the symbol painted on it.
  rect(ctx, 252, 352, 56, 40, '#5b3a1e');
  rect(ctx, 256, 356, 48, 32, '#f2e3c6');
  if (ch.has('sign')) {
    circle(ctx, 280, 372, 10, '#c94f42');
    circle(ctx, 280, 372, 5, '#f2e3c6');
  } else {
    star(ctx, 280, 372, 12, '#c94f42');
  }
  lanternBall(ctx, 168, 378, 14, '#ffd166');
  lanternBall(ctx, 528, 330, 13, '#e88bb0');
}

function drawAlpine(ctx, ch) {
  sky(ctx, [[0, '#2b3a67'], [0.5, '#7d6aa8'], [0.72, '#e8a37c'], [1, '#e8a37c']]);
  for (let i = 0; i < 40; i += 1) {
    circle(ctx, (i * 97) % 556 + 2, (i * 41) % 110 + 6, 1.3, 'rgba(255,246,220,0.85)');
  }
  circle(ctx, 76, 56, 22, '#f7ead0');
  circle(ctx, 88, 48, 18, '#33437a');
  if (!ch.has('star')) star(ctx, 470, 48, 10, '#ffe29a');
  star(ctx, 380, 84, 6, '#fff3b0');
  // Peaks — difference: one snow cap shrinks.
  poly(ctx, [[-20, 300], [120, 110], [260, 300]], '#4a5a86');
  poly(ctx, [[120, 110], [88, 162], [106, 156], [122, 170], [140, 154], [154, 164]], '#eef3f8');
  poly(ctx, [[170, 300], [330, 84], [500, 300]], '#3d4e7a');
  if (ch.has('snowcap')) {
    poly(ctx, [[330, 84], [314, 112], [330, 106], [346, 114]], '#eef3f8');
  } else {
    poly(ctx, [[330, 84], [292, 146], [316, 138], [332, 156], [350, 136], [370, 148]], '#eef3f8');
  }
  poly(ctx, [[400, 300], [500, 168], [590, 300]], '#4a5a86');
  poly(ctx, [[500, 168], [476, 204], [494, 198], [508, 210], [524, 200]], '#eef3f8');
  // Snowfield and frozen lake.
  rect(ctx, 0, 292, W, H - 292, '#dfe9f2');
  ellipse(ctx, 372, 368, 168, 40, '#a8c8dd');
  ellipse(ctx, 372, 368, 150, 33, '#bcd6e8');
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 2;
  for (const [x, y, len] of [[300, 356, 60], [392, 382, 84], [440, 352, 44], [330, 388, 52]]) {
    line(ctx, x, y, x + len, y + 3, 'rgba(255,255,255,0.75)', 2);
  }
  // Moon reflection — difference: it vanishes.
  if (!ch.has('reflection')) {
    ellipse(ctx, 300, 352, 20, 4, 'rgba(247,234,208,0.8)');
    ellipse(ctx, 300, 364, 14, 3.5, 'rgba(247,234,208,0.6)');
    ellipse(ctx, 300, 374, 9, 3, 'rgba(247,234,208,0.45)');
  }
  // Cabin with chimney smoke — differences: window light, smoke rings.
  rect(ctx, 96, 252, 104, 66, '#7a4a26');
  for (let y = 262; y < 318; y += 12) line(ctx, 96, y, 200, y, '#65401f', 2);
  poly(ctx, [[84, 254], [212, 254], [148, 208]], '#5b3a1e');
  poly(ctx, [[84, 254], [212, 254], [196, 238], [100, 238]], '#eef3f8');
  rect(ctx, 172, 212, 14, 26, '#6e5546');
  const rings = ch.has('smoke') ? 1 : 3;
  for (let i = 0; i < rings; i += 1) {
    circle(ctx, 180 + i * 10, 200 - i * 16, 6 + i * 3, 'rgba(255,255,255,0.8)');
  }
  windowPane(ctx, 110, 268, !ch.has('cabin-window'));
  windowPane(ctx, 168, 268, true);
  rect(ctx, 138, 282, 20, 36, '#4a3220');
  circle(ctx, 153, 300, 2.5, '#ffd166');
  lanternBall(ctx, 128, 262, 8, '#ffd166');
  // Pines — difference: one tree missing.
  pineTree(ctx, 52, 330, 1.25);
  pineTree(ctx, 238, 322, 1.0);
  if (!ch.has('pine')) pineTree(ctx, 486, 326, 1.35);
  pineTree(ctx, 532, 340, 1.0);
  pineTree(ctx, 272, 344, 0.75);
  // Owl on a branch — difference: the owl flies off.
  line(ctx, 30, 238, 84, 228, '#4a3220', 5);
  if (!ch.has('owl')) {
    ellipse(ctx, 62, 216, 11, 14, '#8a6a4a');
    circle(ctx, 62, 204, 9, '#a37f57');
    circle(ctx, 58.5, 203, 3.4, '#fff6dd');
    circle(ctx, 65.5, 203, 3.4, '#fff6dd');
    circle(ctx, 58.5, 203, 1.6, '#1d1a24');
    circle(ctx, 65.5, 203, 1.6, '#1d1a24');
    poly(ctx, [[59, 208], [65, 208], [62, 212]], '#ffb84d');
  }
  // Fence — difference: a missing post.
  for (let i = 0; i < 6; i += 1) {
    if (ch.has('fence') && i === 3) continue;
    rect(ctx, 216 + i * 30, 330, 6, 30, '#6e4a26');
  }
  line(ctx, 214, 338, 372, 338, '#8a5a2b', 4);
  line(ctx, 214, 350, 372, 350, '#8a5a2b', 4);
  // Sled — difference: its colour.
  const sled = ch.has('sled') ? '#2a9d8f' : '#c94f42';
  rect(ctx, 96, 368, 62, 8, sled);
  line(ctx, 100, 376, 100, 386, '#5b3a1e', 4);
  line(ctx, 150, 376, 150, 386, '#5b3a1e', 4);
  line(ctx, 92, 388, 168, 388, '#8a5a2b', 4);
  ctx.strokeStyle = '#8a5a2b';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(168, 382, 7, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();
  rect(ctx, 112, 350, 30, 18, '#3e6e8e');
  line(ctx, 112, 359, 142, 359, '#ffd166', 3);
  // Snowman guest.
  circle(ctx, 452, 384, 17, '#f4f8fc');
  circle(ctx, 452, 356, 12, '#f4f8fc');
  circle(ctx, 448, 353, 1.8, '#1d1a24');
  circle(ctx, 456, 353, 1.8, '#1d1a24');
  poly(ctx, [[452, 357], [464, 359], [452, 361]], '#e2703a');
  line(ctx, 440, 368, 420, 354, '#5b3a1e', 3.5);
  line(ctx, 464, 368, 484, 352, '#5b3a1e', 3.5);
  rect(ctx, 440, 340, 24, 6, '#c94f42');
  rect(ctx, 444, 326, 16, 15, '#c94f42');
}

export const SCENES = [
  {
    id: 'harbor', name: 'Harbor Dawn', draw: drawHarbor, seconds: 120, hints: 3,
    differences: [
      { id: 'sail', x: 336, y: 292, r: 34, label: 'the sail changed colour' },
      { id: 'flag', x: 230, y: 332, r: 26, label: 'the pier flag vanished' },
      { id: 'cat', x: 128, y: 368, r: 26, label: 'the harbour cat slipped away' },
      { id: 'lighthouse', x: 86, y: 202, r: 40, label: 'the lighthouse lost a stripe' },
      { id: 'buoy', x: 474, y: 360, r: 24, label: 'the buoy changed colour' },
      { id: 'gull', x: 356, y: 72, r: 26, label: 'a gull flew off' },
      { id: 'house-window', x: 313, y: 247, r: 22, label: 'a house window went dark' },
      { id: 'sun-rays', x: 472, y: 64, r: 44, label: 'the sun lost its rays' },
      { id: 'smoke', x: 445, y: 178, r: 30, label: 'a smoke ring is missing' },
    ],
  },
  {
    id: 'market', name: 'Night Market', draw: drawMarket, seconds: 135, hints: 3,
    differences: [
      { id: 'awning', x: 84, y: 222, r: 42, label: 'the fruit stall awning changed colour' },
      { id: 'sign', x: 280, y: 372, r: 30, label: 'the sign symbol changed' },
      { id: 'cat', x: 392, y: 388, r: 26, label: 'the market cat slipped away' },
      { id: 'lantern-color', x: 280, y: 158, r: 30, label: 'one lantern changed colour' },
      { id: 'bowl', x: 259, y: 293, r: 30, label: 'the top bowl changed colour' },
      { id: 'moon', x: 492, y: 58, r: 34, label: 'the crescent flipped' },
      { id: 'crates', x: 112, y: 384, r: 30, label: 'a crate is missing' },
      { id: 'big-star', x: 92, y: 52, r: 24, label: 'the big star went out' },
      { id: 'roof-window', x: 307, y: 199, r: 22, label: 'a rooftop window went dark' },
    ],
  },
  {
    id: 'alpine', name: 'Alpine Dusk', draw: drawAlpine, seconds: 150, hints: 3,
    differences: [
      { id: 'sled', x: 128, y: 372, r: 38, label: 'the sled changed colour' },
      { id: 'cabin-window', x: 117, y: 277, r: 22, label: 'a cabin window went dark' },
      { id: 'pine', x: 486, y: 282, r: 42, label: 'a pine tree vanished' },
      { id: 'snowcap', x: 330, y: 118, r: 42, label: 'the snow cap shrank' },
      { id: 'owl', x: 62, y: 210, r: 26, label: 'the owl flew off' },
      { id: 'reflection', x: 300, y: 362, r: 30, label: 'the moon reflection faded' },
      { id: 'fence', x: 309, y: 344, r: 26, label: 'a fence post is missing' },
      { id: 'star', x: 470, y: 48, r: 24, label: 'a star went out' },
      { id: 'smoke', x: 196, y: 176, r: 30, label: 'the chimney smoke thinned' },
    ],
  },
];
