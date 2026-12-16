// Game state and rules: levels, timer, combo scoring, hints, win and lose.
import { SCENES } from './scenes.js';

export const LEVELS = [
  { scene: 0, count: 5 },
  { scene: 1, count: 7 },
  { scene: 2, count: 9 },
  { scene: 0, count: 9 },
  { scene: 1, count: 9 },
  { scene: 2, count: 9 },
];

export function createGame() {
  return {
    phase: 'title', // title | playing | paused | level-done | game-over | victory
    level: 0,
    scene: SCENES[0],
    active: [],
    found: new Set(),
    score: 0,
    combo: 1,
    comboTimer: 0,
    timeLeft: SCENES[0].seconds,
    timeTotal: SCENES[0].seconds,
    hints: SCENES[0].hints,
    hintId: null,
    hintTimer: 0,
    wrongMarks: [],
    cursor: { x: 280, y: 210, panel: 1, visible: false },
    lastFindAt: -99,
    elapsed: 0,
    message: '',
  };
}

export function startLevel(game, level) {
  const spec = LEVELS[Math.min(level, LEVELS.length - 1)];
  game.level = level;
  game.scene = SCENES[spec.scene];
  game.active = game.scene.differences.slice(0, spec.count);
  game.found = new Set();
  game.combo = 1;
  game.comboTimer = 0;
  const squeeze = Math.max(0, level - 2) * 15;
  game.timeTotal = Math.max(75, game.scene.seconds - squeeze);
  game.timeLeft = game.timeTotal;
  game.hints = game.scene.hints;
  game.hintId = null;
  game.wrongMarks = [];
  game.phase = 'playing';
  game.message = `${game.scene.name} — find ${spec.count} differences`;
  return game;
}

export function remaining(game) {
  return game.active.length - game.found.size;
}

/** Try a click at panel coordinates. Returns 'found' | 'wrong' | 'already'. */
export function guess(game, x, y) {
  if (game.phase !== 'playing') return 'wrong';
  let best = null;
  let bestDist = Infinity;
  for (const diff of game.active) {
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist <= diff.r + 8 && dist < bestDist) {
      best = diff;
      bestDist = dist;
    }
  }
  if (!best) {
    game.combo = 1;
    game.comboTimer = 0;
    game.timeLeft = Math.max(0, game.timeLeft - 5);
    game.wrongMarks.push({ x, y, ttl: 0.7 });
    game.message = 'Not there — minus 5 seconds';
    return 'wrong';
  }
  if (game.found.has(best.id)) return 'already';
  game.found.add(best.id);
  const quick = game.elapsed - game.lastFindAt < 9;
  game.combo = quick ? Math.min(8, game.combo + 1) : 1;
  game.comboTimer = 9;
  game.lastFindAt = game.elapsed;
  const points = 100 * game.combo + Math.round(game.timeLeft);
  game.score += points;
  if (game.hintId === best.id) game.hintId = null;
  game.message = `Found: ${best.label} (+${points})`;
  if (remaining(game) === 0) {
    const bonus = Math.round(game.timeLeft) * 10;
    game.score += bonus;
    game.phase = game.level >= LEVELS.length - 1 ? 'victory' : 'level-done';
    game.message = `Scene complete! Time bonus +${bonus}`;
  }
  return 'found';
}

export function useHint(game) {
  if (game.phase !== 'playing' || game.hints <= 0) return null;
  const open = game.active.filter((d) => !game.found.has(d.id));
  if (!open.length) return null;
  game.hints -= 1;
  game.score = Math.max(0, game.score - 150);
  game.combo = 1;
  game.hintId = open[0].id;
  game.hintTimer = 2.6;
  game.message = 'A lantern glows near one difference…';
  return open[0];
}

export function tick(game, dt) {
  game.wrongMarks = game.wrongMarks.filter((m) => (m.ttl -= dt) > 0);
  if (game.hintTimer > 0) {
    game.hintTimer -= dt;
    if (game.hintTimer <= 0) game.hintId = null;
  }
  if (game.phase !== 'playing') return;
  game.elapsed += dt;
  game.timeLeft -= dt;
  if (game.comboTimer > 0) {
    game.comboTimer -= dt;
    if (game.comboTimer <= 0) game.combo = 1;
  }
  if (game.timeLeft <= 0) {
    game.timeLeft = 0;
    game.phase = 'game-over';
    game.message = 'The lanterns burned down';
  }
}
