// Word Snake — the game itself: score, combo, timer, hints, shuffles,
// win and lose. The board holds the letters; this holds the round.
import {
  COMBO_MAX, COMBO_STEP, HINT_COST, LENGTH_BONUS_PER_LETTER,
  LETTER_VALUES, MAX_WORD_LENGTH, MIN_WORD_LENGTH, ROUND_SECONDS,
  SHUFFLE_COST, TARGET_SCORE,
} from './config.js';
import { isWord } from './dictionary.js';
import { Board } from './board.js';

export const STATUS = {
  TITLE: 'title',
  PLAYING: 'playing',
  WON: 'won',
  OVER: 'over',
};

// Points for a word: letter values + a length bonus, times the combo.
export function scoreWord(word, comboStreak) {
  const letters = [...word].reduce((sum, ch) => sum + (LETTER_VALUES[ch] ?? 1), 0);
  const lengthBonus = Math.max(0, word.length - MIN_WORD_LENGTH + 1) * LENGTH_BONUS_PER_LETTER;
  const multiplier = Math.min(COMBO_MAX, 1 + comboStreak * COMBO_STEP);
  return { points: Math.round((letters + lengthBonus) * multiplier), multiplier };
}

export class Game {
  constructor(seed = 20261203) {
    this.board = new Board(seed);
    this.seed = seed;
    this.status = STATUS.TITLE;
    this.score = 0;
    this.comboStreak = 0;
    this.multiplier = 1;
    this.timeLeft = ROUND_SECONDS;
    this.foundWords = [];
    this.bestWord = null;
    this.bestPoints = 0;
    this.wordsEaten = 0;
    this.path = [];
    this.tracing = false;
    this.feedback = '';
    this.feedbackKind = '';
    this.lastWord = '';
    this.lastPoints = 0;
    this.hintPath = null;
    this.onEvent = null;
  }

  emit(type, detail = {}) {
    if (this.onEvent) this.onEvent(type, detail);
  }

  start() {
    this.board = new Board(this.seed);
    this.status = STATUS.PLAYING;
    this.score = 0;
    this.comboStreak = 0;
    this.multiplier = 1;
    this.timeLeft = ROUND_SECONDS;
    this.foundWords = [];
    this.bestWord = null;
    this.bestPoints = 0;
    this.wordsEaten = 0;
    this.path = [];
    this.tracing = false;
    this.hintPath = null;
    this.feedback = 'Drag across touching letters to spell a word — then let go!';
    this.feedbackKind = 'info';
    this.lastWord = '';
    this.lastPoints = 0;
    this.emit('start');
  }

  // One second of the clock. The round ends at zero — a win if the
  // target was reached, otherwise time up.
  tick(seconds) {
    if (this.status !== STATUS.PLAYING) return;
    this.timeLeft = Math.max(0, this.timeLeft - seconds);
    if (this.timeLeft <= 0) this.endRound(this.score >= TARGET_SCORE);
  }

  endRound(won) {
    this.status = won ? STATUS.WON : STATUS.OVER;
    this.path = [];
    this.tracing = false;
    this.emit('end', { won });
  }

  currentWord() {
    return this.board.wordForPath(this.path);
  }

  // Begin a trace on a tile. Returns false when the tile cannot start one.
  beginTrace(row, col) {
    if (this.status !== STATUS.PLAYING) return false;
    this.path = [{ row, col }];
    this.tracing = true;
    this.hintPath = null;
    this.emit('trace');
    return true;
  }

  // Add a tile to the trace: it must touch the last tile and not already
  // be in the path. Backtracking one step shortens the snake instead.
  traceTo(row, col) {
    if (!this.tracing) return false;
    const last = this.path[this.path.length - 1];
    if (this.path.length >= 2) {
      const prev = this.path[this.path.length - 2];
      if (prev.row === row && prev.col === col) {
        this.path.pop();
        this.emit('trace');
        return true;
      }
    }
    if (this.path.some((t) => t.row === row && t.col === col)) return false;
    if (!this.board.touches(last, { row, col })) return false;
    if (this.path.length >= MAX_WORD_LENGTH) return false;
    this.path.push({ row, col });
    this.emit('trace');
    return true;
  }

  // Release the trace: spell the word if it is long enough.
  endTrace() {
    if (!this.tracing) return null;
    this.tracing = false;
    if (this.path.length < MIN_WORD_LENGTH) {
      this.path = [];
      this.emit('trace');
      return null;
    }
    return this.spell();
  }

  // Spell the traced word: a real word is eaten and scores; anything
  // else is a miss and breaks the combo. A trace under 3 letters is
  // not a word at all — it stays alive for more taps.
  spell() {
    if (this.path.length < MIN_WORD_LENGTH) return null;
    const word = this.currentWord();
    const path = [...this.path];
    this.path = [];
    if (!isWord(word)) {
      this.comboStreak = 0;
      this.multiplier = 1;
      this.feedback = `"${word}" is not a word — combo lost. Try again!`;
      this.feedbackKind = 'miss';
      this.emit('miss', { word });
      return { ok: false, word, points: 0 };
    }
    const { points, multiplier } = scoreWord(word, this.comboStreak);
    this.board.eatPath(path);
    this.score += points;
    this.comboStreak += 1;
    this.multiplier = Math.min(COMBO_MAX, 1 + this.comboStreak * COMBO_STEP);
    this.wordsEaten += 1;
    this.foundWords.unshift({ word, points });
    if (points > this.bestPoints) {
      this.bestPoints = points;
      this.bestWord = word;
    }
    this.lastWord = word;
    this.lastPoints = points;
    this.feedback = `+${points} — "${word}" eaten! ${multiplier > 1 ? `Combo x${multiplier}. ` : ''}The snake grows hungry…`;
    this.feedbackKind = 'score';
    this.emit('score', { word, points });
    if (this.score >= TARGET_SCORE) this.endRound(true);
    return { ok: true, word, points, multiplier };
  }

  // Drop the last letter of the trace.
  dropLetter() {
    if (this.path.length > 0) {
      this.path.pop();
      this.emit('trace');
      return true;
    }
    return false;
  }

  clearTrace() {
    this.path = [];
    this.tracing = false;
    this.emit('trace');
  }

  // Hint: flash a word the board holds, for 10 points.
  hint() {
    if (this.status !== STATUS.PLAYING) return null;
    const found = this.board.findWord();
    if (!found) return null;
    this.score = Math.max(0, this.score - HINT_COST);
    this.hintPath = found.path;
    this.feedback = `Hint: "${found.word}" is on the board — trace it! (−${HINT_COST} pts)`;
    this.feedbackKind = 'hint';
    this.emit('hint', found);
    return found;
  }

  // Shuffle: new places for the same letters, for 5 points.
  shuffle() {
    if (this.status !== STATUS.PLAYING) return false;
    this.board.shuffle();
    this.score = Math.max(0, this.score - SHUFFLE_COST);
    this.path = [];
    this.tracing = false;
    this.hintPath = null;
    this.feedback = `Board shuffled — fresh hunting ground. (−${SHUFFLE_COST} pts)`;
    this.feedbackKind = 'hint';
    this.emit('shuffle');
    return true;
  }
}
