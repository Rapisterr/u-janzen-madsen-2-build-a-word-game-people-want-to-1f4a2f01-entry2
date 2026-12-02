// Word Snake — bootstrap. Wires the game, the renderer and the input
// together, runs the clock, and stages screenshot scenes (?shot=).
import { Game } from './game.js';
import { Renderer } from './render.js';
import { bindInput } from './input.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const seed = Number(params.get('seed') ?? '20261203');

const game = new Game(seed);
const renderer = new Renderer(game);
const input = bindInput(game, document.getElementById('board'));

game.onEvent = () => renderer.render();

document.getElementById('start-btn').addEventListener('click', () => game.start());
document.getElementById('again-btn').addEventListener('click', () => game.start());
document.getElementById('hint-btn').addEventListener('click', () => game.hint());
document.getElementById('shuffle-btn').addEventListener('click', () => game.shuffle());
document.getElementById('spell-btn').addEventListener('click', () => game.spell());
document.getElementById('clear-btn').addEventListener('click', () => game.clearTrace());

// The clock: real elapsed time, so the round is 90 honest seconds.
let lastTick = Date.now();
window.setInterval(() => {
  const now = Date.now();
  const elapsed = (now - lastTick) / 1000;
  lastTick = now;
  if (game.status === 'playing') game.tick(elapsed);
  renderer.render();
}, 100);

// A staged scene (?shot=...) renders once, then signals the
// screenshot tool that the picture is ready.
const staged = stageShot(game, input, params);
renderer.render();
window.__shotReady = true;
if (staged) document.title = `Word Snake — ${params.get('shot')}`;

// Handle for the playtest: the real game, input and renderer.
window.__snake = { game, input, renderer };
