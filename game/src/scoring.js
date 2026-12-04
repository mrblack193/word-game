// Scoring: base points per accepted word, a bonus for rare letters, and a
// streak bonus that grows while the player keeps landing words.

export const BASE_POINTS = 100;
export const HINT_COST = 40;
export const WRONG_GUESS_TIME_PENALTY = 3; // seconds

const LETTER_BONUS = {
  q: 60, z: 60, x: 45, j: 45, k: 25, v: 20, b: 15, f: 15, w: 15, y: 15,
  g: 10, h: 10, m: 10, p: 10, c: 5, d: 5, l: 5, u: 5,
};

export function scoreWord(previousWord, newWord, tidePos, streak) {
  const newLetter = newWord[tidePos];
  const rareBonus = LETTER_BONUS[newLetter] ?? 0;
  const streakBonus = Math.min(streak, 8) * 10;
  return {
    total: BASE_POINTS + rareBonus + streakBonus,
    rareBonus,
    streakBonus,
    newLetter,
  };
}
