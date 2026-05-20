const STORAGE_KEY = 'stunden-zv31-2-pwa-v3';
const STORAGE_BACKUP_KEY = `${STORAGE_KEY}-backup`;
const LEGACY_KEYS = ['stunden-zv31-2-pwa-v2', 'stunden-zv31-2-pwa-v1', 'bka_v3'];

const DEFAULT_STATE = {
  accounts: { da1: 10.25, da2: 2.65, url: 31, meh: 10, ft: 38 },
  settings: { urlaubTotal: 27, appTitle: 'Stunden · ZV31-2', calendarReferenceImage: '' },
  history: [],
  days: {},
  da1months: [],
  annualCredits: []
};

const MONTHS_DE = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];

const HOLIDAYS_2026 = {
  '2026-01-01':'Neujahr',
  '2026-04-03':'Karfreitag',
  '2026-04-05':'Ostersonntag',
  '2026-04-06':'Ostermontag',
  '2026-05-01':'Tag der Arbeit',
  '2026-05-14':'Christi Himmelfahrt',
  '2026-05-24':'Pfingstsonntag',
  '2026-05-25':'Pfingstmontag',
  '2026-06-04':'Fronleichnam',
  '2026-10-03':'Tag der Deutschen Einheit',
  '2026-10-31':'Reformationstag',
  '2026-11-01':'Allerheiligen',
  '2026-12-25':'1. Weihnachtstag',
  '2026-12-26':'2. Weihnachtstag'
};

const BASE_PLAN = {
  '2026-01-03':{t:'spaet'},'2026-01-04':{t:'fn'},'2026-01-07':{t:'spaet'},'2026-01-08':{t:'fn'},'2026-01-11':{t:'spaet'},'2026-01-12':{t:'fn'},'2026-01-15':{t:'spaet'},'2026-01-16':{t:'fn'},'2026-01-19':{t:'spaet'},'2026-01-20':{t:'fn'},'2026-01-23':{t:'spaet'},'2026-01-24':{t:'fn'},'2026-01-27':{t:'spaet'},'2026-01-28':{t:'fn'},'2026-01-31':{t:'spaet'},
  '2026-02-01':{t:'fn'},'2026-02-04':{t:'spaet'},'2026-02-05':{t:'fn'},'2026-02-08':{t:'spaet'},'2026-02-09':{t:'fn'},'2026-02-12':{t:'spaet'},'2026-02-13':{t:'fn'},'2026-02-16':{t:'spaet'},'2026-02-17':{t:'fn'},'2026-02-20':{t:'spaet'},'2026-02-21':{t:'fn'},'2026-02-24':{t:'spaet'},'2026-02-25':{t:'fn'},'2026-02-28':{t:'spaet'},
  '2026-03-01':{t:'fn'},'2026-03-04':{t:'spaet'},'2026-03-05':{t:'fn'},'2026-03-08':{t:'spaet'},'2026-03-09':{t:'fn'},'2026-03-12':{t:'spaet'},'2026-03-13':{t:'fn'},'2026-03-16':{t:'spaet'},'2026-03-17':{t:'fn'},'2026-03-20':{t:'spaet'},'2026-03-21':{t:'fn'},'2026-03-24':{t:'spaet'},'2026-03-25':{t:'fn'},'2026-03-28':{t:'spaet'},'2026-03-29':{t:'fn'},
  '2026-04-01':{t:'spaet'},'2026-04-02':{t:'fn'},'2026-04-05':{t:'feiertag',n:'Ostersonntag · Spät +8h'},'2026-04-06':{t:'feiertag',n:'Ostermontag · F/N +10h'},'2026-04-09':{t:'spaet',n:'Spätschicht'},'2026-04-10':{t:'fn',n:'Früh + Nacht'},'2026-04-13':{t:'spaet'},'2026-04-14':{t:'fn'},'2026-04-17':{t:'spaet'},'2026-04-18':{t:'fn'},'2026-04-21':{t:'spaet'},'2026-04-22':{t:'fn'},'2026-04-25':{t:'spaet'},'2026-04-26':{t:'fn'},'2026-04-29':{t:'spaet'},'2026-04-30':{t:'fn'},
  '2026-05-03':{t:'spaet'},'2026-05-04':{t:'fn'},'2026-05-07':{t:'spaet'},'2026-05-08':{t:'fn'},'2026-05-11':{t:'spaet'},'2026-05-12':{t:'fn'},'2026-05-15':{t:'spaet'},'2026-05-16':{t:'fn'},'2026-05-19':{t:'spaet'},'2026-05-20':{t:'fn'},'2026-05-23':{t:'spaet'},'2026-05-24':{t:'feiertag',n:'Pfingstsonntag · F/N +10h'},'2026-05-27':{t:'spaet'},'2026-05-28':{t:'fn'},'2026-05-31':{t:'spaet'},
  '2026-06-01':{t:'fn'},'2026-06-04':{t:'feiertag',n:'Fronleichnam · Spät +8h'},'2026-06-05':{t:'fn'},'2026-06-08':{t:'spaet'},'2026-06-09':{t:'fn'},'2026-06-12':{t:'spaet'},'2026-06-13':{t:'fn'},'2026-06-16':{t:'spaet'},'2026-06-17':{t:'fn'},'2026-06-20':{t:'spaet'},'2026-06-21':{t:'fn'},'2026-06-24':{t:'spaet'},'2026-06-25':{t:'fn'},'2026-06-28':{t:'spaet'},'2026-06-29':{t:'fn'},
  '2026-07-02':{t:'spaet'},'2026-07-03':{t:'fn'},'2026-07-06':{t:'spaet'},'2026-07-07':{t:'fn'},'2026-07-10':{t:'spaet'},'2026-07-11':{t:'fn'},'2026-07-14':{t:'spaet'},'2026-07-15':{t:'fn'},'2026-07-18':{t:'spaet'},'2026-07-19':{t:'fn'},'2026-07-22':{t:'spaet'},'2026-07-23':{t:'fn'},'2026-07-26':{t:'spaet'},'2026-07-27':{t:'fn'},'2026-07-30':{t:'spaet'},'2026-07-31':{t:'fn'},
  '2026-08-03':{t:'spaet'},'2026-08-04':{t:'fn'},'2026-08-07':{t:'spaet'},'2026-08-08':{t:'fn'},'2026-08-11':{t:'spaet'},'2026-08-12':{t:'fn'},'2026-08-15':{t:'spaet'},'2026-08-16':{t:'fn'},'2026-08-19':{t:'spaet'},'2026-08-20':{t:'fn'},'2026-08-23':{t:'spaet'},'2026-08-24':{t:'fn'},'2026-08-27':{t:'spaet'},'2026-08-28':{t:'fn'},'2026-08-31':{t:'spaet'},
  '2026-09-01':{t:'fn'},'2026-09-04':{t:'spaet'},'2026-09-05':{t:'fn'},'2026-09-08':{t:'spaet'},'2026-09-09':{t:'fn'},'2026-09-12':{t:'spaet'},'2026-09-13':{t:'fn'},'2026-09-16':{t:'spaet'},'2026-09-17':{t:'fn'},'2026-09-20':{t:'spaet'},'2026-09-21':{t:'fn'},'2026-09-24':{t:'spaet'},'2026-09-25':{t:'fn'},'2026-09-28':{t:'spaet'},'2026-09-29':{t:'fn'},
  '2026-10-02':{t:'spaet'},'2026-10-03':{t:'feiertag',n:'Tag d. Einheit · F/N +10h'},'2026-10-06':{t:'spaet'},'2026-10-07':{t:'fn'},'2026-10-10':{t:'spaet'},'2026-10-11':{t:'fn'},'2026-10-14':{t:'spaet'},'2026-10-15':{t:'fn'},'2026-10-18':{t:'spaet'},'2026-10-19':{t:'fn'},'2026-10-22':{t:'spaet'},'2026-10-23':{t:'fn'},'2026-10-26':{t:'spaet'},'2026-10-27':{t:'fn'},'2026-10-30':{t:'spaet'},'2026-10-31':{t:'feiertag',n:'Reformationstag · F/N +10h'},
  '2026-11-03':{t:'spaet'},'2026-11-04':{t:'fn'},'2026-11-07':{t:'spaet'},'2026-11-08':{t:'fn'},'2026-11-11':{t:'spaet'},'2026-11-12':{t:'fn'},'2026-11-15':{t:'spaet'},'2026-11-16':{t:'fn'},'2026-11-19':{t:'spaet'},'2026-11-20':{t:'fn'},'2026-11-23':{t:'spaet'},'2026-11-24':{t:'fn'},'2026-11-27':{t:'spaet'},'2026-11-28':{t:'fn'},
  '2026-12-01':{t:'spaet'},'2026-12-02':{t:'fn'},'2026-12-05':{t:'spaet'},'2026-12-06':{t:'fn'},'2026-12-09':{t:'spaet'},'2026-12-10':{t:'fn'},'2026-12-13':{t:'spaet'},'2026-12-14':{t:'fn'},'2026-12-17':{t:'spaet'},'2026-12-18':{t:'fn'},'2026-12-21':{t:'spaet'},'2026-12-22':{t:'fn'},'2026-12-25':{t:'feiertag',n:'1. Weihnachtstag · Spät +8h'},'2026-12-26':{t:'feiertag',n:'2. Weihnachtstag · F/N +10h'},'2026-12-29':{t:'spaet'},'2026-12-30':{t:'fn'}
};

const SHIFT_CYCLE_START = new Date('2026-04-01T12:00:00');
const SHIFT_CYCLE_END_YEAR = 2100;

function getGeneratedCycleEntry(key) {
  const date = new Date(`${key}T12:00:00`);
  if (Number.isNaN(date.getTime())) return null;
  const year = date.getFullYear();
  if (year < 2026 || year > SHIFT_CYCLE_END_YEAR || date < SHIFT_CYCLE_START) return null;
  const diffDays = Math.floor((date - SHIFT_CYCLE_START) / 86400000);
  const cycleIndex = ((diffDays % 4) + 4) % 4;
  if (cycleIndex === 0) return { t: 'spaet', n: 'Automatischer Turnus: Spät' };
  if (cycleIndex === 1) return { t: 'fn', n: 'Automatischer Turnus: Früh + Nacht bis 06:00 Uhr am Folgetag' };
  return { t: 'frei', n: 'Automatischer Turnus: Frei' };
}

const DAY_TYPES = {
  spaet: { label: 'Spät', className: 't-spaet', short: 'S' },
  frueh: { label: 'Früh', className: 't-frueh', short: 'F' },
  nacht: { label: 'Nacht', className: 't-nacht', short: 'N' },
  fn: { label: 'Früh+Nacht', className: 't-fn', short: 'F/N' },
  frei: { label: 'Frei', className: 't-frei', short: '' },
  urlaub: { label: 'Urlaub', className: 't-urlaub', short: 'Url' },
  krank: { label: 'Krank', className: 't-krank', short: 'Kr' },
  lehrgang: { label: 'Lehrgang', className: 't-lehrgang', short: 'Lhr' },
  beton: { label: 'Beton-Abbau', className: 't-beton', short: 'Btn' },
  wunsch: { label: 'Wunsch', className: 't-wunsch', short: '?' },
  feiertag: { label: 'Feiertag', className: 't-feiertag', short: '🎉' }
};

const ACCOUNT_LABELS = {
  da1: 'DA1',
  da2: 'DA2',
  meh: 'MEH',
  ft: 'FT',
  url: 'URL'
};

const CALENDAR_MODAL_BUTTONS = [
  { kind: 'type',  value: 'beton',       label: 'Beton DA1',          className: 't-beton'   },
  { kind: 'beton', value: 'beton_spaet', label: 'Beton Spät (8h)',    className: 't-beton',  betonMode: 'spaet', konto: 'da1', sign: '-', amount: 8    },
  { kind: 'beton', value: 'beton_fn',    label: 'Beton Früh+N (16h)', className: 't-beton',  betonMode: 'fn',   konto: 'da1', sign: '-', amount: 16   },
  { kind: 'type',  value: 'urlaub',      label: 'Urlaub',             className: 't-urlaub'  },
  { kind: 'type',  value: 'krank',       label: 'Krank',              className: 't-krank'   },
  { kind: 'type',  value: 'frei',        label: 'Frei',               className: 't-frei'    },
  { kind: 'type',  value: 'lehrgang',    label: 'Lehrgang',           className: 't-lehrgang'},
  { kind: 'ruest', value: 'ruest_spaet', label: 'Rüstzeit Spät (8h)',  className: 't-ruest',  konto: 'da2', sign: '-', amount: 8  },
  { kind: 'ruest', value: 'ruest_fn',    label: 'Rüstzeit F+N (16h)', className: 't-ruest',  konto: 'da2', sign: '-', amount: 16 },
  { kind: 'ruest', value: 'ruest_frueh', label: 'Rüstzeit Früh (6h)', className: 't-ruest',  konto: 'da2', sign: '-', amount: 6  },
  { kind: 'ruest', value: 'ruest_nacht', label: 'Rüstzeit Nacht (10h)',className: 't-ruest',  konto: 'da2', sign: '-', amount: 10 }
];

const ACCOUNT_VISUAL_COLORS = {
  da1: 'rgba(146,64,14,.58)',
  da2: 'rgba(8,145,178,.58)',
  meh: 'rgba(245,158,11,.58)',
  ft: 'rgba(168,85,247,.58)',
  url: 'rgba(22,163,74,.52)'
};
const WORKDAY_VISUAL_BASE = '#60a5fa';

const SHIFT_BONUS_MINUTES = 10;
const TURN_BONUS_MINUTES = 30;
const SHIFT_BONUS_HOURS = SHIFT_BONUS_MINUTES / 60;
const DOUBLE_SHIFT_BONUS_HOURS = (SHIFT_BONUS_MINUTES * 2) / 60;
const TURN_BONUS_HOURS = TURN_BONUS_MINUTES / 60;
const AUTO_SHIFT_CREDIT_HOURS = 0.17;
const AUTO_DOUBLE_SHIFT_CREDIT_HOURS = Number((AUTO_SHIFT_CREDIT_HOURS * 2).toFixed(2));
const AUTO_TURN_CREDIT_HOURS = 0.51;
const WORK_SHIFT_TYPES = new Set(['spaet', 'frueh', 'nacht', 'fn', 'turn']);

function isWorkShiftType(type) {
  return WORK_SHIFT_TYPES.has(type);
}

const BOOKING_PRESETS = {
  spaet: { target: 'da2', sign: '+', amount: SHIFT_BONUS_HOURS },
  frueh: { target: 'da2', sign: '+', amount: SHIFT_BONUS_HOURS },
  nacht: { target: 'da2', sign: '+', amount: SHIFT_BONUS_HOURS },
  fn: { target: 'da2', sign: '+', amount: DOUBLE_SHIFT_BONUS_HOURS },
  lehrgang: { target: 'da2', sign: '+', amount: 1 },
  beton: { target: 'da1', sign: '-', amount: 8 },
  urlaub: { target: 'url', sign: '-', amount: 1 },
  feiertag: { target: 'ft', sign: '+', amount: 8 }
};

const QUICK_ACTIONS = {
  spaet: { konto: 'da2', wert: SHIFT_BONUS_HOURS, sign: '+', label: 'Spät-Schicht', icon: '🌆' },
  frueh: { konto: 'da2', wert: SHIFT_BONUS_HOURS, sign: '+', label: 'Früh-Schicht', icon: '🌅' },
  nacht: { konto: 'da2', wert: SHIFT_BONUS_HOURS, sign: '+', label: 'Nacht-Schicht', icon: '🌙' },
  fn: { konto: 'da2', wert: DOUBLE_SHIFT_BONUS_HOURS, sign: '+', label: 'Früh+Nacht', icon: '🌅🌙' },
  turn: { konto: 'da2', wert: TURN_BONUS_HOURS, sign: '+', label: 'Ganzer Turn (Spät+Früh+Nacht)', icon: '🔄' },
  urlaub: { konto: 'url', wert: 1, sign: '-', label: 'Urlaub', icon: '🌴' },
  ft_spaet: { konto: 'ft', wert: 8, sign: '+', label: 'Feiertag Spät (+8h)', icon: '🎉🌆' },
  ft_fn: { konto: 'ft', wert: 10, sign: '+', label: 'Feiertag Früh+Nacht (+10h)', icon: '🎉🌅' },
  ft_nacht: { konto: 'ft', wert: 6, sign: '+', label: 'Feiertag Nacht ab 0h (+6h)', icon: '🎉🌙' },
  mehrarbeit: { konto: 'meh', wert: null, sign: '+', label: 'Mehrarbeit', icon: '⚡' },
  lehrgang: { konto: 'da2', wert: null, sign: '+', label: 'Lehrgang DA2', icon: '📚' },
  beton: { konto: 'da1', wert: 8, sign: '-', label: 'Beton Abbau (8h)', icon: '🔶' }
};

let lastSavedStateJson = '';
let lastStorageWarning = '';
const DAY_BOOKING_TARGET_ORDER = ['da1', 'da2', 'meh', 'ft', 'url'];

let state = loadState();
let selectedKonto = 'da1';
let selectedPM = '+';
let currentMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
let selectedDateKey = null;
let selectedDayType = 'frei';
let selectedDayBooking = { targets: [], betonMode: 'auto' };
let deferredInstallPrompt = null;
let editingBookingId = null;
let activePage = 'home';
const PAGE_ORDER = ['home', 'kal', 'verlauf', 'einst'];
let touchStartPoint = null;

function cloneData(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function canUseLocalStorage() {
  try {
    const probeKey = `${STORAGE_KEY}__probe`;
    localStorage.setItem(probeKey, '1');
    localStorage.removeItem(probeKey);
    return true;
  } catch {
    return false;
  }
}

function readStoredStateCandidate(key) {
  if (!canUseLocalStorage()) return null;
  const raw = localStorage.getItem(key);
  if (!raw) return null;
  try {
    return { raw, parsed: normalizeState(JSON.parse(raw)) };
  } catch (error) {
    console.warn('Gespeicherter Zustand konnte nicht gelesen werden', key, error);
    return null;
  }
}

function syncStateFromStorage(forceRender = true) {
  const candidate = readStoredStateCandidate(STORAGE_KEY) || readStoredStateCandidate(STORAGE_BACKUP_KEY);
  if (!candidate || candidate.raw === lastSavedStateJson) return false;
  state = candidate.parsed;
  lastSavedStateJson = candidate.raw;
  if (forceRender) renderAll();
  return true;
}

function showStorageWarning(message) {
  if (!message || message === lastStorageWarning) return;
  lastStorageWarning = message;
  if (document.getElementById('toast')) showToast(message);
  else console.warn(message);
}

function persistStateJson(raw) {
  localStorage.setItem(STORAGE_KEY, raw);
  localStorage.setItem(STORAGE_BACKUP_KEY, raw);
  lastSavedStateJson = raw;
  lastStorageWarning = '';
  return true;
}

function buildPersistableState(nextState = state) {
  return JSON.stringify(nextState);
}

function loadState() {
  const keys = [STORAGE_KEY, STORAGE_BACKUP_KEY, ...LEGACY_KEYS];
  for (const key of keys) {
    const candidate = readStoredStateCandidate(key);
    if (!candidate) continue;
    lastSavedStateJson = candidate.raw;
    return candidate.parsed;
  }
  return cloneData(DEFAULT_STATE);
}

function normalizeState(parsed) {
  const s = cloneData(DEFAULT_STATE);
  if (parsed.accounts || parsed.konto) s.accounts = { ...s.accounts, ...(parsed.accounts || parsed.konto || {}) };
  if (parsed.settings) s.settings = { ...s.settings, ...parsed.settings };
  if (typeof parsed.uJ === 'number') s.settings.urlaubTotal = parsed.uJ;
  if (typeof parsed.settings?.appTitle === 'string') s.settings.appTitle = parsed.settings.appTitle;
  if (typeof parsed.settings?.calendarReferenceImage === 'string') s.settings.calendarReferenceImage = parsed.settings.calendarReferenceImage;
  s.history = Array.isArray(parsed.history)
    ? parsed.history.map((item) => ({
        ...item,
        id: item.id || crypto.randomUUID(),
        createdAt: item.createdAt || new Date().toISOString(),
        bookingDate: item.bookingDate || (item.createdAt ? item.createdAt.slice(0, 10) : dateKey(new Date()))
      }))
    : Array.isArray(parsed.buchungen)
      ? parsed.buchungen.map(mapLegacyBooking)
      : [];
  s.days = parsed.days && typeof parsed.days === 'object'
    ? normalizeDays(parsed.days)
    : parsed.kalTage && typeof parsed.kalTage === 'object'
      ? mapLegacyDays(parsed.kalTage)
      : {};
  s.da1months = Array.isArray(parsed.da1months) ? parsed.da1months : [];
  s.annualCredits = Array.isArray(parsed.annualCredits)
    ? parsed.annualCredits
    : Array.isArray(parsed.jgutschriften)
      ? parsed.jgutschriften.map((entry) => ({
          date: entry.datum,
          amount: Number(entry.wert || 0),
          konto: entry.konto,
          label: entry.label || 'Gutschrift',
          applied: Boolean(entry.applied)
        }))
      : [];
  return s;
}

function normalizeBookingTargetsList(value, legacyValue = 'none') {
  const raw = Array.isArray(value)
    ? value
    : typeof value === 'string' && value.trim()
      ? value.split(/[;,]/)
      : legacyValue && legacyValue !== 'none'
        ? [legacyValue]
        : [];
  const allowed = new Set(DAY_BOOKING_TARGET_ORDER);
  return [...new Set(raw.map((item) => String(item || '').trim().toLowerCase()).filter((item) => allowed.has(item)))];
}

function normalizeLinkedBookingIdsList(value, legacyValue = null) {
  const raw = Array.isArray(value)
    ? value
    : value
      ? [value]
      : legacyValue
        ? [legacyValue]
        : [];
  return [...new Set(raw.map((item) => String(item || '').trim()).filter(Boolean))];
}

function normalizeDays(days) {
  const out = {};
  Object.entries(days).forEach(([key, value]) => {
    const bookingTargets = normalizeBookingTargetsList(value.bookingTargets, value.bookingTarget);
    const extraBookingTargets = normalizeBookingTargetsList(value.extraBookingTargets, value.bookingTarget);
    const linkedBookingIds = normalizeLinkedBookingIdsList(value.linkedBookingIds, value.linkedBookingId);
    out[key] = {
      type: value.type || value.t || 'frei',
      note: value.note || value.n || '',
      bookingTarget: bookingTargets[0] || 'none',
      bookingTargets,
      extraBookingTargets,
      bookingSign: value.bookingSign || '+',
      bookingAmount: value.bookingAmount ?? null,
      da2BonusAmount: Number(value.da2BonusAmount || 0),
      autoCreditAmount: Number(value.autoCreditAmount || 0),
      autoCreditApplied: Boolean(value.autoCreditApplied),
      autoCreditBookingId: value.autoCreditBookingId || null,
      betonMode: value.betonMode || 'auto',
      linkedBookingId: linkedBookingIds[0] || null,
      linkedBookingIds
    };
  });
  return out;
}

function mapLegacyDays(days) {
  const out = {};
  Object.entries(days).forEach(([key, value]) => {
    out[key] = {
      type: value.t || 'frei',
      note: value.n || '',
      bookingTarget: 'none',
      bookingTargets: [],
      extraBookingTargets: [],
      bookingSign: '+',
      bookingAmount: null,
      da2BonusAmount: 0,
      autoCreditAmount: 0,
      autoCreditApplied: false,
      autoCreditBookingId: null,
      betonMode: 'auto',
      linkedBookingId: null,
      linkedBookingIds: []
    };
  });
  return out;
}

function mapLegacyBooking(entry) {
  const createdAt = entry.createdAt || new Date().toISOString();
  return {
    id: entry.id || crypto.randomUUID(),
    konto: entry.konto,
    amount: entry.sign === '-' ? -Math.abs(Number(entry.wert || 0)) : Math.abs(Number(entry.wert || 0)),
    note: entry.label || 'Buchung',
    source: 'Import',
    icon: entry.icon || '⏱️',
    createdAt,
    bookingDate: entry.bookingDate || createdAt.slice(0, 10)
  };
}

function saveState() {
  if (!canUseLocalStorage()) {
    showStorageWarning('Browser-Speicher ist nicht verfügbar – Änderungen konnten nicht dauerhaft gesichert werden.');
    return false;
  }
  try {
    return persistStateJson(buildPersistableState(state));
  } catch (error) {
    console.warn('Speichern im Hauptspeicher fehlgeschlagen', error);
    if (state?.settings?.calendarReferenceImage) {
      const compactState = cloneData(state);
      compactState.settings.calendarReferenceImage = '';
      try {
        persistStateJson(buildPersistableState(compactState));
        state.settings.calendarReferenceImage = '';
        if (typeof renderCalendarPhoto === 'function') renderCalendarPhoto();
        showStorageWarning('Speicher fast voll – Kalenderfoto entfernt, Konten, Kalender und Verlauf bleiben gespeichert.');
        return true;
      } catch (fallbackError) {
        console.warn('Auch kompaktes Speichern fehlgeschlagen', fallbackError);
      }
    }
    showStorageWarning('Speichern fehlgeschlagen – bitte App neu öffnen oder eine Sicherung exportieren.');
    return false;
  }
}

function parseNum(value) {
  const cleaned = String(value ?? '').trim().replace(/\s/g, '').replace(',', '.').replace(/[^0-9.-]/g, '');
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : NaN;
}

function fmt(value, konto = 'h') {
  const num = Number(value || 0);
  const decimals = konto === 'url' ? (Number.isInteger(num) ? 0 : 1) : 2;
  return num.toLocaleString('de-DE', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function dateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function prettyDate(date) {
  return new Intl.DateTimeFormat('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(date);
}

function prettyDateLong(date) {
  return new Intl.DateTimeFormat('de-DE', { weekday: 'long', day: '2-digit', month: 'long' }).format(date);
}

function monthKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

function todayKeyValue() {
  return dateKey(new Date());
}

function resolveBookingDate(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(String(value || '').trim()) ? String(value).trim() : todayKeyValue();
}

function bookingTiming(bookingDate) {
  const date = resolveBookingDate(bookingDate);
  const today = todayKeyValue();
  if (date < today) return 'past';
  if (date > today) return 'future';
  return 'today';
}

function bookingSourceLabel(todayLabel, bookingDate, otherLabel = 'Manuell') {
  const timing = bookingTiming(bookingDate);
  if (timing === 'past') return `Rückwirkend ${resolveBookingDate(bookingDate)}`;
  if (timing === 'future') return `Im Voraus ${resolveBookingDate(bookingDate)}`;
  return todayLabel || otherLabel;
}

function addHistoryEntry({ konto, amount, note, source, icon, bookingDate, hidden = false }) {
  const entry = {
    id: crypto.randomUUID(),
    konto,
    amount,
    note,
    source,
    icon,
    hidden,
    createdAt: new Date().toISOString(),
    bookingDate: resolveBookingDate(bookingDate)
  };
  state.history.unshift(entry);
  if (state.history.length > 300) state.history = state.history.slice(0, 300);
  return entry.id;
}

function applyBookingToState({ konto, amount, note, source, icon, bookingDate, hidden = false }) {
  state.accounts[konto] = Number((state.accounts[konto] + amount).toFixed(2));
  return addHistoryEntry({ konto, amount, note, source, icon, bookingDate, hidden });
}

function applyBooking({ konto, amount, note, source, icon, bookingDate, hidden = false }, showToastAfter = true) {
  applyBookingToState({ konto, amount, note, source, icon, bookingDate, hidden });
  saveState();
  renderWithoutCalendar();
  if (showToastAfter) showToast(`${note} gebucht`);
}

function revertDayDa2Bonus(day) {
  const bonus = Number(day?.da2BonusAmount || 0);
  if (!bonus) return;
  state.accounts.da2 = Number((state.accounts.da2 - bonus).toFixed(2));
}

function revertLinkedBookings(linkedBookingIds) {
  const ids = normalizeLinkedBookingIdsList(linkedBookingIds);
  ids.forEach((id) => removeBookingInternal(id));
}

function revertLinkedBooking(linkedBookingId) {
  revertLinkedBookings(linkedBookingId);
}

function removeBookingInternal(id) {
  const idx = state.history.findIndex((entry) => entry.id === id);
  if (idx === -1) return null;
  const entry = state.history[idx];
  if (entry.konto) state.accounts[entry.konto] = Number((state.accounts[entry.konto] - entry.amount).toFixed(2));
  state.history.splice(idx, 1);
  Object.values(state.days).forEach((day) => {
    if (day.linkedBookingId === id) day.linkedBookingId = null;
    if (Array.isArray(day.linkedBookingIds) && day.linkedBookingIds.includes(id)) {
      day.linkedBookingIds = day.linkedBookingIds.filter((bookingId) => bookingId !== id);
      day.linkedBookingId = day.linkedBookingIds[0] || null;
      if (!day.linkedBookingIds.length) {
        day.bookingTarget = 'none';
        day.bookingTargets = [];
        day.bookingAmount = null;
        day.bookingSign = '+';
      }
    }
  });
  return entry;
}

function removeBooking(id) {
  const linkedDayKey = findDayKeyByBookingId(id);
  if (linkedDayKey) {
    const day = state.days[linkedDayKey];
    revertLinkedBookings(day?.linkedBookingIds?.length ? day.linkedBookingIds : day?.linkedBookingId);
    revertDayDa2Bonus(day);
    delete state.days[linkedDayKey];
    if (editingBookingId === id) cancelEditMode();
    saveState();
    renderAll();
    showToast('Kalender-Buchung storniert und Konten zurückgesetzt');
    return;
  }
  const removed = removeBookingInternal(id);
  if (!removed) return;
  if (editingBookingId === id) cancelEditMode();
  saveState();
  renderAll();
  showToast('Buchung gelöscht');
}

function applyAutomaticUpdates() {
  const current = monthKey();
  const today = todayKeyValue();

  state.da1months.forEach((entry) => {
    if (entry.month < current && !entry.applied) {
      state.accounts.da1 = Number((state.accounts.da1 + Number(entry.value || 0)).toFixed(2));
      entry.applied = true;
    }
  });

  state.annualCredits.forEach((entry) => {
    if (!entry.applied && entry.date <= today) {
      state.accounts[entry.konto] = Number((state.accounts[entry.konto] + Number(entry.amount || 0)).toFixed(2));
      entry.applied = true;
    }
  });

  Object.entries(state.days).forEach(([key, day]) => {
    const manualBookingExists = hasManualCalendarBookingRules(key, day);
    const autoMeta = manualBookingExists ? { amount: 0, label: '', eligibleNow: false } : getAutoCreditMetaForDay(key, day.type);
    day.autoCreditAmount = autoMeta.amount;
    if (!autoMeta.amount) {
      if (day.autoCreditApplied || day.autoCreditBookingId) revertAutoCreditBooking(day);
      else clearDayAutoCredit(day);
      return;
    }
    if (day.autoCreditApplied && day.autoCreditBookingId && !state.history.some((entry) => entry.id === day.autoCreditBookingId)) {
      day.autoCreditApplied = false;
      day.autoCreditBookingId = null;
    }
    if (autoMeta.eligibleNow && !day.autoCreditApplied) applyDayAutoCreditIfDue(key, day);
  });
  saveState();
}

function initHeader() {
  document.getElementById('hdrDate').textContent = new Intl.DateTimeFormat('de-DE', { day: '2-digit', month: 'short' }).format(new Date());
  document.querySelector('.hdr h1').textContent = state.settings.appTitle;
  document.title = state.settings.appTitle;
  document.getElementById('appTitle').value = state.settings.appTitle;
  document.getElementById('urlaubTotal').value = state.settings.urlaubTotal;
}

function getNextHolidayLabel() {
  const today = dateKey(new Date());
  const next = Object.keys(HOLIDAYS_2026).filter((d) => d >= today).sort()[0];
  if (!next) return '–';
  const d = new Date(`${next}T12:00:00`);
  return `${new Intl.DateTimeFormat('de-DE', { day: '2-digit', month: 'short' }).format(d)} · ${HOLIDAYS_2026[next]}`;
}

function renderAccounts() {
  document.getElementById('vDA1').textContent = fmt(state.accounts.da1, 'da1');
  document.getElementById('vDA2').textContent = fmt(state.accounts.da2, 'da2');
  document.getElementById('vUrl').textContent = fmt(state.accounts.url, 'url');
  document.getElementById('vMeh').textContent = fmt(state.accounts.meh, 'meh');
  document.getElementById('vFt').textContent = fmt(state.accounts.ft, 'ft');

  const total = Math.max(1, Number(state.settings.urlaubTotal || 1));
  const pct = Math.max(0, Math.min(100, (state.accounts.url / total) * 100));
  const fill = document.getElementById('urlFill');
  fill.style.width = `${pct}%`;
  fill.style.background = pct < 20 ? 'var(--rd)' : pct < 40 ? 'var(--or)' : 'var(--gn)';
  document.getElementById('naechFt').textContent = getNextHolidayLabel();

  document.getElementById('setDA1').value = state.accounts.da1;
  document.getElementById('setDA2').value = state.accounts.da2;
  document.getElementById('setUrl').value = state.accounts.url;
  document.getElementById('setMeh').value = state.accounts.meh;
  document.getElementById('setFt').value = state.accounts.ft;

  const now = new Date();
  const warn = document.getElementById('warnEl');
  if (now.getMonth() <= 2 && state.accounts.da1 > 40) {
    warn.innerHTML = '⚠️ <strong>Achtung!</strong> Dein DA1-Konto ist über 40h — Stunden könnten am 31. März verfallen. Bitte Beton-Abbau planen.';
    warn.classList.add('show');
  } else {
    warn.classList.remove('show');
    warn.textContent = '';
  }
}

function findDayKeyByBookingId(id) {
  return Object.keys(state.days).find((key) => {
    const day = state.days[key];
    return day?.linkedBookingId === id || (Array.isArray(day?.linkedBookingIds) && day.linkedBookingIds.includes(id));
  }) || null;
}

function isLinkedCalendarBooking(id) {
  return Boolean(findDayKeyByBookingId(id));
}

function historyMarkup(entry) {
  const pos = entry.amount >= 0;
  const unit = entry.konto === 'url' ? 'T' : 'h';
  const bookingDateText = prettyDate(new Date(`${resolveBookingDate(entry.bookingDate)}T12:00:00`));
  const createdText = prettyDate(new Date(entry.createdAt));
  const linked = isLinkedCalendarBooking(entry.id);

  const vi = document.createElement('div');
  vi.className = 'vi';

  const iconEl = document.createElement('div');
  iconEl.className = 'vi-icon';
  iconEl.textContent = entry.icon || '⏱️';

  const info = document.createElement('div');
  info.className = 'vi-info';

  const titel = document.createElement('div');
  titel.className = 'vi-titel';
  titel.textContent = String(entry.note || '');

  const datum = document.createElement('div');
  datum.className = 'vi-datum';
  datum.textContent = `Für ${bookingDateText} · ${String(entry.source || '')} · ${(entry.konto || '').toUpperCase()}`;
  if (createdText !== bookingDateText) {
    datum.appendChild(document.createElement('br'));
    datum.appendChild(document.createTextNode(`angelegt ${createdText}`));
  }

  info.appendChild(titel);
  info.appendChild(datum);

  const wert = document.createElement('div');
  wert.className = `vi-wert ${pos ? 'pos' : 'neg'}`;
  wert.textContent = `${pos ? '+' : '−'}${fmt(Math.abs(entry.amount), entry.konto)}${unit}`;

  const actions = document.createElement('div');
  actions.className = 'vi-actions';

  const editBtn = document.createElement('button');
  editBtn.className = 'vi-edit';
  editBtn.type = 'button';
  editBtn.dataset.editId = entry.id;
  editBtn.title = linked ? 'Im Kalender ändern' : 'Bearbeiten';
  editBtn.textContent = linked ? '📅' : '✎';

  const delBtn = document.createElement('button');
  delBtn.className = 'vi-del';
  delBtn.dataset.delId = entry.id;
  delBtn.title = 'Löschen';
  delBtn.textContent = '×';

  actions.appendChild(editBtn);
  actions.appendChild(delBtn);
  vi.appendChild(iconEl);
  vi.appendChild(info);
  vi.appendChild(wert);
  vi.appendChild(actions);
  return vi.outerHTML;
}

function openCalendarEditorForBooking(id) {
  const dayKey = findDayKeyByBookingId(id);
  if (!dayKey) {
    showToast('Kein Kalendereintrag gefunden');
    return;
  }
  const [year, month] = dayKey.split('-').map(Number);
  currentMonth = new Date(year, month - 1, 1);
  switchPage('kal');
  renderCalendar();
  openDayModal(dayKey);
}

function historyMonthLabel(ym) {
  const [year, month] = String(ym || '').split('-');
  const m = Number(month || 1);
  return `${MONTHS_DE[m - 1] || 'Monat'} ${year || ''}`.trim();
}

function renderHistoryGroupedByMonth(entries) {
  const groups = new Map();
  entries.forEach((entry) => {
    const ym = resolveBookingDate(entry.bookingDate).slice(0, 7);
    if (!groups.has(ym)) groups.set(ym, []);
    groups.get(ym).push(entry);
  });
  return [...groups.entries()].sort((a, b) => b[0].localeCompare(a[0])).map(([ym, monthEntries], index) => `
    <details class="history-month-group" ${index === 0 ? 'open' : ''}>
      <summary class="history-month-title">
        <span>${historyMonthLabel(ym)}</span>
        <span class="history-month-meta">${monthEntries.length} Buchung${monthEntries.length === 1 ? '' : 'en'}</span>
      </summary>
      <div class="verlauf-liste history-month-content">${monthEntries.map(historyMarkup).join('')}</div>
    </details>
  `).join('');
}

function renderHistory() {
  const preview = document.getElementById('verlaufPreview');
  const full = document.getElementById('verlaufFull');
  const visibleHistory = state.history.filter((entry) => !entry.hidden);
  if (!visibleHistory.length) {
    const empty = '<div class="empty">Noch keine Buchungen vorhanden</div>';
    if (preview) preview.innerHTML = empty;
    if (full) full.innerHTML = empty;
    return;
  }
  if (preview) preview.innerHTML = visibleHistory.slice(0, 20).map(historyMarkup).join('');
  if (full) full.innerHTML = renderHistoryGroupedByMonth(visibleHistory);
  document.querySelectorAll('[data-del-id]').forEach((btn) => btn.onclick = () => removeBooking(btn.dataset.delId));
  document.querySelectorAll('[data-edit-id]').forEach((btn) => btn.onclick = () => editBooking(btn.dataset.editId));
}

function setSelectedKonto(konto) {
  selectedKonto = konto;
  document.querySelectorAll('.kw').forEach((btn) => btn.classList.toggle('sel', btn.dataset.konto === konto));
  document.getElementById('manUnit').textContent = konto === 'url' ? 'T' : 'h';
}

function setSelectedPM(pm) {
  selectedPM = pm;
  document.querySelectorAll('.pm-btn').forEach((btn) => btn.classList.toggle('active', btn.dataset.pm === pm));
}

function getManualBookingDate() {
  return resolveBookingDate(document.getElementById('manDate').value);
}

function updateManualDateHint() {
  const bookingDate = getManualBookingDate();
  const isToday = bookingDate === todayKeyValue();
  document.getElementById('manualDateHint').textContent = isToday
    ? 'Heute aktiv – neue manuelle Buchungen werden auf heute gespeichert.'
    : `Rückwirkend aktiv – neue manuelle Buchungen werden auf ${prettyDate(new Date(`${bookingDate}T12:00:00`))} gespeichert.`;
  renderManualDateEntries();
}

function getHistoryForDate(bookingDate) {
  return state.history.filter((entry) => resolveBookingDate(entry.bookingDate) === bookingDate);
}

function renderManualDateEntries() {
  const wrap = document.getElementById('manualDateEntries');
  if (!wrap) return;
  const bookingDate = getManualBookingDate();
  const entries = getHistoryForDate(bookingDate);
  if (!entries.length) {
    wrap.innerHTML = '<div class="empty">Für dieses Datum sind noch keine Buchungen vorhanden</div>';
    return;
  }
  const frag = document.createDocumentFragment();
  entries.forEach((entry) => {
    const linked = isLinkedCalendarBooking(entry.id);
    const positive = entry.amount >= 0;
    const unit = entry.konto === 'url' ? 'T' : 'h';

    const item = document.createElement('div');
    item.className = 'manual-mini-item';
    const main = document.createElement('div');
    main.className = 'manual-mini-main';
    const titleEl = document.createElement('div');
    titleEl.className = 'manual-mini-title';
    titleEl.textContent = `${entry.icon || '⏱️'} ${String(entry.note || '')}`;
    const subEl = document.createElement('div');
    subEl.className = 'manual-mini-sub';
    subEl.textContent = `${ACCOUNT_LABELS[entry.konto] || (entry.konto || '').toUpperCase()} · ${String(entry.source || '')}${linked ? ' · im Kalender verknüpft' : ''}`;
    main.appendChild(titleEl);
    main.appendChild(subEl);

    const amountEl = document.createElement('div');
    amountEl.className = `manual-mini-amount ${positive ? 'pos' : 'neg'}`;
    amountEl.textContent = `${positive ? '+' : '−'}${fmt(Math.abs(entry.amount), entry.konto)}${unit}`;

    const actionsEl = document.createElement('div');
    actionsEl.className = 'manual-mini-actions';
    const editBtn = document.createElement('button');
    editBtn.className = 'vi-edit';
    editBtn.type = 'button';
    editBtn.dataset.miniEdit = entry.id;
    editBtn.title = 'Bearbeiten';
    editBtn.textContent = linked ? '📅' : '✎';
    const delBtn = document.createElement('button');
    delBtn.className = 'vi-del';
    delBtn.type = 'button';
    delBtn.dataset.miniDel = entry.id;
    delBtn.title = 'Löschen';
    delBtn.textContent = '×';
    actionsEl.appendChild(editBtn);
    actionsEl.appendChild(delBtn);

    item.appendChild(main);
    item.appendChild(amountEl);
    item.appendChild(actionsEl);
    frag.appendChild(item);
  });
  wrap.innerHTML = '';
  wrap.appendChild(frag);
  wrap.querySelectorAll('[data-mini-edit]').forEach((btn) => btn.onclick = () => editBooking(btn.dataset.miniEdit));
  wrap.querySelectorAll('[data-mini-del]').forEach((btn) => btn.onclick = () => removeBooking(btn.dataset.miniDel));
}

function resetManualForm(keepDate = true) {
  document.getElementById('manStd').value = '';
  document.getElementById('manNotiz').value = '';
  if (!keepDate) document.getElementById('manDate').value = todayKeyValue();
}

function cancelEditMode(silent = false) {
  editingBookingId = null;
  document.getElementById('editBanner').classList.add('hidden');
  document.getElementById('btnMan').textContent = 'Buchen';
  document.getElementById('editTitle').textContent = 'Buchung bearbeiten';
  document.getElementById('editMeta').textContent = 'Vorhandene Buchung wird beim Speichern ersetzt.';
  if (!silent) resetManualForm(true);
}

function editBooking(id) {
  const entry = state.history.find((item) => item.id === id);
  if (!entry) return;
  if (isLinkedCalendarBooking(id)) {
    openCalendarEditorForBooking(id);
    return;
  }
  editingBookingId = id;
  switchPage('home');
  setSelectedKonto(entry.konto);
  setSelectedPM(entry.amount >= 0 ? '+' : '-');
  document.getElementById('manStd').value = fmt(Math.abs(entry.amount), entry.konto);
  document.getElementById('manNotiz').value = entry.note || '';
  document.getElementById('manDate').value = resolveBookingDate(entry.bookingDate);
  updateManualDateHint();
  document.getElementById('btnMan').textContent = 'Änderung speichern';
  document.getElementById('editTitle').textContent = 'Buchung bearbeiten';
  document.getElementById('editMeta').textContent = `Bearbeite ${prettyDate(new Date(`${resolveBookingDate(entry.bookingDate)}T12:00:00`))} · ${entry.source}`;
  document.getElementById('editBanner').classList.remove('hidden');
  document.getElementById('manStd').focus();
}

function handleManualBooking() {
  const amount = parseNum(document.getElementById('manStd').value);
  const note = document.getElementById('manNotiz').value.trim() || (editingBookingId ? 'Bearbeitete Buchung' : 'Manuelle Buchung');
  const bookingDate = getManualBookingDate();
  if (!selectedKonto || !Number.isFinite(amount) || amount <= 0) {
    showToast('Bitte Konto und Wert eingeben');
    return;
  }
  if (editingBookingId) removeBookingInternal(editingBookingId);
  const signedAmount = selectedPM === '+' ? amount : -amount;
  const futureBooking = bookingTiming(bookingDate) === 'future';
  applyBooking({
    konto: selectedKonto,
    amount: signedAmount,
    note,
    source: editingBookingId ? `Bearbeitet · ${bookingSourceLabel('Manuell', bookingDate)}` : bookingSourceLabel('Manuell', bookingDate),
    icon: editingBookingId ? '✏️' : (selectedPM === '+' ? '➕' : '➖'),
    bookingDate
  }, false);
  cancelEditMode(true);
  resetManualForm(true);
  showToast(futureBooking
    ? `${ACCOUNT_LABELS[selectedKonto] || selectedKonto.toUpperCase()} wurde sofort in der Übersicht verrechnet`
    : `${note} gebucht`);
}

function handleQuickAction(type) {
  const action = QUICK_ACTIONS[type];
  if (!action) return;
  const bookingDate = getManualBookingDate();
  if (action.wert === null) {
    setSelectedKonto(action.konto);
    setSelectedPM(action.sign);
    document.getElementById('manNotiz').value = action.label;
    document.getElementById('manStd').focus();
    showToast('Bitte Stunden eingeben und buchen');
    return;
  }
  const amount = action.sign === '+' ? action.wert : -action.wert;
  const futureBooking = bookingTiming(bookingDate) === 'future';
  applyBooking({
    konto: action.konto,
    amount,
    note: action.label,
    source: bookingSourceLabel('Schnellbuchung', bookingDate),
    icon: action.icon,
    bookingDate
  }, false);
  showToast(futureBooking
    ? `${action.label} wurde sofort mit ${ACCOUNT_LABELS[action.konto] || action.konto.toUpperCase()} verrechnet`
    : `${action.label} gebucht`);
}

function bindHomeControls() {
  document.querySelectorAll('[data-quick]').forEach((btn) => btn.onclick = () => handleQuickAction(btn.dataset.quick));
  document.querySelectorAll('.kw').forEach((btn) => btn.onclick = () => setSelectedKonto(btn.dataset.konto));
  document.querySelectorAll('.pm-btn').forEach((btn) => btn.onclick = () => setSelectedPM(btn.dataset.pm));
  document.querySelectorAll('[data-konto-shortcut]').forEach((btn) => btn.onclick = () => {
    setSelectedKonto(btn.dataset.kontoShortcut);
    setSelectedPM('+');
    document.getElementById('manStd').focus();
    document.getElementById('manStd').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  document.getElementById('manDate').value = todayKeyValue();
  document.getElementById('manDate').onchange = updateManualDateHint;
  document.getElementById('manDateToday').onclick = () => {
    document.getElementById('manDate').value = todayKeyValue();
    updateManualDateHint();
    showToast('Buchungsdatum auf heute gesetzt');
  };
  document.getElementById('cancelEditBtn').onclick = () => cancelEditMode();
  document.getElementById('btnMan').onclick = handleManualBooking;
  updateManualDateHint();
}

function effectiveDayEntry(key) {
  const stored = state.days[key];
  if (stored) return {
    type: stored.type || 'frei',
    note: stored.note || '',
    bookingTarget: stored.bookingTarget || 'none',
    bookingTargets: normalizeBookingTargetsList(stored.bookingTargets, stored.bookingTarget),
    extraBookingTargets: normalizeBookingTargetsList(stored.extraBookingTargets),
    bookingSign: stored.bookingSign || '+',
    bookingAmount: stored.bookingAmount ?? null,
    da2BonusAmount: Number(stored.da2BonusAmount || 0),
    autoCreditAmount: Number(stored.autoCreditAmount || 0),
    autoCreditApplied: Boolean(stored.autoCreditApplied),
    autoCreditBookingId: stored.autoCreditBookingId || null,
    betonMode: stored.betonMode || 'auto',
    linkedBookingId: stored.linkedBookingId || null,
    linkedBookingIds: normalizeLinkedBookingIdsList(stored.linkedBookingIds, stored.linkedBookingId)
  };
  const generated = getGeneratedCycleEntry(key);
  if (generated) {
    const holidayNote = HOLIDAYS_2026[key] ? `🎉 ${HOLIDAYS_2026[key]} · ` : '';
    return { type: generated.t, note: `${holidayNote}${generated.n || ''}`.trim(), bookingTarget: 'none', bookingTargets: [], extraBookingTargets: [], bookingSign: '+', bookingAmount: null, da2BonusAmount: 0, autoCreditAmount: 0, autoCreditApplied: false, autoCreditBookingId: null, betonMode: 'auto', linkedBookingId: null, linkedBookingIds: [] };
  }
  if (HOLIDAYS_2026[key]) {
    return { type: 'feiertag', note: HOLIDAYS_2026[key], bookingTarget: 'none', bookingTargets: [], extraBookingTargets: [], bookingSign: '+', bookingAmount: null, da2BonusAmount: 0, autoCreditAmount: 0, autoCreditApplied: false, autoCreditBookingId: null, betonMode: 'auto', linkedBookingId: null, linkedBookingIds: [] };
  }
  if (BASE_PLAN[key]) {
    return { type: BASE_PLAN[key].t, note: BASE_PLAN[key].n || '', bookingTarget: 'none', bookingTargets: [], extraBookingTargets: [], bookingSign: '+', bookingAmount: null, da2BonusAmount: 0, autoCreditAmount: 0, autoCreditApplied: false, autoCreditBookingId: null, betonMode: 'auto', linkedBookingId: null, linkedBookingIds: [] };
  }
  return { type: 'frei', note: '', bookingTarget: 'none', bookingTargets: [], extraBookingTargets: [], bookingSign: '+', bookingAmount: null, da2BonusAmount: 0, autoCreditAmount: 0, autoCreditApplied: false, autoCreditBookingId: null, betonMode: 'auto', linkedBookingId: null, linkedBookingIds: [] };
}

function bookingPresetForType(type) {
  const preset = BOOKING_PRESETS[type];
  if (!preset) return { target: 'none', sign: '+', amount: '' };
  return { target: preset.target, sign: preset.sign, amount: fmt(preset.amount, preset.target) };
}

function verifyShiftBonusConfig() {
  const validSingle = BOOKING_PRESETS.spaet.amount === SHIFT_BONUS_HOURS
    && BOOKING_PRESETS.frueh.amount === SHIFT_BONUS_HOURS
    && BOOKING_PRESETS.nacht.amount === SHIFT_BONUS_HOURS;
  const validCombined = BOOKING_PRESETS.fn.amount === DOUBLE_SHIFT_BONUS_HOURS;
  const validTurn = QUICK_ACTIONS.turn.wert === TURN_BONUS_HOURS;
  return validSingle && validCombined && validTurn;
}

function getUnderlyingWorkShiftType(key, selectedType = '') {
  if (selectedType && selectedType !== 'beton' && isWorkShiftType(selectedType)) return selectedType;
  const stored = state.days[key];
  if (stored && stored.type && stored.type !== 'beton' && isWorkShiftType(stored.type)) return stored.type;
  const generated = getGeneratedCycleEntry(key);
  if (generated && isWorkShiftType(generated.t)) return generated.t;
  const planned = BASE_PLAN[key];
  if (planned && isWorkShiftType(planned.t)) return planned.t;
  return '';
}

function getShiftCompletionDate(dayKey, dayType) {
  const base = new Date(`${resolveBookingDate(dayKey)}T00:00:00`);
  if (Number.isNaN(base.getTime())) return null;
  if (dayType === 'frueh') {
    base.setHours(12, 0, 0, 0);
    return base;
  }
  if (dayType === 'spaet') {
    base.setHours(20, 0, 0, 0);
    return base;
  }
  if (dayType === 'nacht' || dayType === 'fn' || dayType === 'turn') {
    base.setDate(base.getDate() + 1);
    base.setHours(6, 0, 0, 0);
    return base;
  }
  base.setHours(23, 59, 59, 999);
  return base;
}

function isCompletedShiftDay(key, dayType = '') {
  const completedAt = getShiftCompletionDate(key, dayType);
  if (!completedAt) return false;
  return Date.now() >= completedAt.getTime();
}

function getAutoCreditAmountForShiftType(dayType) {
  if (dayType === 'spaet' || dayType === 'frueh' || dayType === 'nacht') return AUTO_SHIFT_CREDIT_HOURS;
  if (dayType === 'fn') return AUTO_DOUBLE_SHIFT_CREDIT_HOURS;
  if (dayType === 'turn') return AUTO_TURN_CREDIT_HOURS;
  return 0;
}

function getAutoCreditMetaForDay(key, dayType) {
  const amount = getAutoCreditAmountForShiftType(dayType);
  if (!amount) return { amount: 0, label: '', eligibleNow: false };
  const labelMap = {
    spaet: 'Spät',
    frueh: 'Früh',
    nacht: 'Nacht',
    fn: 'Früh + Nacht',
    turn: 'Ganzer Turn'
  };
  const today = todayKeyValue();
  const isPast = key < today;
  const eligibleNow = isPast ? true : isCompletedShiftDay(key, dayType);
  return {
    amount,
    label: labelMap[dayType] || (DAY_TYPES[dayType]?.label || 'Schicht'),
    eligibleNow
  };
}

function applyDayAutoCreditIfDue(dayKey, dayEntry) {
  const manualBookingExists = hasManualCalendarBookingRules(dayKey, dayEntry);
  const autoMeta = manualBookingExists ? { amount: 0, label: '', eligibleNow: false } : getAutoCreditMetaForDay(dayKey, dayEntry?.type || '');
  dayEntry.autoCreditAmount = autoMeta.amount;
  if (!autoMeta.amount || !autoMeta.eligibleNow || dayEntry.autoCreditApplied) return dayEntry;
  const bookingId = applyBookingToState({
    konto: 'da2',
    amount: autoMeta.amount,
    note: `Schicht-Gutschrift · ${autoMeta.label}`,
    source: `Automatik ${dayKey}`,
    icon: '✅',
    bookingDate: dayKey
  });
  dayEntry.autoCreditApplied = true;
  dayEntry.autoCreditBookingId = bookingId;
  dayEntry.linkedBookingIds = normalizeLinkedBookingIdsList([...(dayEntry.linkedBookingIds || []), bookingId]);
  dayEntry.linkedBookingId = dayEntry.linkedBookingIds[0] || null;
  return dayEntry;
}

function getBetonAmountForMode(key, dayType, betonMode = 'auto') {
  const mode = betonMode || 'auto';
  const amountMap = {
    spaet: 8,
    frueh: 6,
    nacht: 10,
    spaet_frueh: 14,
    spaet_nacht: 18,
    fn: 16,
    turn: 24
  };
  if (mode !== 'auto') return amountMap[mode] ?? 8;
  const autoType = dayType === 'beton' ? getUnderlyingWorkShiftType(key, '') : getUnderlyingWorkShiftType(key, dayType);
  if (autoType === 'spaet') return 8;
  if (autoType === 'frueh') return 6;
  if (autoType === 'nacht') return 10;
  if (autoType === 'fn') return 16;
  return 8;
}

function getBaseCalendarRule(key, dayType, betonMode = 'auto') {
  if (dayType === 'beton') {
    return { target: 'da1', sign: '-', amount: getBetonAmountForMode(key, dayType, betonMode), kind: 'base' };
  }
  if (isWorkShiftType(dayType)) {
    return null;
  }
  const preset = BOOKING_PRESETS[dayType] || null;
  if (!preset) return null;
  return { target: preset.target, sign: preset.sign, amount: preset.amount, kind: 'base' };
}

function getAdditionalCalendarRule(key, dayType, target, betonMode = 'auto') {
  if (target === 'url') return { target: 'url', sign: '-', amount: 1, kind: 'extra' };
  if (target === 'da2') {
    const bonusRule = getShiftBonusRuleForCalendar(key, dayType, betonMode);
    return bonusRule ? { ...bonusRule, kind: 'extra' } : null;
  }
  if (!['da1', 'meh', 'ft'].includes(target)) return null;
  return { target, sign: '-', amount: getBetonAmountForMode(key, dayType, betonMode), kind: 'extra' };
}

function getShiftBonusAmountForMode(key, dayType, betonMode = 'auto') {
  const mode = betonMode || 'auto';
  if (mode === 'spaet' || mode === 'frueh' || mode === 'nacht') return SHIFT_BONUS_HOURS;
  if (mode === 'fn' || mode === 'spaet_frueh' || mode === 'spaet_nacht') return DOUBLE_SHIFT_BONUS_HOURS;
  if (mode === 'turn') return TURN_BONUS_HOURS;

  const bonusType = isWorkShiftType(dayType) ? dayType : getUnderlyingWorkShiftType(key, '');
  if (!bonusType) return null;
  const preset = BOOKING_PRESETS[bonusType] || null;
  if (!preset || preset.target !== 'da2' || preset.sign !== '+') return null;
  return preset.amount;
}

function getShiftBonusRuleForCalendar(key, dayType, betonMode = 'auto') {
  const amount = getShiftBonusAmountForMode(key, dayType, betonMode);
  if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) return null;
  return { target: 'da2', sign: '+', amount: Number(amount), kind: 'bonus' };
}

function getDayBookingRules(key, dayType, extraTargets = [], betonMode = 'auto') {
  const rules = [];
  const pushRule = (rule) => {
    if (!rule || rule.target === 'none' || !Number.isFinite(Number(rule.amount)) || Number(rule.amount) <= 0) return;
    const dedupeKey = `${rule.target}|${rule.sign}|${Number(rule.amount).toFixed(2)}|${rule.kind || ''}`;
    if (rules.some((entry) => entry.dedupeKey === dedupeKey)) return;
    rules.push({ ...rule, dedupeKey });
  };

  const baseRule = getBaseCalendarRule(key, dayType, betonMode);
  const normalizedTargets = normalizeBookingTargetsList(extraTargets);
  const extraRules = [];
  DAY_BOOKING_TARGET_ORDER.forEach((target) => {
    if (!normalizedTargets.includes(target)) return;
    const extraRule = getAdditionalCalendarRule(key, dayType, target, betonMode);
    if (!extraRule) return;
    if (baseRule && extraRule.target === baseRule.target) return;
    extraRules.push(extraRule);
  });

  if (baseRule) pushRule(baseRule);
  extraRules.forEach((rule) => pushRule(rule));
  return rules;
}

/* =====================================================================
   AB HIER: REKONSTRUIERTER FEHLENDER TEIL
   ===================================================================== */

function sanitizeDayBookingTargets(key, dayType, targets = [], betonMode = 'auto') {
  const normalized = DAY_BOOKING_TARGET_ORDER.filter((t) => normalizeBookingTargetsList(targets).includes(t));
  const baseRule = getBaseCalendarRule(key, dayType, betonMode);
  if (!baseRule?.target) return normalized;
  return normalized.filter((t) => t !== baseRule.target);
}

const NO_WORK_TYPES = new Set(['frei', 'krank', 'urlaub', 'beton', 'wunsch', 'feiertag', 'lehrgang']);

function isActualWorkShift(dayType) {
  return isWorkShiftType(dayType);
}

function hasManualCalendarBookingRules(key, dayEntry) {
  if (!dayEntry || !key) return false;
  if (NO_WORK_TYPES.has(dayEntry.type || 'frei')) return true;
  const extraTargets = normalizeBookingTargetsList(dayEntry.extraBookingTargets);
  return getDayBookingRules(key, dayEntry.type || 'frei', extraTargets, dayEntry.betonMode || 'auto').length > 0;
}

function clearDayAutoCredit(dayEntry) {
  if (!dayEntry) return;
  dayEntry.autoCreditAmount = 0;
  dayEntry.autoCreditApplied = false;
  dayEntry.autoCreditBookingId = null;
}

function revertAutoCreditBooking(dayEntry) {
  if (!dayEntry) return;
  const autoId = dayEntry.autoCreditBookingId || null;
  if (autoId) removeBookingInternal(autoId);
  dayEntry.linkedBookingIds = normalizeLinkedBookingIdsList((dayEntry.linkedBookingIds || []).filter((id) => id !== autoId));
  dayEntry.linkedBookingId = dayEntry.linkedBookingIds[0] || null;
  clearDayAutoCredit(dayEntry);
}

function describeDayBookingRule(rule) {
  const sign = rule.sign === '+' ? '+' : '−';
  const unit = rule.target === 'url' ? 'T' : 'h';
  return `${ACCOUNT_LABELS[rule.target] || rule.target.toUpperCase()} ${sign}${fmt(rule.amount, rule.target)}${unit}`;
}

function getPrimaryVisualBookingTarget(entry) {
  const targets = normalizeBookingTargetsList(entry.bookingTargets || entry.extraBookingTargets, entry.bookingTarget);
  if (targets.length) return targets[0];
  if (entry.type === 'beton') return 'da1';
  return null;
}

function getCalendarVisualMeta(key, entry) {
  const target = getPrimaryVisualBookingTarget(entry);
  const accent = ACCOUNT_VISUAL_COLORS[target];
  const workType = getUnderlyingWorkShiftType(key, entry.type === 'beton' ? '' : entry.type) || '';
  if (!target || !accent || !isWorkShiftType(workType)) return { classes: '', style: '' };
  const mode = entry.betonMode || 'auto';
  let variant = 'viz-full';
  if (workType === 'fn') {
    if (mode === 'frueh') variant = 'viz-left';
    else if (mode === 'nacht') variant = 'viz-right';
    else variant = 'viz-split';
  }
  return {
    classes: `has-visual-booking ${variant}`,
    style: `--shift-base:${WORKDAY_VISUAL_BASE};--booking-accent:${accent};--booking-accent-2:${accent.replace('.58', '.38').replace('.52', '.34')};`
  };
}

function getSelectedCalendarActionLabel(dayType, extraTargets = []) {
  const normalizedTargets = normalizeBookingTargetsList(extraTargets);
  if (dayType === 'frei' && normalizedTargets.length === 1 && normalizedTargets[0] === 'da2') return 'Rüstzeiten DA2';
  return DAY_TYPES[dayType]?.label || 'Tag';
}

function getDayBookingHintText(key, dayType, extraTargets = [], betonMode = 'auto') {
  const rules = getDayBookingRules(key, dayType, extraTargets, betonMode);
  const parts = [];
  const base = rules.filter((r) => r.kind === 'base').map(describeDayBookingRule);
  const extra = rules.filter((r) => r.kind === 'extra').map(describeDayBookingRule);
  if (base.length) parts.push(`Sofort: ${base.join(', ')}`);
  if (extra.length) parts.push(`Zusätzlich: ${extra.join(', ')}`);
  const autoCreditBlocked = rules.length > 0 || !isActualWorkShift(dayType);
  const autoCreditMeta = autoCreditBlocked ? { amount: 0, label: '', eligibleNow: false } : getAutoCreditMetaForDay(key, dayType);
  if (autoCreditBlocked && isWorkShiftType(dayType) && rules.length > 0) {
    parts.push('DA2-Automatik aus, weil schon eine andere Buchung gespeichert wird');
  } else if (autoCreditMeta.amount) {
    parts.push(`${autoCreditMeta.eligibleNow ? 'Nach Schichtende' : 'Nach Abschluss'}: DA2 +${fmt(autoCreditMeta.amount, 'da2')}h`);
  }
  if (!parts.length && isWorkShiftType(dayType)) return 'Nach abgeschlossener Schicht wird die passende DA2-Gutschrift automatisch gebucht.';
  return parts.length ? parts.join(' · ') : 'Für diesen Tag gibt es keine direkte Kontobuchung.';
}

function getBetonModeLabel(mode = 'auto') {
  const select = document.getElementById('betonModeSelect');
  const option = select?.querySelector(`option[value="${mode}"]`);
  return option?.textContent?.trim() || 'Automatisch';
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) { console.log('[Toast]', msg); return; }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._tid);
  el._tid = setTimeout(() => el.classList.remove('show'), 2800);
}

function renderDayBookingOverview() {
  const overview = document.getElementById('dayBookingOverview');
  if (!overview) return;
  const activeTargets = sanitizeDayBookingTargets(selectedDateKey, selectedDayType, selectedDayBooking.targets, selectedDayBooking.betonMode);
  const rules = getDayBookingRules(selectedDateKey, selectedDayType, activeTargets, selectedDayBooking.betonMode);
  const autoCreditMeta = (rules.length || !isActualWorkShift(selectedDayType)) ? { amount: 0, label: '', eligibleNow: false } : getAutoCreditMetaForDay(selectedDateKey, selectedDayType);
  const immediateDeltas = { da1: 0, da2: 0, meh: 0, ft: 0, url: 0 };

  rules.forEach((rule) => {
    const val = rule.sign === '+' ? rule.amount : -rule.amount;
    immediateDeltas[rule.target] = Number(((immediateDeltas[rule.target] || 0) + val).toFixed(2));
  });

  const lines = Object.entries(immediateDeltas)
    .filter(([, v]) => v !== 0)
    .map(([k, v]) => {
      const unit = k === 'url' ? 'T' : 'h';
      const cls = v > 0 ? 'pos' : 'neg';
      return `<div class="dbo-line ${cls}"><span>${ACCOUNT_LABELS[k]}</span><span>${v > 0 ? '+' : '−'}${fmt(Math.abs(v), k)}${unit}</span></div>`;
    });

  if (autoCreditMeta.amount) {
    lines.push(`<div class="dbo-line pending"><span>DA2 (nach Schicht)</span><span>+${fmt(autoCreditMeta.amount, 'da2')}h</span></div>`);
  }

  overview.innerHTML = lines.length ? lines.join('') : '<div class="dbo-empty">Keine Kontobuchung für diese Auswahl</div>';

  const hint = document.getElementById('dayBookingHint');
  if (hint) hint.textContent = getDayBookingHintText(selectedDateKey, selectedDayType, activeTargets, selectedDayBooking.betonMode);

  const betonWrap = document.getElementById('betonModeWrap');
  if (betonWrap) betonWrap.classList.toggle('hidden', selectedDayType !== 'beton');
}

function switchPage(page) {
  if (!PAGE_ORDER.includes(page)) return;
  activePage = page;
  PAGE_ORDER.forEach((p) => {
    const el = document.getElementById(`pg-${p}`);
    if (el) el.classList.toggle('active', p === page);
  });
  document.querySelectorAll('.bnav .bn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.page === page);
  });
  if (page === 'kal') renderCalendar();
  if (page === 'verlauf') renderHistory();
  if (page === 'home') { renderAccounts(); updateManualDateHint(); }
  if (page === 'einst') renderSettingsPage();
  window.scrollTo({ top: 0 });
}

function renderAll() {
  renderAccounts();
  renderHistory();
  if (activePage === 'kal') renderCalendar();
  if (activePage === 'einst') renderSettingsPage();
  updateManualDateHint();
  renderAutoCreditMonthList();
}

function renderWithoutCalendar() {
  renderAccounts();
  renderHistory();
  updateManualDateHint();
}

function renderCalendar() {
  const grid = document.getElementById('calGrid');
  const title = document.getElementById('mTit');
  const stats = document.getElementById('mStat');
  if (!grid || !title) return;

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  title.textContent = `${MONTHS_DE[month]} ${year}`;

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  let startDow = firstDay.getDay();
  if (startDow === 0) startDow = 7;

  const today = todayKeyValue();
  let html = '';
  const counters = { work: 0, frei: 0, urlaub: 0, krank: 0, beton: 0, feiertag: 0, lehrgang: 0 };

  for (let i = 1; i < startDow; i++) html += '<div class="cd empty"></div>';

  for (let d = 1; d <= lastDay.getDate(); d++) {
    const date = new Date(year, month, d);
    const key = dateKey(date);
    const dow = date.getDay();
    const isWeekend = dow === 0 || dow === 6;
    const isToday = key === today;
    const entry = effectiveDayEntry(key);
    const typeInfo = DAY_TYPES[entry.type] || DAY_TYPES.frei;
    const holiday = HOLIDAYS_2026[key];
    const visual = getCalendarVisualMeta(key, entry);
    const stored = state.days[key];

    if (entry.type === 'urlaub') counters.urlaub++;
    else if (entry.type === 'krank') counters.krank++;
    else if (entry.type === 'beton') counters.beton++;
    else if (entry.type === 'feiertag') counters.feiertag++;
    else if (entry.type === 'lehrgang') counters.lehrgang++;
    else if (isWorkShiftType(entry.type)) counters.work++;
    else counters.frei++;

    const classes = [
      'cd', typeInfo.className,
      isToday ? 'today' : '', isWeekend ? 'weekend' : '',
      holiday ? 'holiday' : '', stored ? 'custom' : '',
      visual.classes
    ].filter(Boolean).join(' ');

    const noteSnippet = entry.note ? `<div class="cd-note">${entry.note.length > 18 ? entry.note.slice(0, 16) + '…' : entry.note}</div>` : '';

    html += `<div class="${classes}" style="${visual.style}" data-day="${key}">
      <div class="cd-num">${d}</div>
      <div class="cd-type">${typeInfo.short || ''}</div>
      ${noteSnippet}
    </div>`;
  }

  grid.innerHTML = html;

  if (stats) {
    const parts = [];
    if (counters.work) parts.push(`${counters.work} Schicht${counters.work > 1 ? 'en' : ''}`);
    if (counters.urlaub) parts.push(`${counters.urlaub} Urlaub`);
    if (counters.krank) parts.push(`${counters.krank} Krank`);
    if (counters.beton) parts.push(`${counters.beton} Beton`);
    if (counters.lehrgang) parts.push(`${counters.lehrgang} Lehrgang`);
    if (counters.feiertag) parts.push(`${counters.feiertag} Feiertag${counters.feiertag > 1 ? 'e' : ''}`);
    if (counters.frei) parts.push(`${counters.frei} Frei`);
    stats.textContent = parts.join(' · ') || '–';
  }

  grid.querySelectorAll('.cd[data-day]').forEach((cell) => {
    cell.onclick = () => openDayModal(cell.dataset.day);
  });
}

function openDayModal(key) {
  selectedDateKey = key;
  const entry = effectiveDayEntry(key);
  selectedDayType = entry.type || 'frei';
  selectedDayBooking = {
    targets: normalizeBookingTargetsList(entry.extraBookingTargets),
    betonMode: entry.betonMode || 'auto'
  };

  const date = new Date(`${key}T12:00:00`);
  document.getElementById('modalDate').textContent = prettyDateLong(date);

  const typGrid = document.getElementById('typGrid');
  typGrid.innerHTML = CALENDAR_MODAL_BUTTONS.map((btn) => {
    const isActive = btn.kind === 'type' && btn.value === selectedDayType;
    return `<button class="typ-btn ${btn.className} ${isActive ? 'sel' : ''}" data-btn-kind="${btn.kind}" data-btn-value="${btn.value}">${btn.label}</button>`;
  }).join('');

  typGrid.querySelectorAll('.typ-btn').forEach((el) => {
    el.onclick = () => handleModalButtonClick(el.dataset.btnKind, el.dataset.btnValue);
  });

  document.getElementById('dayNote').value = entry.note || '';
  document.getElementById('betonModeSelect').value = selectedDayBooking.betonMode;
  renderDayBookingOverview();
  document.getElementById('modalBg').classList.add('open');
  document.body.classList.add('modal-open');
}

function closeDayModal() {
  document.getElementById('modalBg').classList.remove('open');
  document.body.classList.remove('modal-open');
  selectedDateKey = null;
}

function handleModalButtonClick(kind, value) {
  if (kind === 'type') {
    selectedDayType = value;
    selectedDayBooking.targets = [];
    document.querySelectorAll('#typGrid .typ-btn').forEach((btn) => {
      btn.classList.toggle('sel', btn.dataset.btnKind === 'type' && btn.dataset.btnValue === value);
    });
  } else if (kind === 'beton') {
    selectedDayType = 'beton';
    const btnDef = CALENDAR_MODAL_BUTTONS.find((b) => b.value === value);
    if (btnDef) selectedDayBooking.betonMode = btnDef.betonMode || 'auto';
    document.querySelectorAll('#typGrid .typ-btn').forEach((btn) => {
      btn.classList.toggle('sel', btn.dataset.btnValue === 'beton' || btn.dataset.btnValue === value);
    });
  } else if (kind === 'ruest') {
    const btnDef = CALENDAR_MODAL_BUTTONS.find((b) => b.value === value);
    if (btnDef) selectedDayBooking.targets = normalizeBookingTargetsList([btnDef.konto]);
    document.querySelectorAll('#typGrid .typ-btn').forEach((btn) => {
      btn.classList.toggle('sel', btn.dataset.btnValue === value);
    });
  }
  document.getElementById('betonModeSelect').value = selectedDayBooking.betonMode;
  renderDayBookingOverview();
}

function saveDay() {
  if (!selectedDateKey) return;
  const key = selectedDateKey;
  const note = document.getElementById('dayNote').value.trim();
  const existing = state.days[key];

  if (existing) {
    revertLinkedBookings(existing.linkedBookingIds);
    revertDayDa2Bonus(existing);
  }

  const activeTargets = sanitizeDayBookingTargets(key, selectedDayType, selectedDayBooking.targets, selectedDayBooking.betonMode);
  const rules = getDayBookingRules(key, selectedDayType, activeTargets, selectedDayBooking.betonMode);
  const linkedIds = [];
  let da2BonusTotal = 0;

  rules.forEach((rule) => {
    const signed = rule.sign === '+' ? rule.amount : -rule.amount;
    const icon = rule.kind === 'bonus' ? '⚡' : (rule.sign === '+' ? '➕' : '➖');
    const bookingId = applyBookingToState({
      konto: rule.target,
      amount: signed,
      note: `${getSelectedCalendarActionLabel(selectedDayType, activeTargets)} · ${describeDayBookingRule(rule)}`,
      source: `Kalender ${key}`,
      icon,
      bookingDate: key
    });
    linkedIds.push(bookingId);
    if (rule.kind === 'bonus' && rule.target === 'da2') da2BonusTotal = Number((da2BonusTotal + rule.amount).toFixed(2));
  });

  state.days[key] = {
    type: selectedDayType, note,
    bookingTarget: activeTargets[0] || 'none', bookingTargets: activeTargets, extraBookingTargets: activeTargets,
    bookingSign: '+', bookingAmount: null, da2BonusAmount: da2BonusTotal,
    autoCreditAmount: 0, autoCreditApplied: false, autoCreditBookingId: null,
    betonMode: selectedDayBooking.betonMode,
    linkedBookingId: linkedIds[0] || null, linkedBookingIds: linkedIds
  };

  const day = state.days[key];
  if (!hasManualCalendarBookingRules(key, day)) applyDayAutoCreditIfDue(key, day);

  saveState(); renderAll(); closeDayModal(); showToast('Tag gespeichert');
}

function resetDay() {
  if (!selectedDateKey) return;
  const key = selectedDateKey;
  const existing = state.days[key];
  if (existing) {
    revertLinkedBookings(existing.linkedBookingIds);
    revertDayDa2Bonus(existing);
    delete state.days[key];
    saveState(); renderAll(); showToast('Eintrag gelöscht');
  }
  closeDayModal();
}

function renderSettingsPage() {
  renderDA1Months();
  renderAnnualCredits();
  renderAutoCreditMonthList();
  renderNotificationStatus();
}

function renderDA1Months() {
  const list = document.getElementById('da1List');
  if (!list) return;
  if (!state.da1months.length) { list.innerHTML = '<div class="empty">Noch keine DA1-Monate gespeichert</div>'; return; }
  list.innerHTML = state.da1months.map((e, i) => `
    <div class="list-item">
      <div><strong>${historyMonthLabel(e.month)}</strong> · ${fmt(e.value, 'da1')}h ${e.applied ? '✅ verrechnet' : '⏳ offen'}</div>
      <button class="vi-del" data-da1-del="${i}">×</button>
    </div>`).join('');
  list.querySelectorAll('[data-da1-del]').forEach((btn) => {
    btn.onclick = () => {
      const idx = Number(btn.dataset.da1Del);
      const entry = state.da1months[idx];
      if (entry?.applied) state.accounts.da1 = Number((state.accounts.da1 - Number(entry.value || 0)).toFixed(2));
      state.da1months.splice(idx, 1);
      saveState(); renderAll(); showToast('DA1-Monat gelöscht');
    };
  });
}

function renderAnnualCredits() {
  const list = document.getElementById('jgList');
  if (!list) return;
  if (!state.annualCredits.length) { list.innerHTML = '<div class="empty">Keine Jahresgutschriften vorhanden</div>'; return; }
  list.innerHTML = state.annualCredits.map((e, i) => `
    <div class="list-item">
      <div><strong>${e.label || 'Gutschrift'}</strong> · ${prettyDate(new Date(`${e.date}T12:00:00`))} · ${ACCOUNT_LABELS[e.konto] || e.konto} +${fmt(e.amount, e.konto)}${e.konto === 'url' ? 'T' : 'h'} ${e.applied ? '✅' : '⏳'}</div>
      <button class="vi-del" data-jg-del="${i}">×</button>
    </div>`).join('');
  list.querySelectorAll('[data-jg-del]').forEach((btn) => {
    btn.onclick = () => {
      const idx = Number(btn.dataset.jgDel);
      const entry = state.annualCredits[idx];
      if (entry?.applied) state.accounts[entry.konto] = Number((state.accounts[entry.konto] - Number(entry.amount || 0)).toFixed(2));
      state.annualCredits.splice(idx, 1);
      saveState(); renderAll(); showToast('Gutschrift gelöscht');
    };
  });
}

function renderAutoCreditMonthList() {
  const wrap = document.getElementById('autoCreditMonthList');
  if (!wrap) return;
  const months = {};
  Object.entries(state.days).forEach(([key, day]) => {
    if (!day.autoCreditApplied || !day.autoCreditAmount) return;
    const mk = key.slice(0, 7);
    if (!months[mk]) months[mk] = { total: 0, count: 0 };
    months[mk].total = Number((months[mk].total + day.autoCreditAmount).toFixed(2));
    months[mk].count++;
  });
  const sorted = Object.entries(months).sort((a, b) => b[0].localeCompare(a[0]));
  if (!sorted.length) { wrap.innerHTML = '<div class="empty">Noch keine automatischen Gutschriften</div>'; return; }
  wrap.innerHTML = sorted.map(([mk, data]) => `
    <div class="list-item">
      <div><strong>${historyMonthLabel(mk)}</strong> · ${data.count} Schicht${data.count > 1 ? 'en' : ''} · DA2 +${fmt(data.total, 'da2')}h</div>
    </div>`).join('');
}

let scheduledNotifications = [];

function renderNotificationStatus() {
  const statusEl = document.getElementById('notifStatus');
  const listEl = document.getElementById('notifScheduledList');
  if (!statusEl) return;
  if (!('Notification' in window)) { statusEl.textContent = 'Nicht unterstützt'; return; }
  statusEl.textContent = Notification.permission === 'granted' ? 'Aktiviert' : Notification.permission === 'denied' ? 'Blockiert' : 'Nicht aktiviert';
  if (listEl) {
    if (!scheduledNotifications.length) {
      listEl.innerHTML = '<div class="empty">Keine geplanten Benachrichtigungen</div>';
    } else {
      listEl.innerHTML = scheduledNotifications.map((n) =>
        `<div class="list-item"><div>${n.label} · ${prettyDate(new Date(n.time))}</div></div>`
      ).join('');
    }
  }
}

function initNotifications() {
  const btn = document.getElementById('notifEnableBtn');
  if (!btn) return;
  btn.onclick = () => {
    if (!('Notification' in window)) { showToast('Dein Browser unterstützt keine Benachrichtigungen'); return; }
    Notification.requestPermission().then((perm) => {
      renderNotificationStatus();
      showToast(perm === 'granted' ? 'Benachrichtigungen aktiviert' : 'Benachrichtigungen wurden nicht erlaubt');
      if (perm === 'granted') scheduleShiftNotifications();
    });
  };
}

function scheduleShiftNotifications() {
  scheduledNotifications = [];
  const today = todayKeyValue();
  const entry = effectiveDayEntry(today);
  if (!isWorkShiftType(entry.type)) return;
  const completionDate = getShiftCompletionDate(today, entry.type);
  if (!completionDate || Date.now() >= completionDate.getTime()) return;
  const delay = completionDate.getTime() - Date.now();
  const label = `Schicht beendet: ${DAY_TYPES[entry.type]?.label || entry.type}`;
  scheduledNotifications.push({ label, time: completionDate.getTime() });
  setTimeout(() => {
    if (Notification.permission === 'granted') {
      new Notification('Stunden · ZV31-2', { body: label, icon: './icon-192.png' });
    }
    applyAutomaticUpdates(); renderAll();
  }, Math.min(delay, 2147483647));
  renderNotificationStatus();
}

function restoreScheduledNotifications() {
  if ('Notification' in window && Notification.permission === 'granted') {
    scheduleShiftNotifications();
  }
}

function bindNav() {
  document.querySelectorAll('.bnav .bn').forEach((btn) => {
    btn.onclick = () => switchPage(btn.dataset.page);
  });
}

function bindCalendarControls() {
  document.getElementById('prevMonth').onclick = () => {
    currentMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1);
    renderCalendar();
  };
  document.getElementById('nextMonth').onclick = () => {
    currentMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1);
    renderCalendar();
  };
  document.getElementById('goToday').onclick = () => {
    currentMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
    renderCalendar();
  };
  document.getElementById('modalBg').onclick = (e) => {
    if (e.target.id === 'modalBg') closeDayModal();
  };
  document.querySelectorAll('[data-day-modal-close]').forEach((btn) => {
    btn.onclick = closeDayModal;
  });
  document.getElementById('saveDayBtn').onclick = saveDay;
  document.getElementById('resetDayBtn').onclick = resetDay;
  document.getElementById('betonModeSelect').onchange = (e) => {
    selectedDayBooking.betonMode = e.target.value;
    renderDayBookingOverview();
  };
  document.querySelectorAll('[data-day-modal-page]').forEach((btn) => {
    btn.onclick = () => { closeDayModal(); switchPage(btn.dataset.dayModalPage); };
  });
}

function bindSwipeNavigation() {
  document.addEventListener('touchstart', (e) => {
    if (e.target.closest('.modal-bg.open, .cal-grid, input, select, textarea')) return;
    touchStartPoint = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }, { passive: true });
  document.addEventListener('touchend', (e) => {
    if (!touchStartPoint) return;
    const dx = e.changedTouches[0].clientX - touchStartPoint.x;
    const dy = e.changedTouches[0].clientY - touchStartPoint.y;
    touchStartPoint = null;
    if (Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * 0.7) return;
    const idx = PAGE_ORDER.indexOf(activePage);
    if (dx < 0 && idx < PAGE_ORDER.length - 1) switchPage(PAGE_ORDER[idx + 1]);
    if (dx > 0 && idx > 0) switchPage(PAGE_ORDER[idx - 1]);
  }, { passive: true });
}

function bindPersistenceLifecycle() {
  window.addEventListener('storage', () => syncStateFromStorage(true));
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      syncStateFromStorage(true);
      applyAutomaticUpdates();
      renderAll();
    }
  });
  setInterval(() => {
    applyAutomaticUpdates();
    if (activePage === 'home') renderAccounts();
  }, 300000);
}

function bindSettings() {
  document.getElementById('saveSettings').onclick = () => {
    state.settings.urlaubTotal = Number(document.getElementById('urlaubTotal').value) || 27;
    state.settings.appTitle = document.getElementById('appTitle').value.trim() || 'Stunden · ZV31-2';
    saveState(); initHeader(); renderAll(); showToast('Einstellungen gespeichert');
  };
  document.getElementById('resetDemo').onclick = () => {
    if (!confirm('Alle Daten werden unwiderruflich gelöscht. Fortfahren?')) return;
    if (canUseLocalStorage()) {
      [STORAGE_KEY, STORAGE_BACKUP_KEY, ...LEGACY_KEYS].forEach((k) => localStorage.removeItem(k));
    }
    state = cloneData(DEFAULT_STATE);
    lastSavedStateJson = '';
    saveState(); initHeader(); renderAll(); switchPage('home');
    showToast('App wurde zurückgesetzt');
  };
  document.getElementById('saveAccounts').onclick = () => {
    const fields = { da1: 'setDA1', da2: 'setDA2', url: 'setUrl', meh: 'setMeh', ft: 'setFt' };
    Object.entries(fields).forEach(([konto, id]) => {
      const val = parseNum(document.getElementById(id).value);
      if (Number.isFinite(val)) state.accounts[konto] = val;
    });
    saveState(); renderAll(); showToast('Kontostände gespeichert');
  };
  document.getElementById('saveDA1MBtn').onclick = () => {
    const month = document.getElementById('da1Sel').value;
    const val = parseNum(document.getElementById('da1Val').value);
    if (!month || !Number.isFinite(val) || val <= 0) { showToast('Bitte Monat und Stunden eingeben'); return; }
    state.da1months.push({ month, value: val, applied: false });
    document.getElementById('da1Val').value = '';
    saveState(); renderSettingsPage(); showToast('DA1-Monat gespeichert');
  };
  document.getElementById('saveJGBtn').onclick = () => {
    const date = document.getElementById('jgDat').value;
    const val = parseNum(document.getElementById('jgVal').value);
    const konto = document.getElementById('jgKonto').value;
    const label = document.getElementById('jgNotiz').value.trim() || 'Gutschrift';
    if (!date || !Number.isFinite(val) || val <= 0) { showToast('Bitte Datum und Stunden eingeben'); return; }
    state.annualCredits.push({ date, amount: val, konto, label, applied: false });
    document.getElementById('jgVal').value = '';
    document.getElementById('jgNotiz').value = '';
    saveState(); renderSettingsPage(); applyAutomaticUpdates(); renderAll();
    showToast('Gutschrift gespeichert');
  };
  document.getElementById('exportBtn').onclick = () => {
    const json = JSON.stringify(state, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `stunden-backup-${todayKeyValue()}.json`; a.click();
    URL.revokeObjectURL(url);
    showToast('Export heruntergeladen');
  };
  document.getElementById('importFile').onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const imported = JSON.parse(ev.target.result);
        state = normalizeState(imported);
        saveState(); initHeader(); renderAll();
        showToast('Import erfolgreich');
      } catch (err) {
        showToast('Import fehlgeschlagen: ungültiges JSON');
        console.error(err);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };
  document.getElementById('clearHistoryBtn').onclick = () => {
    if (!confirm('Gesamten Verlauf löschen? Die Kontostände bleiben erhalten.')) return;
    state.history = [];
    Object.values(state.days).forEach((day) => { day.linkedBookingId = null; day.linkedBookingIds = []; });
    saveState(); renderAll(); showToast('Verlauf gelöscht');
  };
  document.getElementById('downloadTemplateBtn').onclick = () => {
    const csv = 'Datum;Typ;Notiz;Konto\n2027-01-04;spaet;Spätschicht;\n2027-01-05;fn;Früh+Nacht;\n2027-01-06;urlaub;Winterurlaub;url\n';
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'kalender-vorlage.csv'; a.click();
    URL.revokeObjectURL(url);
    showToast('Vorlage heruntergeladen');
  };
  document.getElementById('calendarImportFile').onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const info = document.getElementById('calendarImportInfo');
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        let rows = [];
        if (file.name.endsWith('.csv')) {
          const lines = ev.target.result.split(/\r?\n/).filter(Boolean);
          lines.shift();
          rows = lines.map((line) => {
            const cols = line.split(/[;,]/);
            return { datum: cols[0]?.trim(), typ: cols[1]?.trim(), notiz: cols[2]?.trim() || '', konto: cols[3]?.trim() || '' };
          });
        } else if (typeof XLSX !== 'undefined') {
          const wb = XLSX.read(ev.target.result, { type: 'array' });
          const sheet = wb.Sheets[wb.SheetNames[0]];
          const data = XLSX.utils.sheet_to_json(sheet, { defval: '' });
          rows = data.map((r) => ({
            datum: String(r.Datum || r.datum || '').trim(),
            typ: String(r.Typ || r.typ || '').trim().toLowerCase(),
            notiz: String(r.Notiz || r.notiz || '').trim(),
            konto: String(r.Konto || r.konto || '').trim().toLowerCase()
          }));
        }
        let imported = 0;
        rows.forEach((row) => {
          if (!/^\d{4}-\d{2}-\d{2}$/.test(row.datum)) return;
          if (!DAY_TYPES[row.typ]) return;
          state.days[row.datum] = {
            type: row.typ, note: row.notiz,
            bookingTarget: 'none', bookingTargets: [], extraBookingTargets: [],
            bookingSign: '+', bookingAmount: null, da2BonusAmount: 0,
            autoCreditAmount: 0, autoCreditApplied: false, autoCreditBookingId: null,
            betonMode: 'auto', linkedBookingId: null, linkedBookingIds: []
          };
          imported++;
        });
        saveState(); renderAll();
        if (info) info.textContent = `${imported} Tage importiert`;
        showToast(`${imported} Kalendertage importiert`);
      } catch (err) {
        if (info) info.textContent = 'Import fehlgeschlagen';
        showToast('Kalender-Import fehlgeschlagen');
        console.error(err);
      }
    };
    if (file.name.endsWith('.csv')) reader.readAsText(file);
    else reader.readAsArrayBuffer(file);
    e.target.value = '';
  };
}

function initInstallPrompt() {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const btn = document.getElementById('installBtn');
    btn.classList.remove('hidden');
    btn.onclick = () => {
      deferredInstallPrompt.prompt();
      deferredInstallPrompt.userChoice.then(() => { deferredInstallPrompt = null; btn.classList.add('hidden'); });
    };
  });
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (isIos && !isStandalone) document.getElementById('iosTip').classList.remove('hidden');
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch((err) => console.warn('SW-Registrierung fehlgeschlagen', err));
  }
}

function init() {
  applyAutomaticUpdates();
  initHeader();
  setSelectedKonto(selectedKonto);
  setSelectedPM(selectedPM);
  bindHomeControls();
  bindCalendarControls();
  bindNav();
  bindSwipeNavigation();
  bindPersistenceLifecycle();
  bindSettings();
  initInstallPrompt();
  registerServiceWorker();
  cancelEditMode(true);
  renderAll();
  initNotifications();
  restoreScheduledNotifications();
  if (!verifyShiftBonusConfig()) console.warn('Schichtbonus-Konfiguration prüfen');
}

document.addEventListener('DOMContentLoaded', init);
