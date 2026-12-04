// Tidewords: a word-chain game where the tide picks one letter position per
// wave and the player must change exactly that letter. This module owns the
// run state (12 waves, 120 seconds) and wires the tide, scoring, rendering,
// input and sound modules together.

import { makeRng, pickSeedWord, pickTidePosition, judgeGuess, hintWord } from './tide.js';
import { scoreWord, HINT_COST, WRONG_GUESS_TIME_PENALTY } from './scoring.js';
import { renderHowTo, renderPlay, renderEnd } from './render.js';
import { bindGlobalKeys } from './input.js';
import { playAccept, playReject, playTideShift, playFinish } from './sound.js';

const TOTAL_WAVES = 12;
const DEEPEN_WAVE = 7; // from here the tide uses 5-letter words
const TIME_TOTAL = 120;

const params = new URLSearchParams(location.search);
const rng = makeRng(Number(params.get('seed')) || 20261204);

let state = null;
let timerId = null;

function freshState() {
  return {
    screen: 'howto',
    wave: 1,
    chain: [],
    currentWord: '',
    tidePos: 0,
    score: 0,
    streak: 0,
    timeLeft: TIME_TOTAL,
    timeTotal: TIME_TOTAL,
    guesses: 0,
    correct: 0,
    bestWord: null,
    feedback: null,
    hintText: '',
    draft: '',
    finishedAll: false,
    wavesCleared: 0,
  };
}

function startRun() {
  state = freshState();
  state.screen = 'play';
  state.currentWord = pickSeedWord(4, rng);
  state.chain = [state.currentWord];
  state.tidePos = pickTidePosition(state.currentWord, state.wave, rng);
  startTimer();
  draw();
}

function startTimer() {
  stopTimer();
  timerId = setInterval(() => {
    if (!state || state.screen !== 'play') return;
    state.timeLeft -= 0.25;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      endRun(false);
      return;
    }
    draw();
  }, 250);
}

function stopTimer() {
  if (timerId) clearInterval(timerId);
  timerId = null;
}

function endRun(finishedAll) {
  stopTimer();
  state.screen = 'end';
  state.finishedAll = finishedAll;
  playFinish();
  draw();
}

function advanceWave() {
  state.wavesCleared += 1;
  if (state.wave >= TOTAL_WAVES) {
    endRun(true);
    return;
  }
  state.wave += 1;
  if (state.wave === DEEPEN_WAVE) {
    // The tide deepens: a fresh 5-letter seed joins the chain.
    state.currentWord = pickSeedWord(5, rng);
    state.chain.push(state.currentWord);
    state.feedback = { ok: true, text: 'The tide deepens — 5-letter words now.' };
    playTideShift();
  }
  state.tidePos = pickTidePosition(state.currentWord, state.wave, rng);
  state.hintText = '';
  state.draft = '';
}

function submitGuess(raw) {
  if (!state || state.screen !== 'play') return;
  const verdict = judgeGuess(state.currentWord, state.tidePos, raw);
  state.guesses += 1;
  if (!verdict.ok) {
    state.streak = 0;
    state.timeLeft = Math.max(0, state.timeLeft - WRONG_GUESS_TIME_PENALTY);
    state.feedback = { ok: false, text: `${verdict.reason} (−${WRONG_GUESS_TIME_PENALTY}s)` };
    playReject();
    if (state.timeLeft <= 0) {
      endRun(false);
      return;
    }
    draw();
    return;
  }
  const scored = scoreWord(state.currentWord, verdict.word, state.tidePos, state.streak);
  state.score += scored.total;
  state.streak += 1;
  state.correct += 1;
  if (!state.bestWord || scored.total > state.bestWord.points) {
    state.bestWord = { word: verdict.word, points: scored.total };
  }
  const bonusNote = scored.rareBonus ? ` Rare letter ${scored.newLetter.toUpperCase()} +${scored.rareBonus}.` : '';
  state.feedback = { ok: true, text: `${verdict.word.toUpperCase()} accepted: +${scored.total} points.${bonusNote}` };
  state.currentWord = verdict.word;
  state.chain.push(verdict.word);
  playAccept();
  advanceWave();
  draw();
}

function useHint() {
  if (!state || state.screen !== 'play') return;
  state.score = Math.max(0, state.score - HINT_COST);
  const word = hintWord(state.currentWord, state.tidePos, rng);
  state.hintText = `Hint: try ${word.toUpperCase()} (−${HINT_COST} points)`;
  draw();
}

function draw() {
  if (!state) return;
  if (state.screen === 'howto') renderHowTo(startRun);
  else if (state.screen === 'play') {
    renderPlay(state, {
      onSubmit: submitGuess,
      onHint: useHint,
      onDraft: (value) => { state.draft = value; },
    });
  } else renderEnd(state, startRun);
}

// Screenshot states (?shot=cover|howto|feedback|end&seed=N): deterministic
// mid-run scenes so the entry's screenshots show the real game at a glance.
function setupShot(kind) {
  state = freshState();
  if (kind === 'howto') {
    state.screen = 'howto';
    draw();
    return;
  }
  state.screen = 'play';
  state.chain = ['cake', 'bake', 'fake', 'lake', 'make'];
  state.currentWord = 'make';
  state.wave = 5;
  state.tidePos = 0;
  state.score = 640;
  state.streak = 3;
  state.timeLeft = 86;
  state.guesses = 5;
  state.correct = 4;
  state.bestWord = { word: 'fake', points: 170 };
  if (kind === 'cover') {
    state.feedback = { ok: true, text: 'MAKE accepted: +140 points. Streak bonus +30.' };
  } else if (kind === 'feedback') {
    state.feedback = { ok: false, text: 'The tide letter (position 1, “M”) must change. (−3s)' };
    state.draft = 'mike';
    state.hintText = 'Hint: try BAKE (−40 points)';
  } else if (kind === 'end') {
    state.chain = ['cake', 'bake', 'fake', 'lake', 'make', 'rake', 'take', 'caged', 'caked', 'caned', 'caped', 'cared', 'cered', 'ceded'];
    state.screen = 'end';
    state.finishedAll = true;
    state.wavesCleared = 12;
    state.score = 2140;
    state.guesses = 14;
    state.correct = 12;
    state.bestWord = { word: 'caked', points: 230 };
  }
  draw();
}

bindGlobalKeys({
  onHint: useHint,
  onRestart: () => { if (state && state.screen === 'end') startRun(); },
});

const shot = params.get('shot');
if (shot) setupShot(shot);
else {
  state = freshState();
  draw();
}
