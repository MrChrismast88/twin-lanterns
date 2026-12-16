// Screenshot scenes behind ?shot=start|play|end — each one sets up a real
// game state through the same engine calls a player makes, so the frame is
// exactly what playing looks like.
import { startLevel, guess } from './engine.js';

export function applyShot(game, shot) {
  if (shot === 'start') {
    startLevel(game, 0);
    game.phase = 'title';
    game.score = 0;
    return true;
  }
  if (shot === 'play') {
    startLevel(game, 1); // Night Market, 7 differences
    game.elapsed = 40;
    for (const diff of game.active.slice(0, 3)) {
      game.elapsed += 4;
      guess(game, diff.x, diff.y);
    }
    game.timeLeft = 84;
    game.hints = 2;
    game.message = '';
    return true;
  }
  if (shot === 'harbor') {
    startLevel(game, 0);
    game.elapsed = 30;
    for (const diff of game.active.slice(0, 2)) {
      game.elapsed += 4;
      guess(game, diff.x, diff.y);
    }
    game.timeLeft = 96;
    return true;
  }
  if (shot === 'end') {
    startLevel(game, 2); // Alpine Dusk, all 9 found
    game.score = 4200;
    game.elapsed = 90;
    for (const diff of [...game.active]) {
      game.elapsed += 5;
      guess(game, diff.x, diff.y);
    }
    game.timeLeft = 47;
    return true;
  }
  return false;
}
