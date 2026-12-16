// Small canvas painting helpers shared by every scene.
export const W = 560;
export const H = 420;

export function sky(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function cloud(ctx, x, y, s, color) {
  ellipse(ctx, x, y, 34 * s, 15 * s, color);
  ellipse(ctx, x - 24 * s, y + 5 * s, 24 * s, 11 * s, color);
  ellipse(ctx, x + 26 * s, y + 5 * s, 26 * s, 12 * s, color);
  ellipse(ctx, x + 2 * s, y - 9 * s, 22 * s, 13 * s, color);
}

export function bird(ctx, x, y, s, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.4 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 7 * s, y, 7 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 7 * s, y, 7 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();
}

export function star(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function windowPane(ctx, x, y, lit, frame = '#5b3a1e') {
  rect(ctx, x - 2, y - 2, 18, 22, frame);
  rect(ctx, x, y, 14, 18, lit ? '#ffd98a' : '#33506e');
  line(ctx, x + 7, y, x + 7, y + 18, frame, 2);
  line(ctx, x, y + 9, x + 14, y + 9, frame, 2);
}

export function pineTree(ctx, x, y, s, dark = '#1e4d3a', light = '#2c6e50') {
  rect(ctx, x - 3 * s, y - 12 * s, 6 * s, 14 * s, '#5b3a1e');
  poly(ctx, [[x - 20 * s, y - 8 * s], [x + 20 * s, y - 8 * s], [x, y - 44 * s]], dark);
  poly(ctx, [[x - 16 * s, y - 28 * s], [x + 16 * s, y - 28 * s], [x, y - 60 * s]], light);
  poly(ctx, [[x - 11 * s, y - 46 * s], [x + 11 * s, y - 46 * s], [x, y - 74 * s]], dark);
}

export function lanternBall(ctx, x, y, r, color, glow = true) {
  if (glow) circle(ctx, x, y, r * 1.9, 'rgba(255,190,90,0.16)');
  ellipse(ctx, x, y, r, r * 0.86, color);
  ctx.strokeStyle = 'rgba(90,40,10,0.45)';
  ctx.lineWidth = 1.4;
  for (const f of [-0.55, 0, 0.55]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(2, r * Math.abs(f) + 2), r * 0.86, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  rect(ctx, x - r * 0.4, y - r * 0.98, r * 0.8, 4, '#7a4a16');
  rect(ctx, x - r * 0.4, y + r * 0.86, r * 0.8, 4, '#7a4a16');
  line(ctx, x, y + r * 0.9 + 4, x, y + r * 0.9 + 14, '#e2703a', 2.5);
}

export function cat(ctx, x, y, s, color = '#2e2a33') {
  ellipse(ctx, x, y, 13 * s, 8 * s, color);
  circle(ctx, x + 12 * s, y - 7 * s, 7 * s, color);
  poly(ctx, [[x + 7 * s, y - 12 * s], [x + 9 * s, y - 19 * s], [x + 13 * s, y - 13 * s]], color);
  poly(ctx, [[x + 14 * s, y - 13 * s], [x + 18 * s, y - 19 * s], [x + 19 * s, y - 11 * s]], color);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3.4 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 14 * s, y - 4 * s, 8 * s, Math.PI * 0.4, Math.PI * 1.5);
  ctx.stroke();
  circle(ctx, x + 14.5 * s, y - 8 * s, 1.3 * s, '#ffd98a');
}
