// Word Snake — rendering. Builds the board's tiles once, then updates
// only what changed: the HUD, the traced snake, the feedback line, the
// words the snake has eaten, and the title / win / time-up overlays.
import { BOARD_SIZE, ROUND_SECONDS, TARGET_SCORE } from './config.js';
import { STATUS } from './game.js';

const $ = (id) => document.getElementById(id);

export class Renderer {
  constructor(game) {
    this.game = game;
    this.boardEl = $('board');
    this.tiles = [];
    this.buildBoard();
    this.lastLetters = game.board.snapshot().map((line) => line.join('')).join('');
    this.lastPath = '';
    this.lastHintKey = '';
    this.lastStatus = '';
    this.lastScore = -1;
    this.lastTime = -1;
  }

  buildBoard() {
    this.boardEl.innerHTML = '';
    this.tiles = [];
    for (let row = 0; row < BOARD_SIZE; row += 1) {
      for (let col = 0; col < BOARD_SIZE; col += 1) {
        const tile = document.createElement('div');
        tile.className = 'tile';
        tile.dataset.row = String(row);
        tile.dataset.col = String(col);
        this.boardEl.appendChild(tile);
        this.tiles.push(tile);
      }
    }
  }

  tileAt(row, col) {
    return this.tiles[row * BOARD_SIZE + col];
  }

  render() {
    const game = this.game;
    const letters = game.board.snapshot().map((line) => line.join('')).join('');
    if (letters !== this.lastLetters) {
      for (let row = 0; row < BOARD_SIZE; row += 1) {
        for (let col = 0; col < BOARD_SIZE; col += 1) {
          this.tileAt(row, col).textContent = game.board.letterAt(row, col);
        }
      }
      this.lastLetters = letters;
    }

    const pathKey = game.path.map((t) => `${t.row},${t.col}`).join('|');
    const hintKey = game.hintPath ? game.hintPath.map((t) => `${t.row},${t.col}`).join('|') : '';
    if (pathKey !== this.lastPath || hintKey !== this.lastHintKey) {
      for (const tile of this.tiles) tile.classList.remove('in-path', 'hint', 'path-head');
      game.path.forEach((t, i) => {
        const tile = this.tileAt(t.row, t.col);
        tile.classList.add('in-path');
        if (i === game.path.length - 1) tile.classList.add('path-head');
      });
      if (game.hintPath) {
        for (const t of game.hintPath) this.tileAt(t.row, t.col).classList.add('hint');
      }
      this.lastPath = pathKey;
      this.lastHintKey = hintKey;
    }

    if (game.score !== this.lastScore) {
      $('score').textContent = String(game.score);
      $('combo').textContent = game.multiplier > 1 ? `COMBO x${game.multiplier}` : 'COMBO x1';
      $('combo').classList.toggle('hot', game.multiplier >= 2);
      this.lastScore = game.score;
    }

    const seconds = Math.ceil(game.timeLeft);
    if (seconds !== this.lastTime) {
      $('time').textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
      $('timebar').style.width = `${(game.timeLeft / ROUND_SECONDS) * 100}%`;
      $('timebar').classList.toggle('low', game.timeLeft <= 15);
      this.lastTime = seconds;
    }

    const word = game.currentWord();
    $('current-word').textContent = word || '— trace letters to spell —';
    $('current-word').classList.toggle('empty', word === '');

    const feedback = $('feedback');
    if (feedback.textContent !== game.feedback) {
      feedback.textContent = game.feedback;
      feedback.className = `feedback ${game.feedbackKind}`;
    }

    $('found-list').innerHTML = game.foundWords
      .slice(0, 8)
      .map((entry) => `<li><b>${entry.word}</b><span>+${entry.points}</span></li>`)
      .join('') || '<li class="none">No words eaten yet — the snake is hungry.</li>';
    $('words-count').textContent = String(game.wordsEaten);
    $('best-word').textContent = game.bestWord ? `${game.bestWord} (+${game.bestPoints})` : '—';

    if (game.status !== this.lastStatus) {
      this.showOverlay(game.status);
      this.lastStatus = game.status;
    }
  }

  showOverlay(status) {
    const title = $('overlay-title');
    const over = $('overlay');
    const startBtn = $('start-btn');
    const againBtn = $('again-btn');
    if (status === STATUS.TITLE) {
      over.classList.remove('hidden');
      title.textContent = 'WORD SNAKE';
      $('overlay-sub').textContent = 'Drag the snake. Eat the words. Beat the clock.';
      $('overlay-body').innerHTML =
        '<p><b>The twist:</b> every word you spell is <b>eaten</b> — its tiles pop and fresh letters drop in, so the board never stops changing. Chain words without a miss to raise your combo up to <b>x3</b>.</p>' +
        '<p><b>Goal:</b> reach <b>120 points</b> in <b>90 seconds</b> to become <b>Word Master</b>.</p>' +
        '<p><b>How to play:</b> drag across touching letters (even diagonally) and release to spell. Tap tiles one by one, or press <b>Enter</b> to spell, <b>Esc</b> to clear, <b>Backspace</b> to drop a letter. <b>H</b> hints (−10 pts), <b>S</b> shuffles (−5 pts).</p>';
      $('overlay-score').textContent = '';
      startBtn.classList.remove('hidden');
      againBtn.classList.add('hidden');
    } else if (status === STATUS.WON) {
      over.classList.remove('hidden');
      title.textContent = 'WORD MASTER!';
      $('overlay-sub').textContent = 'The snake bows to you. 120 points, with time to spare.';
      $('overlay-body').innerHTML =
        `<p>You ate <b>${this.game.wordsEaten}</b> words. Best word: <b>${this.game.bestWord ?? '—'}</b> (+${this.game.bestPoints}).</p>` +
        '<p>Play again and chase a bigger score — the board is always hungry.</p>';
      $('overlay-score').textContent = `Score ${this.game.score} · ${Math.ceil(this.game.timeLeft)}s left`;
      startBtn.classList.add('hidden');
      againBtn.classList.remove('hidden');
    } else if (status === STATUS.OVER) {
      over.classList.remove('hidden');
      title.textContent = 'TIME UP!';
      $('overlay-sub').textContent = 'The snake slithers away… this time.';
      $('overlay-body').innerHTML =
        `<p>You ate <b>${this.game.wordsEaten}</b> words for <b>${this.game.score}</b> points — ${TARGET_SCORE - this.game.score} short of Word Master. Best word: <b>${this.game.bestWord ?? '—'}</b>.</p>` +
        '<p>Tip: long words pay double — length bonus plus combo. Hunt the rare letters.</p>';
      $('overlay-score').textContent = `Score ${this.game.score} / ${TARGET_SCORE}`;
      startBtn.classList.add('hidden');
      againBtn.classList.remove('hidden');
    } else {
      over.classList.add('hidden');
    }
  }
}
