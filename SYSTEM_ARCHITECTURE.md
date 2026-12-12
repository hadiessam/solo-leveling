# Solo Leveling Life OS · Player System

The Egypt & Remote Life OS uses the original Player System interface and the v53 engine. The player save schema is v6. The `agencyWorkspace` field retains its schema version 1 so previously saved agency, study and cash records still load. The monthly collected-income target is 30,000–50,000 EGP.

## Application and navigation

Open the app through a static HTTP server on localhost or an HTTPS origin. The Dashboard is the default route. The existing portal dock and section tabs route to Boss Raids, Courses, Vocabulary, Library and Expenses. Older workspace bookmarks resolve to those sections. Backup and restore are available in the original Diagnostics panel.

| File | Responsibility |
| --- | --- |
| `index.html`, `render.js` | Boot, script order, shared tab routing and the original player views |
| `workspace_catalog.js` | Fifteen ordered milestones, seven verified learning resources, sixteen B1–B2 terms and nine professional books |
| `workspace_model.js` | Workspace initialization, milestone validation, study progress, review intervals, transaction mutations and reports |
| `workspace_ui.js`, `styles.css` | Feature sections, filters and dialogs using the Player System styles and existing routing |
| `app.js`, `core_system.js`, `core_storage.js` | Player state, migration, save selection, IndexedDB, local backups and import/export |
| `core_xp.js`, `core_tasks.js`, `vocab.js` | Existing XP ledger, Cairo daily missions and shared vocabulary mastery |
| `expenses.js`, `life_finance.js` | Daily expense calendar, spending summary, emergency savings and runway |
| `sw.js`, `manifest.json` | Installable app and local cache for code, catalogs and images |

## Progression

Each agency milestone has two deliverables. The user saves a draft or explicitly confirms both deliverables, supplies evidence and clears the milestone. Clearing one unlocks the next, awards 100 XP to an existing player stat and removes 100 of 1,500 boss HP. The first paying client milestone requires a received transaction from the finance ledger. Delivery, repeatable acquisition and sustainable recurring revenue each require separate evidence. The raid uses self-reported evidence. Record payments through the finance ledger.

Courses and books support personal entries, notes and percentage progress. Reaching 100% records a completion date. Custom items can be edited and deleted. The Google Ads Search certification and matching original-library books use the original completion records and XP paths. Other completions use durable reward identifiers and the central XP engine. The original collections retain their history. Professional vocabulary cards include Arabic translations, English definitions and examples. Incorrect answers schedule a review the next day. Correct answers advance through intervals of 1, 3, 7, 14 and 30 days. Three consecutive correct reviews mark the term mastered through the original vocabulary engine. Pronunciation uses browser speech synthesis when available.

## Persistence and recovery

The app keeps the existing `soloV6` save and `solo_leveling_db` IndexedDB database. `S.agencyWorkspace` contains the version, raid evidence, earned reward IDs, study records, income transactions, transaction revisions, custom category names, optional opening balance, monthly budgets and named goals. Shared badges, XP, books, course completions, vocabulary mastery, original expense arrays and emergency savings retain their original storage locations. Empty workspaces start without recorded clients, payments or completions.

Opening an existing save attempts a one-time `sl_before_agency_v1` localStorage backup before applying the extension. Defaults are additive. A current v53 save bypasses retired relocation migrations. Startup reads the primary save, older keys and IndexedDB. An unreadable primary can recover from a durable copy or the emergency snapshot after preserving the original raw value. An incompatible workspace opens the restore screen. A fresh profile starts empty. Completion and finance edits use the shared save path. JSON export contains personal data in plaintext.

Use **Diagnostics → Export JSON Backup** for a portable copy. The import control inspects the selected JSON, checks its checksum when supplied, asks for confirmation and saves the previous local state before replacement. Recovery files from earlier versions without a checksum are also supported. A raw pre-upgrade snapshot is available in the browser's `sl_before_agency_v1` localStorage entry when the backup write succeeds.

## Finance

New income records use integer EGP piastres, a stable ID, an effective calendar date, category and reference. Expenses remain in the existing EGP-per-entry daily arrays and are converted to piastres for reporting. Historical daily totals are readable but protected from row editing. Recognized one-piastre “didn't spend anything” markers count as zero. Other small expenses retain their value.

- Collected movement equals received income minus expenses. Negative expenses are refunds. Expected and invoiced amounts are separate commitments. Convert an invoice to a receipt by editing the same record and setting its receipt date. Historical reports group the current record by its effective date. Edits retain the previous record in the save.
- Without a verified opening balance the dashboard labels the figure **recorded net cash flow**. With an opening balance, current cash includes that balance and actual movements from its start date through today in Cairo. Budgets, savings goals and emergency reserves are planning values and do not add money to cash.
- Reports accept a year, month, inclusive date range and category. Monthly budgets compare against total net spending for the selected month. Dated historical transactions remain in their original periods when an opening balance is set.
- Runway uses recorded emergency savings divided by fixed overhead, active subscriptions and net recorded expenses across the most recent 30 Cairo calendar days. Positive burn with zero savings gives zero runway. Nonpositive burn gives unknown runway. Recurring costs entered as overhead and also logged as variable spending will be counted twice, so enter each cost once.
- The transaction editor validates dates, two-decimal precision and supported amounts. Income cannot be negative. Actual receipts and expenses cannot be future-dated. Re-submitting a create ID or a stale edit is rejected. This is a single-player local ledger. It does not reconcile bank statements, issue invoices, handle FX or provide multi-device transaction merging.

## Offline and external services

The service worker caches the app shell, catalogs, portal backgrounds and raid artwork. The Pages build excludes the historical seed fixture, tests and archive from the published site. Installation waits for the required code to cache, and activation removes older Solo Leveling caches. Subsequent updates can be applied from the update prompt. Provider lessons, publisher sites and optional cloud sync require connectivity. See [course sources](COURSE_SOURCES.md) and [executed tests](TESTING.md).
