// Word Snake — input. Mouse and touch drag the snake across tiles,
// taps add tiles one by one, and the keyboard spells, clears, hints
// and shuffles. One job: turn raw events into game calls.
export function bindInput(game, boardEl) {
  let pointerDown = false;
  // Did this press slide across tiles (a drag) or just tap one tile?
  // A drag spells its word on release; a tap leaves the trace alive
  // so taps can keep building a word for Enter to spell.
  let moved = false;

  const tileFromEvent = (event) => {
    const el = event.target.closest('[data-row]');
    if (!el) return null;
    return { row: Number(el.dataset.row), col: Number(el.dataset.col) };
  };

  // Press on a tile: start the snake, or — when a trace is already
  // alive from earlier taps — extend it when the tile touches the
  // last one, and restart it when it does not. This one handler
  // covers both drag and tap: a drag keeps pressing across tiles,
  // taps press one tile at a time and the trace stays alive between
  // them.
  boardEl.addEventListener('pointerdown', (event) => {
    const tile = tileFromEvent(event);
    if (!tile) return;
    event.preventDefault();
    pointerDown = true;
    moved = false;
    boardEl.setPointerCapture(event.pointerId);
    if (game.tracing && game.path.length > 0) {
      if (!game.traceTo(tile.row, tile.col)) game.beginTrace(tile.row, tile.col);
    } else {
      game.beginTrace(tile.row, tile.col);
    }
  });

  boardEl.addEventListener('pointermove', (event) => {
    if (!pointerDown) return;
    // elementFromPoint follows the finger even between tiles.
    const el = document.elementFromPoint(event.clientX, event.clientY);
    const tileEl = el?.closest?.('[data-row]');
    if (!tileEl) return;
    if (game.traceTo(Number(tileEl.dataset.row), Number(tileEl.dataset.col))) moved = true;
  });

  // Release: a drag of 3 or more letters spells its word. A tap's
  // trace stays alive so taps can keep building it — only Esc or a
  // new press elsewhere clears it.
  const release = () => {
    if (!pointerDown) return;
    pointerDown = false;
    if (moved && game.path.length >= 3) game.endTrace();
    moved = false;
  };
  boardEl.addEventListener('pointerup', release);
  boardEl.addEventListener('pointercancel', () => {
    pointerDown = false;
    game.clearTrace();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      game.spell();
    } else if (event.key === 'Escape') {
      game.clearTrace();
    } else if (event.key === 'Backspace') {
      game.dropLetter();
      event.preventDefault();
    } else if (event.key === 'h' || event.key === 'H') {
      game.hint();
    } else if (event.key === 's' || event.key === 'S') {
      game.shuffle();
    }
  });

  return {
    // Tests and screenshots drive the snake without a pointer.
    tracePath(path) {
      if (path.length === 0) return;
      game.beginTrace(path[0].row, path[0].col);
      for (const tile of path.slice(1)) game.traceTo(tile.row, tile.col);
    },
  };
}
