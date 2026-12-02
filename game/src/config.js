// Word Snake — tuning constants. One clear job: every number the game
// balances on lives here, so the rules can be read at a glance.
export const BOARD_SIZE = 6;
export const ROUND_SECONDS = 90;
export const TARGET_SCORE = 120;
export const MIN_WORD_LENGTH = 3;
export const MAX_WORD_LENGTH = 7;
export const HINT_COST = 10;
export const SHUFFLE_COST = 5;

// Letter values, Scrabble-flavoured: everyday letters are cheap, rare
// letters pay. A word's base score is the sum of its letters.
export const LETTER_VALUES = {
  A: 1, E: 1, I: 1, O: 1, U: 1, L: 1, N: 1, S: 1, T: 1, R: 1,
  D: 2, G: 2,
  B: 3, C: 3, M: 3, P: 3,
  F: 4, H: 4, V: 4, W: 4, Y: 4,
  K: 5,
  J: 8, X: 8,
  Q: 10, Z: 10,
};

// Extra points for a longer word: +2 per letter past the third.
export const LENGTH_BONUS_PER_LETTER = 2;

// Combo: each valid word in a row without a miss raises the multiplier
// by half a step, up to x3. A miss (a traced non-word) resets it.
export const COMBO_STEP = 0.5;
export const COMBO_MAX = 3;

// How often each letter shows up when new tiles drop in. Weighted so
// the board stays spellable: vowels and common consonants dominate.
export const LETTER_BAG =
  'EEEEEEEEEEEE' +
  'AAAAAAAAA' +
  'IIIIIIIII' +
  'OOOOOOOO' +
  'NNNNNN' +
  'RRRRRR' +
  'TTTTTT' +
  'LLLL' +
  'SSSS' +
  'UUUU' +
  'DDDD' +
  'GGGG' +
  'BB' +
  'CC' +
  'MM' +
  'PP' +
  'FF' +
  'HH' +
  'VV' +
  'WW' +
  'YY' +
  'K' +
  'J' +
  'X' +
  'Q' +
  'Z';

// How long the "eaten" pop animation runs before the tiles drop.
export const POP_MS = 260;
