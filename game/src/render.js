// Rendering: builds the DOM for the how-to screen, the play screen and the
// end screen. Big tiles and a labelled tide letter keep every state readable
// at a glance, even shrunk into a screenshot contact sheet.

const root = document.getElementById('app');

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function renderHowTo(onStart) {
  root.replaceChildren();
  const panel = el('section', 'panel howto');
  panel.append(el('h1', 'title', 'TIDEWORDS'));
  panel.append(el('p', 'tagline', 'The tide chooses one letter. You change only that letter.'));
  const rules = el('div', 'rules');
  rules.append(el('h2', '', 'How to play'));
  const list = el('ul');
  for (const line of [
    'A seed word appears. Each wave, the tide highlights ONE letter position.',
    'Type a real word that changes exactly that letter — every other letter stays.',
    'Survive 12 waves before the 120-second timer runs out. At wave 7 the tide deepens to 5-letter words.',
    'Rare letters (Q, Z, X, J…) and streaks score bonus points.',
    'A wrong guess tells you exactly why, and costs 3 seconds — never the whole run.',
  ]) list.append(el('li', '', line));
  rules.append(list);
  rules.append(el('h2', '', 'Controls'));
  const controls = el('ul');
  for (const line of [
    'Type your word, press Enter to submit.',
    'Hint button: reveals one valid word for −40 points.',
    'The tide always picks a position with at least one answer — every wave is solvable.',
  ]) controls.append(el('li', '', line));
  rules.append(controls);
  panel.append(rules);
  const demo = el('div', 'demo');
  demo.append(el('span', 'demo-label', 'Example:'));
  for (const [letter, tide] of [['C', false], ['A', true], ['K', false], ['E', false]]) {
    demo.append(el('span', tide ? 'tile tide' : 'tile', letter));
  }
  demo.append(el('span', 'demo-arrow', '→'));
  for (const [letter, tide] of [['C', false], ['O', true], ['K', false], ['E', false]]) {
    demo.append(el('span', tide ? 'tile tide' : 'tile', letter));
  }
  panel.append(demo);
  const start = el('button', 'primary', 'Start the tide');
  start.addEventListener('click', onStart);
  panel.append(start);
  root.append(panel);
}

function tileRow(word, tidePos) {
  const row = el('div', 'tiles');
  word.split('').forEach((letter, index) => {
    const tile = el('span', index === tidePos ? 'tile tide' : 'tile', letter.toUpperCase());
    if (index === tidePos) tile.title = 'Tide letter';
    row.append(tile);
  });
  return row;
}

export function renderPlay(state, handlers) {
  root.replaceChildren();
  const panel = el('section', 'panel play');

  const hud = el('div', 'hud');
  hud.append(el('span', 'hud-item', `WAVE ${state.wave} / 12`));
  hud.append(el('span', 'hud-item score', `SCORE ${state.score}`));
  hud.append(el('span', state.timeLeft <= 15 ? 'hud-item timer low' : 'hud-item timer', `TIME ${Math.ceil(state.timeLeft)}s`));
  hud.append(el('span', 'hud-item', `STREAK ${state.streak}`));
  panel.append(hud);

  const timerBar = el('div', 'timerbar');
  const fill = el('div', 'timerbar-fill');
  fill.style.width = `${Math.max(0, (state.timeLeft / state.timeTotal) * 100)}%`;
  timerBar.append(fill);
  panel.append(timerBar);

  panel.append(el('p', 'tide-label', `TIDE LETTER: position ${state.tidePos + 1} — change only this letter`));
  panel.append(tileRow(state.currentWord, state.tidePos));

  const chain = el('div', 'chain');
  chain.append(el('span', 'chain-label', 'CHAIN:'));
  for (const word of state.chain) chain.append(el('span', 'chain-word', word.toUpperCase()));
  panel.append(chain);

  if (state.feedback) {
    panel.append(el('p', state.feedback.ok ? 'feedback ok' : 'feedback bad', state.feedback.text));
  }

  const form = el('div', 'guess-row');
  const input = el('input', 'guess');
  input.type = 'text';
  input.maxLength = state.currentWord.length;
  input.placeholder = 'Your word';
  input.autocomplete = 'off';
  input.autocapitalize = 'characters';
  input.value = state.draft ?? '';
  input.addEventListener('input', () => handlers.onDraft(input.value));
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') handlers.onSubmit(input.value);
  });
  const submit = el('button', 'primary', 'Submit');
  submit.addEventListener('click', () => handlers.onSubmit(input.value));
  const hint = el('button', 'ghost', 'Hint −40');
  hint.addEventListener('click', handlers.onHint);
  form.append(input, submit, hint);
  panel.append(form);

  if (state.hintText) panel.append(el('p', 'hint-text', state.hintText));
  panel.append(el('p', 'controls-note', 'Type + Enter to submit · change only the glowing tide letter'));
  root.append(panel);
  input.focus();
}

export function renderEnd(state, onPlayAgain) {
  root.replaceChildren();
  const panel = el('section', 'panel end');
  panel.append(el('h1', 'title small', state.finishedAll ? 'THE TIDE IS YOURS' : 'THE TIDE TOOK THE CLOCK'));
  panel.append(el('p', 'final-score', `FINAL SCORE ${state.score}`));
  const stats = el('div', 'stats');
  stats.append(el('span', '', `Waves cleared: ${state.wavesCleared} / 12`));
  stats.append(el('span', '', `Best word: ${state.bestWord ? `${state.bestWord.word.toUpperCase()} (+${state.bestWord.points})` : '—'}`));
  stats.append(el('span', '', `Accuracy: ${state.guesses ? Math.round((state.correct / state.guesses) * 100) : 0}% (${state.correct}/${state.guesses})`));
  panel.append(stats);
  panel.append(el('h2', '', 'Your word chain'));
  const chain = el('div', 'chain end-chain');
  state.chain.forEach((word, index) => {
    if (index > 0) chain.append(el('span', 'chain-arrow', '→'));
    chain.append(el('span', 'chain-word', word.toUpperCase()));
  });
  panel.append(chain);
  const again = el('button', 'primary', 'Play again');
  again.addEventListener('click', onPlayAgain);
  panel.append(again);
  root.append(panel);
}
