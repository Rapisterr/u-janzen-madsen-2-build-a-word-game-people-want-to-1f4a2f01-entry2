// Word Snake — the board. A 6x6 grid of letter tiles: it fills itself,
// answers "are these two tiles touching?", drops fresh letters in after
// a word is eaten, and can always find a word on the board (for hints
// and for keeping the board spellable).
import { BOARD_SIZE, LETTER_BAG, MAX_WORD_LENGTH } from './config.js';
import { WORD_SET } from './dictionary.js';
import { makeRng, pick, shuffleInPlace } from './random.js';

// 8 directions: the snake may turn to any touching tile, diagonals included.
const DIRECTIONS = [
  [-1, -1], [-1, 0], [-1, 1],
  [0, -1], [0, 1],
  [1, -1], [1, 0], [1, 1],
];

function key(row, col) {
  return `${row},${col}`;
}

export class Board {
  constructor(seed) {
    this.rng = makeRng(seed);
    this.grid = [];
    this.fill();
  }

  randomLetter() {
    return pick(this.rng, LETTER_BAG);
  }

  fill() {
    this.grid = [];
    for (let row = 0; row < BOARD_SIZE; row += 1) {
      const line = [];
      for (let col = 0; col < BOARD_SIZE; col += 1) line.push(this.randomLetter());
      this.grid.push(line);
    }
    this.ensureWord();
  }

  letterAt(row, col) {
    return this.grid[row][col];
  }

  inBounds(row, col) {
    return row >= 0 && row < BOARD_SIZE && col >= 0 && col < BOARD_SIZE;
  }

  // Two tiles touch when they are neighbours in any of the 8 directions.
  touches(a, b) {
    const dr = Math.abs(a.row - b.row);
    const dc = Math.abs(a.col - b.col);
    return dr <= 1 && dc <= 1 && !(dr === 0 && dc === 0);
  }

  // The word spelled by a path of tiles, in trace order.
  wordForPath(path) {
    return path.map((t) => this.letterAt(t.row, t.col)).join('');
  }

  // Eat the tiles on a path: they pop, the tiles above fall down, and
  // fresh letters drop in from the top. Returns the eaten letters.
  eatPath(path) {
    const eaten = new Set(path.map((t) => key(t.row, t.col)));
    const eatenLetters = path.map((t) => this.letterAt(t.row, t.col));
    for (let col = 0; col < BOARD_SIZE; col += 1) {
      const survivors = [];
      for (let row = BOARD_SIZE - 1; row >= 0; row -= 1) {
        if (!eaten.has(key(row, col))) survivors.push(this.grid[row][col]);
      }
      let row = BOARD_SIZE - 1;
      for (const letter of survivors) {
        this.grid[row][col] = letter;
        row -= 1;
      }
      while (row >= 0) {
        this.grid[row][col] = this.randomLetter();
        row -= 1;
      }
    }
    this.ensureWord();
    return eatenLetters;
  }

  // Shuffle the letters on the board (keeps the same letters, new places).
  shuffle() {
    const letters = this.grid.flat();
    shuffleInPlace(this.rng, letters);
    for (let row = 0; row < BOARD_SIZE; row += 1) {
      for (let col = 0; col < BOARD_SIZE; col += 1) {
        this.grid[row][col] = letters[row * BOARD_SIZE + col];
      }
    }
    this.ensureWord();
  }

  // Find a word on the board: depth-first search over touching tiles,
  // pruned by the dictionary's prefixes, best (longest, then highest
  // value) word first. Returns { word, path } or null.
  findWord() {
    const prefixes = new Set();
    for (const word of WORD_SET) {
      for (let i = 1; i <= word.length; i += 1) prefixes.add(word.slice(0, i));
    }
    let best = null;
    const walk = (row, col, path, text) => {
      if (text.length > MAX_WORD_LENGTH) return;
      if (!prefixes.has(text)) return;
      if (text.length >= 3 && WORD_SET.has(text)) {
        if (!best || text.length > best.word.length) best = { word: text, path: [...path] };
      }
      for (const [dr, dc] of DIRECTIONS) {
        const nr = row + dr;
        const nc = col + dc;
        if (!this.inBounds(nr, nc)) continue;
        if (path.some((t) => t.row === nr && t.col === nc)) continue;
        path.push({ row: nr, col: nc });
        walk(nr, nc, path, text + this.grid[nr][nc]);
        path.pop();
      }
    };
    for (let row = 0; row < BOARD_SIZE; row += 1) {
      for (let col = 0; col < BOARD_SIZE; col += 1) {
        walk(row, col, [{ row, col }], this.grid[row][col]);
      }
    }
    return best;
  }

  // Guarantee the board always holds at least one word: if the search
  // finds nothing, stamp a random dictionary word along a random
  // straight path of touching tiles.
  ensureWord() {
    if (this.findWord()) return;
    const candidates = [...WORD_SET].filter((w) => w.length >= 4 && w.length <= 5);
    const word = pick(this.rng, candidates);
    const starts = [];
    for (let row = 0; row < BOARD_SIZE; row += 1) {
      for (let col = 0; col < BOARD_SIZE; col += 1) {
        for (const [dr, dc] of DIRECTIONS) {
          const endRow = row + dr * (word.length - 1);
          const endCol = col + dc * (word.length - 1);
          if (this.inBounds(endRow, endCol)) starts.push({ row, col, dr, dc });
        }
      }
    }
    const spot = pick(this.rng, starts);
    for (let i = 0; i < word.length; i += 1) {
      this.grid[spot.row + spot.dr * i][spot.col + spot.dc * i] = word[i];
    }
  }

  // Replace the whole board with given letters (used by screenshots and
  // tests to stage an exact board).
  setLetters(rows) {
    this.grid = rows.map((line) => [...line]);
  }

  snapshot() {
    return this.grid.map((line) => [...line]);
  }
}
