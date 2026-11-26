// Andrew's Cooking App
const SPEED = Math.max(1, parseFloat(new URLSearchParams(location.search).get('speed')) || 1);
const HEADSUP = 120; // app-seconds

const ICONS = {
  meat: '<path d="M4 14c0-5 4-9 9-9 3 0 5 1 7 3l2 2-3 3c-1 2-3 3-5 3-2 0-4-1-5-2"/><path d="M8 18c-1.5 1-3 2-4 1s0-3 1.5-4.5"/><circle cx="14" cy="10" r=".8" fill="currentColor"/>',
  potatoes: '<path d="M8 6c4-3 10-2 12 4 2 6-2 12-8 12-5 0-8-4-8-8 0-3 1.5-6 4-8z"/><path d="M10 10v.01M14 13v.01M11 15v.01"/>',
  veg: '<path d="M12 21c0-6 2-9 6-12-2 0-4 .5-6 2-2-1.5-4-2-6-2 4 3 6 6 6 12z"/><path d="M12 12c0-4 1-7 4-9"/>',
  chips: '<path d="M7 3l2 18M12 2l1.2 19M17 4l-2 17"/><path d="M5 20h14"/>',
  gravy: '<path d="M7 10h10l-1 9H8L7 10z"/><path d="M9 10V8a3 3 0 0 1 6 0v2"/><path d="M16 12h3"/>',
  sauce: '<path d="M6 10h12v2a6 6 0 0 1-12 0v-2z"/><path d="M9 10V7h6v3M12 4v3"/>',
  more: '<path d="M5 12h14M12 5v14"/>',
  other: '<circle cx="12" cy="12" r="8"/><path d="M12 8v8M8 12h8"/>',
  steak: '<path d="M3 13c1-6 6-9 11-8 4 1 7 4 8 8 0 3-2 5-5 5H9c-3 0-6-2-6-5z"/><path d="M8 12c2-2 6-2 9 0"/>',
  chicken: '<path d="M14 6c3 0 5 2 5 5 0 5-4 9-9 9-3 0-5-1-6-3 4 0 6-2 6-5 0-2-1-3-3-4 2-3 4-3 7-2z"/><circle cx="15.5" cy="9" r=".8" fill="currentColor"/>',
  sausages: '<path d="M5 8c2-3 7-3 9 0s-1 8-5 8-6-5-4-8z"/><path d="M13 12c2-3 7-3 8 1s-3 7-6 6"/>',
  porkchops: '<circle cx="10" cy="12" r="6"/><path d="M15 9c3-1 6 1 6 4s-3 5-6 4"/><circle cx="9" cy="11" r="1.5"/>',
  burgers: '<path d="M5 12h14M6 9c1-3 11-3 12 0H6zM6 15h12c0 3-12 3-12 0z"/>',
  potatoes_boiled: '<path d="M8 6c4-3 10-2 12 4 2 6-2 12-8 12-5 0-8-4-8-8 0-3 1.5-6 4-8z"/><path d="M10 10v.01M14 13v.01"/>',
  potatoes_mash: '<path d="M4 14h16v2a6 6 0 0 1-16 0v-2z"/><path d="M8 14c1-4 7-4 8 0"/>',
  potatoes_new: '<ellipse cx="8" cy="13" rx="4" ry="5"/><ellipse cx="16" cy="12" rx="3.5" ry="4.5"/><path d="M7 11v.01M16 10v.01"/>',
  potatoes_roast: '<path d="M5 9l4-2 4 3-2 5-5 1zM13 8l5-1 3 4-3 6-5 0z"/>',
  cauliflower: '<path d="M8 14a3 3 0 1 1 1-5 3.5 3.5 0 1 1 6 2 3 3 0 1 1 1 5"/><path d="M10 16v4h4v-4"/>',
  peas: '<path d="M5 14c2-6 12-6 14 0-2 4-12 4-14 0z"/><circle cx="9" cy="13" r="1.4"/><circle cx="12" cy="12.5" r="1.4"/><circle cx="15" cy="13" r="1.4"/>',
  carrots: '<path d="M12 9v13M12 9c-3-5-7-5-7-5 2 2 3 5 7 5M12 9c3-5 7-5 7-5-2 2-3 5-7 5"/>',
  greenbeans: '<path d="M3 14c5-6 13-6 18 0-5 3-13 3-18 0z"/><path d="M8 11.5l1 2.5M12 11l.5 3"/>',
  broccoli: '<path d="M12 14v7M8 14a4 4 0 1 1 2-7 4 4 0 1 1 4 0 4 4 0 1 1 2 7H8z"/>',
  sprouts: '<circle cx="12" cy="13" r="6"/><path d="M12 7c2 2 3 4 3 6s-1 4-3 6c-2-2-3-4-3-6s1-4 3-6z"/>',
  sweetcorn: '<path d="M9 4c4 1 6 4 6 9s-2 8-6 9c-2-2-3-6-3-9s1-7 3-9z"/><path d="M9 8h5M8.5 12h5M9 16h5"/>',
  mangetout: '<path d="M4 13c5-5 15-5 17 2-6 3-14 2-17-2z"/><path d="M8 11l1 3M12 10v4"/>',
  cabbage: '<circle cx="12" cy="12" r="7"/><path d="M8 12c2-3 6-3 8 0-2 3-6 3-8 0z"/><path d="M12 6c1 3 1 9 0 12"/>',
  asparagus: '<path d="M8 21V8c0-3 1-5 2-6M12 21V6c0-2 .5-3.5 1.5-4.5M16 21V9c0-3 1-5 2-6"/>',
  spinach: '<path d="M12 21c0-7 5-10 8-11-4 0-6 1-8 4-2-3-4-4-8-4 3 1 8 4 8 11z"/>',
  leeks: '<path d="M8 22V10c0-5 2-8 2-8M12 22V9l2-7M10 12h3"/>',
  parsnips: '<path d="M12 3c3 4 4 8 3 12l-3 7-3-7c-1-4 0-8 3-12z"/>',
  parsnips_roast: '<path d="M7 6c2 3 2 6 1 9l-2 6M17 5c-1 4-1 8 1 14M12 4c1 5 0 10-1 16"/>',
  chips_oven: '<path d="M7 3l2 18M12 2l1.2 19M17 4l-2 17"/><path d="M5 20h14"/>',
  chips_airfryer: '<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M8 8V6h8v2M9 12v4M12 11v5M15 12v4"/>',
  yorkshire: '<rect x="3" y="10" width="18" height="10" rx="1"/><path d="M6 10c0-4 3-6 6-4 3-2 6 0 6 4"/>',
  rice: '<path d="M4 13h16v1a8 8 0 0 1-16 0v-1z"/><path d="M8 12l1-3 1 3M12 11.5l1-2.5 1 2.5M16 12l.8-2 .8 2"/>',
  pasta: '<path d="M4 9c3 2 3-2 6 0s3-2 6 0 3-2 4 0M4 13c3 2 3-2 6 0s3-2 6 0 3-2 4 0M4 17c3 2 3-2 6 0s3-2 6 0 3-2 4 0"/>',
  simmer: '<path d="M5 11h14v1a7 7 0 0 1-14 0v-1z"/><path d="M8 8c.5-1 1.5-1 2 0s1.5 1 2 0 1.5-1 2 0 1.5 1 2 0"/>'
};

function icon(name) {
  const d = ICONS[name] || ICONS.other;
  return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
}

const CATS = [
  { id: 'meat', label: 'Meat' },
  { id: 'potatoes', label: 'Potatoes' },
  { id: 'veg', label: 'Veg' },
  { id: 'chips', label: 'Chips' },
  { id: 'gravy', label: 'Gravy' },
  { id: 'sauce', label: 'Sauce' },
  { id: 'more', label: 'More' },
  { id: 'other', label: 'Add other' }
];

// cook/rest in seconds. mid: 'flip' splits the cook into two timed sides; 'turn'/'shake'/'stir' is a mid-cook reminder only.
const FOODS = [
  { id: 'steak', name: 'Steak', cat: 'meat', kind: 'steak',
    sides: { rare: 90, midrare: 120, medium: 135, well: 240 },
    defaultDoneness: 'well', rest: 180, restOn: true, mid: 'flip',
    putOn: 'Put the steak on', midLabel: 'Flip the steak', offLabel: 'Steak off — rest', readyLabel: 'Steak ready',
    donePhrase: 'the steak' },
  { id: 'chicken', name: 'Chicken', cat: 'meat', mid: 'turn', defaultOption: 'breast',
    options: [
      { id: 'breast', label: 'Breast (oven)', cook: 20 * 60 },
      { id: 'thighs', label: 'Thighs (oven)', cook: 40 * 60 },
      { id: 'drumsticks', label: 'Drumsticks (oven)', cook: 40 * 60 }
    ],
    putOn: 'Put the chicken on', midLabel: 'Turn the chicken', offLabel: 'Chicken off',
    donePhrase: 'the chicken' },
  { id: 'sausages', name: 'Sausages', cat: 'meat', mid: 'turn', defaultOption: 'thick',
    options: [
      { id: 'thin', label: 'Thin', cook: 15 * 60 },
      { id: 'thick', label: 'Thick', cook: 20 * 60 }
    ],
    putOn: 'Put the sausages on', midLabel: 'Turn the sausages', offLabel: 'Sausages off',
    donePhrase: 'the sausages' },
  { id: 'porkchops', name: 'Pork chops', cat: 'meat', cook: 14 * 60, mid: 'flip', rest: 180, restOn: true,
    putOn: 'Put the pork chops on', midLabel: 'Flip the pork chops', offLabel: 'Pork chops off — rest', readyLabel: 'Pork chops ready',
    donePhrase: 'the pork chops' },
  { id: 'burgers', name: 'Burgers', cat: 'meat', cook: 10 * 60, mid: 'flip',
    putOn: 'Put the burgers on', midLabel: 'Flip the burgers', offLabel: 'Burgers off',
    donePhrase: 'the burgers' },
  { id: 'potatoes_boiled', name: 'Potatoes (boiled)', cat: 'potatoes', defaultOption: 'medium',
    options: [
      { id: 'small', label: 'Small chunks', cook: 12 * 60 },
      { id: 'medium', label: 'Medium chunks', cook: 15 * 60 },
      { id: 'large', label: 'Large chunks', cook: 20 * 60 }
    ],
    putOn: 'Put the potatoes on', offLabel: 'Potatoes off', donePhrase: 'the potatoes' },
  { id: 'potatoes_mash', name: 'Potatoes (mash)', cat: 'potatoes', defaultOption: 'medium',
    options: [
      { id: 'small', label: 'Small chunks', cook: 12 * 60 },
      { id: 'medium', label: 'Medium chunks', cook: 15 * 60 },
      { id: 'large', label: 'Large chunks', cook: 20 * 60 }
    ],
    putOn: 'Put the potatoes on', offLabel: 'Potatoes off', donePhrase: 'the potatoes' },
  { id: 'potatoes_new', name: 'New potatoes', cat: 'potatoes', cook: 15 * 60,
    putOn: 'Put the new potatoes on', offLabel: 'New potatoes off', donePhrase: 'the new potatoes' },
  { id: 'potatoes_roast', name: 'Roast potatoes', cat: 'potatoes', mid: 'turn', defaultOption: 'old',
    options: [
      { id: 'old', label: 'Old potatoes', cook: 50 * 60 },
      { id: 'new', label: 'New potatoes', cook: 35 * 60 }
    ],
    putOn: 'Put the roast potatoes in', midLabel: 'Turn the roast potatoes', offLabel: 'Roast potatoes out',
    donePhrase: 'the roast potatoes' },
  { id: 'cauliflower', name: 'Cauliflower', cat: 'veg', defaultOption: 'florets',
    options: [
      { id: 'florets', label: 'Florets', cook: 6 * 60 },
      { id: 'whole', label: 'Whole', cook: 10 * 60 }
    ],
    putOn: 'Put the cauliflower on', offLabel: 'Cauliflower off', donePhrase: 'the cauliflower' },
  { id: 'peas', name: 'Peas', cat: 'veg', defaultOption: 'frozen',
    options: [
      { id: 'frozen', label: 'Frozen', cook: 3 * 60 },
      { id: 'fresh', label: 'Fresh', cook: 4 * 60 }
    ],
    putOn: 'Put the peas on', offLabel: 'Peas off', donePhrase: 'the peas' },
  { id: 'carrots', name: 'Carrots', cat: 'veg', defaultOption: 'sliced',
    options: [
      { id: 'sliced', label: 'Sliced', cook: 6 * 60 },
      { id: 'batons', label: 'Batons', cook: 7 * 60 },
      { id: 'baby', label: 'Whole baby', cook: 9 * 60 }
    ],
    putOn: 'Put the carrots on', offLabel: 'Carrots off', donePhrase: 'the carrots' },
  { id: 'greenbeans', name: 'Green beans', cat: 'veg', cook: 5 * 60,
    putOn: 'Put the green beans on', offLabel: 'Green beans off', donePhrase: 'the green beans' },
  { id: 'broccoli', name: 'Broccoli', cat: 'veg', defaultOption: 'florets',
    options: [
      { id: 'florets', label: 'Florets', cook: 4 * 60 },
      { id: 'tenderstem', label: 'Tenderstem', cook: 3 * 60 }
    ],
    putOn: 'Put the broccoli on', offLabel: 'Broccoli off', donePhrase: 'the broccoli' },
  { id: 'sprouts', name: 'Brussels sprouts', cat: 'veg', defaultOption: 'whole',
    options: [
      { id: 'whole', label: 'Whole', cook: 8 * 60 },
      { id: 'halved', label: 'Halved', cook: 5 * 60 }
    ],
    putOn: 'Put the Brussels sprouts on', offLabel: 'Brussels sprouts off', donePhrase: 'the Brussels sprouts' },
  { id: 'sweetcorn', name: 'Sweetcorn', cat: 'veg', defaultOption: 'frozen',
    options: [
      { id: 'frozen', label: 'Frozen kernels', cook: 4 * 60 },
      { id: 'cob', label: 'On the cob', cook: 5 * 60 }
    ],
    putOn: 'Put the sweetcorn on', offLabel: 'Sweetcorn off', donePhrase: 'the sweetcorn' },
  { id: 'mangetout', name: 'Mange tout', cat: 'veg', cook: 3 * 60,
    putOn: 'Put the mange tout on', offLabel: 'Mange tout off', donePhrase: 'the mange tout' },
  { id: 'cabbage', name: 'Cabbage', cat: 'veg', cook: 4 * 60,
    putOn: 'Put the cabbage on', offLabel: 'Cabbage off', donePhrase: 'the cabbage' },
  { id: 'asparagus', name: 'Asparagus', cat: 'veg', cook: 4 * 60,
    putOn: 'Put the asparagus on', offLabel: 'Asparagus off', donePhrase: 'the asparagus' },
  { id: 'spinach', name: 'Spinach', cat: 'veg', defaultOption: 'boil',
    options: [
      { id: 'boil', label: 'Boil', cook: 2 * 60 },
      { id: 'steam', label: 'Steam', cook: 5 * 60 }
    ],
    putOn: 'Put the spinach on', offLabel: 'Spinach off', donePhrase: 'the spinach' },
  { id: 'leeks', name: 'Leeks', cat: 'veg', cook: 6 * 60,
    putOn: 'Put the leeks on', offLabel: 'Leeks off', donePhrase: 'the leeks' },
  { id: 'parsnips', name: 'Parsnips', cat: 'veg', cook: 10 * 60,
    putOn: 'Put the parsnips on', offLabel: 'Parsnips off', donePhrase: 'the parsnips' },
  { id: 'chips_oven', name: 'Chips (oven)', cat: 'chips', mid: 'shake', defaultOption: 'thin',
    options: [
      { id: 'thin', label: 'Thin', cook: 18 * 60 },
      { id: 'thick', label: 'Thick', cook: 25 * 60 }
    ],
    putOn: 'Put the chips in', midLabel: 'Turn the chips', offLabel: 'Chips out', donePhrase: 'the chips' },
  { id: 'chips_airfryer', name: 'Chips (air fryer)', cat: 'chips', mid: 'shake', defaultOption: 'thin',
    options: [
      { id: 'thin', label: 'Thin', cook: 12 * 60 },
      { id: 'thick', label: 'Thick', cook: 15 * 60 }
    ],
    putOn: 'Put the chips in', midLabel: 'Shake the chips', offLabel: 'Chips out', donePhrase: 'the chips' },
  { id: 'gravy', name: 'Gravy', cat: 'gravy', cook: 2 * 60,
    putOn: 'Make the gravy', offLabel: 'Gravy ready', donePhrase: 'the gravy' },
  { id: 'sauce', name: 'Sauce', cat: 'sauce', cook: 10 * 60, mid: 'stir',
    putOn: 'Put the sauce on', midLabel: 'Stir the sauce', offLabel: 'Sauce ready', donePhrase: 'the sauce' },
  { id: 'simmer', name: 'Simmer', cat: 'sauce', cook: 20 * 60, mid: 'stir',
    putOn: 'Put the pan on to simmer', midLabel: 'Stir the pan', offLabel: 'Simmer done', donePhrase: 'the pan' },
  { id: 'parsnips_roast', name: 'Roast parsnips', cat: 'more', cook: 40 * 60, mid: 'turn',
    putOn: 'Put the roast parsnips in', midLabel: 'Turn the roast parsnips', offLabel: 'Roast parsnips out',
    donePhrase: 'the roast parsnips' },
  { id: 'yorkshire', name: 'Yorkshire puddings', cat: 'more', defaultOption: 'large',
    options: [
      { id: 'large', label: 'Large', cook: 25 * 60 },
      { id: 'mini', label: 'Mini', cook: 20 * 60 }
    ],
    putOn: 'Put the Yorkshires in', offLabel: 'Yorkshires out', donePhrase: 'the Yorkshire puddings' },
  { id: 'rice', name: 'Rice', cat: 'more', defaultOption: 'white',
    options: [
      { id: 'white', label: 'White', cook: 12 * 60 },
      { id: 'brown', label: 'Brown', cook: 30 * 60 }
    ],
    putOn: 'Put the rice on', offLabel: 'Rice off', donePhrase: 'the rice' },
  { id: 'pasta', name: 'Pasta', cat: 'more', defaultOption: 'dried',
    options: [
      { id: 'dried', label: 'Dried', cook: 10 * 60 },
      { id: 'fresh', label: 'Fresh', cook: 3 * 60 }
    ],
    putOn: 'Put the pasta on', offLabel: 'Pasta off', donePhrase: 'the pasta' }
];

const DONENESS = [
  { id: 'rare', label: 'Rare' },
  { id: 'midrare', label: 'Med-rare' },
  { id: 'medium', label: 'Medium' },
  { id: 'well', label: 'Well done' }
];

const $ = id => document.getElementById(id);
const foodById = id => FOODS.find(f => f.id === id);

function fmt(sec) {
  sec = Math.max(0, Math.round(sec));
  const m = Math.floor(sec / 60), s = sec % 60;
  return m + ':' + String(s).padStart(2, '0');
}
function fmtWords(sec) {
  sec = Math.max(0, Math.round(sec));
  const m = Math.floor(sec / 60), s = sec % 60;
  if (m && s) return m + ' min ' + s + ' s';
  if (m) return m + ' min';
  return s + ' s';
}

function loadTimes(id) {
  try { return JSON.parse(localStorage.getItem('aca:times:' + id) || 'null'); } catch { return null; }
}
function saveTimes(id, val) { localStorage.setItem('aca:times:' + id, JSON.stringify(val)); }

function speechOn() { return localStorage.getItem('aca:speech') !== '0'; }
function setSpeech(on) {
  localStorage.setItem('aca:speech', on ? '1' : '0');
  const a = $('speechCover'), b = $('speechRun');
  if (a) a.checked = on; if (b) b.checked = on;
}

// ---- Audio (funky finish + gentle tick) ----
let actx = null;
function unlockAudio() {
  if (!actx) { const A = window.AudioContext || window.webkitAudioContext; if (A) actx = new A(); }
  if (actx && actx.state === 'suspended') actx.resume();
}
function tone(freq, start, dur, type, gain) {
  if (!actx) return;
  const o = actx.createOscillator(), g = actx.createGain(), t = start;
  o.type = type; o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(actx.destination); o.start(t); o.stop(t + dur + 0.02);
}
function funkyBeep(pattern = 1) {
  if (!actx) return;
  const t0 = actx.currentTime + 0.05;
  // OXO-style lead-in counts (1–3), then the AGA arpeggio
  const n = ((pattern - 1) % 3) + 1;
  for (let i = 0; i < n; i++) tone(880, t0 + i * 0.14, 0.09, 'square', 0.16);
  const base = t0 + n * 0.14 + 0.08;
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
  const times = [0, 0.12, 0.24, 0.36, 0.52], lens = [0.1, 0.1, 0.1, 0.12, 0.35];
  notes.forEach((f, i) => {
    const o = actx.createOscillator(), g = actx.createGain(), t = base + times[i];
    o.type = i === 4 ? 'triangle' : 'square'; o.frequency.setValueAtTime(f, t);
    if (i === 4) o.frequency.exponentialRampToValueAtTime(f * 1.5, t + 0.3);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.25, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + lens[i]);
    o.connect(g).connect(actx.destination); o.start(t); o.stop(t + lens[i] + 0.02);
  });
}
function tickBeep() { if (!actx) return; tone(720, actx.currentTime, 0.045, 'square', 0.07); }
function softPing() { if (!actx) return; tone(660, actx.currentTime, 0.12, 'triangle', 0.14); }

function buzz(pat) { try { if (navigator.vibrate) navigator.vibrate(pat); } catch {} }

function speak(text) {
  if (!speechOn() || !window.speechSynthesis) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-GB'; u.rate = 1; u.pitch = 1;
    const voices = speechSynthesis.getVoices();
    const v = voices.find(x => /en-GB/i.test(x.lang) && /UK|GB|British|Daniel|Kate|Female|Male/i.test(x.name))
      || voices.find(x => /en-GB/i.test(x.lang)) || voices.find(x => /^en/i.test(x.lang));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  } catch {}
}

let wakeLock = null;
async function requestWake() {
  try { if ('wakeLock' in navigator && !wakeLock) { wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release', () => wakeLock = null); } } catch {}
}
function releaseWake() { if (wakeLock) { wakeLock.release().catch(() => {}); wakeLock = null; } }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && meal.running) requestWake(); });

// ---- Plate / schedule ----
let plate = []; // item instances
let uidN = 1;
let catSel = 'meat';
let steakDoneness = 'well';

function itemDuration(it) { return it.cook + (it.restOn && it.rest ? it.rest : 0); }

function makeItem(food, extra = {}) {
  const saved = loadTimes(food.id) || {};
  const it = {
    uid: 'u' + (uidN++),
    foodId: food.id,
    name: food.name,
    putOn: food.putOn, midLabel: food.midLabel, offLabel: food.offLabel,
    readyLabel: food.readyLabel || (food.name + ' ready'),
    donePhrase: food.donePhrase || food.name.toLowerCase(),
    mid: food.mid || null,
    pattern: (plate.length % 3) + 1,
    startedAt: null, midDoneAt: null, midDone: false, headsUp: false,
    cookEndedAt: null, restStartedAt: null, restEnded: false, finished: false,
    status: 'waiting'
  };
  if (food.kind === 'steak') {
    const d = extra.doneness || saved.doneness || food.defaultDoneness;
    const side = extra.side || saved.side || food.sides[d];
    it.kind = 'steak'; it.doneness = d; it.side = side; it.cook = side * 2;
    it.rest = extra.rest != null ? extra.rest : (saved.rest != null ? saved.rest : food.rest);
    it.restOn = extra.restOn != null ? extra.restOn : (saved.restOn != null ? saved.restOn : food.restOn);
    it.mid = 'flip'; it.splitSides = true;
  } else if (food.id === 'custom' || extra.custom) {
    it.kind = 'custom'; it.name = extra.name; it.putOn = 'Put the ' + extra.name + ' on';
    it.offLabel = extra.name + ' off'; it.donePhrase = 'the ' + extra.name;
    it.cook = extra.cook; it.rest = 0; it.restOn = false; it.foodId = 'custom:' + extra.name.toLowerCase();
  } else {
    it.kind = 'simple';
    let opt = null;
    if (food.options && food.options.length) {
      const optId = extra.option || saved.option || food.defaultOption || food.options[0].id;
      opt = food.options.find(o => o.id === optId) || food.options[0];
      it.option = opt.id;
      it.optionLabel = opt.label;
    }
    if (extra.cook) it.cook = extra.cook;
    else if (opt && saved.option === opt.id && saved.cook) it.cook = saved.cook;
    else if (opt) it.cook = opt.cook;
    else it.cook = saved.cook || food.cook;
    it.rest = food.rest || 0;
    it.restOn = !!(food.restOn);
    if (saved.rest != null) it.rest = saved.rest;
    if (saved.restOn != null) it.restOn = saved.restOn;
    it.splitSides = food.mid === 'flip';
    if (it.splitSides) it.side = it.cook / 2;
  }
  return it;
}

function persistItem(it) {
  if (it.kind === 'steak') saveTimes('steak', { doneness: it.doneness, side: it.side, rest: it.rest, restOn: it.restOn, cook: it.cook });
  else if (it.foodId && !String(it.foodId).startsWith('custom:')) saveTimes(it.foodId, { cook: it.cook, rest: it.rest, restOn: it.restOn, option: it.option });
  else if (String(it.foodId).startsWith('custom:')) saveTimes(it.foodId, { cook: it.cook, name: it.name });
}

function mealLength(list) { return list.reduce((m, it) => Math.max(m, itemDuration(it)), 0); }

function initialPlan(list) {
  const serve = mealLength(list);
  const ev = [];
  for (const it of list) {
    const start = serve - itemDuration(it);
    ev.push({ at: start, kind: 'start', uid: it.uid, name: it.name, label: it.putOn, prompt: it.putOn });
    if (it.mid) {
      const after = it.splitSides ? (it.side || it.cook / 2) : it.cook / 2;
      ev.push({ at: start + after, kind: 'mid', uid: it.uid, name: it.name, label: it.midLabel, prompt: it.midLabel });
    }
    ev.push({ at: start + it.cook, kind: 'off', uid: it.uid, name: it.name, label: it.offLabel, prompt: it.offLabel });
    if (it.restOn && it.rest) ev.push({ at: start + it.cook + it.rest, kind: 'ready', uid: it.uid, name: it.name, label: it.readyLabel, prompt: it.readyLabel });
  }
  ev.sort((a, b) => a.at - b.at || ({ start: 0, mid: 1, off: 2, ready: 3 }[a.kind] - { start: 0, mid: 1, off: 2, ready: 3 }[b.kind]));
  return { serve, events: ev };
}

// ---- Meal clock ----
const meal = {
  running: false, paused: false, anchor: null, pausedAccum: 0, pauseStarted: 0,
  serve: 0, eatAtWall: null, tick: null, tickSound: null, prompt: null, queue: [],
  holdNotice: 0
};

function appNow() {
  if (!meal.anchor) return 0;
  let real = Date.now() - meal.anchor - meal.pausedAccum;
  if (meal.paused) real -= (Date.now() - meal.pauseStarted);
  return (real * SPEED) / 1000;
}

function plannedStart(it) { return meal.serve - itemDuration(it); }

function shiftUnstarted(delay) {
  if (delay <= 0.15) return;
  meal.serve += delay;
}

function show(id) {
  for (const s of ['cover', 'build', 'preview', 'run', 'complete', 'manual']) {
    $(s).classList.toggle('hidden', s !== id);
  }
}

// ---- Build UI ----
function onPlate(foodId) { return plate.some(p => p.foodId === foodId); }
function catCount(catId) {
  if (catId === 'other') return plate.filter(p => String(p.foodId).startsWith('custom:')).length;
  return FOODS.filter(f => f.cat === catId && onPlate(f.id)).length;
}
function syncBuild() { renderPlate(); renderCats(); renderFoods(); }
function renderCats() {
  $('cats').innerHTML = CATS.map(c => {
    const n = catCount(c.id);
    const badge = n ? `<span class="badge">${n}</span>` : '';
    return `<button class="cat${c.id === catSel ? ' sel' : ''}" data-cat="${c.id}">${icon(c.id)}<span>${c.label}</span>${badge}</button>`;
  }).join('');
}
function renderFoods() {
  $('steakOpts').classList.toggle('hidden', catSel !== 'meat');
  $('customBox').classList.toggle('hidden', catSel !== 'other');
  if (catSel === 'other') { $('foods').innerHTML = ''; return; }
  const list = FOODS.filter(f => f.cat === catSel);
  $('foods').innerHTML = list.map(f => `<button class="food${onPlate(f.id) ? ' sel' : ''}" data-food="${f.id}" aria-pressed="${onPlate(f.id)}">${icon(f.id)}<span>${f.name}</span></button>`).join('');
  if (catSel === 'meat') renderSteakOpts();
  renderFoodOpts();
}
function renderFoodOpts() {
  const box = $('foodOpts');
  if (!box) return;
  const items = plate.filter(it => {
    const f = foodById(it.foodId);
    return f && f.cat === catSel && f.options && f.options.length;
  });
  box.innerHTML = items.map(it => {
    const f = foodById(it.foodId);
    const pills = f.options.map(o => `<button data-uid="${it.uid}" data-opt="${o.id}" class="${it.option === o.id ? 'sel' : ''}">${o.label}</button>`).join('');
    return `<section class="opt-card" data-uid="${it.uid}"><h3>${it.name}</h3><div class="pills">${pills}</div></section>`;
  }).join('');
}
function setItemOption(uid, optId) {
  const it = plate.find(p => p.uid === uid); if (!it) return;
  const f = foodById(it.foodId); if (!f || !f.options) return;
  const opt = f.options.find(o => o.id === optId); if (!opt) return;
  it.option = opt.id; it.optionLabel = opt.label; it.cook = opt.cook;
  if (it.splitSides) it.side = it.cook / 2;
  persistItem(it); syncBuild();
}
function renderSteakOpts() {
  const food = foodById('steak');
  const saved = loadTimes('steak') || {};
  steakDoneness = saved.doneness || steakDoneness || 'well';
  $('doneness').innerHTML = DONENESS.map(d => `<button data-d="${d.id}" class="${d.id === steakDoneness ? 'sel' : ''}">${d.label}</button>`).join('');
  const side = (saved.doneness === steakDoneness && saved.side) ? saved.side : food.sides[steakDoneness];
  $('sideHint').textContent = fmtWords(side) + ' each side · flip once halfway';
  $('steakRestOn').checked = saved.restOn != null ? saved.restOn : true;
  $('steakRest').value = (saved.rest != null ? Math.round(saved.rest / 60) : 3);
}
function renderPlate() {
  if (!plate.length) {
    $('plate').innerHTML = '<p class="hint empty">Tap a food to add it.</p>';
    $('toPreview').disabled = true;
    return;
  }
  $('toPreview').disabled = false;
  $('plate').innerHTML = plate.map(it => {
    const mins = (it.cook / 60);
    const show = Number.isInteger(mins) ? String(mins) : (Math.round(mins * 100) / 100);
    const bits = [];
    if (it.kind === 'steak') bits.push(fmtWords(it.side) + ' each side' + (it.restOn ? ' · rest ' + fmtWords(it.rest) : ''));
    else {
      if (it.optionLabel) bits.push(it.optionLabel);
      if (it.mid) bits.push(it.midLabel);
    }
    const extra = bits.length ? `<div class="meta">${bits.join(' · ')}</div>` : '';
    return `<div class="plate-item" data-uid="${it.uid}">
      <div><div class="nm">${it.name}</div>${extra}</div>
      <label>min<input class="mins" type="number" inputmode="decimal" min="0.25" max="300" step="1" value="${show}"></label>
      <button class="rm" aria-label="Remove">×</button>
    </div>`;
  }).join('');
}

function addFood(food, extra) {
  if (food.id !== 'custom' && plate.some(p => p.foodId === food.id)) {
    syncBuild();
    return;
  }
  const it = makeItem(food, extra);
  plate.push(it); persistItem(it); syncBuild();
}
function removeFood(foodId) {
  plate = plate.filter(p => p.foodId !== foodId);
  syncBuild();
}
function toggleFood(food) {
  if (food.kind === 'steak') {
    if (onPlate('steak')) removeFood('steak');
    else addSteak();
    return;
  }
  if (onPlate(food.id)) removeFood(food.id);
  else addFood(food);
}

function addSteak() {
  const food = foodById('steak');
  const restOn = $('steakRestOn').checked;
  const rest = Math.max(0, parseInt($('steakRest').value, 10) || 0) * 60;
  const side = food.sides[steakDoneness];
  // replace existing steak
  plate = plate.filter(p => p.foodId !== 'steak');
  addFood(food, { doneness: steakDoneness, side, rest, restOn });
}

// ---- Preview ----
function renderPreview() {
  const { serve, events } = initialPlan(plate);
  $('prevTotal').textContent = fmt(serve);
  const eatOn = $('eatAtOn').checked;
  const eatVal = $('eatAt').value;
  $('prevWhen').textContent = eatOn && eatVal ? ('Eat at ' + eatVal) : 'Starts now, when you press Start';
  $('plan').innerHTML = events.map(e => `<li data-kind="${e.kind}" data-name="${e.name}" data-at="${e.at}"><span class="at">${fmt(e.at)}</span><span>${e.label}</span></li>`).join('');
}

// ---- Run ----
function renderRunList() {
  const n = meal.anchor ? appNow() : 0;
  $('runList').innerHTML = plate.map(it => {
    let st = 'Waiting', left = '';
    if (it.finished) { st = (n < meal.serve - 0.4) ? 'Keep warm' : 'Done'; }
    else if (it.restStartedAt != null && !it.restEnded) { st = 'Resting'; left = fmt(Math.max(0, it.rest - (n - it.restStartedAt))); }
    else if (it.startedAt != null && it.cookEndedAt == null) {
      st = it.mid && !it.midDone ? (it.mid === 'flip' ? 'Cooking · flip soon' : 'Cooking') : 'Cooking';
      const end = cookEndAt(it);
      left = fmt(Math.max(0, end - n));
    } else if (it.startedAt == null) {
      const ps = plannedStart(it);
      left = fmt(Math.max(0, ps - n));
      st = 'Waiting';
    } else st = 'Done';
    const cls = it.finished ? (st === 'Keep warm' ? 'keep done' : 'done') : (it.startedAt != null ? 'on' : '');
    return `<div class="run-item ${cls}" data-uid="${it.uid}"><div><div class="nm">${it.name}</div><div class="st">${st}</div></div><div class="left">${left}</div></div>`;
  }).join('');
  const next = nextAction();
  $('runNext').textContent = next || '';
}

function cookEndAt(it) {
  if (it.splitSides && it.midDoneAt != null) return it.midDoneAt + (it.side || it.cook / 2);
  if (it.startedAt != null) return it.startedAt + it.cook;
  return plannedStart(it) + it.cook;
}

function nextAction() {
  if (!meal.anchor) {
    if (meal.eatAtWall) {
      const wait = (firstWallStart() - Date.now()) / 1000;
      if (wait > 0) return 'First item in ' + fmt(wait);
    }
    return plate.length ? plate.slice().sort((a, b) => itemDuration(b) - itemDuration(a))[0].putOn : '';
  }
  const n = appNow();
  let best = null;
  for (const it of plate) {
    if (it.startedAt == null) {
      const at = plannedStart(it);
      if (!best || at < best.at) best = { at, text: it.putOn + ' in ' + fmt(Math.max(0, at - n)) };
    } else if (it.mid && !it.midDone) {
      const at = it.startedAt + (it.splitSides ? (it.side || it.cook / 2) : it.cook / 2);
      if (!best || at < best.at) best = { at, text: it.midLabel + ' in ' + fmt(Math.max(0, at - n)) };
    } else if (it.cookEndedAt == null) {
      const at = cookEndAt(it);
      if (!best || at < best.at) best = { at, text: it.offLabel + ' in ' + fmt(Math.max(0, at - n)) };
    } else if (it.restOn && it.rest && !it.restEnded) {
      const at = (it.restStartedAt || it.cookEndedAt) + it.rest;
      if (!best || at < best.at) best = { at, text: it.readyLabel + ' in ' + fmt(Math.max(0, at - n)) };
    }
  }
  return best ? best.text : 'Almost ready';
}

function updateLcd() {
  if (!meal.running) return;
  let left;
  if (!meal.anchor) {
    if (meal.eatAtWall) left = Math.max(0, (meal.eatAtWall - Date.now()) / 1000);
    else left = meal.serve;
  } else {
    left = Math.max(0, meal.serve - appNow());
  }
  $('dinnerLcd').textContent = fmt(left);
  renderRunList();
}

function firstWallStart() {
  // eat-at wall time minus meal length in real ms
  return meal.eatAtWall - (meal.serve / SPEED) * 1000;
}

function openPrompt(p) {
  meal.prompt = p;
  $('promptKind').textContent = p.kind === 'start' ? 'On now' : p.kind === 'mid' ? 'Action' : p.kind === 'off' ? 'Off now' : 'Ready';
  $('promptText').textContent = p.text;
  $('prompt').classList.remove('hidden');
  $('prompt').classList.toggle('flash', p.kind === 'off' || p.kind === 'ready');
  unlockAudio();
  if (p.kind === 'off' || p.kind === 'ready') { funkyBeep(p.pattern || 1); buzz([150, 80, 150, 80, 300]); }
  else { softPing(); buzz([80, 40, 80]); }
  speak(p.speak || p.text);
  startTickSound();
}

function closePrompt() {
  meal.prompt = null;
  $('prompt').classList.add('hidden');
  $('prompt').classList.remove('flash');
  stopTickSound();
  if (window.speechSynthesis) try { speechSynthesis.cancel(); } catch {}
}

function startTickSound() {
  stopTickSound();
  tickBeep();
  meal.tickSound = setInterval(() => { if (!meal.paused) tickBeep(); }, 800);
}
function stopTickSound() { clearInterval(meal.tickSound); meal.tickSound = null; }

function enqueue(p) {
  if (meal.prompt && meal.prompt.key === p.key) return;
  if (meal.queue.some(q => q.key === p.key)) return;
  if (meal.prompt) meal.queue.push(p);
  else openPrompt(p);
}

function dueStart(it, n) {
  if (it.startedAt != null) return;
  const at = meal.anchor ? plannedStart(it) : 0;
  if (!meal.anchor) return at <= 0;
  return n >= at - 0.05;
}

function engine() {
  if (!meal.running || meal.paused) { updateLcd(); return; }
  updateLcd();

  // Eat-at: wait until first start wall time, then prompt first item(s)
  if (!meal.anchor) {
    if (meal.eatAtWall) {
      if (Date.now() < firstWallStart() - 20) {
        // heads-up in wall time: 2 min of app-time before first start
        const until = (firstWallStart() - Date.now()) * SPEED / 1000;
        const first = plate.slice().sort((a, b) => plannedStart(a) - plannedStart(b))[0];
        if (first && until <= HEADSUP && !first.headsUp) fireHeadsUp(first, until);
        return;
      }
    }
    const firsts = plate.filter(it => plannedStart(it) <= 0.05 && it.startedAt == null);
    for (const it of firsts) enqueue(startPrompt(it, 0));
    return;
  }

  const n = appNow();
  for (const it of plate) {
    if (it.startedAt == null) {
      const ps = plannedStart(it);
      if (!it.headsUp && n >= ps - HEADSUP && n < ps) fireHeadsUp(it, ps - n);
      if (n >= ps - 0.05) enqueue(startPrompt(it, ps));
      continue;
    }
    if (it.mid && !it.midDone && it.cookEndedAt == null) {
      const midAt = it.startedAt + (it.splitSides ? (it.side || it.cook / 2) : it.cook / 2);
      if (!it.midHeads && n >= midAt - HEADSUP && n < midAt) { it.midHeads = true; fireHeadsUpMid(it, midAt - n); }
      if (n >= midAt - 0.05) enqueue(midPrompt(it, midAt));
    }
    if (it.cookEndedAt == null && (!it.splitSides || it.midDone) && n >= cookEndAt(it) - 0.05) enqueue(offPrompt(it, cookEndAt(it)));
    if (it.restStartedAt != null && !it.restEnded && n >= it.restStartedAt + it.rest - 0.05) enqueue(readyPrompt(it, it.restStartedAt + it.rest));
  }
  if (!meal.prompt && !meal.queue.length && plate.every(it => it.finished) && n >= meal.serve - 0.05) finishMeal();
}

function startPrompt(it, due) {
  return { key: 'start-' + it.uid, kind: 'start', it, due, pattern: it.pattern,
    text: it.putOn, speak: it.putOn + '.' };
}
function midPrompt(it, due) {
  return { key: 'mid-' + it.uid, kind: 'mid', it, due, pattern: it.pattern,
    text: it.midLabel, speak: it.midLabel + '.' };
}
function offPrompt(it, due) {
  return { key: 'off-' + it.uid, kind: 'off', it, due, pattern: it.pattern,
    text: it.offLabel, speak: it.offLabel + '.' };
}
function readyPrompt(it, due) {
  return { key: 'ready-' + it.uid, kind: 'ready', it, due, pattern: it.pattern,
    text: it.readyLabel, speak: it.readyLabel + '.' };
}

function fireHeadsUp(it, inSec) {
  it.headsUp = true;
  const msg = it.putOn.replace(/^Put /i, '').replace(/^Make /i, 'Make ') + ' in ' + (inSec >= 90 ? '2 minutes' : fmtWords(inSec));
  // cleaner phrase
  const phrase = it.putOn + ' in 2 minutes.';
  showHeads(inSec >= 90 ? phrase : (it.putOn + ' in ' + fmtWords(Math.max(1, inSec)) + '.'));
}
function fireHeadsUpMid(it, inSec) {
  showHeads(it.midLabel + (inSec >= 90 ? ' in 2 minutes.' : ' in ' + fmtWords(Math.max(1, inSec)) + '.'));
}
function showHeads(text) {
  const el = $('headsUp');
  el.textContent = text; el.classList.remove('hidden');
  softPing(); buzz([40, 30, 40]); speak(text);
  clearTimeout(showHeads._t);
  showHeads._t = setTimeout(() => el.classList.add('hidden'), 8000 / Math.min(SPEED, 8));
}

function onPromptDone() {
  const p = meal.prompt; if (!p) return;
  const n = meal.anchor ? appNow() : 0;
  const it = p.it;
  if (p.kind === 'start') {
    if (!meal.anchor) {
      meal.anchor = Date.now();
      it.startedAt = 0;
    } else {
      const delay = Math.max(0, appNow() - p.due);
      it.startedAt = appNow();
      shiftUnstarted(delay);
    }
    it.status = 'cooking';
  } else if (p.kind === 'mid') {
    it.midDone = true; it.midDoneAt = meal.anchor ? appNow() : 0;
    if (it.splitSides) {
      const delay = Math.max(0, appNow() - p.due);
      shiftUnstarted(delay);
    }
  } else if (p.kind === 'off') {
    it.cookEndedAt = meal.anchor ? appNow() : 0;
    if (it.restOn && it.rest) {
      const delay = Math.max(0, appNow() - p.due);
      it.restStartedAt = it.cookEndedAt;
      shiftUnstarted(delay);
    } else {
      it.finished = true;
    }
  } else if (p.kind === 'ready') {
    it.restEnded = true; it.finished = true;
  }
  closePrompt();
  const next = meal.queue.shift();
  if (next) openPrompt(next);
  updateLcd();
  if (plate.every(x => x.finished) && (!meal.anchor || appNow() >= meal.serve - 0.2)) finishMeal();
}

function finishMeal() {
  if (!meal.running) return;
  meal.running = false;
  clearInterval(meal.tick); meal.tick = null;
  closePrompt(); stopTickSound(); releaseWake();
  funkyBeep(1); buzz([200, 100, 200, 100, 400]); speak('Dinner is ready.');
  show('complete');
}

function startMeal() {
  if (!plate.length) return;
  unlockAudio();
  const { serve } = initialPlan(plate);
  meal.running = true; meal.paused = false; meal.anchor = null; meal.pausedAccum = 0;
  meal.pauseStarted = 0; meal.serve = serve; meal.queue = []; meal.prompt = null;
  meal.eatAtWall = null;
  plate.forEach(it => {
    it.startedAt = it.midDoneAt = it.cookEndedAt = it.restStartedAt = null;
    it.midDone = it.headsUp = it.midHeads = it.restEnded = it.finished = false;
    it.status = 'waiting';
  });
  $('pause').textContent = 'Pause';
  if ($('eatAtOn').checked && $('eatAt').value) {
    const [h, m] = $('eatAt').value.split(':').map(Number);
    const d = new Date(); d.setHours(h, m, 0, 0);
    if (d.getTime() - (serve / SPEED) * 1000 < Date.now() - 1000) {
      // too soon
      const need = serve / SPEED;
      const ok = confirm('That eat-at time is too soon for this meal (' + fmtWords(serve) + '). Start now instead?');
      if (!ok) { meal.running = false; return; }
    } else {
      meal.eatAtWall = d.getTime();
    }
  }
  show('run'); requestWake();
  clearInterval(meal.tick); meal.tick = setInterval(engine, 100);
  engine();
}

function togglePause() {
  if (!meal.running) return;
  if (!meal.paused) {
    meal.paused = true; meal.pauseStarted = Date.now();
    $('pause').textContent = 'Resume';
    if (window.speechSynthesis) try { speechSynthesis.pause(); } catch {}
  } else {
    meal.pausedAccum += Date.now() - meal.pauseStarted;
    meal.paused = false; meal.pauseStarted = 0;
    $('pause').textContent = 'Pause';
    if (window.speechSynthesis) try { speechSynthesis.resume(); } catch {}
  }
}

function hold5() {
  if (!meal.running) return;
  const add = 5 * 60;
  if (!meal.anchor) {
    // Delay the whole meal: treat as eat-at 5 minutes from now and dismiss an early first prompt.
    closePrompt(); meal.queue = [];
    meal.eatAtWall = Date.now() + (add / SPEED) * 1000;
    meal.serve = initialPlan(plate).serve;
    showHeads('Held 5 minutes. The first item will wait.');
    speak('Holding for 5 minutes.');
    updateLcd();
    return;
  }
  meal.serve += add;
  // already-cooking items keep their clocks; unstarted items move later because plannedStart uses meal.serve
  showHeads('Held 5 minutes. Remaining starts have moved back.');
  speak('Holding for 5 minutes.');
  updateLcd();
}

function cancelRun() {
  meal.running = false; meal.paused = false;
  clearInterval(meal.tick); meal.tick = null;
  closePrompt(); stopTickSound(); releaseWake();
  if (window.speechSynthesis) try { speechSynthesis.cancel(); } catch {}
  renderPreview(); show('preview');
}

// ---- Manual timers ----
const man = [0, 1, 2].map(i => ({
  i, remaining: 0, running: false, countingUp: false, endAt: 0, acc: 0, last: loadMan(i)
}));
function loadMan(i) { const v = parseInt(localStorage.getItem('aca:man:' + i) || '0', 10); return v > 0 ? v : 0; }
function saveMan(i, sec) { localStorage.setItem('aca:man:' + i, String(sec)); }

function renderManual() {
  $('manTimers').innerHTML = man.map(t => {
    const last = t.last || 0;
    const mm = Math.floor((t.running ? Math.abs(displayMan(t)) : (t.remaining || last)) / 60);
    const ss = Math.abs(t.running ? displayMan(t) : (t.remaining || last)) % 60;
    // during render we fill from live values in tick; initial:
    return `<section class="man${t.countingUp ? ' done' : ''}" data-ch="${t.i}">
      <div class="who">T${t.i + 1}</div>
      <div class="lcd" id="mlcd${t.i}">${fmt(t.running ? displayMan(t) : (t.remaining || last || 0))}</div>
      <div class="set">
        <label>min<input type="number" inputmode="numeric" min="0" max="99" id="mmin${t.i}" value="${Math.floor((t.remaining || last || 0) / 60)}"></label>
        <label>sec<input type="number" inputmode="numeric" min="0" max="59" id="msec${t.i}" value="${(t.remaining || last || 0) % 60}"></label>
      </div>
      <div class="acts">
        <button class="btn" data-act="start">${t.running ? 'Stop' : 'Start'}</button>
        <button class="btn ghost" data-act="mem">Last</button>
        <button class="btn ghost" data-act="clear">Clear</button>
      </div>
    </section>`;
  }).join('');
}

function displayMan(t) {
  if (!t.running) return t.remaining;
  if (!t.countingUp) return Math.max(0, (t.endAt - Date.now()) / 1000);
  return (Date.now() - t.endAt) / 1000;
}

let manTick = null;
function ensureManTick() {
  const any = man.some(t => t.running);
  if (any && !manTick) manTick = setInterval(tickManual, 100);
  if (!any && manTick) { clearInterval(manTick); manTick = null; }
}
function tickManual() {
  for (const t of man) {
    if (!t.running) continue;
    const el = $('mlcd' + t.i); if (!el) continue;
    if (!t.countingUp) {
      const left = Math.max(0, (t.endAt - Date.now()) / 1000);
      el.textContent = fmt(left);
      if (left <= 0) {
        t.countingUp = true; t.endAt = Date.now();
        document.querySelector(`.man[data-ch="${t.i}"]`)?.classList.add('done');
        unlockAudio(); funkyBeep(t.i + 1); buzz([150, 80, 150, 80, 300]);
        speak('Timer ' + (t.i + 1) + ' is done.');
      }
    } else {
      el.textContent = fmt((Date.now() - t.endAt) / 1000);
    }
  }
  if (!man.some(t => t.running)) { clearInterval(manTick); manTick = null; }
}

function manStart(i) {
  const t = man[i];
  if (t.running) { // stop / pause at current
    const v = t.countingUp ? 0 : Math.max(0, (t.endAt - Date.now()) / 1000);
    t.running = false; t.countingUp = false; t.remaining = Math.round(v);
    renderManual(); ensureManTick(); return;
  }
  const min = Math.max(0, parseInt($('mmin' + i).value, 10) || 0);
  const sec = Math.max(0, Math.min(59, parseInt($('msec' + i).value, 10) || 0));
  const total = min * 60 + sec;
  if (total <= 0) { // count up from zero
    t.running = true; t.countingUp = true; t.endAt = Date.now(); t.remaining = 0;
  } else {
    t.remaining = total; t.last = total; saveMan(i, total);
    t.running = true; t.countingUp = false; t.endAt = Date.now() + total * 1000;
  }
  renderManual();
  // restore running state labels after rerender
  syncManInputs();
  ensureManTick(); requestWake();
}
function manClear(i) {
  const t = man[i]; t.running = false; t.countingUp = false; t.remaining = 0;
  renderManual(); ensureManTick();
}
function manMem(i) {
  const t = man[i];
  const last = loadMan(i) || t.last;
  if (!last) return;
  t.remaining = last; t.running = false; t.countingUp = false;
  renderManual();
}
function syncManInputs() { /* renderManual already sets values */ }

// ---- Screens helpers ----
function showCover() {
  show('cover'); releaseWake();
  setSpeech(speechOn());
}

// ---- Wiring ----
document.addEventListener('pointerdown', unlockAudio, { once: true });
if (window.speechSynthesis) speechSynthesis.getVoices();

$('speechCover').onchange = e => setSpeech(e.target.checked);
$('speechRun').onchange = e => setSpeech(e.target.checked);
setSpeech(speechOn());

$('cookMeal').onclick = () => { unlockAudio(); catSel = 'meat'; renderCats(); renderFoods(); renderPlate(); show('build'); };
$('openManual').onclick = () => { unlockAudio(); renderManual(); show('manual'); requestWake(); };
$('buildBack').onclick = showCover;
$('manBack').onclick = () => { man.forEach(t => { if (t.running && t.countingUp) return; }); showCover(); releaseWake(); };
$('prevBack').onclick = () => { syncBuild(); show('build'); };
$('again').onclick = () => { renderPreview(); show('preview'); };
$('home').onclick = showCover;

$('cats').onclick = e => {
  const b = e.target.closest('[data-cat]'); if (!b) return;
  catSel = b.dataset.cat; renderCats(); renderFoods();
};
$('foods').onclick = e => {
  const b = e.target.closest('[data-food]'); if (!b) return;
  const f = foodById(b.dataset.food); if (!f) return;
  toggleFood(f);
};
$('doneness').onclick = e => {
  const b = e.target.closest('[data-d]'); if (!b) return;
  steakDoneness = b.dataset.d; renderSteakOpts();
};
$('foodOpts').onclick = e => {
  const b = e.target.closest('[data-opt]'); if (!b) return;
  setItemOption(b.dataset.uid, b.dataset.opt);
};
$('addSteak').onclick = addSteak;
$('addCustom').onclick = () => {
  const name = ($('customName').value || '').trim();
  const min = Math.max(0, parseFloat($('customMin').value) || 0);
  const sec = Math.max(0, parseInt($('customSec').value, 10) || 0);
  const cook = Math.round(min * 60 + sec);
  if (!name || cook <= 0) return;
  addFood({ id: 'custom', name, mid: null }, { custom: true, name, cook });
  $('customName').value = '';
};
$('plate').oninput = e => {
  const item = e.target.closest('.plate-item'); if (!item) return;
  const it = plate.find(p => p.uid === item.dataset.uid); if (!it) return;
  if (e.target.classList.contains('mins')) {
    const v = parseFloat(e.target.value);
    if (!(v > 0)) return;
    it.cook = Math.round(v * 60);
    if (it.splitSides) { it.side = it.cook / 2; }
    persistItem(it);
  }
};
$('plate').onclick = e => {
  if (!e.target.classList.contains('rm')) return;
  const item = e.target.closest('.plate-item');
  plate = plate.filter(p => p.uid !== item.dataset.uid);
  syncBuild();
};

$('toPreview').onclick = () => { if (!plate.length) return; renderPreview(); show('preview'); };
$('startMeal').onclick = startMeal;
$('promptDone').onclick = onPromptDone;
$('pause').onclick = togglePause;
$('hold5').onclick = hold5;
$('cancelRun').onclick = cancelRun;

$('manTimers').oninput = e => {
  const box = e.target.closest('.man'); if (!box) return;
  const i = +box.dataset.ch;
  if (man[i].running) return;
  const min = Math.max(0, parseInt($('mmin' + i).value, 10) || 0);
  const sec = Math.max(0, Math.min(59, parseInt($('msec' + i).value, 10) || 0));
  const el = $('mlcd' + i); if (el) el.textContent = fmt(min * 60 + sec);
};
$('manTimers').onclick = e => {
  const box = e.target.closest('.man'); if (!box) return;
  const i = +box.dataset.ch;
  const act = e.target.closest('[data-act]')?.dataset.act;
  if (act === 'start') manStart(i);
  else if (act === 'clear') manClear(i);
  else if (act === 'mem') manMem(i);
};

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').then(r => r.update()).catch(() => {});
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!reloaded && !meal.running && !man.some(t => t.running) && navigator.serviceWorker.controller) {
      reloaded = true; location.reload();
    }
  });
}

// Test hooks
window.__ACA = {
  SPEED, FOODS,
  getPlate: () => plate.map(p => ({ uid: p.uid, id: p.foodId, name: p.name, cook: p.cook, rest: p.restOn ? p.rest : 0, mid: p.mid, side: p.side, option: p.option, optionLabel: p.optionLabel })),
  getPlan: () => initialPlan(plate),
  getMeal: () => ({
    running: meal.running, paused: meal.paused, serve: meal.serve, now: meal.anchor ? appNow() : 0,
    anchor: !!meal.anchor, prompt: meal.prompt && { kind: meal.prompt.kind, text: meal.prompt.text, due: meal.prompt.due, uid: meal.prompt.it.uid },
    items: plate.map(it => ({
      name: it.name, startedAt: it.startedAt, midDone: it.midDone, midDoneAt: it.midDoneAt,
      cookEndedAt: it.cookEndedAt, restStartedAt: it.restStartedAt, finished: it.finished,
      plannedStart: meal.running ? plannedStart(it) : null
    }))
  }),
  setPlateTimes(id, cook) { const it = plate.find(p => p.foodId === id); if (it) { it.cook = cook; if (it.splitSides) it.side = cook / 2; persistItem(it); renderPlate(); } }
};

showCover();
