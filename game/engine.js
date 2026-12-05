// Game state and scoring for One Letter Lies. Pure logic, no DOM here:
// the ui module renders whatever this state says and forwards clicks back.
import { CASES, DECOYS } from "./cases.js";
// A wrong accusation costs a life but never ends the sentence early:
// the player keeps hunting until the impostor is caught or lives run out.

export function shuffled(list, rand = Math.random) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function newGame(rand = Math.random) {
  return {
    order: shuffled(CASES.map((_, i) => i), rand),
    round: 0, score: 0, streak: 0, bestStreak: 0, lives: 3,
    phase: "start", pickedWord: null, tried: new Set(), results: [],
    message: "", solved: false,
  };
}

export function currentCase(state) {
  return CASES[state.order[state.round]];
}

export function repairTiles(state, rand = Math.random) {
  const c = currentCase(state);
  const trueLetter = c.good[c.at];
  return shuffled([trueLetter, ...(DECOYS[trueLetter] || ["x", "q", "z"])], rand);
}

// Step one: the player accuses a word of being the impostor.
export function accuseWord(state, word) {
  const c = currentCase(state);
  if (state.phase !== "accuse" || state.tried.has(word)) return state;
  if (word === c.bad) {
    state.phase = "repair";
    state.pickedWord = word;
    state.message = `Caught it: “${c.bad}” is the impostor. One letter is lying — replace it.`;
  } else {
    state.tried.add(word);
    state.lives -= 1;
    state.streak = 0;
    state.message = `“${word}” is innocent. The impostor is still hiding in the sentence.`;
    if (state.lives <= 0) finishRound(state, false);
  }
  return state;
}

// Step two: the player chooses which letter repairs the impostor word.
export function repairLetter(state, letter) {
  const c = currentCase(state);
  if (state.phase !== "repair") return state;
  if (letter === c.good[c.at]) {
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const points = 100 + (state.streak - 1) * 25;
    state.score += points;
    state.solved = true;
    state.message = `+${points} — “${c.bad}” becomes “${c.good}”. ${c.note}`;
    finishRound(state, true);
  } else {
    state.lives -= 1;
    state.streak = 0;
    state.message = `“${letter}” makes “${c.bad.slice(0, c.at)}${letter}${c.bad.slice(c.at + 1)}” — still nonsense. Try another letter.`;
    if (state.lives <= 0) finishRound(state, false);
  }
  return state;
}

function finishRound(state, solved) {
  const c = currentCase(state);
  state.results.push({ bad: c.bad, good: c.good, solved });
  state.phase = "feedback";
  if (!solved) {
    state.solved = false;
    state.message = `Out of lives. The impostor was “${c.bad}” — it should be “${c.good}”. ${c.note}`;
  }
}

export function nextRound(state) {
  state.round += 1;
  state.tried = new Set();
  state.pickedWord = null;
  state.solved = false;
  state.message = "";
  state.phase = state.round >= state.order.length || state.lives <= 0 ? "end" : "accuse";
  return state;
}

export function gradeFor(state) {
  const solved = state.results.filter((r) => r.solved).length;
  if (solved === 12) return ["Chief Proofreader", "Every impostor caught. The dictionary salutes you."];
  if (solved >= 9) return ["Sharp-Eyed Editor", "Almost nothing slips past your red pencil."];
  if (solved >= 6) return ["Keen Reader", "You catch most lies a single letter can tell."];
  if (solved >= 3) return ["Casual Skimmer", "The impostors are winning — read every word twice."];
  return ["Trusting Soul", "Every sentence fooled you. The letters send their regards."];
}
