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
    const end = AgencyOS.today();
    const start = AgencyOS.addDays(end, -29);
    const recorded30Days = AgencyOS.totals(AgencyOS.ledger().filter(row => row.date >= start && row.date <= end)).expense / 100;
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

  function getRunwaySummary(){
    const {runwayMonths, runwayDays, estimatedMonthlyBurn, liquidSavings} = getBurnRateMetrics();
    return {runwayMonths, runwayDays, estimatedMonthlyBurn, liquidSavings};
  }

  return {getRunwaySummary};
})();

if(typeof window !== 'undefined') window.FinanceSystem = FinanceSystem;
if(typeof module !== 'undefined' && module.exports) module.exports = FinanceSystem;
