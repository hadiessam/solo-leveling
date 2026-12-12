# Solo Leveling Life OS · Verification

Verified on `solo-leveling-agency-expansion` with Node.js v22.23.2 and headless Google Chrome on Windows.

| Check | Executed result |
| --- | --- |
| Node syntax check on every root JavaScript file | 33 passed |
| Node syntax check on both test helpers under `tests/` | 2 passed |
| `node test_master_life_os.js` | 235/235 assertions passed |
| `node tests/browser_smoke.cjs` | 31/31 checks passed in headless Chrome |
| Browser suite against staged Pages publish files at `/solo-leveling/` | 31/31 checks passed |
| `git diff --check` | Passed |

## Reproduce

Run these commands in PowerShell from the checkout root. The browser runner uses a temporary profile and serves `/solo-leveling/` on a local loopback port. Set `CHROME_BIN` to use a different installed Chromium executable. Set `SOLO_LEVELING_SITE_DIR` to run against a staged static site. The staging check applies the tracked asset list and the include/exclude rules in `_config.yml`.

```powershell
$scripts = @(Get-ChildItem -File -Filter *.js) + @(Get-ChildItem tests -File -Filter *.cjs)
foreach ($script in $scripts) {
    node --check $script.FullName
    if ($LASTEXITCODE) { throw "Syntax failure in $($script.Name)" }
}
node test_master_life_os.js
node tests/browser_smoke.cjs
git diff --check
```

The Node harness resolves the checkout from its own directory. It uses a mocked DOM, in-memory localStorage, the historical seed fixture and isolated test records. The production app starts a new profile without applying that seed.

## Covered behavior

- Existing Cairo day rollover, missed-mission penalties, XP deduplication and reversal, vocabulary rotation, habits, original library and active-module wiring.
- Migration of saved XP, level, streak, preferences, course and book history, expenses, badges, career records and the Egypt/remote income target. Repeating workspace initialization preserves existing records.
- Evidence and predecessor requirements across fifteen agency milestones, recorded payment linkage for the first client, draft progress, player stat XP, achievements and unchanged ledger totals after clearing milestones.
- Course and book creation, editing, completion dates, notes, deletion and reload. Shared historical book and course completions are recognized. Professional vocabulary tests cover custom entries, quizzes, review spacing, difficult terms and shared mastery.
- Expected → invoiced → received transitions, duplicate creates and stale edits, missing or impossible dates, future cash entries, zero amounts, negative expense refunds, exact two-decimal amounts, multiple reporting periods, budgets, savings, verified opening balances, historical daily totals and genuine one-piastre expenses.
- Original Dashboard, HUD and portal dock at startup, all original portal tabs at 1440, 820, 390 and 320 CSS pixels, previous workspace bookmarks, browser Back, course search, flashcards, quizzes, mission and habit completion, original sound settings and Diagnostics.
- Shared expense calendar and ledger, one card for each linked course or book, and offline reload of original and merged progress. The browser runner tests missing and malformed localStorage in its temporary profile, confirms IndexedDB recovery and preservation of the malformed value, and verifies a pre-expansion save upgrade. It checks backup checksums and records uncaught exceptions and console errors.

## Coverage limits

The browser widths simulate desktop, tablet and mobile in Chromium. Physical-device checks, Safari, Firefox, screen readers, pronunciation audio quality, live third-party enrollment, certificate issuance, cloud synchronization and long-running multi-device use were outside the executed tests. Financial tests use fixtures. No personal browser profile, bank account or real client record is required.
