// Entry point: wires the engine, renderer, mouse and keyboard together.
import { createGame, startLevel, guess, useHint, tick, remaining } from './engine.js';
import { drawPanels, syncHud, toast } from './render.js';
import { unlockAudio, chimeFound, buzzWrong, chimeHint, fanfare } from './audio.js';
import { applyShot } from './shots.js';

const game = createGame();
const left = document.getElementById('panel-left');
const right = document.getElementById('panel-right');
const leftCtx = left.getContext('2d');
const rightCtx = right.getContext('2d');
const overlay = document.getElementById('overlay');
const overlayTitle = document.getElementById('overlay-title');
const overlayText = document.getElementById('overlay-text');
const startButton = document.getElementById('btn-start');

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const inShot = shot ? applyShot(game, shot) : false;
if (!inShot) {
  startLevel(game, 0);
  game.phase = 'title';
}
refreshOverlay();

function refreshOverlay() {
  const show = ['title', 'level-done', 'game-over', 'victory'].includes(game.phase);
  overlay.classList.toggle('hidden', !show);
  if (!show) return;
  if (game.phase === 'title') {
    overlayTitle.textContent = 'Twin Lanterns';
    overlayText.textContent = 'Two pictures, almost twins. Click every difference on either panel before the lanterns burn down.';
    startButton.textContent = 'Light the lanterns';
  } else if (game.phase === 'level-done') {
    overlayTitle.textContent = `${game.scene.name} complete!`;
    overlayText.textContent = `Every difference found. Score ${game.score}. The next scene hides more, and the lanterns burn faster.`;
    startButton.textContent = 'Next scene';
  } else if (game.phase === 'victory') {
    overlayTitle.textContent = 'Master of Twins!';
    overlayText.textContent = `All six hunts cleared with a final score of ${game.score}. The lanterns bow to your eyes.`;
    startButton.textContent = 'Play again';
  } else {
    overlayTitle.textContent = 'The lanterns burned down';
    overlayText.textContent = `${remaining(game)} difference${remaining(game) === 1 ? '' : 's'} stayed hidden in ${game.scene.name}. Score ${game.score}.`;
    startButton.textContent = 'Try this scene again';
  }
}

function panelPoint(canvas, event) {
  const box = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - box.left) / box.width) * canvas.width,
    y: ((event.clientY - box.top) / box.height) * canvas.height,
  };
}

function handleGuess(x, y, wrap) {
  unlockAudio();
  const before = game.phase;
  const result = guess(game, x, y);
  if (result === 'found') {
    chimeFound(game.combo);
    toast(game.message);
    if (game.phase !== before) {
      fanfare();
      refreshOverlay();
    }
  } else if (result === 'wrong' && before === 'playing') {
    buzzWrong();
    toast(game.message);
    if (wrap) {
      wrap.classList.remove('shake');
      void wrap.offsetWidth;
      wrap.classList.add('shake');
    }
    if (game.phase !== before) refreshOverlay();
  }
}

for (const [canvas, wrapId] of [[left, 'wrap-left'], [right, 'wrap-right']]) {
  canvas.addEventListener('pointerdown', (event) => {
    const p = panelPoint(canvas, event);
    game.cursor.visible = false;
    handleGuess(p.x, p.y, document.getElementById(wrapId));
  });
}

function doHint() {
  unlockAudio();
  if (useHint(game)) {
    chimeHint();
    toast(game.message);
  }
}

function togglePause() {
  if (game.phase === 'playing') game.phase = 'paused';
  else if (game.phase === 'paused') game.phase = 'playing';
}

document.getElementById('btn-hint').addEventListener('click', doHint);
document.getElementById('btn-pause').addEventListener('click', togglePause);
document.getElementById('btn-restart').addEventListener('click', () => {
  unlockAudio();
  startLevel(game, game.level);
  refreshOverlay();
  toast(game.message);
});
startButton.addEventListener('click', () => {
  unlockAudio();
  if (game.phase === 'level-done') startLevel(game, game.level + 1);
  else if (game.phase === 'victory') {
    game.score = 0;
    startLevel(game, 0);
  } else if (game.phase === 'game-over') startLevel(game, game.level);
  else {
    game.score = 0;
    startLevel(game, 0);
  }
  refreshOverlay();
  toast(game.message);
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'h') { doHint(); return; }
  if (key === 'p') { togglePause(); return; }
  if (key === 'tab') {
    event.preventDefault();
    game.cursor.panel = game.cursor.panel === 0 ? 1 : 0;
    game.cursor.visible = true;
    return;
  }
  const step = event.shiftKey ? 6 : 18;
  const moves = { arrowleft: [-step, 0], arrowright: [step, 0], arrowup: [0, -step], arrowdown: [0, step] };
  if (moves[key]) {
    event.preventDefault();
    game.cursor.visible = true;
    game.cursor.x = Math.max(10, Math.min(550, game.cursor.x + moves[key][0]));
    game.cursor.y = Math.max(10, Math.min(410, game.cursor.y + moves[key][1]));
  } else if (key === 'enter' || key === ' ') {
    if (game.phase === 'playing' && game.cursor.visible) {
      event.preventDefault();
      handleGuess(game.cursor.x, game.cursor.y, null);
    }
  }
});

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const before = game.phase;
  if (!inShot) tick(game, dt);
  if (game.phase !== before) refreshOverlay();
  drawPanels(game, leftCtx, rightCtx, now / 1000);
  syncHud(game);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

if (inShot) {
  // Let the first frames paint, then tell the screenshot helper we are ready.
  requestAnimationFrame(() => requestAnimationFrame(() => {
    window.__shotState = { phase: game.phase, found: game.found.size, scene: game.scene.id };
    window.__shotReady = true;
  }));
}
