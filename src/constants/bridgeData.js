export const CREDIT_LINES = [
  { line: 'ar', name: 'AR Collections', tag: '·wk1–6', base: 92, dot: 'var(--color-amber)' },
  { line: 'receipts', name: 'Customer Receipts', tag: '·wk2', base: 41, dot: 'var(--color-green)' },
  { line: 'invinc', name: 'Investment Income', tag: '·wk4', base: 12, dot: 'var(--color-green)' },
  { line: 'intinc', name: 'Interest Income', tag: '·wk6', base: 5, dot: 'var(--color-green)' },
  { line: 'refunds', name: 'Refunds / Recoveries', tag: '·wk3', base: 8, dot: 'var(--color-green)' },
  { line: 'assets', name: 'Asset Sale Proceeds', tag: '·wk5', base: 22, dot: 'var(--color-green)' },
  { line: 'reserve', name: 'Treasury Reserve Draw', tag: '·on demand', base: 0, dot: '#6db0ec' },
];

export const DEBIT_LINES = [
  { line: 'ap', name: 'AP Payments', tag: '·wk1–4', base: 83, dot: 'var(--color-amber)' },
  { line: 'payroll', name: 'Payroll', tag: '·wk2,wk6', base: 52, dot: 'var(--color-red)' },
  { line: 'taxes', name: 'Taxes', tag: '·wk3', base: 28, dot: 'var(--color-red)' },
  { line: 'loanint', name: 'Loan Interest', tag: '·wk4', base: 21, dot: 'var(--color-amber)' },
  { line: 'principal', name: 'Principal Repayment', tag: '·wk5', base: 30, dot: 'var(--color-red)' },
  { line: 'capex', name: 'Capex', tag: '·wk4', base: 18, dot: 'var(--color-amber)' },
  { line: 'div', name: 'Dividends', tag: '·wk6', base: 8, dot: 'var(--color-red)' },
];

export const ARMS = [
  { id: 'r1', on: true, side: 'credit', line: 'ar', delta: 28, name: 'Accelerate top 12 AR accounts', target: 'AR Collections', verb: 'Lifts', owner: 'Collections', days: '7d' },
  { id: 'r2', on: true, side: 'debit', line: 'ap', delta: 18, name: 'Delay low-priority vendor payments', target: 'AP Payments', verb: 'Defers', owner: 'AP Lead', days: '0d' },
  { id: 'r3', on: true, side: 'credit', line: 'reserve', delta: 14, name: 'Draw treasury reserve', target: 'Reserve Draw', verb: 'Adds', owner: 'Treasury', days: '' },
  { id: 'r4', on: false, side: 'debit', line: 'capex', delta: 12, name: 'Defer discretionary capex', target: 'Capex', verb: 'Trims', owner: 'Controller', days: '14d' },
];

export const DRIVER_CHIPS = ['Collection delay', 'Payroll cycle', 'Tax payment · Sep 15', 'Vendor concentration', 'Buffer breach · Wk3'];
