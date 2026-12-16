// Rendering: both panels, found rings, hint glow, wrong marks, HUD sync.
import { remaining } from './engine.js';

function ring(ctx, x, y, r, t) {
  const pulse = 1 + Math.sin(t * 5) * 0.05;
  ctx.strokeStyle = '#ffdf6b';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x, y, r * pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#c94f42';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(x, y, r * pulse + 4, 0, Math.PI * 2);
  ctx.stroke();
}

function hintGlow(ctx, diff, t) {
  const r = diff.r + 26 + Math.sin(t * 6) * 8;
  const g = ctx.createRadialGradient(diff.x, diff.y, 4, diff.x, diff.y, r);
  g.addColorStop(0, 'rgba(255,220,110,0.55)');
  g.addColorStop(1, 'rgba(255,220,110,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,220,110,0.9)';
  ctx.setLineDash([8, 7]);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r * 0.72, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
}

export function drawPanels(game, leftCtx, rightCtx, t) {
  const changed = new Set(game.active.map((d) => d.id));
  game.scene.draw(leftCtx, new Set());
  game.scene.draw(rightCtx, changed);
  for (const ctx of [leftCtx, rightCtx]) {
    if (game.hintId) {
      const diff = game.active.find((d) => d.id === game.hintId);
      if (diff) hintGlow(ctx, diff, t);
    }
    for (const diff of game.active) {
      if (game.found.has(diff.id)) ring(ctx, diff.x, diff.y, Math.max(20, diff.r * 0.82), t);
    }
    for (const mark of game.wrongMarks) {
      ctx.strokeStyle = `rgba(226,59,59,${Math.min(1, mark.ttl * 1.6)})`;
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(mark.x - 13, mark.y - 13);
      ctx.lineTo(mark.x + 13, mark.y + 13);
      ctx.moveTo(mark.x + 13, mark.y - 13);
      ctx.lineTo(mark.x - 13, mark.y + 13);
      ctx.stroke();
    }
    if (game.phase === 'paused') {
      ctx.fillStyle = 'rgba(10,14,34,0.72)';
      ctx.fillRect(0, 0, 560, 420);
      ctx.fillStyle = '#ffe9b8';
      ctx.font = 'bold 44px Trebuchet MS, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Paused', 280, 218);
    }
  }
  if (game.cursor.visible && game.phase === 'playing') {
    const ctx = game.cursor.panel === 0 ? leftCtx : rightCtx;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(game.cursor.x, game.cursor.y, 18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(game.cursor.x - 26, game.cursor.y);
    ctx.lineTo(game.cursor.x - 10, game.cursor.y);
    ctx.moveTo(game.cursor.x + 10, game.cursor.y);
    ctx.lineTo(game.cursor.x + 26, game.cursor.y);
    ctx.moveTo(game.cursor.x, game.cursor.y - 26);
    ctx.lineTo(game.cursor.x, game.cursor.y - 10);
    ctx.moveTo(game.cursor.x, game.cursor.y + 10);
    ctx.lineTo(game.cursor.x, game.cursor.y + 26);
    ctx.stroke();
  }
}

const $ = (id) => document.getElementById(id);

export function syncHud(game) {
  $('scene-name').textContent = `${game.scene.name} · Level ${game.level + 1}`;
  $('found-count').textContent = `${game.found.size} / ${game.active.length}`;
  $('remain-count').textContent = String(remaining(game));
  $('score').textContent = String(game.score);
  $('combo').textContent = `×${game.combo}`;
  const secs = Math.ceil(game.timeLeft);
  $('clock').textContent = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
  const fill = $('timer-fill');
  fill.style.width = `${Math.max(0, (game.timeLeft / game.timeTotal) * 100)}%`;
  fill.className = game.timeLeft < 20 && game.phase === 'playing' ? 'low' : '';
  fill.id = 'timer-fill';
  $('hints-left').textContent = `(${game.hints})`;
  $('btn-hint').disabled = game.hints <= 0 || game.phase !== 'playing';
  $('btn-pause').textContent = game.phase === 'paused' ? 'Resume' : 'Pause';
  const dots = $('progress-dots');
  const wanted = game.active.map((d) => (game.found.has(d.id) ? '1' : '0')).join('');
  if (dots.dataset.state !== wanted) {
    dots.dataset.state = wanted;
    dots.innerHTML = game.active
      .map((d) => `<span class="dot${game.found.has(d.id) ? ' found' : ''}"></span>`)
      .join('');
  }
}

let toastTimer = null;
export function toast(text) {
  const el = $('toast');
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
}
