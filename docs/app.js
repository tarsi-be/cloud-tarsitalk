const TOPICS = [
  { id: "familie", icon: "👨‍👩‍👦‍👦", label: "Familie" },
  { id: "eten", icon: "🍽️", label: "Eten & Drinken" },
  { id: "zorg", icon: "🩺", label: "Zorg" },
  { id: "lichaam", icon: "🧍", label: "Lichaam" },
  { id: "mentaal", icon: "🧠", label: "Mentaal" },
  { id: "communicatie", icon: "💬", label: "Communicatie" },
  { id: "spullen", icon: "👓", label: "Spullen" },
];

const ITEMS = {
  water: { id: "water", label: "Water", spokenText: "Water", icon: "water" },
  pijn: { id: "pijn", label: "Pijn", spokenText: "Ik heb pijn.", icon: "pain" },
  pipi: { id: "pipi", label: "Pipi", spokenText: "Ik moet pipi doen.", icon: "pipi" },
  moe: { id: "moe", label: "Moe", spokenText: "Ik ben moe.", emoji: "😮‍💨" },
  knuffel: { id: "knuffel", label: "Knuffel", spokenText: "Ik wil een knuffel", emoji: "🫂" },
  wacht: { id: "wacht", label: "Wacht even", spokenText: "Wacht even.", icon: "wait" },
  help: {
    id: "help",
    label: "Help",
    spokenText: "Help! Ik heb nu hulp nodig.",
    emergency: true,
  },
  zeggen: { id: "zeggen", label: "Ik wil wat zeggen", spokenText: "Ik wil wat zeggen." },
  nood: {
    id: "nood",
    label: "Noodknop",
    spokenText: "Help! Ik heb nu hulp nodig.",
    emoji: "🚨",
    emergency: true,
  },
};

const BOARDS = {
  familie: [
    { id: "kristof", label: "Kristof", spokenText: "Kristof", photo: "images/familie/Kristof.jpeg" },
    { id: "ann", label: "Ann", spokenText: "Ann", photo: "images/familie/Ann.jpeg" },
    { id: "wout", label: "Wout", spokenText: "Wout", photo: "images/familie/Wout.jpeg" },
    { id: "daan", label: "Daan", spokenText: "Daan", photo: "images/familie/Daan.jpeg" },
    { id: "dieter", label: "Dieter", spokenText: "Dieter", icon: "brother" },
    { id: "mama", label: "Mama", spokenText: "Mama", icon: "mama" },
    { id: "allemaal", label: "Allemaal", spokenText: "Iedereen van de familie", icon: "family" },
  ],
  mentaal: [
    { id: "blij", label: "Blij", spokenText: "Ik ben blij.", emoji: "😊" },
    { id: "rustig", label: "Rustig", spokenText: "Ik voel mij rustig.", emoji: "😌" },
    { id: "trots", label: "Trots", spokenText: "Ik ben trots.", emoji: "🥹" },
    ITEMS.moe,
    { id: "slapen", label: "Slapen", spokenText: "Ik wil slapen.", emoji: "😴" },
    { id: "verdrietig", label: "Verdrietig", spokenText: "Ik ben verdrietig.", emoji: "😢" },
    { id: "eenzaam", label: "Eenzaam", spokenText: "Ik voel mij eenzaam.", emoji: "😔" },
    { id: "bang", label: "Bang", spokenText: "Ik ben bang of onrustig.", emoji: "😰" },
    { id: "gefrustreerd", label: "Gefrustreerd", spokenText: "Ik ben gefrustreerd.", emoji: "😠" },
    { id: "verward", label: "Verward", spokenText: "Ik ben even in de war.", emoji: "😵‍💫" },
    { id: "tedruk", label: "Te druk", spokenText: "Het is hier te druk voor mij.", emoji: "🙉" },
    { id: "verveeld", label: "Verveeld", spokenText: "Ik verveel mij.", emoji: "🥱" },
  ],
  spullen: [
    ITEMS.nood,
    { id: "bril", label: "Bril", spokenText: "Mijn bril, alsjeblieft.", emoji: "👓" },
    { id: "pyjama", label: "Pyjama", spokenText: "Mijn pyjama", emoji: "🌙" },
    { id: "kleding", label: "Kleding", spokenText: "Kleding", emoji: "👕" },
    { id: "afstand", label: "Afstandsbediening", spokenText: "De afstandsbediening, alsjeblieft.", emoji: "🎛️" },
    { id: "tv", label: "TV", spokenText: "Mag de tv aan?", emoji: "📺" },
    {
      id: "kampioenen",
      label: "FC De Kampioenen",
      spokenText: "Ik wil naar F.C. De Kampioenen kijken.",
      emoji: "⚽🏆",
    },
    { id: "ipad", label: "iPad", spokenText: "Mijn iPad, alsjeblieft.", emoji: "📱" },
    { id: "muziek", label: "Muziek", spokenText: "Ik wil graag muziek luisteren.", emoji: "🎵" },
    { id: "fiets", label: "Fiets", spokenText: "Fiets", emoji: "🚲" },
    { id: "hobby", label: "Hobby", spokenText: "Mijn hobby", emoji: "🎨" },
  ],
};

const ETEN = [
  {
    title: "",
    items: [
      { id: "geen", label: "Geen", spokenText: "Geen", icon: "noplate" },
      { id: "niet", label: "Niet", spokenText: "Niet", icon: "niet" },
      { id: "genoeg", label: "Genoeg", spokenText: "Genoeg", icon: "stop" },
      { id: "meer", label: "Meer", spokenText: "Meer", icon: "meer" },
      { id: "lekker", label: "Lekker", spokenText: "Lekker", icon: "lekker" },
      { id: "smakelijk", label: "Smakelijk", spokenText: "Smakelijk", icon: "smakelijk" },
      { id: "ander", label: "Ander", spokenText: "Ander", icon: "ander" },
    ],
  },
  {
    title: "Drinken",
    items: [
      ITEMS.water,
      { id: "thee", label: "Thee", spokenText: "Thee", icon: "tea" },
      { id: "koffie", label: "Koffie", spokenText: "Koffie", icon: "coffee" },
      { id: "pintje", label: "Pintje", spokenText: "Pintje", icon: "pint" },
    ],
  },
  {
    title: "Eten",
    items: [
      { id: "vlees", label: "Vlees", spokenText: "Vlees", icon: "meat" },
      { id: "groenten", label: "Groenten", spokenText: "Groenten", icon: "groenten" },
      { id: "fruit", label: "Fruit", spokenText: "Fruit", icon: "fruit" },
      { id: "brood", label: "Brood", spokenText: "Brood", icon: "bread" },
    ],
  },
];

const ZORG = [
  {
    title: "",
    items: [
      { id: "vraag", label: "Vraag", spokenText: "Vraag", icon: "vraag" },
      { id: "haal", label: "Haal", spokenText: "Haal", icon: "haal" },
      { id: "ikwil", label: "Ik wil", spokenText: "Ik wil", icon: "ikwil" },
      { id: "hallo", label: "Hallo", spokenText: "Hallo", icon: "hallo" },
    ],
  },
  {
    title: "",
    items: [
      { id: "dokter", label: "Dokter", spokenText: "Dokter", icon: "doctor" },
      { id: "verpleger", label: "Verpleger", spokenText: "Verpleger", icon: "nurse" },
      { id: "kine", label: "Kine", spokenText: "Kine", icon: "kine" },
      { id: "medicatie", label: "Medicatie", spokenText: "Medicatie", icon: "pill" },
      { id: "bed", label: "Bed", spokenText: "Bed", icon: "bed" },
      { id: "zetel", label: "Zetel", spokenText: "Zetel", icon: "chair" },
      { id: "kussen", label: "Kussen", spokenText: "Kussen", icon: "pillow" },
      { id: "deken", label: "Deken", spokenText: "Deken", icon: "blanket" },
      { id: "douchen", label: "Douchen", spokenText: "Douchen", icon: "shower" },
      { id: "revalidatie", label: "Revalidatie", spokenText: "Revalidatie", icon: "rehab" },
    ],
  },
];

const COMMUNICATIE = [
  {
    title: "Toestand",
    items: [
      { id: "ok", label: "OK", spokenText: "Oké", emoji: "👌" },
      { id: "goed", label: "Goed", spokenText: "Goed", emoji: "👍" },
      { id: "slecht", label: "Slecht", spokenText: "Slecht", emoji: "👎" },
      { id: "niet", label: "Niet", spokenText: "Niet", emoji: "✖️" },
      { id: "warm", label: "Warm", spokenText: "Ik heb het warm", emoji: "🌡️" },
      { id: "koud", label: "Koud", spokenText: "Ik heb het koud", emoji: "❄️" },
      { id: "goesting", label: "Goesting", spokenText: "Ik heb daar goesting in", emoji: "✨" },
      { id: "geengoesting", label: "Geen goesting", spokenText: "Ik heb geen goesting", emoji: "🙅" },
    ],
  },
  {
    title: "Vragen",
    items: [
      { id: "waarom", label: "Waarom", spokenText: "Waarom?", emoji: "❓" },
      { id: "wanneer", label: "Wanneer", spokenText: "Wanneer?", emoji: "🕒" },
      { id: "een", label: "1", spokenText: "Één", emoji: "1" },
      { id: "twee", label: "2", spokenText: "Twee", emoji: "2" },
      { id: "drie", label: "3", spokenText: "Drie", emoji: "3" },
      { id: "vier", label: "4", spokenText: "Vier", emoji: "4" },
    ],
  },
  {
    title: "Samen",
    items: [
      { id: "zalhetgaan", label: "Zal het gaan ja", spokenText: "Zal het gaan, ja!", emoji: "🤨" },
      { id: "houvan", label: "Hou van", spokenText: "Ik hou van jou", emoji: "❤️" },
      ITEMS.knuffel,
      { id: "geluk", label: "Geluk", spokenText: "Geluk", emoji: "🍀" },
      { id: "pech", label: "Pech", spokenText: "Pech", emoji: "🌧️" },
      { id: "neem", label: "Neem", spokenText: "Neem dit eens", emoji: "🫴" },
    ],
  },
  {
    title: "Richting",
    items: [
      { id: "boven", label: "Boven", spokenText: "Boven", emoji: "⬆️" },
      { id: "onder", label: "Onder", spokenText: "Onder", emoji: "⬇️" },
      { id: "links", label: "Links", spokenText: "Links", emoji: "⬅️" },
      { id: "rechts", label: "Rechts", spokenText: "Rechts", emoji: "➡️" },
    ],
  },
];

const BODY_ACTIONS = [
  ITEMS.pijn,
  { id: "jeuk", label: "Jeuk", spokenText: "Ik heb jeuk.", icon: "itch" },
  { id: "gevoel", label: "Geen gevoel", spokenText: "Ik heb hier geen gevoel.", icon: "numb" },
  ITEMS.pipi,
  { id: "kaka", label: "Grote boodschap", spokenText: "Ik moet een grote boodschap doen.", emoji: "💩" },
];

const BODY_PARTS = {
  front: [
    { id: "hoofd", label: "Hoofd", box: [28, 2, 44, 12], place: "aan mijn hoofd", feel: "aan mijn hoofd" },
      { id: "tanden", label: "Tanden en mond", box: [28, 13, 44, 9], place: "aan mijn tanden en mond", feel: "aan mijn tanden en mond" },
      { id: "keel", label: "Keel", box: [34, 21, 32, 9], place: "aan mijn keel", feel: "aan mijn keel" },
    { id: "borst", label: "Borst", box: [30, 29, 40, 12], place: "aan mijn borst", feel: "aan mijn borst" },
    { id: "buik", label: "Buik", box: [32, 41, 36, 13], place: "aan mijn buik", feel: "aan mijn buik" },
    { id: "linkerarm", label: "Linkerarm", box: [4, 30, 24, 22], place: "aan mijn linkerarm", feel: "in mijn linkerarm" },
    { id: "rechterarm", label: "Rechterarm", box: [72, 30, 24, 22], place: "aan mijn rechterarm", feel: "in mijn rechterarm" },
    { id: "linkerhand", label: "Linkerhand", box: [1, 52, 22, 12], place: "aan mijn linkerhand", feel: "in mijn linkerhand" },
    { id: "rechterhand", label: "Rechterhand", box: [77, 52, 22, 12], place: "aan mijn rechterhand", feel: "in mijn rechterhand" },
    { id: "linkerbeen", label: "Linkerbeen", box: [28, 55, 20, 28], place: "aan mijn linkerbeen", feel: "in mijn linkerbeen" },
    { id: "rechterbeen", label: "Rechterbeen", box: [52, 55, 20, 28], place: "aan mijn rechterbeen", feel: "in mijn rechterbeen" },
    { id: "linkervoet", label: "Linkervoet", box: [24, 84, 24, 12], place: "aan mijn linkervoet", feel: "in mijn linkervoet" },
    { id: "rechtervoet", label: "Rechtervoet", box: [52, 84, 24, 12], place: "aan mijn rechtervoet", feel: "in mijn rechtervoet" },
  ],
  back: [
    { id: "achterhoofd", label: "Achterhoofd", box: [28, 2, 44, 12], place: "aan mijn achterhoofd", feel: "aan mijn achterhoofd" },
    { id: "nek", label: "Nek", box: [36, 14, 28, 8], place: "aan mijn nek", feel: "aan mijn nek" },
    { id: "schouders", label: "Schouders", box: [16, 22, 68, 10], place: "aan mijn schouders", feel: "aan mijn schouders" },
    { id: "bovenrug", label: "Bovenrug", box: [28, 32, 44, 14], place: "aan mijn bovenrug", feel: "aan mijn bovenrug" },
    { id: "onderrug", label: "Onderrug", box: [30, 46, 40, 12], place: "aan mijn onderrug", feel: "aan mijn onderrug" },
    { id: "zitvlak", label: "Zitvlak", box: [30, 58, 40, 12], place: "aan mijn zitvlak", feel: "aan mijn zitvlak" },
    { id: "benen", label: "Benen", box: [28, 70, 44, 16], place: "aan mijn benen", feel: "in mijn benen" },
    { id: "voeten", label: "Voeten", box: [26, 86, 48, 11], place: "aan mijn voeten", feel: "in mijn voeten" },
  ],
};

const QUICK = [ITEMS.wacht, ITEMS.help, ITEMS.zeggen];

const ICONS = {
  water: `<svg viewBox="0 0 96 96" aria-hidden="true"><path fill="#1d6f9a" d="M48 10c0 0-26 30-26 48a26 26 0 0 0 52 0C74 40 48 10 48 10z"/><path fill="#d7f1fb" d="M38 58c2 8 8 13 16 14-10 2-20-5-22-16 1-4 4-3 6 2z"/></svg>`,
  pain: `<svg viewBox="0 0 96 96" aria-hidden="true"><path fill="#c44536" d="M52 8 28 52h18L40 88l32-48H52z"/></svg>`,
  mama: `<svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="30" r="14" fill="#8a4a62"/><path fill="#8a4a62" d="M20 84c2-20 14-30 28-30s26 10 28 30H20z"/><path fill="#c44536" d="M64 16c2-5 9-5 11 1 2-6 9-6 11-1 0 7-11 13-11 13S64 23 64 16z"/></svg>`,
  brother: `<svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="28" r="14" fill="#1f5f78"/><path fill="#1f5f78" d="M18 84c2-20 14-30 30-30s28 10 30 30H18z"/><path fill="#3d8eaa" d="M34 22c2-10 10-16 14-16s12 6 14 16c-4-4-9-6-14-6s-10 2-14 6z"/></svg>`,
  family: `<svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="34" cy="34" r="10" fill="#3d5c8a"/><circle cx="62" cy="34" r="10" fill="#3d5c8a"/><circle cx="48" cy="42" r="8" fill="#5b7eae"/><path fill="#3d5c8a" d="M16 74c2-14 12-20 18-20s16 6 18 20H16z"/><path fill="#3d5c8a" d="M44 74c2-14 12-20 18-20s16 6 18 20H44z"/><path fill="#5b7eae" d="M34 76c1-10 8-14 14-14s13 4 14 14H34z"/></svg>`,
  pipi: `<svg viewBox="0 0 96 96" aria-hidden="true"><ellipse cx="46" cy="42" rx="20" ry="12" fill="#8a5a32"/><circle cx="70" cy="34" r="11" fill="#8a5a32"/><path fill="#8a5a32" d="M62 24c0-9 8-12 13-6-4 2-7 5-8 9z"/><ellipse cx="81" cy="38" rx="7" ry="4.5" fill="#8a5a32"/><circle cx="73" cy="32" r="2" fill="#1c2a24"/><path fill="none" stroke="#8a5a32" stroke-width="6" stroke-linecap="round" d="M58 52v24M68 52v24M36 52v24"/><path fill="none" stroke="#8a5a32" stroke-width="6" stroke-linecap="round" d="M34 48c-2-10 6-16 14-12"/><path fill="none" stroke="#1d6f9a" stroke-width="4.5" stroke-linecap="round" d="M30 50c-6 8-4 16-8 24"/><ellipse cx="20" cy="80" rx="12" ry="4.5" fill="#1d6f9a"/></svg>`,
  wait: `<svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="30" fill="none" stroke="#1c2a24" stroke-width="8"/><path fill="none" stroke="#1c2a24" stroke-width="8" stroke-linecap="round" d="M48 28v22l14 8"/></svg>`,
  tea: `<svg viewBox="0 0 96 96" aria-hidden="true"><path fill="#c9843a" d="M22 34h44v28a16 16 0 0 1-16 16H38a16 16 0 0 1-16-16V34z"/><path fill="none" stroke="#1c2a24" stroke-width="6" d="M66 42h8a10 10 0 0 1 0 20h-8"/><path fill="none" stroke="#8aa094" stroke-width="4" stroke-linecap="round" d="M34 18c2 6-2 8 0 14M48 16c2 6-2 8 0 14"/></svg>`,
  coffee: `<svg viewBox="0 0 96 96" aria-hidden="true"><path fill="#6b3f2a" d="M20 32h46v30a16 16 0 0 1-16 16H36a16 16 0 0 1-16-16V32z"/><path fill="none" stroke="#1c2a24" stroke-width="6" d="M66 40h8a10 10 0 0 1 0 20h-8"/><rect x="28" y="78" width="32" height="6" rx="3" fill="#1c2a24"/></svg>`,
  niet: `<svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="32" fill="#b4332a"/><path fill="none" stroke="#fff6f5" stroke-width="8" stroke-linecap="round" d="M34 34l28 28M62 34L34 62"/></svg>`,
  meer: `<svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="32" fill="#2f6f62"/><path fill="none" stroke="#f4fff6" stroke-width="8" stroke-linecap="round" d="M48 30v36M30 48h36"/></svg>`,
  lekker: `<svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="32" fill="#e0b13a"/><circle cx="38" cy="42" r="4" fill="#1c2a24"/><circle cx="58" cy="42" r="4" fill="#1c2a24"/><path fill="none" stroke="#1c2a24" stroke-width="5" stroke-linecap="round" d="M34 56c6 10 22 10 28 0"/></svg>`,
  smakelijk: `<svg viewBox="0 0 96 96" aria-hidden="true"><path fill="none" stroke="#1c2a24" stroke-width="6" stroke-linecap="round" d="M30 18v28c0 8 6 12 10 12v22M40 18v22M50 18v22"/><path fill="#c44536" d="M62 18c10 8 12 22 8 34h-8V18z"/><path fill="none" stroke="#1c2a24" stroke-width="6" stroke-linecap="round" d="M66 52v28"/></svg>`,
  pint: `<svg viewBox="0 0 96 96" aria-hidden="true"><path fill="#d8b15a" d="M28 22h32l-4 58H32L28 22z"/><path fill="#fff6d8" d="M30 22h28l-2 12H32z"/><path fill="none" stroke="#1c2a24" stroke-width="5" d="M60 34h10a10 10 0 0 1 0 22H58"/></svg>`,
  groenten: `<svg viewBox="0 0 96 96" aria-hidden="true"><path fill="#2f7d4a" d="M48 78c-16-8-24-24-18-40 10 4 16 14 18 26 2-12 8-22 18-26 6 16-2 32-18 40z"/><path fill="#1c2a24" d="M46 22h4v18h-4z"/></svg>`,
  fruit: `<svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="54" r="26" fill="#c44536"/><path fill="#2f7d4a" d="M48 28c8-10 18-8 20-2-8 2-14 6-16 12-2-6-4-8-4-10z"/></svg>`,
  meat: `<svg viewBox="0 0 96 96" aria-hidden="true"><ellipse cx="46" cy="50" rx="28" ry="20" fill="#b85a4a"/><circle cx="68" cy="40" r="10" fill="#f0d2c4"/><path fill="none" stroke="#1c2a24" stroke-width="5" d="M70 28v-8"/></svg>`,
  noplate: `<svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="50" r="28" fill="none" stroke="#1c2a24" stroke-width="7"/><path fill="none" stroke="#b4332a" stroke-width="8" stroke-linecap="round" d="M28 70 68 30"/></svg>`,
  bread: `<svg viewBox="0 0 96 96" aria-hidden="true"><path fill="#d8b15a" d="M18 58c0-22 14-34 30-34s30 12 30 34v10H18V58z"/><path fill="#f0d7a2" d="M26 58c2-14 10-22 22-22s20 8 22 22"/></svg>`,
  ander: `<svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="32" fill="none" stroke="#1c2a24" stroke-width="7"/><circle cx="32" cy="48" r="5" fill="#1c2a24"/><circle cx="48" cy="48" r="5" fill="#1c2a24"/><circle cx="64" cy="48" r="5" fill="#1c2a24"/></svg>`,
  stop: `<svg viewBox="0 0 96 96" aria-hidden="true"><path fill="#e7c7a4" d="M30 78V40c0-6 8-6 8 0v18V28c0-6 8-6 8 0v30V24c0-6 8-6 8 0v34V32c0-6 8-6 8 0v30c0 12-8 20-20 20H42c-8 0-12-4-12-4z"/></svg>`,
  doctor: `<svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="30" r="14" fill="#3d5c8a"/><path fill="#3d5c8a" d="M22 82c2-20 12-28 26-28s24 8 26 28H22z"/><path fill="none" stroke="#1c2a24" stroke-width="5" d="M34 58c8 10 20 10 28 0"/><circle cx="62" cy="62" r="6" fill="#c44536"/></svg>`,
  nurse: `<svg viewBox="0 0 96 96" aria-hidden="true"><rect x="28" y="18" width="40" height="16" rx="4" fill="#fffdf8" stroke="#1c2a24" stroke-width="4"/><path fill="#c44536" d="M44 20h8v12h-8zM40 24h16v4H40z"/><circle cx="48" cy="48" r="12" fill="#3d5c8a"/><path fill="#3d5c8a" d="M24 84c2-16 12-22 24-22s22 6 24 22H24z"/></svg>`,
  kine: `<svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="30" cy="58" r="18" fill="none" stroke="#2f6f62" stroke-width="7"/><circle cx="30" cy="58" r="5" fill="#2f6f62"/><path fill="none" stroke="#2f6f62" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d="M30 58h28l10-22h12M58 58l8 18M42 40h16M46 40V28h-8"/><path fill="#2f6f62" d="M18 80h60v6H18z"/><path fill="none" stroke="#1c2a24" stroke-width="5" stroke-linecap="round" d="M66 36h10"/></svg>`,
  pill: `<svg viewBox="0 0 96 96" aria-hidden="true"><rect x="18" y="36" width="60" height="24" rx="12" fill="#c44536"/><rect x="48" y="36" width="30" height="24" rx="12" fill="#f0d2c4"/></svg>`,
  bed: `<svg viewBox="0 0 96 96" aria-hidden="true"><rect x="14" y="46" width="68" height="18" rx="4" fill="#3d5c8a"/><rect x="18" y="34" width="22" height="14" rx="4" fill="#d7e6d4"/><path fill="#1c2a24" d="M16 64h6v14h-6zm58 0h6v14h-6z"/></svg>`,
  chair: `<svg viewBox="0 0 96 96" aria-hidden="true"><path fill="#6b3f2a" d="M24 28h12v28h28V40h10v40H64V68H34v12H24z"/></svg>`,
  pillow: `<svg viewBox="0 0 96 96" aria-hidden="true"><rect x="16" y="30" width="64" height="36" rx="16" fill="#d7e6d4" stroke="#1c2a24" stroke-width="4"/></svg>`,
  blanket: `<svg viewBox="0 0 96 96" aria-hidden="true"><path fill="#5b7eae" d="M16 28h64v44H16z"/><path fill="none" stroke="#fffdf8" stroke-width="4" d="M16 42h64M16 56h64"/></svg>`,
  shower: `<svg viewBox="0 0 96 96" aria-hidden="true"><path fill="none" stroke="#1c2a24" stroke-width="6" d="M48 14v16"/><path fill="#3d5c8a" d="M28 30h40l-6 12H34z"/><path fill="none" stroke="#1d6f9a" stroke-width="4" stroke-linecap="round" d="M36 50v16M48 52v18M60 50v16"/></svg>`,
  rehab: `<svg viewBox="0 0 96 96" aria-hidden="true"><path fill="none" stroke="#2f6f62" stroke-width="8" stroke-linecap="round" d="M20 72h18V56h18V40h18V24"/></svg>`,
  vraag: `<svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="32" fill="#3d5c8a"/><path fill="#fffdf8" d="M40 34c0-8 6-13 14-13 9 0 15 5 15 13 0 6-3 9-8 12-4 3-5 5-5 9h-8c0-7 2-10 7-13 4-3 5-5 5-8 0-3-2-5-6-5s-6 2-6 5h-8zm8 30h10v10H48V64z"/></svg>`,
  haal: `<svg viewBox="0 0 96 96" aria-hidden="true"><path fill="#1d6f9a" d="M58 22h22v10H58z"/><path fill="#d7f1fb" d="M60 32h18v28a9 9 0 0 1-18 0V32z"/><path fill="#e7c7a4" d="M18 70V46c0-5 7-5 7 0v12V36c0-5 7-5 7 0v22V32c0-5 7-5 7 0v26V38c0-5 7-5 7 0v24c0 10-6 16-16 16H28c-6 0-10-3-10-8z"/></svg>`,
  ikwil: `<svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="36" cy="28" r="12" fill="#2f6f62"/><path fill="#2f6f62" d="M16 82c2-18 10-26 20-26s18 8 20 26H16z"/><path fill="none" stroke="#1c2a24" stroke-width="6" stroke-linecap="round" d="M58 40h22M70 28l12 12-12 12"/></svg>`,
  hallo: `<svg viewBox="0 0 96 96" aria-hidden="true"><path fill="#e7c7a4" d="M30 78V40c0-6 8-6 8 0v18V28c0-6 8-6 8 0v30V24c0-6 8-6 8 0v34V32c0-6 8-6 8 0v30c0 12-8 20-20 20H42c-8 0-12-4-12-4z"/><path fill="none" stroke="#1c2a24" stroke-width="5" stroke-linecap="round" d="M70 22c8 4 12 12 12 20"/></svg>`,
  itch: `<svg viewBox="0 0 96 96" aria-hidden="true"><path fill="#d8b15a" d="M30 70c8-28 18-46 36-54-8 16-6 28 2 40-16-4-26 2-38 14z"/><path fill="none" stroke="#1c2a24" stroke-width="4" d="M34 62c10-6 18-4 26 2"/></svg>`,
  numb: `<svg viewBox="0 0 96 96" aria-hidden="true"><path fill="none" stroke="#1c2a24" stroke-width="6" stroke-dasharray="4 6" d="M30 70c0-18 6-30 18-34 12 4 18 16 18 34"/><circle cx="48" cy="28" r="8" fill="none" stroke="#1c2a24" stroke-width="5" stroke-dasharray="3 5"/></svg>`,
};

const MALE_NAMES = ["xander", "bart", "arnaud", "frank", "daniel", "thomas", "david", "mark", "james", "arthur", "reed", "guy"];
const FEMALE_NAMES = ["ellen", "claire", "dena", "colette", "samantha", "karen", "moira", "serena", "fiona", "anna", "alice", "zira"];

const PREFS_KEY = "tarsier-board";
const VOICE_KEY = "tarsier-voice";

const boardEl = document.getElementById("board");
const topicsEl = document.getElementById("topics");
const quickbarEl = document.getElementById("quickbar");
const statusEl = document.getElementById("status");
const settingsEl = document.getElementById("settings");
const deviceLine = document.getElementById("device-line");
const voiceSelect = document.getElementById("voice-select");
const installHelp = document.getElementById("install-help");
const topicToggles = document.getElementById("topic-toggles");
const sentenceStrip = document.getElementById("sentence-strip");
const sentenceChips = document.getElementById("sentence-chips");
const sentenceBuilderToggle = document.getElementById("sentence-builder");

const device = detectDevice();
let audioContext;
let currentUtterance;
let cachedVoice = null;
let silentUnlock;
let lastSpeakAt = 0;
let activeTopic = "familie";
let bodySide = "front";
let bodySymptom = null;
let selectedPart = null;
let sentence = [];
let prefs = loadPrefs();

function loadPrefs() {
  try {
    const saved = JSON.parse(localStorage.getItem(PREFS_KEY) || "{}");
    return {
      reading: saved.reading === "none" || saved.reading === "phrase" ? saved.reading : "word",
      sentenceBuilder: Boolean(saved.sentenceBuilder),
      hiddenTopics: Array.isArray(saved.hiddenTopics) ? saved.hiddenTopics : [],
    };
  } catch (error) {
    return { reading: "word", sentenceBuilder: false, hiddenTopics: [] };
  }
}

function savePrefs() {
  localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
}

function visibleTopics() {
  const visible = TOPICS.filter((topic) => !prefs.hiddenTopics.includes(topic.id));
  return visible.length ? visible : [TOPICS[0]];
}

function availableVoices() {
  return window.speechSynthesis ? speechSynthesis.getVoices() : [];
}

function isAppleMobile() {
  const ua = navigator.userAgent || "";
  const platform = navigator.platform || "";
  if (/iPhone|iPad|iPod/.test(ua) || /iPhone|iPad|iPod/.test(platform)) return true;
  const macLike = platform === "MacIntel" || /Macintosh|Mac OS X/.test(ua);
  if (!macLike) return false;
  if (navigator.maxTouchPoints > 1) return true;
  return typeof navigator.standalone === "boolean" && window.matchMedia("(pointer: coarse)").matches;
}

function detectDevice() {
  const ua = navigator.userAgent || "";
  const shortSide = Math.min(window.screen.width, window.screen.height);
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  if (/iPhone|iPod/.test(ua) || /iPhone|iPod/.test(navigator.platform || "")) {
    return { kind: "iphone", label: "iPhone" };
  }
  if (isAppleMobile()) return { kind: "ipad", label: "iPad" };
  const android = /Android/i.test(ua);
  const tabletUa = /Tablet|PlayBook|Silk|Kindle/i.test(ua);
  if (android && !/Mobile/i.test(ua)) return { kind: "tablet", label: "Android-tablet" };
  if (tabletUa) return { kind: "tablet", label: "tablet" };
  if (coarse && navigator.maxTouchPoints > 1 && shortSide >= 600) return { kind: "tablet", label: "tablet" };
  if (android || /Mobile|Phone/i.test(ua) || (coarse && shortSide < 600)) {
    return { kind: "phone", label: android ? "Android-telefoon" : "telefoon" };
  }
  if (/Win/i.test(navigator.platform) || /Windows/i.test(ua)) return { kind: "pc", label: "Windows-pc" };
  if (/Mac/i.test(navigator.platform) || /Macintosh/i.test(ua)) return { kind: "pc", label: "Mac" };
  return { kind: "pc", label: "computer" };
}

function voiceGender(voice) {
  const name = (voice.name || "").toLowerCase();
  if (name.includes("female") || name.includes("vrouw")) return "female";
  if (/(^|[^a-z])male([^a-z]|$)/.test(name) || name.includes("mannelijk")) return "male";
  if (FEMALE_NAMES.some((hint) => name.includes(hint))) return "female";
  if (MALE_NAMES.some((hint) => name.includes(hint))) return "male";
  return "unknown";
}

function voiceScore(voice) {
  const lang = (voice.lang || "").toLowerCase();
  const gender = voiceGender(voice);
  const belgium = lang.startsWith("nl-be");
  const netherlands = lang === "nl" || lang.startsWith("nl-nl");
  const dutch = lang.startsWith("nl");
  if (belgium && gender === "male") return 600;
  if (belgium) return 500;
  if (netherlands && gender === "male") return 400;
  if (netherlands) return 300;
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

function chosenVoice() {
  const voices = availableVoices();
  const saved = localStorage.getItem(VOICE_KEY);
  if (saved) {
    const match = voices.find((voice) => voice.voiceURI === saved);
    if (match) return match;
  }
  return pickWarmVoice();
}

function preferredLang() {
  const chosen = chosenVoice();
  if (chosen && chosen.lang) return chosen.lang;
  const voices = availableVoices();
  if (voices.some((voice) => (voice.lang || "").toLowerCase().startsWith("nl-be"))) return "nl-BE";
  if (voices.some((voice) => (voice.lang || "").toLowerCase().startsWith("nl"))) return "nl-NL";
  return "nl-BE";
}

function genderLabel(gender) {
  if (gender === "male") return "man";
  if (gender === "female") return "vrouw";
  return "onbekend";
}

function addSteps(title, steps) {
  const heading = document.createElement("p");
  heading.textContent = title;
  installHelp.append(heading);
  const list = document.createElement("ol");
  for (const step of steps) {
    const item = document.createElement("li");
    item.textContent = step;
    list.append(item);
  }
  installHelp.append(list);
}

function renderInstallHelp() {
  installHelp.replaceChildren();
  if (device.kind === "iphone" || device.kind === "ipad") {
    const name = device.kind === "iphone" ? "iPhone" : "iPad";
    addSteps(`${name}: Belgische of Nederlandse stem`, [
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
      "Zet het mediavolume hoger, sluit de browser en open deze pagina opnieuw.",
    ]);
    return;
  }
  if (device.label === "Windows-pc") {
    addSteps("Windows: Belgische of Nederlandse stem", [
      "Open Instellingen, daarna Tijd en taal, daarna Taal en regio.",
      "Kies Taal toevoegen en installeer Nederlands (België).",
      "Staat de Belgische stem er niet bij, installeer dan Nederlands (Nederland).",
      "Herstart daarna de browser.",
    ]);
    return;
  }
  addSteps("Mac: Belgische of Nederlandse stem", [
    "Open Systeeminstellingen, daarna Toegankelijkheid, daarna Gesproken materiaal.",
    "Kies Systeemstem en daarna Beheer stemmen.",
    "Download Nederlands (België). Apple heeft daar Ellen.",
    "Voor een mannenstem: download Nederlands (Nederland), stem Xander.",
    "Herlaad daarna deze pagina.",
  ]);
}

function renderTopicToggles() {
  topicToggles.replaceChildren();
  for (const topic of TOPICS) {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = !prefs.hiddenTopics.includes(topic.id);
    input.addEventListener("change", () => {
      const hidden = new Set(prefs.hiddenTopics);
      if (input.checked) hidden.delete(topic.id);
      else hidden.add(topic.id);
      prefs.hiddenTopics = [...hidden];
      if (!visibleTopics().some((item) => item.id === activeTopic)) {
        activeTopic = visibleTopics()[0].id;
      }
      savePrefs();
      renderApp();
    });
    label.append(input, document.createTextNode(`${topic.icon} ${topic.label}`));
    topicToggles.append(label);
  }
}

function renderSettings() {
  const voices = availableVoices();
  const chosen = chosenVoice();
  deviceLine.textContent = `Toestel: ${device.label}. Deze lijst komt van de browser op dit toestel (${voices.length} stemmen).`;
  voiceSelect.replaceChildren();
  const ranked = [...voices].sort((a, b) => voiceScore(b) - voiceScore(a));
  if (!ranked.length) {
    const option = document.createElement("option");
    option.textContent = "Nog geen stemmen gevonden.";
    voiceSelect.append(option);
    voiceSelect.disabled = true;
  } else {
    voiceSelect.disabled = false;
    for (const voice of ranked) {
      const option = document.createElement("option");
      option.value = voice.voiceURI;
      option.textContent = `${voice.name} — ${voice.lang} — ${genderLabel(voiceGender(voice))}`;
      if (chosen && voice.voiceURI === chosen.voiceURI) option.selected = true;
      voiceSelect.append(option);
    }
  }
  renderTopicToggles();
  document.querySelectorAll('input[name="reading"]').forEach((input) => {
    input.checked = input.value === prefs.reading;
  });
  sentenceBuilderToggle.checked = prefs.sentenceBuilder;
  renderInstallHelp();
}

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
    // Speech should still run if the tap tone fails.
  }
}

function clearSpeaking() {
  document.querySelectorAll(".is-speaking").forEach((el) => el.classList.remove("is-speaking"));
}

function speakWithVoice(text, tile, voice, allowFallback) {
  const utterance = new SpeechSynthesisUtterance(text);
  currentUtterance = utterance;
  utterance.rate = 0.92;
  utterance.pitch = 1;
  utterance.volume = 1;
  utterance.lang = voice && voice.lang ? voice.lang : preferredLang();
  if (voice) utterance.voice = voice;
  utterance.onend = () => tile && tile.classList.remove("is-speaking");
  utterance.onerror = () => {
    if (allowFallback) {
      speakWithVoice(text, tile, null, false);
      return;
    }
    if (tile) tile.classList.remove("is-speaking");
  };
  speechSynthesis.speak(utterance);
}

function speakAppleMobile(text, tile) {
  const utterance = new SpeechSynthesisUtterance(text);
  currentUtterance = utterance;
  utterance.lang = preferredLang();
  utterance.rate = 0.92;
  utterance.pitch = 1;
  utterance.volume = 1;
  utterance.onend = () => tile && tile.classList.remove("is-speaking");
  utterance.onerror = () => speakWithVoice(text, tile, null, false);
  speechSynthesis.speak(utterance);
}

function speakNow(text, tile) {
  if (!window.speechSynthesis) return;
  if (isAppleMobile()) {
    const stuck = speechSynthesis.speaking || speechSynthesis.pending;
    if (stuck) {
      speechSynthesis.cancel();
      window.setTimeout(() => speakAppleMobile(text, tile), 80);
      return;
    }
    speakAppleMobile(text, tile);
    return;
  }
  playTapTone();
  if (speechSynthesis.paused) speechSynthesis.resume();
  if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
  const voices = availableVoices();
  let voice = chosenVoice();
  if (voice && voices.length && !voices.some((item) => item.voiceURI === voice.voiceURI)) voice = null;
  speakWithVoice(text, tile, voice, true);
}

function speak(text, tile) {
  const now = Date.now();
  if (now - lastSpeakAt < 400) return;
  lastSpeakAt = now;
  unlockPlayback();
  clearSpeaking();
  if (tile) tile.classList.add("is-speaking");
  statusEl.textContent = text;
  speakNow(text, tile);
}

function visibleLabel(item) {
  if (prefs.reading === "none") return "";
  if (prefs.reading === "phrase") return item.spokenText;
  return item.label;
}

function addToSentence(item) {
  sentence.push(item);
  renderSentence();
}

function speaksSeparateWords() {
  return activeTopic === "eten" || activeTopic === "zorg";
}

function composing() {
  return prefs.sentenceBuilder && !speaksSeparateWords();
}

function renderSentence() {
  sentenceStrip.hidden = !composing();
  sentenceChips.replaceChildren();
  for (const item of sentence) {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = item.label;
    sentenceChips.append(chip);
  }
}

function activateItem(item, tile, options = {}) {
  if (composing() && !options.immediate) {
    addToSentence(item);
    tile.classList.add("is-selected");
    window.setTimeout(() => tile.classList.remove("is-selected"), 240);
    return;
  }
  speak(item.spokenText, tile);
}

function bindActivate(button, handler) {
  let last = 0;
  let pointerId = null;
  let startX = 0;
  let startY = 0;
  let moved = false;

  const activate = () => {
    const now = Date.now();
    if (now - last < 450) return;
    last = now;
    handler();
    if (document.activeElement === button) button.blur();
  };

  button.addEventListener("pointerdown", (event) => {
    pointerId = event.pointerId;
    startX = event.clientX;
    startY = event.clientY;
    moved = false;
  });

  button.addEventListener("pointermove", (event) => {
    if (pointerId !== event.pointerId) return;
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    if ((dx * dx) + (dy * dy) > 144) moved = true;
  });

  button.addEventListener("pointerup", (event) => {
    if (pointerId !== event.pointerId) return;
    pointerId = null;
    if (moved) return;
    activate();
  });

  button.addEventListener("pointercancel", () => {
    pointerId = null;
    moved = true;
  });

  button.addEventListener("click", (event) => {
    event.preventDefault();
    if (moved) {
      moved = false;
      return;
    }
    activate();
  });
}

function tileVisual(item) {
  if (item.photo) {
    const img = document.createElement("img");
    img.src = item.photo;
    img.alt = "";
    img.addEventListener("error", () => {
      const avatar = document.createElement("span");
      avatar.className = "avatar";
      avatar.setAttribute("aria-hidden", "true");
      avatar.textContent = (item.label || "?").slice(0, 1);
      img.replaceWith(avatar);
    });
    return img;
  }
  if (item.emoji) {
    const emoji = document.createElement("span");
    emoji.className = "emoji";
    emoji.setAttribute("aria-hidden", "true");
    emoji.textContent = item.emoji;
    return emoji;
  }
  const holder = document.createElement("span");
  holder.innerHTML = ICONS[item.icon] || ICONS.family;
  return holder.firstElementChild;
}

function makeTile(item, options = {}) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "tile" + (item.emergency ? " emergency" : "");
  button.dataset.id = item.id;
  button.setAttribute("aria-label", item.spokenText);
  button.append(tileVisual(item));
  const label = document.createElement("span");
  label.className = "label";
  label.textContent = visibleLabel(item);
  button.append(label);
  bindActivate(button, () => {
    if (options.onActivate) options.onActivate(item, button);
    else activateItem(item, button, options);
  });
  return button;
}

function renderGrid(items, className) {
  const grid = document.createElement("div");
  grid.className = "grid" + (className ? ` ${className}` : "");
  for (const item of items) grid.append(makeTile(item));
  return grid;
}

function bodyPhrase(part) {
  if (bodySymptom === "pijn") return `Ik heb pijn ${part.place}.`;
  if (bodySymptom === "jeuk") return `Ik heb jeuk ${part.place}.`;
  if (bodySymptom === "gevoel") return `Ik heb geen gevoel ${part.feel}.`;
  return part.label;
}

function renderBody() {
  const layout = document.createElement("div");
  layout.className = "body-layout";

  const actions = document.createElement("div");
  actions.className = "grid";
  for (const item of BODY_ACTIONS) {
    const combines = item.id === "pijn" || item.id === "jeuk" || item.id === "gevoel";
    const tile = makeTile(item, {
      onActivate: (chosen, button) => {
        if (combines) {
          bodySymptom = bodySymptom === chosen.id ? null : chosen.id;
          selectedPart = null;
          renderApp();
          const fresh = boardEl.querySelector(`[data-id="${chosen.id}"]`);
          if (prefs.sentenceBuilder) addToSentence(chosen);
          else speak(chosen.spokenText, fresh || button);
          return;
        }
        bodySymptom = null;
        activateItem(chosen, button);
      },
    });
    if (bodySymptom === item.id) tile.classList.add("is-selected");
    actions.append(tile);
  }

  const mapWrap = document.createElement("div");
  const toggle = document.createElement("div");
  toggle.className = "side-toggle";
  for (const side of [
    { id: "front", label: "Voorkant" },
    { id: "back", label: "Achterkant" },
  ]) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = side.label;
    button.setAttribute("aria-pressed", bodySide === side.id ? "true" : "false");
    button.addEventListener("click", () => {
      bodySide = side.id;
      selectedPart = null;
      renderApp();
    });
    toggle.append(button);
  }

  const stage = document.createElement("div");
  stage.className = "body-stage";
  stage.innerHTML = bodySide === "front" ? frontFigure() : backFigure();
  for (const part of BODY_PARTS[bodySide]) {
    const zone = document.createElement("button");
    zone.type = "button";
    zone.className = "zone";
    zone.dataset.id = part.id;
    zone.setAttribute("aria-label", part.label);
    zone.style.left = `${part.box[0]}%`;
    zone.style.top = `${part.box[1]}%`;
    zone.style.width = `${part.box[2]}%`;
    zone.style.height = `${part.box[3]}%`;
    const text = document.createElement("span");
    text.className = "zone-label";
    text.textContent = part.label;
    zone.append(text);
    if (selectedPart === part.id) zone.classList.add("is-selected");
    bindActivate(zone, () => {
      selectedPart = part.id;
      const spoken = bodyPhrase(part);
      const payload = { id: part.id, label: part.label, spokenText: spoken };
      if (prefs.sentenceBuilder) {
        addToSentence(payload);
        renderApp();
        return;
      }
      speak(spoken, zone);
      stage.querySelectorAll(".zone").forEach((el) => el.classList.remove("is-selected"));
      zone.classList.add("is-selected");
    });
    stage.append(zone);
  }

  mapWrap.append(toggle, stage);
  layout.append(actions, mapWrap);
  return layout;
}

function frontFigure() {
  return `<svg viewBox="0 0 360 700" aria-hidden="true">
    <circle cx="180" cy="70" r="48" fill="#f0d2b4" stroke="#1c2a24" stroke-width="6"/>
    <rect x="158" y="112" width="44" height="28" rx="10" fill="#f0d2b4" stroke="#1c2a24" stroke-width="6"/>
    <rect x="108" y="140" width="144" height="170" rx="36" fill="#d7e6d4" stroke="#1c2a24" stroke-width="6"/>
    <rect x="48" y="156" width="58" height="150" rx="26" fill="#f0d2b4" stroke="#1c2a24" stroke-width="6"/>
    <rect x="254" y="156" width="58" height="150" rx="26" fill="#f0d2b4" stroke="#1c2a24" stroke-width="6"/>
    <circle cx="62" cy="328" r="28" fill="#f0d2b4" stroke="#1c2a24" stroke-width="6"/>
    <circle cx="298" cy="328" r="28" fill="#f0d2b4" stroke="#1c2a24" stroke-width="6"/>
    <rect x="118" y="300" width="54" height="230" rx="24" fill="#d7e6d4" stroke="#1c2a24" stroke-width="6"/>
    <rect x="188" y="300" width="54" height="230" rx="24" fill="#d7e6d4" stroke="#1c2a24" stroke-width="6"/>
    <ellipse cx="140" cy="560" rx="34" ry="18" fill="#f0d2b4" stroke="#1c2a24" stroke-width="6"/>
    <ellipse cx="220" cy="560" rx="34" ry="18" fill="#f0d2b4" stroke="#1c2a24" stroke-width="6"/>
  </svg>`;
}

function backFigure() {
  return `<svg viewBox="0 0 360 700" aria-hidden="true">
    <circle cx="180" cy="70" r="48" fill="#e2c2a4" stroke="#1c2a24" stroke-width="6"/>
    <rect x="158" y="112" width="44" height="28" rx="10" fill="#e2c2a4" stroke="#1c2a24" stroke-width="6"/>
    <rect x="96" y="140" width="168" height="48" rx="22" fill="#c9d7c8" stroke="#1c2a24" stroke-width="6"/>
    <rect x="108" y="180" width="144" height="150" rx="30" fill="#c9d7c8" stroke="#1c2a24" stroke-width="6"/>
    <rect x="48" y="156" width="58" height="150" rx="26" fill="#e2c2a4" stroke="#1c2a24" stroke-width="6"/>
    <rect x="254" y="156" width="58" height="150" rx="26" fill="#e2c2a4" stroke="#1c2a24" stroke-width="6"/>
    <rect x="118" y="320" width="54" height="210" rx="24" fill="#c9d7c8" stroke="#1c2a24" stroke-width="6"/>
    <rect x="188" y="320" width="54" height="210" rx="24" fill="#c9d7c8" stroke="#1c2a24" stroke-width="6"/>
    <ellipse cx="140" cy="560" rx="34" ry="18" fill="#e2c2a4" stroke="#1c2a24" stroke-width="6"/>
    <ellipse cx="220" cy="560" rx="34" ry="18" fill="#e2c2a4" stroke="#1c2a24" stroke-width="6"/>
  </svg>`;
}

const APP_VERSION = "1.8";

function versionLabel(version) {
  return `v${version}`;
}

function showVersion(version) {
  const button = document.getElementById("version-check");
  button.textContent = versionLabel(version);
  button.setAttribute("aria-label", `Versie ${version}`);
}

function withTimeout(promise, ms) {
  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(() => resolve(null), ms);
    promise.then(
      (value) => {
        window.clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        window.clearTimeout(timer);
        reject(error);
      }
    );
  });
}

async function reloadFromNetwork(path) {
  const response = await fetch(new URL(path, location.href).href, {
    cache: "reload",
    credentials: "same-origin",
  });
  if (!response.ok) throw new Error("update");
  return response;
}

async function clearStoredCopies() {
  if (!("caches" in window)) return;
  const names = await caches.keys();
  await Promise.all(names.map((name) => caches.delete(name)));
}

function registerFreshWorker() {
  if (!("serviceWorker" in navigator)) return Promise.resolve(null);
  return navigator.serviceWorker.register("sw.js", { scope: "./" }).catch(() => null);
}

function alternatePageUrl() {
  const page = new URL(location.href);
  page.search = "";
  page.hash = "";
  if (/\/index\.html$/i.test(page.pathname)) {
    page.pathname = page.pathname.replace(/index\.html$/i, "");
  } else {
    page.pathname = page.pathname.replace(/\/?$/, "/") + "index.html";
  }
  return page.href;
}

function openFreshPage() {
  location.replace(alternatePageUrl());
}

function versionFromHtml(html) {
  const match = html.match(/name="tarsier-version"\s+content="([^"]+)"/);
  return match ? match[1].trim() : "";
}

async function forceFreshPage(button) {
  if (button) {
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
  }
  sessionStorage.removeItem("tarsier-hops");
  try {
    await withTimeout(
      (async () => {
        await clearStoredCopies();
        const registration = await registerFreshWorker();
        if (registration) await registration.update();
        await Promise.all([
          reloadFromNetwork("index.html"),
          reloadFromNetwork("version.txt"),
          reloadFromNetwork("styles.css"),
          reloadFromNetwork("app.js"),
          reloadFromNetwork("sw.js"),
        ]);
      })(),
      2000
    );
  } catch (error) {
    // Still reopen the page so Safari asks the network again.
  }
  openFreshPage();
}

async function updateIfNewer() {
  registerFreshWorker();
  try {
    const response = await withTimeout(reloadFromNetwork("version.txt"), 2000);
    if (!response) return;
    const remote = (await response.text()).trim();
    if (!remote || remote === APP_VERSION) {
      sessionStorage.removeItem("tarsier-hops");
      return;
    }
    const hops = Number(sessionStorage.getItem("tarsier-hops") || "0");
    if (hops >= 2) return;
    sessionStorage.setItem("tarsier-hops", String(hops + 1));
    openFreshPage();
  } catch (error) {
    // The current page stays usable if the version check cannot reach the server.
  }
}

function renderTopics() {
  const gear = document.getElementById("settings-open");
  const topics = visibleTopics();
  const middle = Math.floor(topics.length / 2);
  topicsEl.replaceChildren();
  topics.forEach((topic, index) => {
    if (index === middle) {
      topicsEl.append(gear);
    }
    const button = document.createElement("button");
    button.type = "button";
    button.className = "topic";
    button.dataset.id = topic.id;
    button.setAttribute("aria-label", topic.label);
    button.setAttribute("aria-current", topic.id === activeTopic ? "true" : "false");
    button.innerHTML = `<span class="topic-icon" aria-hidden="true">${topic.icon}</span>`;
    bindActivate(button, () => {
      if (topic.id !== activeTopic && (!prefs.sentenceBuilder || topic.id === "eten" || topic.id === "zorg")) sentence = [];
      activeTopic = topic.id;
      bodySymptom = null;
      selectedPart = null;
      renderApp();
    });
    topicsEl.append(button);
  });
  if (!topicsEl.contains(gear)) topicsEl.append(gear);
}

function renderQuickbar() {
  quickbarEl.replaceChildren();
  for (const item of QUICK) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "quick" + (item.emergency ? " emergency" : "");
    button.textContent = item.label;
    button.setAttribute("aria-label", item.spokenText);
    bindActivate(button, () => speak(item.spokenText, button));
    quickbarEl.append(button);
  }
}

function renderBoard() {
  boardEl.replaceChildren();
  if (activeTopic === "lichaam") {
    boardEl.append(renderBody());
    return;
  }
  if (activeTopic === "eten" || activeTopic === "zorg" || activeTopic === "communicatie") {
    const groups = activeTopic === "eten" ? ETEN : activeTopic === "zorg" ? ZORG : COMMUNICATIE;
    for (const group of groups) {
      const section = document.createElement("section");
      section.className = "group";
      if (group.title) {
        const heading = document.createElement("h2");
        heading.textContent = group.title;
        section.append(heading);
      }
      section.append(renderGrid(group.items));
      boardEl.append(section);
    }
    return;
  }
  const items = BOARDS[activeTopic] || BOARDS.familie;
  boardEl.append(renderGrid(items, activeTopic === "mentaal" ? "emotions" : ""));
}

function renderApp() {
  document.body.classList.toggle("reading-none", prefs.reading === "none");
  if (!visibleTopics().some((topic) => topic.id === activeTopic)) {
    activeTopic = visibleTopics()[0].id;
  }
  renderTopics();
  renderSentence();
  renderBoard();
  renderQuickbar();
}

renderApp();

document.getElementById("settings-open").addEventListener("click", (event) => {
  event.stopPropagation();
  renderSettings();
  settingsEl.showModal();
});

document.querySelectorAll('input[name="reading"]').forEach((input) => {
  input.addEventListener("change", () => {
    if (!input.checked) return;
    prefs.reading = input.value;
    savePrefs();
    renderApp();
  });
});

sentenceBuilderToggle.addEventListener("change", () => {
  prefs.sentenceBuilder = sentenceBuilderToggle.checked;
  if (!prefs.sentenceBuilder) sentence = [];
  savePrefs();
  renderApp();
});

document.getElementById("speak-sentence").addEventListener("click", () => {
  if (!sentence.length) return;
  speak(sentence.map((item) => item.spokenText).join(" "), document.getElementById("speak-sentence"));
});

document.getElementById("clear-sentence").addEventListener("click", () => {
  sentence = [];
  renderSentence();
});

showVersion(APP_VERSION);
updateIfNewer();

document.getElementById("version-check").addEventListener("click", (event) => {
  event.preventDefault();
  event.stopPropagation();
  forceFreshPage(event.currentTarget);
});

voiceSelect.addEventListener("change", () => {
  if (!voiceSelect.value) return;
  localStorage.setItem(VOICE_KEY, voiceSelect.value);
});

document.addEventListener(
  "pointerdown",
  () => {
    unlockPlayback();
  },
  { once: true }
);

function onVoicesChanged() {
  pickWarmVoice();
  if (settingsEl.open) renderSettings();
}

if (window.speechSynthesis) {
  pickWarmVoice();
  speechSynthesis.addEventListener("voiceschanged", onVoicesChanged);
  speechSynthesis.onvoiceschanged = onVoicesChanged;
}
