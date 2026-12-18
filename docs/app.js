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

const MALE_NAMES = [
  "xander",
  "bart",
  "arnaud",
  "frank",
  "daniel",
  "thomas",
  "david",
  "mark",
  "james",
  "arthur",
  "reed",
  "guy",
];

const FEMALE_NAMES = [
  "ellen",
  "claire",
  "dena",
  "colette",
  "samantha",
  "karen",
  "moira",
  "serena",
  "fiona",
  "anna",
  "alice",
  "zira",
];

const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");
const settingsEl = document.getElementById("settings");
const deviceLine = document.getElementById("device-line");
const chosenLine = document.getElementById("chosen-line");
const voiceList = document.getElementById("voice-list");
const installHelp = document.getElementById("install-help");
const device = detectDevice();
let audioContext;
let currentUtterance;
let cachedVoice = null;

function availableVoices() {
  return window.speechSynthesis ? speechSynthesis.getVoices() : [];
}

function isAppleMobile() {
  const ua = navigator.userAgent || "";
  const platform = navigator.platform || "";
  if (/iPhone|iPad|iPod/.test(ua) || /iPhone|iPad|iPod/.test(platform)) {
    return true;
  }

  // iPadOS Safari presents itself as a Mac. Touch points, or Safari's
  // iOS-only standalone flag, separate that iPad from a real Mac.
  const macLike = platform === "MacIntel" || /Macintosh|Mac OS X/.test(ua);
  if (!macLike) return false;
  if (navigator.maxTouchPoints > 1) return true;
  return (
    typeof navigator.standalone === "boolean" &&
    window.matchMedia("(pointer: coarse)").matches
  );
}

function detectDevice() {
  const ua = navigator.userAgent || "";
  const shortSide = Math.min(window.screen.width, window.screen.height);
  const coarse = window.matchMedia("(pointer: coarse)").matches;

  if (/iPhone|iPod/.test(ua) || /iPhone|iPod/.test(navigator.platform || "")) {
    return { kind: "iphone", label: "iPhone" };
  }
  if (isAppleMobile()) {
    return { kind: "ipad", label: "iPad" };
  }

  const android = /Android/i.test(ua);
  const tabletUa = /Tablet|PlayBook|Silk|Kindle/i.test(ua);
  if (android && !/Mobile/i.test(ua)) return { kind: "tablet", label: "Android-tablet" };
  if (tabletUa) return { kind: "tablet", label: "tablet" };
  if (coarse && navigator.maxTouchPoints > 1 && shortSide >= 600) {
    return { kind: "tablet", label: "tablet" };
  }

  if (android || /Mobile|Phone/i.test(ua) || (coarse && shortSide < 600)) {
    return { kind: "phone", label: android ? "Android-telefoon" : "telefoon" };
  }

  if (/Win/i.test(navigator.platform) || /Windows/i.test(ua)) {
    return { kind: "pc", label: "Windows-pc" };
  }
  if (/Mac/i.test(navigator.platform) || /Macintosh/i.test(ua)) {
    return { kind: "pc", label: "Mac" };
  }
  return { kind: "pc", label: "computer" };
}

function voiceGender(voice) {
  const name = (voice.name || "").toLowerCase();
  if (name.includes("female") || name.includes("vrouw")) return "female";
  if (/(^|[^a-z])male([^a-z]|$)/.test(name) || name.includes("mannelijk")) {
    return "male";
  }
  if (FEMALE_NAMES.some((hint) => name.includes(hint))) return "female";
  if (MALE_NAMES.some((hint) => name.includes(hint))) return "male";
  return "unknown";
}

function voiceScore(voice) {
  const lang = (voice.lang || "").toLowerCase();
  const gender = voiceGender(voice);
  const netherlands = lang === "nl" || lang.startsWith("nl-nl");
  const belgium = lang.startsWith("nl-be");
  const dutch = lang.startsWith("nl");

  if (netherlands && gender === "male") return 600;
  if (netherlands) return 500;
  if (belgium && gender === "male") return 400;
  if (belgium) return 300;
  if (dutch && gender === "male") return 250;
  if (dutch) return 200;
  if (gender === "male" && voice.default) return 80;
  if (gender === "male") return 60;
  if (voice.default) return 20;
  return 1;
}

function pickWarmVoice() {
  const voices = availableVoices();
  if (!voices.length) return cachedVoice;

  const ranked = [...voices].sort((a, b) => voiceScore(b) - voiceScore(a));
  cachedVoice = ranked[0] || null;
  return cachedVoice;
}

function genderLabel(gender) {
  if (gender === "male") return "man";
  if (gender === "female") return "vrouw";
  return "onbekend";
}

const SOUND_WARNING =
  "Open het Bedieningspaneel en zet de stille stand uit. Zet eventueel het volume hoger.";

function addSteps(title, steps) {
  const heading = document.createElement("p");
  heading.textContent = title;
  installHelp.append(heading);

  const list = document.createElement("ol");
  for (const step of steps) {
    const item = document.createElement("li");
    item.textContent = step;
    if (step === SOUND_WARNING) item.className = "sound-warning";
    list.append(item);
  }
  installHelp.append(list);
}

function renderInstallHelp() {
  installHelp.replaceChildren();

  if (device.kind === "iphone") {
    addSteps("iPhone: Belgische of Nederlandse stem", [
      SOUND_WARNING,
      "Open Instellingen.",
      "Tik op Toegankelijkheid, daarna Gesproken materiaal, daarna Stemmen.",
      "Tik op Nederlands (België). Apple heeft daar alleen Ellen, een vrouwenstem. Download Ellen als die er staat.",
      "Voor een mannenstem: tik op Nederlands (Nederland) en download Xander, bij voorkeur Xander (Verbeterd).",
      "Sluit Safari helemaal en open deze pagina opnieuw.",
    ]);
    return;
  }

  if (device.kind === "ipad") {
    addSteps("iPad: Belgische of Nederlandse stem", [
      SOUND_WARNING,
      "Open Instellingen.",
      "Tik op Toegankelijkheid, daarna Gesproken materiaal, daarna Stemmen.",
      "Tik op Nederlands (België). Apple heeft daar alleen Ellen, een vrouwenstem. Download Ellen als die er staat.",
      "Voor een mannenstem: tik op Nederlands (Nederland) en download Xander, bij voorkeur Xander (Verbeterd).",
      "Sluit Safari helemaal en open deze pagina opnieuw.",
    ]);
    return;
  }

  if (device.kind === "tablet" || device.kind === "phone") {
    addSteps(`${device.label}: Nederlandse stem`, [
      "Open Instellingen en zoek naar Tekst-naar-spraak of Tekst naar spraak.",
      "Kies Google Tekst-naar-spraak als voorkeursengine.",
      "Open de instellingen van die engine en tik op Spraakgegevens installeren.",
      "Download Nederlands (België) als die taal er staat. Anders download je Nederlands.",
      "Een mannelijke Belgische stem is op Android niet standaard. Kies daarna in deze lijst de mannelijke Nederlandse stem als die verschijnt.",
      "Zet het mediavolume hoger, sluit de browser en open deze pagina opnieuw.",
    ]);
    return;
  }

  if (device.label === "Windows-pc") {
    addSteps("Windows: mannelijke Belgische stem Bart", [
      "Open Instellingen, daarna Tijd en taal, daarna Taal en regio.",
      "Kies Taal toevoegen en installeer Nederlands (België).",
      "De mannelijke Vlaamse stem heet Bart. Na het downloaden herstart je de browser.",
      "Staat Bart er niet bij, installeer dan Nederlands (Nederland). De mannenstem daar heet Frank.",
    ]);
    return;
  }

  addSteps("Mac: Nederlandse stem", [
    "Open Systeeminstellingen, daarna Toegankelijkheid, daarna Gesproken materiaal.",
    "Kies Systeemstem en daarna Beheer stemmen.",
    "Download Nederlands (België). Apple heeft daar alleen Ellen, een vrouwenstem.",
    "Voor een mannenstem: download Nederlands (Nederland), stem Xander.",
    "Herlaad daarna deze pagina.",
  ]);
}

function renderSettings() {
  const voices = availableVoices();
  const chosen = pickWarmVoice();
  deviceLine.textContent = `Toestel: ${device.label}. Deze lijst komt van de browser op dit toestel (${voices.length} stemmen). Hij staat niet vast in de app.`;

  if (!voices.length) {
    chosenLine.textContent =
      "De browser heeft nog geen stemmen gemeld. Sluit dit venster en open het opnieuw.";
  } else if (chosen) {
    chosenLine.textContent = `Gekozen stem: ${chosen.name} (${chosen.lang}, ${genderLabel(voiceGender(chosen))}). Volgorde: Nederlands, daarna Belgisch, daarna man. Anders de standaard mannenstem.`;
  } else {
    chosenLine.textContent = "Er is nog geen stem gekozen.";
  }

  voiceList.replaceChildren();
  const ranked = [...voices].sort((a, b) => voiceScore(b) - voiceScore(a));
  if (!ranked.length) {
    const item = document.createElement("li");
    item.textContent = "Geen stemmen gevonden.";
    voiceList.append(item);
  }

  for (const voice of ranked) {
    const item = document.createElement("li");
    const selected = chosen && voice.voiceURI === chosen.voiceURI;
    item.textContent = `${voice.name} — ${voice.lang} — ${genderLabel(voiceGender(voice))}${selected ? " — gekozen" : ""}`;
    if (selected) item.className = "chosen";
    voiceList.append(item);
  }

  renderInstallHelp();
}

let silentUnlock;

function unlockPlayback() {
  try {
    if (navigator.audioSession) navigator.audioSession.type = "playback";
  } catch (error) {
    // Older iOS versions do not expose audioSession.
  }

  if (!isAppleMobile()) return;

  try {
    if (!silentUnlock) {
      silentUnlock = new Audio(
        "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA="
      );
      silentUnlock.setAttribute("playsinline", "");
    }
    const played = silentUnlock.play();
    if (played && typeof played.catch === "function") played.catch(() => {});
  } catch (error) {
    // Speech can still run if this silent unlock is blocked.
  }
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

function speakWithVoice(text, tile, voice, allowFallback) {
  const utterance = new SpeechSynthesisUtterance(text);
  currentUtterance = utterance;
  utterance.rate = 0.92;
  utterance.pitch = 1;
  utterance.volume = 1;

  if (voice) {
    utterance.voice = voice;
    utterance.lang = voice.lang || "nl-NL";
  }

  utterance.onend = () => tile.classList.remove("is-speaking");
  utterance.onerror = () => {
    if (allowFallback) {
      speakWithVoice(text, tile, null, false);
      return;
    }
    tile.classList.remove("is-speaking");
  };

  speechSynthesis.speak(utterance);
}

function speakAppleMobile(text, tile) {
  const utterance = new SpeechSynthesisUtterance(text);
  currentUtterance = utterance;
  const preferred = pickWarmVoice();
  utterance.lang =
    preferred && (preferred.lang || "").toLowerCase().startsWith("nl")
      ? preferred.lang
      : "nl-NL";
  utterance.rate = 0.92;
  utterance.pitch = 1;
  utterance.volume = 1;
  if (tile) {
    utterance.onend = () => tile.classList.remove("is-speaking");
    utterance.onerror = () => speakWithVoice(text, tile, null, false);
  }
  speechSynthesis.speak(utterance);
  return utterance;
}

let lastTileSpeakAt = 0;

function speak(text, tile) {
  const now = Date.now();
  if (now - lastTileSpeakAt < 400) return;
  lastTileSpeakAt = now;

  unlockPlayback();

  document.querySelectorAll(".tile.is-speaking").forEach((el) => {
    el.classList.remove("is-speaking");
  });
  tile.classList.add("is-speaking");
  statusEl.textContent = text;

  if (!window.speechSynthesis) return;

  // iPad Safari can stay silent when a tap tone or a Mac voice object
  // runs first. Speak immediately, and ask only for Dutch.
  if (isAppleMobile()) {
    speakAppleMobile(text, tile);
    return;
  }

  playTapTone();

  if (speechSynthesis.paused) speechSynthesis.resume();
  if (speechSynthesis.speaking || speechSynthesis.pending) {
    speechSynthesis.cancel();
  }

  const voices = availableVoices();
  let voice = pickWarmVoice();

  if (voice && voices.length && !voices.some((item) => item.voiceURI === voice.voiceURI)) {
    voice = null;
  }

  speakWithVoice(text, tile, voice, true);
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
    const startSpeak = () => speak(item.speak, button);
    button.addEventListener("pointerup", startSpeak);
    button.addEventListener("click", startSpeak);
    boardEl.append(button);
  }
}

renderBoard();

document.getElementById("settings-open").addEventListener("click", (event) => {
  event.stopPropagation();
  renderSettings();
  settingsEl.showModal();
});

document.getElementById("page-refresh").addEventListener("click", async (event) => {
  event.preventDefault();
  event.stopPropagation();
  const button = event.currentTarget;
  button.disabled = true;
  button.textContent = "Bezig…";

  try {
    if ("caches" in window) {
      const names = await caches.keys();
      await Promise.all(names.map((name) => caches.delete(name)));
    }
    if ("serviceWorker" in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registrations.map((registration) => registration.unregister()));
    }

    const stamp = Date.now();
    const page = new URL(location.href);
    page.searchParams.set("vernieuw", String(stamp));
    page.hash = "";
    const assets = [
      page.href,
      new URL("styles.css", location.href).href,
      new URL("app.js", location.href).href,
    ];
    await Promise.all(
      assets.map((url) =>
        fetch(url, { cache: "reload", credentials: "same-origin" }).catch(() => {})
      )
    );
    location.replace(page.href);
  } catch (error) {
    location.reload();
  }
});

if (window.speechSynthesis) {
  pickWarmVoice();
  speechSynthesis.addEventListener("voiceschanged", () => {
    pickWarmVoice();
    if (settingsEl.open) renderSettings();
  });
}
