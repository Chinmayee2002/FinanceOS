export const EE_SUMMARY = {
  exceptions: { total: '₹128 Cr', sub: 'total value at risk across 17 open exceptions', counts: [['6 High', 'text-red'], ['7 Medium', 'text-amber'], ['4 Low', '']] },
  efficiency: { total: '₹96 Cr', sub: 'value opportunity across 14 identified levers', counts: [['5 High', 'text-green'], ['6 Medium', 'text-[#5aa9c9]'], ['3 Low', '']] },
};

const exc = (sev, title, val, cause, action, conf, ownerCode, owner, days, spark) => ({ sev, title, val, cause, action, conf, ownerCode, owner, days, spark });

export const EXCEPTION_GROUPS = [
  {
    label: 'Liquidity & Treasury',
    items: [
      exc('high', 'Liquidity Buffer Breach', 'Wk 3', 'Payroll and tax cycles align with delayed inflows.', 'Pre-stage ₹14 Cr treasury reserve draw.', '88%', 'TR', 'Treasurer', '14d', [30, 50, 70, 90]),
      exc('med', 'Cash Concentration Risk', '63%', '63% of cash sits in 2 counterparty banks.', 'Diversify balances across Citi Treasury tier.', '84%', 'TR', 'Treasury', '30d'),
      exc('med', 'Unhedged FX Exposure', '₹14 Cr', 'USD receivable unhedged into a volatile window.', 'Layer a forward on 60% of exposure.', '80%', 'TR', 'Treasury', '7d'),
    ],
  },
  {
    label: 'Receivables & Collections',
    items: [
      exc('high', 'Delayed Collection — Zenith Retail', '₹18 Cr', 'Expected receipt may slip 21 days.', 'Escalate + offer 0.5% early-payment discount.', '91%', 'RK', 'Collections', '7d', [40, 35, 60, 85]),
      exc('med', 'High-Risk Customer — Metro Wholesale', '₹14 Cr', 'P(collect) 76%, +15d average delay.', 'Tighten terms; require partial upfront.', '79%', 'RK', 'Collections', '21d'),
      exc('low', 'Credit-Limit Breach — 3 accounts', '₹6 Cr', 'Exposure exceeds approved limit after new orders.', 'Route to credit committee for re-approval.', '92%', 'PN', 'Controller', '10d'),
      exc('low', 'Disputed Invoices Aging', '₹4 Cr', '7 invoices in dispute > 45 days.', 'Assign dispute-resolution owner.', '87%', 'RK', 'Collections', '30d'),
    ],
  },
  {
    label: 'Payables & Vendors',
    items: [
      exc('high', 'Critical-Vendor SLA — Plant Utilities', '₹16 Cr', 'Payment must clear on time to avoid disruption.', 'Ring-fence; pay on due date, no deferral.', '95%', 'AP', 'AP Lead', '2d'),
      exc('med', 'Duplicate-Payment Risk', '₹2.4 Cr', '4 invoices matched across two POs.', 'Hold batch; run 3-way match review.', '83%', 'PN', 'Controller', '3d'),
      exc('low', 'Maverick Spend — off-contract', '₹3 Cr', 'Purchases outside preferred-vendor terms.', 'Redirect to negotiated contracts.', '78%', 'AP', 'Procurement', '30d'),
    ],
  },
  {
    label: 'Debt & Tax',
    items: [
      exc('high', 'Refinancing Wall — 2027', '₹75 Cr', 'Loan B matures Dec 2027 into uncertain rates.', 'Begin refinance dialogue 12 months ahead.', '81%', 'TR', 'Treasurer', 'Q4'),
      exc('med', 'Loan B Covenant Watch', 'DSCR', 'DSCR trending toward covenant floor at current burn.', 'Partial repayment restores headroom.', '85%', 'TR', 'Treasurer', '30d'),
      exc('high', 'Transfer Pricing Exposure — EU', '₹12 Cr', 'Annual true-up confidence only 79%.', 'Commission review before Oct 10 filing.', '79%', 'TX', 'Tax Lead', 'Oct 10'),
    ],
  },
  {
    label: 'Forecast & Governance',
    items: [
      exc('high', 'Unapproved Capex Overrun', '₹17 Cr', 'Plant expansion overran approved budget.', 'Route through capex governance for re-approval.', '82%', 'PN', 'Controller', 'Now'),
      { ...exc('med', 'Forecast Miss — July collections', '₹8 Cr', 'Actual collections trailed forecast by ₹8 Cr.', 'Recalibrate collection curve; driver behind AR action.', '90%', 'RK', 'FP&A', 'Done'), buttonLabel: 'Review' },
      { ...exc('low', 'Stale Data Feed — TP module', '2 days', 'Transfer-pricing feed last synced 2 days ago.', 'Force re-sync; confirm source connection.', '99%', 'SY', 'Ops', 'Now'), buttonLabel: 'Fix' },
    ],
  },
];

const eff = (sev, title, val, cause, causeLabel, impact, impactLabel, conf, ownerCode, owner, days, spark) => ({
  sev,
  title,
  val,
  cause,
  causeLabel,
  impact,
  impactLabel,
  conf,
  ownerCode,
  owner,
  days,
  spark,
});

export const EFFICIENCY_GROUPS = [
  {
    label: 'Debt & Interest',
    items: [
      eff('high', 'Interest Saving — repay Loan B', '₹8.6 Cr', '₹75 Cr idle cash can repay Loan B (10.8%).', 'Root cause:', 'Buffer 31% → 26%.', 'Trade-off:', '88%', 'TR', 'Treasurer', 'Now', [90, 70, 55, 40]),
      eff('med', 'Refinance Loan A', '₹3.6 Cr', 'Loan A carries 12.0% — above market.', 'Root cause:', 'Refinance saves ₹3.6 Cr/yr.', 'Impact:', '82%', 'TR', 'Treasurer', '60d'),
    ],
  },
  {
    label: 'Cash & Treasury',
    items: [
      eff('high', 'Surplus Cash Deployment', '₹68 Cr', 'Idle balances earning 1.8–2.1%.', 'Root cause:', 'Treasury fund at 5.2% lifts blended return to 8.4%.', 'Impact:', '90%', 'TR', 'Treasury', 'Now', [40, 60, 75, 95]),
      eff('med', 'Cash Sweep & Pooling', '₹30 Cr', 'Idle cash across operating accounts.', 'Root cause:', 'Nightly sweep into pooled treasury tier.', 'Impact:', '91%', 'TR', 'Treasury', '3d'),
      eff('med', 'Idle-Cash Yield Uplift', '+0.6%', '₹45 Cr in sub-2% accounts.', 'Root cause:', 'Ladder into short-tenor instruments.', 'Impact:', '86%', 'TR', 'Treasury', '7d'),
    ],
  },
  {
    label: 'Working Capital',
    items: [
      eff('high', 'DSO Reduction — automated cadence', '6 days', 'Reminder cadence on 20 accounts is manual.', 'Root cause:', 'Cuts DSO 51 → 45 days, releases ₹22 Cr.', 'Impact:', '86%', 'RK', 'Collections', '30d'),
      eff('med', 'Early-Pay Discount — Apex Logistics', '₹1.2 Cr', 'Vendor offers 2% for early settlement.', 'Root cause:', 'Capture within existing liquidity.', 'Impact:', '94%', 'AP', 'AP Lead', '3d'),
      eff('med', 'DPO Optimization', '₹25 Cr', '₹25 Cr low-priority AP is deferrable.', 'Root cause:', 'Extend terms 7–10 days, no relationship risk.', 'Impact:', '93%', 'AP', 'AP Lead', 'Now'),
    ],
  },
  {
    label: 'Investments',
    items: [
      eff('med', 'Allocation Upgrade — Treasury fund', '+0.6%', 'Under-weight the 5.2% treasury sleeve.', 'Root cause:', 'Rebalance ₹42 Cr for higher blended yield.', 'Impact:', '89%', 'TR', 'Treasury', '7d'),
      eff('low', 'Reduce Long-Duration Exposure', 'Risk↓', 'Duration risk if rates rise.', 'Root cause:', 'Shorten average tenor of bond sleeve.', 'Impact:', '84%', 'TR', 'Treasury', '30d'),
    ],
  },
  {
    label: 'Tax, Reserves & Forecast',
    items: [
      eff('med', 'Tax Timing Optimization', '₹6 Cr', 'Instalment timing can be smoothed across the quarter.', 'Root cause:', 'Avoids a Week-3 buffer dip.', 'Impact:', '88%', 'TX', 'Tax Lead', 'Sep'),
      eff('low', 'Reserve Right-Sizing', '₹6 Cr', 'Tax reserve over-funded vs obligation curve.', 'Root cause:', 'Release ₹6 Cr to liquid buffer.', 'Impact:', '81%', 'TX', 'Tax Lead', '14d'),
      eff('low', 'Forecast Accuracy Gain', '+3 pts', 'Collection-curve model can ingest payment-behavior signals.', 'Root cause:', 'Lifts forecast confidence 91% → 94%.', 'Impact:', '85%', 'RK', 'FP&A', '30d'),
    ],
  },
];
