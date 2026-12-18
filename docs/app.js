const ICONS = {
  water: `
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <path fill="#1d6f9a" d="M48 10c0 0-26 30-26 48a26 26 0 0 0 52 0C74 40 48 10 48 10z"/>
      <path fill="#d7f1fb" d="M38 58c2 8 8 13 16 14-10 2-20-5-22-16 1-4 4-3 6 2z"/>
    </svg>`,
  pain: `
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <circle cx="48" cy="48" r="30" fill="#c44536"/>
      <rect x="42" y="28" width="12" height="40" rx="4" fill="#fff7f4"/>
      <rect x="28" y="42" width="40" height="12" rx="4" fill="#fff7f4"/>
    </svg>`,
  bathroom: `
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <rect x="22" y="18" width="52" height="28" rx="8" fill="#2f6f62"/>
      <path fill="#2f6f62" d="M24 50h48v8c0 12-10 22-24 22S24 70 24 58v-8z"/>
      <rect x="42" y="78" width="12" height="8" rx="2" fill="#2f6f62"/>
    </svg>`,
  yes: `
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <circle cx="48" cy="48" r="32" fill="#2f7d4a"/>
      <path fill="none" stroke="#f4fff6" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" d="M30 50l12 12 24-26"/>
    </svg>`,
  no: `
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <circle cx="48" cy="48" r="32" fill="#b4332a"/>
      <path fill="none" stroke="#fff6f5" stroke-width="8" stroke-linecap="round" d="M34 34l28 28M62 34L34 62"/>
    </svg>`,
  tired: `
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <circle cx="48" cy="50" r="28" fill="#d8b15a"/>
      <path fill="none" stroke="#1c2a24" stroke-width="5" stroke-linecap="round" d="M34 46c3 4 8 4 11 0M51 46c3 4 8 4 11 0"/>
      <path fill="none" stroke="#1c2a24" stroke-width="5" stroke-linecap="round" d="M38 64c6 4 14 4 20 0"/>
    </svg>`,
  happy: `
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <circle cx="48" cy="50" r="28" fill="#e0b13a"/>
      <circle cx="38" cy="46" r="4" fill="#1c2a24"/>
      <circle cx="58" cy="46" r="4" fill="#1c2a24"/>
      <path fill="none" stroke="#1c2a24" stroke-width="5" stroke-linecap="round" d="M36 60c6 8 18 8 24 0"/>
    </svg>`,
  family: `
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <circle cx="34" cy="34" r="10" fill="#3d5c8a"/>
      <circle cx="62" cy="34" r="10" fill="#3d5c8a"/>
      <circle cx="48" cy="42" r="8" fill="#5b7eae"/>
      <path fill="#3d5c8a" d="M16 74c2-14 12-20 18-20s16 6 18 20H16z"/>
      <path fill="#3d5c8a" d="M44 74c2-14 12-20 18-20s16 6 18 20H44z"/>
      <path fill="#5b7eae" d="M34 76c1-10 8-14 14-14s13 4 14 14H34z"/>
    </svg>`,
};

const BOARD = [
  { id: "water", label: "Water", speak: "Water" },
  { id: "pain", label: "Pijn", speak: "Ik heb pijn" },
  { id: "bathroom", label: "Toilet", speak: "Toilet" },
  { id: "yes", label: "Ja", speak: "Ja" },
  { id: "no", label: "Nee", speak: "Nee" },
  { id: "tired", label: "Moe", speak: "Ik ben moe" },
  { id: "happy", label: "Blij", speak: "Ik ben blij" },
  { id: "family", label: "Familie", speak: "Familie" },
];

const PREFERRED_VOICE = "xander";

const WARM_VOICE_HINTS = [
  "xander",
  "ellen",
  "claire",
  "google nederlands",
  "microsoft frank",
  "microsoft colette",
];

const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");
let audioContext;
let currentUtterance;
let cachedVoice = null;

function pickWarmVoice() {
  const voices = window.speechSynthesis ? speechSynthesis.getVoices() : [];
  if (!voices.length) return cachedVoice;

  const dutch = voices.filter((voice) =>
    (voice.lang || "").toLowerCase().startsWith("nl")
  );
  const pool = dutch.length ? dutch : voices;

  const preferred = pool.find((voice) =>
    voice.name.toLowerCase().includes(PREFERRED_VOICE)
  );
  if (preferred) {
    cachedVoice = preferred;
    return preferred;
  }

  for (const hint of WARM_VOICE_HINTS) {
    const match = pool.find((voice) => voice.name.toLowerCase().includes(hint));
    if (match) {
      cachedVoice = match;
      return match;
    }
  }

  cachedVoice = pool.find((voice) => voice.localService) || pool[0];
  return cachedVoice;
}

function playTapTone() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioContext) audioContext = new AudioCtx();
    if (audioContext.state === "suspended") audioContext.resume();

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = 520;
    gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.05, audioContext.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.16);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.18);
  } catch (error) {
    // iPad Safari can block or fail Web Audio; speech should still run.
  }
}

function speak(text, tile) {
  playTapTone();

  document.querySelectorAll(".tile.is-speaking").forEach((el) => {
    el.classList.remove("is-speaking");
  });
  tile.classList.add("is-speaking");
  statusEl.textContent = text;

  if (!window.speechSynthesis) return;

  if (speechSynthesis.paused) speechSynthesis.resume();
  if (speechSynthesis.speaking || speechSynthesis.pending) {
    speechSynthesis.cancel();
  }

  const utterance = new SpeechSynthesisUtterance(text);
  currentUtterance = utterance;
  utterance.lang = "nl-NL";
  const voices = speechSynthesis.getVoices();
  const voice = pickWarmVoice();
  if (voice && voices.some((item) => item.voiceURI === voice.voiceURI)) {
    utterance.voice = voice;
  }
  utterance.rate = 0.92;
  utterance.pitch = 1;
  utterance.volume = 1;
  utterance.onend = () => tile.classList.remove("is-speaking");
  utterance.onerror = () => tile.classList.remove("is-speaking");
  speechSynthesis.speak(utterance);
}

function renderBoard() {
  boardEl.replaceChildren();

  for (const item of BOARD) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tile";
    button.dataset.id = item.id;
    button.setAttribute("aria-label", item.speak);
    button.innerHTML = `${ICONS[item.id]}<span class="label">${item.label}</span>`;
    button.addEventListener("click", () => speak(item.speak, button));
    boardEl.append(button);
  }
}

renderBoard();

if (window.speechSynthesis) {
  pickWarmVoice();
  speechSynthesis.addEventListener("voiceschanged", () => {
    pickWarmVoice();
  });
}
