/* =====================================================================
   SOLO LEVELING — EGYPT-BASED FINANCIAL PLANNING & RUNWAY
   Tracks real savings, actual expenses, recurring overhead, and income goals.
   No travel assumptions or pre-filled financial claims.
   ===================================================================== */

const FinanceSystem = (function(){
  function initState(){
    if(!S) return;
    if(!S.financialPlan){
      S.financialPlan = {
        expectedMonthlyIncome: 0,
        currency: 'EGP',
        liquidSavings: 0,
        fixedOverhead: [],
        subscriptions: []
      };
    }
    if(!S.emergencyFund){
      S.emergencyFund = { target: 0, current: 0, currency: 'EGP' };
    }
  }

  function getBurnRateMetrics(){
    initState();
    const fp = S.financialPlan || {};
    const fixedTotal = (fp.fixedOverhead || []).reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
    const subTotal = (fp.subscriptions || []).filter(item => item.active).reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
    let recorded30Days = 0;
    const end = new Intl.DateTimeFormat('en-CA', {timeZone:'Africa/Cairo', year:'numeric', month:'2-digit', day:'2-digit'}).format(Date.now());
    const start = AgencyOS.addDays(end, -29);
    recorded30Days = AgencyOS.totals(AgencyOS.ledger().filter(row => row.date >= start && row.date <= end)).expense / 100;
    const estimatedMonthlyBurn = fixedTotal + subTotal + recorded30Days;
    const savings = Math.max(0, Number((S.emergencyFund && S.emergencyFund.current) ?? fp.liquidSavings) || 0);
    const runwayMonths = estimatedMonthlyBurn > 0 ? Number((savings / estimatedMonthlyBurn).toFixed(1)) : null;
    const runwayDays = runwayMonths === null ? null : Math.round(runwayMonths * 30);
    return {
      fixedTotal,
      subTotal,
      variableSpent30Days: recorded30Days,
      estimatedMonthlyBurn,
      liquidSavings: savings,
      runwayMonths,
      runwayDays
    };
  }

  function renderFinanceOverview(){
    initState();
    const metrics = getBurnRateMetrics();
    const fund = S.emergencyFund || { target: 0, current: 0, currency: 'EGP' };
    const current = Math.max(0, Number(fund.current) || 0);
    const target = Math.max(0, Number(fund.target) || 0);
    const pct = target > 0 ? Math.min(100, Math.round((current / target) * 100)) : 0;
    const runwayLabel = metrics.runwayMonths === null ? 'Not calculated yet' : metrics.runwayMonths + ' months';
    return `
      <div class="panel" style="margin-top:20px;">
        <div class="st"><h2>Egypt-Based Financial Planning</h2><span class="tag">FINANCIAL STABILITY</span></div>
        <div class="hint">Track real collected income, actual expenses, and available savings. The goal is dollar income and multiple streams on the road to a multinational agency — EGP salary is step one, not the ceiling. Unpaid invoices and proposals do not count as collected income.</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;margin:16px 0;">
          <div style="background:rgba(37,224,122,0.06);border:1px solid var(--line);border-radius:6px;padding:12px;">
            <div style="font-size:10.5px;color:var(--muted);font-family:var(--hud);">MONTHLY INCOME TARGET</div>
            <div style="font-size:22px;font-weight:700;color:var(--green);margin:4px 0;">30K–50K EGP</div>
            <div style="font-size:11px;color:var(--muted);">Initial collected-income milestone</div>
          </div>
          <div style="background:rgba(63,169,255,0.06);border:1px solid var(--line);border-radius:6px;padding:12px;">
            <div style="font-size:10.5px;color:var(--muted);font-family:var(--hud);">ESTIMATED SAVINGS RUNWAY</div>
            <div style="font-size:22px;font-weight:700;color:var(--sys-blue);margin:4px 0;">${runwayLabel}</div>
            <div style="font-size:11px;color:var(--muted);">Based on recorded savings and expenses</div>
          </div>
          <div style="background:rgba(255,215,0,0.06);border:1px solid var(--line);border-radius:6px;padding:12px;">
            <div style="font-size:10.5px;color:var(--muted);font-family:var(--hud);">ESTIMATED MONTHLY BURN</div>
            <div style="font-size:22px;font-weight:700;color:var(--gold);margin:4px 0;">EGP ${metrics.estimatedMonthlyBurn.toLocaleString()}</div>
            <div style="font-size:11px;color:var(--muted);">Fixed costs + subscriptions + recorded expenses</div>
          </div>
          <div style="background:rgba(168,85,247,0.06);border:1px solid var(--line);border-radius:6px;padding:12px;">
            <div style="font-size:10.5px;color:var(--muted);font-family:var(--hud);">AVAILABLE SAVINGS</div>
            <div style="font-size:22px;font-weight:700;color:var(--glow2);margin:4px 0;">EGP ${metrics.liquidSavings.toLocaleString()}</div>
            <div style="font-size:11px;color:var(--muted);">Update with your actual available balance</div>
          </div>
        </div>
        <div style="background:rgba(0,0,0,0.25);border:1px solid var(--line);border-radius:6px;padding:14px;margin-top:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;margin-bottom:6px;">
            <span><b>Emergency Savings:</b> EGP ${current.toLocaleString()} / ${target.toLocaleString()}</span>
            <b style="color:var(--green);">${target ? pct + '% OF TARGET' : 'TARGET NOT SET'}</b>
          </div>
          ${target ? '<div class="bar thin"><i style="width:' + pct + '%;background:var(--green);"></i></div>' : ''}
        </div>
      </div>
    `;
  }

  return {
    initState,
    getBurnRateMetrics,
    renderFinanceOverview,
    getRunwaySummary: function(){
      const metrics = getBurnRateMetrics();
      return {
        runwayMonths: metrics.runwayMonths,
        runwayDays: metrics.runwayDays,
        estimatedMonthlyBurn: metrics.estimatedMonthlyBurn,
        liquidSavings: metrics.liquidSavings
      };
    },
    render: function(containerId){
      const el = document.getElementById(containerId || 'expenses');
      if(el) el.innerHTML = renderFinanceOverview();
    }
  };
})();

if(typeof window !== 'undefined') window.FinanceSystem = FinanceSystem;
if(typeof module !== 'undefined' && module.exports) module.exports = FinanceSystem;
