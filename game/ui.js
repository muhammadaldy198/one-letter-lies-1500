// Rendering and input for One Letter Lies. The engine owns the rules;
// this module paints the sentence, the repair tiles and the overlays,
// and turns clicks and keys into engine moves.
import {
  newGame, currentCase, repairTiles, accuseWord, repairLetter, nextRound, gradeFor,
} from "./engine.js";

const $ = (id) => document.getElementById(id);
let state = newGame();
let tiles = [];

function beep(freq, ms = 120) {
  try {
    const ctx = beep.ctx || (beep.ctx = new (window.AudioContext || window.webkitAudioContext)());
    const osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.frequency.value = freq; osc.type = "triangle";
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + ms / 1000);
    osc.connect(gain).connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + ms / 1000);
  } catch { /* sound is decoration; silence is fine */ }
}

function renderHud() {
  $("stat-case").textContent = `${Math.min(state.round + 1, 12)}/12`;
  $("stat-score").textContent = state.score;
  $("stat-streak").textContent = state.streak;
  $("stat-lives").textContent = "♥".repeat(Math.max(state.lives, 0)) + "♡".repeat(Math.max(3 - state.lives, 0));
  $("pips").innerHTML = state.order.map((_, i) => {
    const r = state.results[i];
    const cls = r ? (r.solved ? "done" : "failed") : i === state.round ? "now" : "";
    return `<div class="pip ${cls}"></div>`;
  }).join("");
}

function renderSentence() {
  const c = currentCase(state);
  const shown = state.phase === "feedback" && state.solved
    ? c.text.replace(c.bad, c.good) : c.text;
  $("sentence").innerHTML = "";
  shown.split(" ").forEach((word, i, all) => {
    const btn = document.createElement("button");
    btn.className = "word";
    btn.textContent = word;
    const bare = word.replace(/[^a-z]/gi, "").toLowerCase();
    if (state.tried.has(bare)) btn.classList.add("tried");
    if (bare === c.bad && (state.phase === "repair" || (state.phase === "feedback" && !state.solved))) btn.classList.add("caught");
    if (bare === c.good && state.phase === "feedback" && state.solved) btn.classList.add("fixed");
    btn.disabled = state.phase !== "accuse";
    btn.addEventListener("click", () => {
      const before = state.lives;
      accuseWord(state, bare);
      if (state.phase === "repair") { tiles = repairTiles(state); beep(660); }
      else if (state.lives < before) beep(180, 180);
      render();
    });
    $("sentence").append(btn, document.createTextNode(i < all.length - 1 ? " " : "."));
  });
}

function renderRepair() {
  const show = state.phase === "repair";
  $("repair").hidden = !show;
  if (!show) return;
  const c = currentCase(state);
  $("repair-word").innerHTML = [...c.bad].map((ch, i) =>
    i === c.at ? `<span class="gap">?</span>` : `<span>${ch}</span>`).join("");
  $("tiles").innerHTML = "";
  tiles.forEach((letter) => {
    const btn = document.createElement("button");
    btn.className = "tile";
    btn.textContent = letter;
    btn.addEventListener("click", () => {
      const before = state.lives;
      repairLetter(state, letter);
      beep(state.solved ? 880 : state.lives < before ? 180 : 440, state.solved ? 200 : 140);
      render();
    });
    $("tiles").append(btn);
  });
}

function renderActions() {
  const box = $("actions");
  box.innerHTML = "";
  if (state.phase !== "feedback") return;
  const btn = document.createElement("button");
  btn.className = "big-button";
  btn.textContent = state.round >= 11 || state.lives <= 0 ? "See your verdict" : "Next case →";
  btn.addEventListener("click", () => { nextRound(state); render(); });
  box.append(btn);
  btn.focus();
}

function renderOverlay() {
  const overlay = $("overlay");
  if (state.phase === "start") {
    overlay.hidden = false;
    $("overlay-kicker").textContent = "A WORD GAME OF ONE-LETTER SABOTAGE";
    $("overlay-title").textContent = "One Letter Lies";
    $("overlay-body").innerHTML =
      "Every sentence hides <b>one impostor word</b>, sabotaged by a single changed letter — " +
      "the cat drinks <b>silk</b>, the ship sails across the <b>tea</b>. " +
      "Click the impostor, then pick the one true letter that repairs it. " +
      "Twelve cases, three lives, streaks pay bonus points.";
    $("overlay-extra").innerHTML =
      `<div class="recap"><span>silk → milk</span><span>tea → sea</span><span>goat → goal</span><span>soap → soup</span></div>`;
    $("overlay-button").textContent = "Start investigating";
  } else if (state.phase === "end") {
    overlay.hidden = false;
    const [grade, blurb] = gradeFor(state);
    const solved = state.results.filter((r) => r.solved).length;
    $("overlay-kicker").textContent = "THE VERDICT";
    $("overlay-title").textContent = grade;
    $("overlay-body").innerHTML =
      `${blurb}<br><b>${solved} of 12</b> impostors repaired · score <b>${state.score}</b> · best streak <b>${state.bestStreak}</b>`;
    $("overlay-extra").innerHTML = `<div class="recap">${state.results.map((r) =>
      `<span class="${r.solved ? "" : "missed"}">${r.bad} → ${r.good}</span>`).join("")}</div>`;
    $("overlay-button").textContent = "Play again";
  } else {
    overlay.hidden = true;
  }
}

function render() {
  renderHud();
  if (state.phase !== "start" && state.phase !== "end") {
    renderSentence();
    renderRepair();
    renderActions();
    $("instruction").textContent =
      state.phase === "accuse" ? "Click the impostor word — one letter in it is lying."
      : state.phase === "repair" ? "Impostor caught. Now repair its lying letter."
      : state.solved ? "Case solved. The sentence tells the truth again."
      : "Case lost. Study the impostor, then move on.";
    $("message").textContent = state.message;
  }
  renderOverlay();
}

$("overlay-button").addEventListener("click", () => {
  if (state.phase === "end") state = newGame();
  state.phase = "accuse";
  beep(520);
  render();
});

document.addEventListener("keydown", (event) => {
  if ((event.key === "r" || event.key === "R") && state.phase === "end") {
    state = newGame();
    state.phase = "accuse";
    render();
  }
});

render();
