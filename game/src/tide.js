// The tide: picks which letter position must change each wave, and judges
// guesses against that rule with specific, readable feedback.

import { isKnownWord, neighborsAt, totalNeighbors, WORDS_BY_LENGTH } from './dictionary.js';

// Deterministic RNG so screenshot states and play-tests are reproducible.
export function makeRng(seed) {
  let state = seed >>> 0 || 1;
  return function next() {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// A seed word with plenty of neighbors, so the opening waves flow.
export function pickSeedWord(length, rng) {
  const candidates = WORDS_BY_LENGTH[length].filter((word) => totalNeighbors(word) >= 6);
  return candidates[Math.floor(rng() * candidates.length)];
}

// The tide only picks positions that have at least one valid neighbor, so
// every wave is solvable. Later waves lean toward positions with fewer
// neighbors, which makes the run harder as it goes.
export function pickTidePosition(word, wave, rng) {
  const options = [];
  for (let pos = 0; pos < word.length; pos++) {
    const count = neighborsAt(word, pos).length;
    if (count > 0) options.push({ pos, count });
  }
  if (options.length === 0) return -1;
  const sorted = [...options].sort((a, b) => a.count - b.count);
  const hardness = Math.min(1, wave / 12); // 0 early, 1 late
  const index = Math.floor(rng() * sorted.length * (1 - hardness * 0.7));
  return sorted[Math.min(index, sorted.length - 1)].pos;
}

export function changedPositions(current, guess) {
  const changed = [];
  for (let i = 0; i < current.length; i++) {
    if (current[i] !== guess[i]) changed.push(i);
  }
  return changed;
}

// Returns { ok: true } or { ok: false, reason } with a player-readable reason.
export function judgeGuess(current, tidePos, rawGuess) {
  const guess = rawGuess.trim().toLowerCase();
  if (guess.length !== current.length) {
    return { ok: false, reason: `Wrong length — the word needs ${current.length} letters.` };
  }
  if (!/^[a-z]+$/.test(guess)) {
    return { ok: false, reason: 'Letters only — no spaces or symbols.' };
  }
  if (guess === current) {
    return { ok: false, reason: `Same word — change the tide letter (position ${tidePos + 1}).` };
  }
  const changed = changedPositions(current, guess);
  if (!changed.includes(tidePos)) {
    return { ok: false, reason: `The tide letter (position ${tidePos + 1}, “${current[tidePos].toUpperCase()}”) must change.` };
  }
  if (changed.length > 1) {
    const extra = changed.filter((pos) => pos !== tidePos).map((pos) => pos + 1).join(', ');
    return { ok: false, reason: `Only position ${tidePos + 1} may change — you also changed position ${extra}.` };
  }
  if (!isKnownWord(guess)) {
    return { ok: false, reason: `“${guess.toUpperCase()}” is not a known word.` };
  }
  return { ok: true, word: guess };
}

// One valid neighbor for the hint button; always exists by construction.
export function hintWord(current, tidePos, rng) {
  const options = neighborsAt(current, tidePos);
  return options[Math.floor(rng() * options.length)];
}
