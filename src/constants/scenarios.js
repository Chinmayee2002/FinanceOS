export const SCENARIOS = {
  Base: { cash: '₹465 Cr', buffer: '28%', interest: '₹42 Cr', return: '7.6%', goal: '88%', risk: 'Medium', riskClass: 'med' },
  Conservative: { cash: '₹482 Cr', buffer: '31%', interest: '₹31 Cr', return: '8.4%', goal: '94%', risk: 'Medium', riskClass: 'med' },
  Aggressive: { cash: '₹438 Cr', buffer: '24%', interest: '₹27 Cr', return: '9.6%', goal: '91%', risk: 'High', riskClass: 'high' },
  Worst: { cash: '₹398 Cr', buffer: '19%', interest: '₹44 Cr', return: '6.9%', goal: '72%', risk: 'High', riskClass: 'high' },
  Custom: { cash: '₹474 Cr', buffer: '30%', interest: '₹34 Cr', return: '8.1%', goal: '92%', risk: 'Medium', riskClass: 'med' },
};

export const DEFAULT_METRICS = {
  cash: '₹482 Cr',
  cashd: '▲ ₹18 Cr',
  buffer: '31%',
  bufferd: '▲ 4%',
  interest: '₹31 Cr',
  interestd: '▼ ₹4 Cr',
  return: '8.4%',
  returnd: '▲ 0.8%',
  risk: 'Medium',
  riskClass: 'med',
  goal: '94%',
  scenario: 'Conservative',
  pending: 5,
};
