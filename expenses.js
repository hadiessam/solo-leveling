/* =====================================================================
   SOLO LEVELING — MONEY EXPENSES CALENDAR & FINANCIAL MEMORY LEDGER
   Track daily spending, navigate past records, and search financial memory.
   ===================================================================== */

const EXPENSE_CATEGORIES = {
  food:          { label: 'Food & Drinks',       icon: '🍕', color: '#ff6b6b' },
  transport:     { label: 'Transport & Travel',   icon: '🚗', color: '#4ecdc4' },
  bills:         { label: 'Bills & Utilities',   icon: '💡', color: '#ffe66d' },
  shopping:      { label: 'Shopping & Gear',     icon: '🛍️', color: '#a29bfe' },
  health:        { label: 'Health & Medical',    icon: '💊', color: '#fd79a8' },
  education:     { label: 'Education & Courses', icon: '📚', color: '#00b894' },
  entertainment: { label: 'Entertainment & Fun', icon: '🎮', color: '#e17055' },
  other:         { label: 'Other & General',     icon: '📦', color: '#b2bec3' }
};

let expNavYear = null;
let expNavMonth = null; // 0-11
let expSelectedDate = null;

function expenseRows(date){
  const bucket=S.expenses?.[date];
  if(Array.isArray(bucket)) return bucket;
  return bucket?.total!=null ? [{amount:Number(bucket.total),category:'other',note:'Historical daily total'}] : [];
}

function initExpenseNav(){
  const [year,month] = dayKey().split('-').map(Number);
  if(expNavYear === null || expNavMonth === null){
    const curYear = year;
    const curMonth = month - 1;
    const curKey = curYear + '-' + String(curMonth + 1).padStart(2, '0');

    // Check if current month has any expenses
    let hasCurMonthExpenses = false;
    if(S && S.expenses){
      for(const k of Object.keys(S.expenses)){
        if(k.startsWith(curKey)){
          hasCurMonthExpenses = true;
          break;
        }
      }
    }

    if(!hasCurMonthExpenses && Object.keys(S.expenses || {}).some(AgencyOS.validDate)){
      // Default to latest month that has logged data (e.g. October 2026)
      const sortedKeys = Object.keys(S.expenses).filter(AgencyOS.validDate).sort();
      const latestKey = sortedKeys[sortedKeys.length - 1];
      const parts = latestKey.split('-');
      expNavYear = parseInt(parts[0], 10);
      expNavMonth = parseInt(parts[1], 10) - 1;
      expSelectedDate = latestKey;
    } else {
      expNavYear = curYear;
      expNavMonth = curMonth;
      expSelectedDate = dayKey();
    }
  }

  if(!expSelectedDate){
    expSelectedDate = dayKey();
  }
}

function changeExpenseMonth(delta){
  initExpenseNav();
  expNavMonth += delta;
  if(expNavMonth < 0){
    expNavMonth = 11;
    expNavYear--;
  } else if(expNavMonth > 11){
    expNavMonth = 0;
    expNavYear++;
  }
  drawExpenses();
}

function jumpExpenseToToday(){
  const [year,month] = dayKey().split('-').map(Number);
  expNavYear = year;
  expNavMonth = month - 1;
  expSelectedDate = dayKey();
  const inp = document.getElementById('expenseDate');
  if(inp) inp.value = expSelectedDate;
  drawExpenses();
}

function selectExpenseDate(dateKey){
  expSelectedDate = dateKey;
  const inp = document.getElementById('expenseDate');
  if(inp) inp.value = dateKey;
  drawExpenseCalendar();
}

function drawExpenses(){
  initExpenseNav();
  drawExpenseCalendar();
  drawExpenseSummary();
  WorkspaceUI.drawFinance();
}

function drawExpenseCalendar(){
  const el = document.getElementById('expenseCalendar');
  if(!el) return;

  initExpenseNav();

  const monthNames = [
    'January','February','March','April','May','June',
    'July','August','September','October','November','December'
  ];
  const monthNamesAr = [
    'يناير','فبراير','مارس','أبريل','مايو','يونيو',
    'يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'
  ];

  const year = expNavYear;
  const month = expNavMonth;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  // Calculate month spend stats
  const mPrefix = year + '-' + String(month + 1).padStart(2, '0');
  let monthTotal = 0;
  let loggedDaysCount = 0;

  if(S && S.expenses){
    Object.keys(S.expenses).forEach(function(k){
      if(k.startsWith(mPrefix)){
        const list = expenseRows(k);
        if(list.length > 0){
          loggedDaysCount++;
          list.forEach(function(e){ monthTotal += AgencyOS.expenseAmount(e); });
        }
      }
    });
  }

  let html = '<div class="exp-nav-bar">';
  html += '<button class="xbtn exp-nav-btn" onclick="changeExpenseMonth(-1)">◀ ' + (month === 0 ? 'December' : monthNames[month - 1]) + '</button>';
  html += '<div class="exp-nav-center">';
  html += '<h3 class="exp-nav-title">' + monthNames[month] + ' ' + year + ' <span class="exp-nav-ar">(' + monthNamesAr[month] + ')</span></h3>';
  html += '<div class="exp-nav-sub">' + loggedDaysCount + ' days logged &middot; ' + monthTotal.toFixed(2) + ' EGP total</div>';
  html += '</div>';
  html += '<div class="exp-nav-actions">';
  html += '<button class="xbtn exp-nav-btn" onclick="jumpExpenseToToday()">Today 🎯</button>';
  html += '<button class="xbtn exp-nav-btn" onclick="changeExpenseMonth(1)">' + (month === 11 ? 'January' : monthNames[month + 1]) + ' ▶</button>';
  html += '</div>';
  html += '</div>';

  html += '<div class="exp-cal-grid">';

  /* day headers */
  const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  dayNames.forEach(function(d){
    html += '<div class="exp-cal-day-header">' + d + '</div>';
  });

  /* empty cells */
  for(let i = 0; i < firstDay; i++){
    html += '<div class="exp-cal-cell empty"></div>';
  }

  /* days */
  for(let day = 1; day <= daysInMonth; day++){
    const dateKey = year + '-' + String(month + 1).padStart(2, '0') + '-' + String(day).padStart(2, '0');
    const expenses = expenseRows(dateKey);
    const total = expenses.reduce(function(sum, e){ return sum + AgencyOS.expenseAmount(e); }, 0);
    const isToday = (dateKey === dayKey());
    const isSelected = (dateKey === expSelectedDate);
    const hasExpenses = expenses.length > 0;

    // Collect category color dots
    const catsPresent = {};
    expenses.forEach(function(e){
      if(e.category) catsPresent[e.category] = true;
    });
    const dotColors = Object.keys(catsPresent).map(function(c){
      return (EXPENSE_CATEGORIES[c] && EXPENSE_CATEGORIES[c].color) || '#b2bec3';
    });

    let cellClass = 'exp-cal-cell';
    if(isToday) cellClass += ' today';
    if(isSelected) cellClass += ' selected';
    if(hasExpenses) cellClass += ' has-expenses';

    html += '<div class="' + cellClass + '" onclick="selectExpenseDate(\'' + dateKey + '\')">';
    html += '<div class="exp-cal-day-num">' + day + (isToday ? ' <span class="exp-today-badge">TODAY</span>' : '') + '</div>';

    if(hasExpenses){
      if(total === 0){
        html += '<span class="exp-cal-total zero">0 EGP</span>';
      } else {
        html += '<span class="exp-cal-total">' + total.toFixed(0) + ' EGP</span>';
      }
      if(dotColors.length > 0){
        html += '<div class="exp-cal-dots">';
        dotColors.slice(0, 4).forEach(function(col){
          html += '<span class="exp-cat-dot" style="background:' + col + '"></span>';
        });
        html += '</div>';
      }
    }
    html += '</div>';
  }

  html += '</div>';

  /* selected date inspector & fast logger */
  const activeSelected = expSelectedDate || dayKey();
  const selectedExpenses = expenseRows(activeSelected);
  const selectedTotal = selectedExpenses.reduce(function(sum, e){ return sum + AgencyOS.expenseAmount(e); }, 0);

  html += '<div class="exp-day-inspector">';
  html += '<div class="exp-inspector-header">';
  html += '<div><h4>📅 Day Ledger: <span style="color:var(--text)">' + activeSelected + '</span></h4>';
  html += '<div class="hint" style="margin:2px 0 0">' + selectedExpenses.length + ' item(s) &middot; Day Total: <b style="color:var(--gold)">' + selectedTotal.toFixed(2) + ' EGP</b></div></div>';
  html += '<button class="xbtn" onclick="jumpExpenseToToday()">Jump to Today</button>';
  html += '</div>';

  if(selectedExpenses.length > 0){
    html += '<div class="exp-item-list">';
    selectedExpenses.forEach(function(exp, i){
      const cat = EXPENSE_CATEGORIES[exp.category] || EXPENSE_CATEGORIES.other;
      html += '<div class="exp-item">';
      html += '<span class="exp-cat-icon" style="background:' + cat.color + '22;color:' + cat.color + '">' + cat.icon + '</span>';
      html += '<div class="exp-item-info">';
      html += '<div class="exp-note">' + esc(exp.note || 'No note') + '</div>';
      html += '<div class="exp-cat-badge" style="color:' + cat.color + '">' + esc(EXPENSE_CATEGORIES[exp.category]?.label || exp.category || cat.label) + '</div>';
      html += '</div>';
      html += '<span class="exp-amount">' + AgencyOS.expenseAmount(exp).toFixed(2) + ' EGP</span>';
      if(Array.isArray(S.expenses[activeSelected])){
        const id = exp.workspaceId || 'legacy-' + activeSelected + '-' + i;
        html += '<button class="xbtn" data-feature-action="tx" data-id="' + esc(id) + '">Edit</button>';
      }
      html += '</div>';
    });
    html += '</div>';
  } else {
    html += '<div class="hint" style="padding:12px;background:var(--card);border:1px dashed var(--line);border-radius:6px;text-align:center;margin:10px 0">';
    html += 'No expenses logged for this day yet. Record what you spent or log a zero-spend day.</div>';
  }

  if(!AgencyOS.validDate(activeSelected) || activeSelected > dayKey() ||
      (S.expenses[activeSelected] && !Array.isArray(S.expenses[activeSelected]))){
    el.innerHTML = html + '</div>';
    return;
  }

  /* Quick Log row for selected day */
  html += '<div class="exp-quick-add-box">';
  html += '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">';
  html += '  <div class="exp-quick-title">+ Quick Log for ' + activeSelected + ':</div>';
  html += '  <button class="xbtn" style="border-color:rgba(34,197,94,0.4);color:var(--green);font-size:11.5px;padding:3px 10px;" onclick="logZeroSpendDay(\'' + activeSelected + '\')">🛡️ Log Zero Spend Day (0 EGP)</button>';
  html += '</div>';

  /* Quick Preset Chips */
  html += '<div class="exp-preset-chips" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">';
  html += '  <span style="font-size:11px;color:var(--muted);align-self:center;">Presets:</span>';
  html += '  <button type="button" class="xbtn" style="font-size:11px;padding:2px 8px;" onclick="fillQuickPreset(\'food\', \'Food / Meal\')">🍕 Food</button>';
  html += '  <button type="button" class="xbtn" style="font-size:11px;padding:2px 8px;" onclick="fillQuickPreset(\'food\', \'Ahwa / Cafe\')">☕ Cafe / Ahwa</button>';
  html += '  <button type="button" class="xbtn" style="font-size:11px;padding:2px 8px;" onclick="fillQuickPreset(\'entertainment\', \'Football with friends\')">⚽ Football</button>';
  html += '  <button type="button" class="xbtn" style="font-size:11px;padding:2px 8px;" onclick="fillQuickPreset(\'transport\', \'Mwaslat / Uber\')">🚗 Transport</button>';
  html += '  <button type="button" class="xbtn" style="font-size:11px;padding:2px 8px;" onclick="fillQuickPreset(\'food\', \'7warat el sfr\')">✈️ Travel Prep</button>';
  html += '</div>';

  html += '<div class="exp-quick-fields">';
  html += '<input type="number" id="quickExpAmount" placeholder="Amount (EGP)" step="0.01" style="max-width:130px">';
  html += '<select id="quickExpCategory" style="max-width:160px">';
  Object.keys(EXPENSE_CATEGORIES).forEach(function(ck){
    html += '<option value="' + ck + '">' + EXPENSE_CATEGORIES[ck].icon + ' ' + EXPENSE_CATEGORIES[ck].label + '</option>';
  });
  html += '</select>';
  html += '<input type="text" id="quickExpNote" placeholder="What did you spend on? (e.g. food, transport, ahwa)" style="flex:1">';
  html += '<button class="btn" style="padding:6px 14px;white-space:nowrap" onclick="addQuickExpense(\'' + activeSelected + '\')">Log Expense</button>';
  html += '</div>';
  html += '</div>';

  html += '</div>';

  el.innerHTML = html;
}


function logZeroSpendDay(dateKey){
  const date = dateKey || expSelectedDate || dayKey();
  if(expenseRows(date).some(row => AgencyOS.expenseAmount(row) === 0)){
    alert('Zero spend already logged for ' + date + '.');
    return;
  }
  recordExpense(date, '0', "i didn't spend anything today", 'other', 5);
}

function fillQuickPreset(category, defaultNote){
  const catEl = document.getElementById('quickExpCategory');
  const noteEl = document.getElementById('quickExpNote');
  if(catEl) catEl.value = category;
  if(noteEl && (!noteEl.value || noteEl.value.trim() === '')){
    noteEl.value = defaultNote;
  }
}

function addQuickExpense(date){
  const amount = document.getElementById('quickExpAmount')?.value;
  const note = document.getElementById('quickExpNote')?.value;
  const category = document.getElementById('quickExpCategory')?.value;
  recordExpense(date, amount, note, category);
}

function addExpense(){
  const date = document.getElementById('expenseDate')?.value || expSelectedDate || dayKey();
  const amount = document.getElementById('expenseAmount');
  const note = document.getElementById('expenseNote');
  const category = document.getElementById('expenseCategory')?.value;
  if(recordExpense(date, amount?.value, note?.value, category)){
    amount.value = '';
    note.value = '';
  }
}

function recordExpense(date, amount, note, category, xp = 2){
  if(!note?.trim()){
    alert('Please enter a note for the expense.');
    return false;
  }
  try {
    AgencyOS.transaction(AgencyOS.uid(), {type:'expense', date, amount, note, category}, undefined, xp);
    renderAll();
    return true;
  } catch(error) {
    alert(error.message);
    return false;
  }
}

function drawExpenseSummary(){
  const el = document.getElementById('expenseSummary');
  if(!el) return;

  initExpenseNav();

  const viewPrefix = expNavYear + '-' + String(expNavMonth + 1).padStart(2, '0');
  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];

  let viewMonthTotal = 0;
  let allTimeTotal = 0;
  let zeroSpendDays = 0;
  let loggedDaysInView = 0;
  const categoryTotals = Object.create(null);

  Object.keys(S.expenses || {}).forEach(function(dateKey){
    const list = expenseRows(dateKey);
    let dayTotal = 0;
    list.forEach(function(exp){
      const amt = AgencyOS.expenseAmount(exp);
      dayTotal += amt;
      allTimeTotal += amt;
      if(dateKey.startsWith(viewPrefix)){
        viewMonthTotal += amt;
        categoryTotals[exp.category] = (categoryTotals[exp.category] || 0) + amt;
      }
    });

    if(list.length && dateKey.startsWith(viewPrefix)){
      loggedDaysInView++;
      if(list.length && dayTotal === 0){
        zeroSpendDays++;
      }
    }
  });

  const daysCount = new Date(expNavYear, expNavMonth + 1, 0).getDate();
  const dailyAvg = loggedDaysInView > 0 ? (viewMonthTotal / loggedDaysInView) : 0;

  let html = '<div class="exp-summary-grid">';
  html += '<div class="exp-summary-card">';
  html += '<div class="exp-summary-label">' + monthNames[expNavMonth] + ' ' + expNavYear + '</div>';
  html += '<div class="exp-summary-value" style="color:var(--gold)">' + viewMonthTotal.toFixed(2) + ' EGP</div>';
  html += '<div class="hint">' + loggedDaysInView + ' / ' + daysCount + ' days tracked</div>';
  html += '</div>';

  html += '<div class="exp-summary-card">';
  html += '<div class="exp-summary-label">All-Time Spend</div>';
  html += '<div class="exp-summary-value">' + allTimeTotal.toFixed(2) + ' EGP</div>';
  html += '<div class="hint">' + Object.keys(S.expenses || {}).length + ' total logged days</div>';
  html += '</div>';

  html += '<div class="exp-summary-card">';
  html += '<div class="exp-summary-label">Zero-Spend Days</div>';
  html += '<div class="exp-summary-value" style="color:var(--green)">' + zeroSpendDays + ' Days</div>';
  html += '<div class="hint">Discipline anchors</div>';
  html += '</div>';

  html += '<div class="exp-summary-card">';
  html += '<div class="exp-summary-label">Daily Average</div>';
  html += '<div class="exp-summary-value">' + dailyAvg.toFixed(2) + ' EGP</div>';
  html += '<div class="hint">Per logged day</div>';
  html += '</div>';
  html += '</div>';

  /* Category breakdown for the active month */
  const catKeys = Object.keys(categoryTotals).sort(function(a, b){
    return categoryTotals[b] - categoryTotals[a];
  });

  if(catKeys.length > 0){
    html += '<div class="st" style="margin-top:20px"><h2>Spending Breakdown (' + monthNames[expNavMonth] + ')</h2><span class="tag">BY CATEGORY</span></div>';
    html += '<div class="exp-cat-list">';
    catKeys.forEach(function(ck){
      const cat = EXPENSE_CATEGORIES[ck] || EXPENSE_CATEGORIES.other;
      const amt = categoryTotals[ck] || 0;
      const pct = viewMonthTotal > 0 ? ((amt / viewMonthTotal) * 100).toFixed(1) : 0;
      html += '<div class="exp-cat-item">';
      html += '<span class="exp-cat-icon" style="background:' + cat.color + '22;color:' + cat.color + '">' + cat.icon + '</span>';
      html += '<div class="exp-cat-main">';
      html += '<div class="exp-cat-label-row"><span>' + esc(EXPENSE_CATEGORIES[ck]?.label || ck) + '</span><b>' + amt.toFixed(2) + ' EGP (' + pct + '%)</b></div>';
      html += '<div class="bar thin" style="margin:4px 0 0"><i style="width:' + pct + '%;background:' + cat.color + '"></i></div>';
      html += '</div>';
      html += '</div>';
    });
    html += '</div>';
  }

  el.innerHTML = html;
}
