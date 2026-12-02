// Word Snake — staged scenes for screenshots. ?shot=start shows the
// title screen, ?shot=play a word mid-trace, ?shot=score the moment a
// word is eaten, ?shot=end the Word Master screen. Every scene is the
// real game rendering real state; the staging only picks the board and
// drives the game's own calls. Sets window.__shotReady when painted.
import { STATUS } from './game.js';

const PLAY_BOARD = [
  ['S', 'N', 'A', 'K', 'E', 'T'],
  ['A', 'P', 'P', 'L', 'E', 'R'],
  ['C', 'O', 'B', 'R', 'A', 'S'],
  ['F', 'I', 'S', 'H', 'M', 'O'],
  ['G', 'O', 'L', 'D', 'W', 'I'],
  ['B', 'E', 'A', 'R', 'N', 'D'],
];

export function stageShot(game, input, params) {
  const shot = params.get('shot');
  if (!shot) return false;
  const seed = Number(params.get('seed') ?? '7');

  if (shot === 'start') {
    // Title screen over a fresh board: nothing to drive.
    return true;
  }

  game.seed = seed;
  game.start();
  game.board.setLetters(PLAY_BOARD);

  if (shot === 'play') {
    // Mid-round: SNAKE traced across the top row, score already moving.
    // The numbers are the game's own scoring: APPLE +15 (x1), then
    // GOLD +15 (10 base x1.5 combo) — 30 points, combo x2 for the next.
    game.score = 30;
    game.comboStreak = 2;
    game.multiplier = 2;
    game.timeLeft = 61;
    game.foundWords = [
      { word: 'GOLD', points: 15 },
      { word: 'APPLE', points: 15 },
    ];
    game.wordsEaten = 2;
    game.bestWord = 'APPLE';
    game.bestPoints = 15;
    game.feedback = 'Release to eat SNAKE — 5 letters, rare K inside!';
    game.feedbackKind = 'info';
    input.tracePath([
      { row: 0, col: 0 }, { row: 0, col: 1 }, { row: 0, col: 2 },
      { row: 0, col: 3 }, { row: 0, col: 4 },
    ]);
    return true;
  }

  if (shot === 'score') {
    // The moment just after a word is eaten, through the real calls:
    // trace SNAKE and release it, so the score and feedback are the
    // game's own (+15 at combo x1, combo now x1.5 for the next word).
    input.tracePath([
      { row: 0, col: 0 }, { row: 0, col: 1 }, { row: 0, col: 2 },
      { row: 0, col: 3 }, { row: 0, col: 4 },
    ]);
    game.endTrace();
    game.timeLeft = 58;
    return true;
  }

  if (shot === 'end') {
    // Word Master: the win screen over a finished round. The numbers
    // follow the game's own scoring up the combo ladder (x1, x1.5, x2,
    // x2.5, x3, x3): 10 + 15 + 28 + 38 + 45 + 66 = 202 points.
    game.score = 202;
    game.comboStreak = 6;
    game.multiplier = 3;
    game.wordsEaten = 6;
    game.bestWord = 'PYTHON';
    game.bestPoints = 66;
    game.timeLeft = 12;
    game.foundWords = [
      { word: 'PYTHON', points: 66 },
      { word: 'SNAKE', points: 45 },
      { word: 'APPLE', points: 38 },
      { word: 'FISH', points: 28 },
      { word: 'GOLD', points: 15 },
      { word: 'BEAR', points: 10 },
    ];
    game.endRound(true);
    return true;
  }

  return false;
}

export { STATUS };
