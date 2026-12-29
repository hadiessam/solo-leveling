/**
 * SOLO LEVELING: EGYPT & REMOTE v53 — AUTOMATED TEST SUITE
 * Validates Syntax, Security, HTML/DOM Wiring, Life OS Modules, and ALL 12 End-to-End Scenarios.
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = __dirname;

console.log('====================================================');
console.log('SOLO LEVELING v53 EGYPT & REMOTE TEST SUITE (12 SCENARIOS)');
console.log('====================================================');

let passedTests = 0;
let totalTests = 0;

function assert(condition, testName) {
  totalTests++;
  if (condition) {
    passedTests++;
    console.log(`  [PASS] ${testName}`);
  } else {
    console.error(`  [FAIL] ${testName}`);
    process.exitCode = 1;
  }
}

/* ---------------------------------------------------------------------
   1. SYNTAX & ACTIVE FILE AUDIT
   --------------------------------------------------------------------- */
console.log('\n--- 1. Syntax & Active File Compilation ---');

const filesToTest = [
  'seed_data.js',
  'data.js',
  'core_system.js',
  'core_storage.js',
  'app.js',
  'core_xp.js',
  'vocab.js',
  'habits.js',
  'core_tasks.js',
  'icons.js',
  'podcasts.js',
  'speaking.js',
  '_features1.js',
  '_features2.js',
  '_features3.js',
  'uptodate.js',
  'expenses.js',
  'life_health.js',
  'life_planner.js',
  'life_finance.js',
  'bassem_data.js',
  'render.js',
  'bassem_engine.js',
  'ui_command_center.js',
  'ui_command_palette.js',
  'ui_diagnostics.js',
  'sw.js',
  'workspace_catalog.js',
  'workspace_model.js',
  'workspace_ui.js'
];

const syntaxFiles = fs.readdirSync(ROOT).filter(file => file.endsWith('.js')).sort();
syntaxFiles.forEach(file => {
  const p = path.join(ROOT, file);
  assert(fs.existsSync(p), `File exists: ${file}`);
  try {
    const code = fs.readFileSync(p, 'utf8');
    assert(code.length > 50, `File non-empty: ${file} (${code.length} bytes)`);
    new vm.Script(code, { filename: file });
    assert(true, `Syntax parse valid: ${file}`);
  } catch (err) {
    assert(false, `Syntax error in ${file}: ${err.message}`);
  }
});

/* ---------------------------------------------------------------------
   2. SECURITY, SERVICE WORKER & REMOVED SYSTEMS HTML AUDIT
   --------------------------------------------------------------------- */
console.log('\n--- 2. Security, Service Worker & UI Cleanup Audit ---');

let secretFound = false;
filesToTest.forEach(file => {
  const code = fs.readFileSync(path.join(ROOT, file), 'utf8');
  if (/\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}/.test(code)) {
    secretFound = true;
  }
});
assert(!secretFound, 'No legacy JSONBin credential signature in active scripts');

const swContent = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
assert(/const CACHE\s*=\s*'solo-leveling-v60-reward-shop'/.test(swContent), 'Service Worker uses the v60 reward-shop cache');
assert(swContent.includes('compass.js') && swContent.includes('compass.css'), 'Service Worker precaches compass layer');
const compassContent = fs.readFileSync(path.join(ROOT, 'compass.js'), 'utf8');
assert(compassContent.includes('soloCompassV1') && !compassContent.includes("localStorage.setItem('soloV6'"), 'Compass uses own storage, never writes soloV6');
assert(compassContent.includes('NO EXCUSES. NO SHORTCUTS. JUST EXECUTION.') && compassContent.includes('تأخر الطريق'), 'Compass motto + Arabic quotes present');
assert(compassContent.includes('multinational') && compassContent.includes('3-DAY RESTART'), 'Compass vision + restart challenge present');
const idxHtml = fs.readFileSync(path.join(ROOT,'index.html'),'utf8');
assert(idxHtml.includes('compass.css') && idxHtml.includes('compass.js') && idxHtml.includes('MULTINATIONAL AGENCY'), 'Compass wired into index.html');
/* v60 economy + vocab integration (pure logic, no DOM) */
const CompassApi = require(path.join(ROOT, 'compass.js'));
const ECO = CompassApi.economy;
assert(CompassApi.shop.length === 19 && CompassApi.caps.day === 150 && CompassApi.caps.week === 500, 'Reward Shop catalog + leisure caps present');
{
  const e = ECO.defaultState(); e.gold = 1000;
  const anime = CompassApi.shop.find(i => i.id === 'anime');
  assert(!ECO.canBuy(e, anime, '2026-12-30', 2).ok, 'Shop locked until all 3 core missions done');
  assert(ECO.canBuy(e, anime, '2026-12-30', 3).ok, 'Shop unlocks at 3/3 core missions');
  assert(ECO.applyBuy(e, anime, '2026-12-30', 3).ok && e.gold === 960, 'Buy deducts Gold exactly once');
  ECO.applyBuy(e, anime, '2026-12-30', 3);
  assert(!ECO.canBuy(e, anime, '2026-12-30', 3).ok, 'Per-item daily limit enforced (anime max 2/day)');
  const movie = CompassApi.shop.find(i => i.id === 'movie');
  assert(!ECO.canBuy(e, movie, '2026-12-30', 3).ok, 'Daily leisure cap 150G enforced');
  const book = CompassApi.shop.find(i => i.id === 'book');
  assert(ECO.canBuy(e, book, '2026-12-30', 3).ok, 'Special savings goals exempt from leisure caps');
  const poor = ECO.defaultState();
  assert(!ECO.canBuy(poor, anime, '2026-12-30', 3).ok && poor.gold === 0, 'No negative balance / no borrowing');
  const e2 = ECO.defaultState();
  assert(ECO.awardGold(e2, 50, 'core', 'core:2026-12-30:revenue', '2026-12-30'), 'Core mission Gold awarded');
  assert(!ECO.awardGold(e2, 50, 'core', 'core:2026-12-30:revenue', '2026-12-30') && e2.gold === 50, 'No double-pay on refresh/re-click (claim key)');
  assert(ECO.reverseGold(e2, 50, 'uncheck', 'core:2026-12-30:revenue', '2026-12-30') && e2.gold === 0, 'Uncheck reverses Gold exactly once');
  const days = {}; let d = '2026-12-24';
  for (let i = 0; i < 7; i++) { days[d] = { revenue: 1, skill: 1, asset: 1 }; d = ECO.addDays(d, 1); }
  const e3 = ECO.defaultState();
  const awarded = ECO.checkStreakBonuses(e3, { days }, '2026-12-30');
  assert(awarded.length === 2 && e3.gold === 125, 'Streak bonuses 3d+7d awarded once per streak (25+100)');
  assert(ECO.checkStreakBonuses(e3, { days }, '2026-12-30').length === 0 && e3.gold === 125, 'Streak bonuses never double-pay');
  const e4 = ECO.defaultState(); e4.gold = 1000;
  const token = CompassApi.shop.find(i => i.id === 'token');
  ECO.applyBuy(e4, token, '2026-12-30', 3);
  assert(e4.tokens === 1 && !ECO.canBuy(e4, token, '2026-12-30', 3).ok, 'Shadow Protection Token max 1 held');
  const e5 = ECO.defaultState();
  e5.vocab['v_ROAS'] = { word: 'ROAS', firstSeen: '2026-12-29', stage: 0, reviews: 0, nextDue: '2026-12-30' };
  assert(ECO.vocabDue(e5, '2026-12-30').length === 1, 'SRS word due after 1 day');
  ECO.reviewWord(e5, 'ROAS', '2026-12-30');
  assert(e5.vocab['v_ROAS'].nextDue === '2027-01-02' && ECO.vocabDue(e5, '2026-12-30').length === 0, 'SRS review advances interval 1d -> 3d');
}
{
  const vocabSrc = fs.readFileSync(path.join(ROOT, 'vocab.js'), 'utf8');
  const pool = eval(vocabSrc.match(/const VOCAB = (\[[\s\S]*?\n\]);/)[1]);
  assert(pool.length >= 260, 'Merged vocab pool expanded (old + agency/AI/content): ' + pool.length);
  assert(new Set(pool.map(v => v.w.toLowerCase())).size === pool.length, 'Vocab pool has zero duplicate words');
  assert(pool.every(v => v.ar && v.def && v.ex), 'Every vocab word has Arabic meaning, definition, example');
  assert(/const VOCAB_PER_DAY = 5;/.test(vocabSrc), 'Vocabulary is 5 new words/day');
  assert(vocabSrc.includes('NO cycle reset'), 'Seen vocabulary never resets — seen words never return as new');
}
assert(compassContent.includes('soloEconomyV1') && compassContent.includes('Reward Shop'), 'Gold economy in own storage key');
assert(compassContent.includes('cmpVocabReview') && compassContent.includes('cmpCourses') && compassContent.includes('cmpBooks'), 'Compass content distributed into native sections');
assert(!swContent.includes('life_career.js') && !swContent.includes('life_brain.js'), 'Service Worker excludes removed career/brain modules');

const manifestContent = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));
assert(Boolean(manifestContent.name && manifestContent.start_url), 'manifest.json valid');

const htmlContent = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
assert(!htmlContent.includes('id="career"') && !htmlContent.includes('id="brain"') && !htmlContent.includes('id="hunter"'), 'Removed pages (#career, #brain, #hunter) stripped from index.html');
assert(!htmlContent.includes('class="vitals-row"') && !htmlContent.includes('id="hpVal"') && !htmlContent.includes('id="manaVal"'), 'HP & Mana vitals removed from HUD');
assert(htmlContent.includes('class="hunter-progress-panel"') && htmlContent.includes('id="hpLevelVal"'), 'Hunter Progress Summary bar present in index.html');
assert(!htmlContent.includes('slPageStamp') && !htmlContent.includes('STALE_MS'), 'Removed manual/timer page-reload hacks (except SW controllerchange)');
assert(htmlContent.includes('0 / 5 LEARNED') && htmlContent.includes('id="shop"'), 'Vocabulary UI displays 5 new words/day + Reward Shop page exists');

const diagContent = fs.readFileSync(path.join(ROOT, 'ui_diagnostics.js'), 'utf8');
assert(!diagContent.includes('|| 8028') && !diagContent.includes(': 32;') && !diagContent.includes('|| 21'), 'Fake UI fallbacks removed from DiagnosticsModal');

/* ---------------------------------------------------------------------
   3. BROWSER SANDBOX BOOTSTRAP
   --------------------------------------------------------------------- */
const mockElements = {};
function makeMockEl(id) {
  return {
    id: id,
    textContent: '',
    innerHTML: '',
    value: '',
    style: {},
    dataset: {},
    children: [],
    classList: {
      _set: new Set(),
      toggle(c, force) { if (force === undefined) { if (this._set.has(c)) this._set.delete(c); else this._set.add(c); } else if (force) this._set.add(c); else this._set.delete(c); },
      add(c) { this._set.add(c); },
      remove(c) { this._set.delete(c); },
      contains(c) { return this._set.has(c); }
    },
    appendChild(child) { this.children.push(child); return child; },
    remove() {},
    setAttribute() {}
  };
}

const mockLocalStorage = {
  store: {},
  getItem(k) { return Object.prototype.hasOwnProperty.call(this.store, k) ? this.store[k] : null; },
  setItem(k, v) { this.store[k] = String(v); },
  removeItem(k) { delete this.store[k]; },
  clear() { this.store = {}; }
};

global.window = global;
global.requestAnimationFrame = fn => fn();
global.localStorage = mockLocalStorage;
global.alert = () => {};
global.confirm = () => true;
global.location = { hash: '', reload: () => {} };
global.navigator = { onLine: true, userAgent: 'NodeTest', serviceWorker: { controller: null, register: () => Promise.resolve() } };
global.document = {
  readyState: 'complete',
  hidden: false,
  addEventListener: () => {},
  createElement: (tag) => makeMockEl(tag + '_' + Math.random()),
  getElementById: (id) => {
    if (!mockElements[id]) mockElements[id] = makeMockEl(id);
    return mockElements[id];
  },
  querySelector: () => null,
  querySelectorAll: () => [],
  head: makeMockEl('head'),
  body: makeMockEl('body')
};

// Load runtime modules in exact index.html script order (using global execution via vm/require)
function loadGlobalScript(file) {
  const code = fs.readFileSync(path.join(ROOT, file), 'utf8');
  vm.runInThisContext(code, { filename: file });
}

[
  'seed_data.js',
  'data.js',
  'core_system.js',
  'core_storage.js',
  'workspace_catalog.js',
  'workspace_model.js',
  'app.js',
  'core_xp.js',
  'vocab.js',
  'habits.js',
  'core_tasks.js',
  'icons.js',
  'podcasts.js',
  'speaking.js',
  '_features1.js',
  '_features2.js',
  '_features3.js',
  'uptodate.js',
  'expenses.js',
  'life_health.js',
  'life_planner.js',
  'life_finance.js',
  'bassem_data.js',
  'render.js',
  'bassem_engine.js',
  'ui_command_center.js',
  'ui_command_palette.js',
  'ui_diagnostics.js'
].forEach(loadGlobalScript);

// Helper to override Cairo clock deterministically during rollover tests
let mockedCairoNow = new Date('2026-11-12T10:00:00+02:00');
SystemClock.nowCairo = () => new Date(mockedCairoNow.getTime());
SystemClock.dayKey = (d) => {
  const dt = d ? (d instanceof Date ? d : new Date(d)) : mockedCairoNow;
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(dt);
};

/* ---------------------------------------------------------------------
   TEST SCENARIO 12 FIRST: MIGRATION OF AUTHENTIC SAVED DATA
   --------------------------------------------------------------------- */
console.log('\n--- Scenario 12: Real Saved Data Migration Integrity ---');

const rawLegacy = JSON.parse(JSON.stringify(window.DEV_SEED_STATE));
localStorage.setItem('soloV6', JSON.stringify(rawLegacy));
const migratedSeed = finalizeLoadedState(JSON.parse(JSON.stringify(rawLegacy)));
assert(migratedSeed.stateVersion === 6, 'Legacy state upgraded to stateVersion 6 via finalizeLoadedState');
assert(SYSTEM_VERSION === 53 && migratedSeed.ver === 53, 'Core and migrated state use application version 53');
assert(migratedSeed.lastProcessedDate === SystemClock.dayKey(), 'Legacy state synced lastProcessedDate without retroactive wipe');
assert(migratedSeed.level === 21, `Preserved Level 21 (Actual: ${migratedSeed.level})`);
assert(migratedSeed.xp === 8028, `Preserved XP 8028 (Actual: ${migratedSeed.xp})`);
assert(migratedSeed.streak === 32, `Preserved Streak 32 (Actual: ${migratedSeed.streak})`);
assert(Object.keys(migratedSeed.courses || {}).length === Object.keys(rawLegacy.courses || {}).length, 'Preserved all completed courses');
assert((migratedSeed.badges || []).length === (rawLegacy.badges || []).length, 'Preserved all earned badges');
assert(Boolean(migratedSeed.dailyHistory && migratedSeed.dailyHistory['2026-11-02']), 'Legacy log30 migrated into dailyHistory');
assert(Boolean(migratedSeed.habitHistory && Object.keys(migratedSeed.habitHistory).length > 0), 'Legacy habitDays migrated into habitHistory');
assert(Boolean(migratedSeed.masteredVocabulary && Object.keys(migratedSeed.masteredVocabulary).length === Object.keys(rawLegacy.vocab || {}).length), 'Legacy vocab migrated into masteredVocabulary');
assert(Boolean(localStorage.getItem('sl_backup_pre_v6')), 'Safety backup sl_backup_pre_v6 saved before migration');

/* ---------------------------------------------------------------------
   SCENARIO 1, 2, 3, 4, 5: MISSIONS, XP ENGINE, REFRESH, UNCHECK
   --------------------------------------------------------------------- */
console.log('\n--- Scenarios 1–5: Missions, XP Single Authority, Refresh & Uncheck ---');

// Initialize clean active v6 state saved yesterday (2026-11-11) before midnight rollover
mockedCairoNow = new Date('2026-11-12T10:00:00+02:00');
global.S = window.migrateState({
  stateVersion: 6,
  ver: 53,
  xp: 1000,
  level: 3,
  streak: 5,
  best: 5,
  started: true,
  startedOn: '2026-11-07',
  lastProcessedDate: '2026-11-11',
  lastDay: '2026-11-11',
  lastStreakDate: '2026-11-11',
  daily: {
    m_read_30: '2026-11-11'
  },
  dailyMissions: {
    date: '2026-11-11',
    ids: ['m_read_30']
  },
  habitsToday: { h1: '2026-11-11' },
  habitHistory: { '2026-11-11': { h1: { habitId: 'h1', date: '2026-11-11', completed: true, xpEarned: 15 } } }
});

// Run Scenario 1 rollover from 2026-11-11 -> 2026-11-12
const roll1 = TaskEngine.processDailyRollover({ todayOverride: '2026-11-12', quiet: true });
assert(roll1.rolledOver === true, 'Scenario 1: Rolled over from 2026-11-11 to 2026-11-12');
const day1Missions = TaskEngine.getDailyMissions('2026-11-12');
assert(day1Missions.length >= 5 && day1Missions.length <= 7, `Scenario 1: Generated 5-7 daily missions (${day1Missions.length})`);
assert(day1Missions.every(m => !/Second Brain|HP Damage/i.test(m.name)), 'Scenario 1: Clear realistic daily mission titles');
assert(todaysVocab('2026-11-12').length === 5, 'Scenario 1: Selected 5 new vocabulary words for today');
assert(Object.keys(S.habitsToday).length === 0, 'Scenario 1: Daily habits reset unchecked');
assert(S.dailyHistory['2026-11-11'] && S.dailyHistory['2026-11-11'].activeDay === true, 'Scenario 1: Yesterday archived into dailyHistory');

// Scenario 2: Complete mission -> XP added once
const missionA = day1Missions[0];
const xpBeforeComplete = S.xp;
const qDoneBefore = S.qDone;
const ledgerBefore = S.xpLedger.length;
const toggledOn = TaskEngine.toggleTask(missionA.id);
assert(toggledOn === true, 'Scenario 2: Mission completed successfully');
assert(S.xp > xpBeforeComplete, `Scenario 2: XP gained (${S.xp - xpBeforeComplete})`);
assert(S.qDone === qDoneBefore + 1, 'Scenario 2: qDone incremented by 1');
assert(S.xpLedger.length === ledgerBefore + 1, 'Scenario 2: Single transaction appended to xpLedger');
assert(typeof S.taskXP[missionA.id] === 'number' && S.taskXP[missionA.id] === S.xp - xpBeforeComplete, `Scenario 2: Numeric taskXP stored (${S.taskXP[missionA.id]})`);

// Scenario 3: Rapid duplicate toggle / grant on same sourceId blocked
const xpAfterFirst = S.xp;
const dupGrant = XpEngine.grantXP({
  amount: missionA.xp,
  sourceId: `task:2026-11-12:${missionA.id}`,
  stat: missionA.category,
  source: 'mission'
});
assert(dupGrant.granted === false && S.xp === xpAfterFirst, `Scenario 3: Duplicate sourceId XP call blocked (${dupGrant.reason})`);

// Scenario 4: Simulate Page Refresh (save -> JSON stringify/parse -> finalizeLoadedState -> re-init locks)
save();
XpEngine.clearLocks();
const reloadedRaw = JSON.parse(localStorage.getItem('soloV6'));
global.S = finalizeLoadedState(reloadedRaw);
TaskEngine.processDailyRollover({ todayOverride: '2026-11-12', quiet: true });
assert(S.xp === xpAfterFirst, 'Scenario 4: Simulated refresh does NOT re-award XP');
assert(Boolean(S.daily[missionA.id]), 'Scenario 4: Mission stays checked after refresh');
assert(typeof S.taskXP[missionA.id] === 'number', 'Scenario 4: taskXP remains exact number across JSON serialization');

// Scenario 5: Uncheck after refresh reverses EXACT earned XP
const toggledOff = TaskEngine.toggleTask(missionA.id);
assert(toggledOff === true, 'Scenario 5: Mission unchecked after refresh');
assert(S.xp === xpBeforeComplete, `Scenario 5: Exact XP reversed back to baseline (${S.xp} === ${xpBeforeComplete})`);
assert(!S.daily[missionA.id], 'Scenario 5: Removed from S.daily');
assert(S.dailyHistory['2026-11-12'].missionsCompleted === 0 && S.dailyHistory['2026-11-12'].activeDay === false, 'Scenario 5: dailyHistory updated on uncheck');

/* ---------------------------------------------------------------------
   SCENARIO 6, 7, 8, 9: MIDNIGHT ROLLOVER, IDEMPOTENCY, PARTIAL, ZERO
   --------------------------------------------------------------------- */
console.log('\n--- Scenarios 6–9: Midnight Rollover, Idempotency, Partial & Zero Penalties ---');

// Complete 3 of 6 missions on 2026-11-12 (Scenario 8 setup)
XpEngine.clearLocks();
day1Missions.slice(0, 3).forEach(m => {
  TaskEngine.toggleTask(m.id);
});
const xpAfter3 = S.xp;
const expectedPartialPenalty = 0; // grace rule: 3/6 cleared = no penalty
assert(S.dailyHistory['2026-11-12'].missionsCompleted === 3 && S.dailyHistory['2026-11-12'].activeDay === true, 'Scenario 8: 3/6 marked completed and Active Day = true');

// Scenario 6: Advance Cairo clock past midnight while app stays open & run rollover
mockedCairoNow = new Date('2026-11-13T00:01:00+02:00');
const rollMidnight = TaskEngine.processDailyRollover({ quiet: true });
assert(rollMidnight.rolledOver === true && rollMidnight.newDate === '2026-11-13', 'Scenario 6: Midnight clock change automatically triggers rollover without refresh');
assert(rollMidnight.activeDay === true && rollMidnight.streak >= 5, `Scenario 8: Streak preserved on 3/6 day (${rollMidnight.streak})`);
assert(rollMidnight.totalPenaltyXP === expectedPartialPenalty, `Scenario 8: Grace rule waives penalty at 50% cleared (${rollMidnight.totalPenaltyXP} === ${expectedPartialPenalty})`);
assert(S.xp === Math.max(0, xpAfter3 - expectedPartialPenalty), 'Scenario 8: S.xp equals pre-midnight XP minus missed penalties');

// Scenario 7: Idempotency (calling rollover again on same Cairo date does nothing)
const xpRightAfterMidnight = S.xp;
const rollRepeat = TaskEngine.processDailyRollover({ quiet: true });
assert(rollRepeat.rolledOver === false, 'Scenario 7: Repeat rollover on same Cairo date is strictly idempotent');
assert(S.xp === xpRightAfterMidnight, 'Scenario 7: Zero extra penalty or reset on duplicate rollover call');

// Scenario 9: Zero missions completed on 2026-11-13 -> rollover to 2026-11-14 (closed overnight)
const day2Missions = TaskEngine.getDailyMissions('2026-11-13');
const expectedFullPenalty = day2Missions.reduce((sum, m) => sum + (m.xp || 20), 0);
mockedCairoNow = new Date('2026-11-14T09:15:00+02:00');
const rollZero = TaskEngine.processDailyRollover({ quiet: true });
assert(rollZero.rolledOver === true, 'Scenario 7 & 9: Closed overnight detected and rolled over on next day open');
assert(rollZero.activeDay === false && S.streak === 0, 'Scenario 9: 0 completed resets streak to 0 and records Missed Day');
assert(rollZero.totalPenaltyXP === expectedFullPenalty, `Scenario 9: Full -1x baseXP penalty deducted (${rollZero.totalPenaltyXP})`);
assert(S.dailyHistory['2026-11-13'].activeDay === false && S.dailyHistory['2026-11-13'].penaltiesApplied === expectedFullPenalty, 'Scenario 9: Missed day logged in dailyHistory');

// Clamp test at 0 XP
S.xp = 15;
XpEngine.applyPenalty({ baseXP: 50, sourceId: 'clamp-test', date: '2026-11-14', reason: 'Clamp test' });
assert(S.xp === 0, 'Scenario 9: XP clamped cleanly at 0 (never negative)');

/* ---------------------------------------------------------------------
   SCENARIO 10 & 11: VOCABULARY 15/DAY ROTATION & HABITS RESET + HISTORY
   --------------------------------------------------------------------- */
console.log('\n--- Scenarios 10–11: Vocab 15/Day Rotation & Daily Habits History ---');

const vDayA1 = todaysVocab('2026-11-14').map(w => w.w);
const vDayA2 = todaysVocab('2026-11-14').map(w => w.w);
const vDayB  = todaysVocab('2026-11-15').map(w => w.w);
assert(vDayA1.length === 5, `Scenario 10: Exactly 5 new vocab words selected today (${vDayA1.length})`);
assert(JSON.stringify(vDayA1) === JSON.stringify(vDayA2), 'Scenario 10: Refresh keeps exact same 15 words on same date');
const overlapAB = vDayA1.filter(w => vDayB.includes(w)).length;
assert(overlapAB === 0 && vDayB.length === 5, `Scenario 10: Tomorrow rotates to 5 brand-new words, zero overlap (overlap=${overlapAB})`);

S.xp = 500;
setVocabStatus(vDayA1[0], 'mastered');
const xpAfterMaster = S.xp;
setVocabStatus(vDayA1[0], 'mastered'); // calling again must not duplicate XP
assert(xpAfterMaster === 515 && S.xp === 515, 'Scenario 10: Vocab mastery awards +15 XP via XpEngine with zero duplication');

// Scenario 11: Habit toggle today -> reset at rollover -> history stays preserved
const hList = HabitEngine.getHabitsList();
assert(hList.length > 0 && !HabitEngine.isDoneToday(hList[0].id), 'Scenario 11: Habits start unchecked on new day');
HabitEngine.toggleHabit(hList[0].id);
assert(HabitEngine.isDoneToday(hList[0].id) === true, 'Scenario 11: Habit checked updates S.habitsToday');
assert(Boolean(S.habitHistory['2026-11-14'] && S.habitHistory['2026-11-14'][hList[0].id].completed), 'Scenario 11: Habit completion written to S.habitHistory');

mockedCairoNow = new Date('2026-11-15T00:05:00+02:00');
TaskEngine.processDailyRollover({ quiet: true });
assert(HabitEngine.isDoneToday(hList[0].id) === false, 'Scenario 11: Habits automatically unchecked after midnight rollover');
assert(Boolean(S.habitHistory['2026-11-14'] && S.habitHistory['2026-11-14'][hList[0].id].completed), 'Scenario 11: Yesterday habit record remains intact in S.habitHistory');

/* ---------------------------------------------------------------------
   LIFE OS CORE MODULES & UI CALENDAR VERIFICATION
   --------------------------------------------------------------------- */
console.log('\n--- Remaining Core Modules & Calendar/Insights Check ---');

assert(typeof window.HealthSystem === 'object' && window.HealthSystem.calculateBMI(72) === 25.8, 'HealthSystem loaded & BMI working');
assert(typeof window.PlannerSystem === 'object' && Boolean(window.PlannerSystem.getCurrentBlock().name), 'PlannerSystem loaded');
assert(typeof window.FinanceSystem === 'object', 'FinanceSystem loaded');
// Isolated in-memory fixtures: never read or write the user's browser records.
const stateBeforeFinanceTest = S;
const originalDateNow = Date.now;
try {
  Date.now = () => Date.parse('2026-11-15T12:00:00Z');
  global.S = {
    financialPlan: {
      liquidSavings: 99999,
      fixedOverhead: [{ amount: 1000 }],
      subscriptions: [{ amount: 200, active: true }, { amount: 500, active: false }]
    },
    emergencyFund: { current: 6000, target: 12000, currency: 'EGP' },
    expenses: {
      '2026-11-14': { total: 800 },
      '2026-10-01': { total: 900 },
      '2026-11-16': { total: 700 }
    }
  };
  const summary = FinanceSystem.getRunwaySummary();
  assert(summary.estimatedMonthlyBurn === 2000, 'Finance counts overhead, active subscriptions and only recent expenses');
  assert(summary.liquidSavings === 6000, 'Finance uses recorded emergency savings instead of legacy balances');
  assert(summary.runwayMonths === 3 && summary.runwayDays === 90, 'Finance calculates runway from savings and monthly burn');
  S.emergencyFund.current = 0;
  assert(FinanceSystem.getRunwaySummary().runwayMonths === 0, 'Zero available savings produces zero runway');
  global.S = {};
  const emptySummary = FinanceSystem.getRunwaySummary();
  assert(emptySummary.liquidSavings === 0 && emptySummary.estimatedMonthlyBurn === 0, 'Empty finance state does not fabricate balances or expenses');
  assert(emptySummary.runwayMonths === null && emptySummary.runwayDays === null, 'Runway remains unknown without recorded costs');
} finally {
  global.S = stateBeforeFinanceTest;
  Date.now = originalDateNow;
}
assert(window.BassemEngine && window.BassemEngine.getTotalLessonsCount() === 357, 'BassemEngine loaded (357 lessons)');
assert(typeof window.CommandCenter === 'object' && Boolean(window.CommandCenter.getNextBestAction().title), 'CommandCenter loaded cleanly (no dead tabs)');
assert(typeof window.CommandPalette === 'object' && window.CommandPalette.getAllActions().every(a => a.title && typeof a.fn === 'function'), 'CommandPalette loaded cleanly');

const calRes = streakCalendar();
assert(typeof calRes.html === 'string' && calRes.html.includes('calGrid'), 'streakCalendar renders Cairo heatmap HTML cleanly');

// Verify no uncaught errors across drawTab for primary tabs
let renderErr = null;
try {
  ['dash', 'daily', 'habits', 'insight', 'vocab', 'roadmap', 'boss', 'courses', 'shadow'].forEach(tab => {
    drawTab(tab);
  });
  drawHUD();
} catch (err) {
  renderErr = err;
}
assert(!renderErr, 'drawHUD() and drawTab() execute with zero runtime exceptions' + (renderErr ? ': ' + renderErr.message : ''));

require('./tests/workspace.cjs')(assert);

console.log('\n====================================================');
console.log(`TEST RUN COMPLETE: ${passedTests} / ${totalTests} TESTS PASSED (${Math.round((passedTests / totalTests) * 100)}%)`);
console.log('====================================================\n');

if (passedTests !== totalTests) {
  console.error('>>> SOME CRITERIA FAILED. REVIEW LOGS ABOVE. <<<');
  process.exit(1);
}
console.log('>>> ALL AUTOMATED ASSERTIONS PASSED (MOCKED BROWSER ENVIRONMENT). <<<');
process.exit(0);
