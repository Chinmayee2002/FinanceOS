import FinanceCalendar from "./FinanceCalendar";

// Replace this with data from your AR / AP / Loans / Investments / Treasury /
// Taxes / Payroll services — one array, tagged by `category`.
const mockEvents = [
  // --- OCTOBER 2025 (-10 Months) ---
  { id: "ap-2510-1", title: "Office Lease — Q4 Entry", date: "2025-10-01", category: "AP", amount: 42000, status: "paid" },
  { id: "ar-2510-1", title: "Apex Tech Q3 Retainer", date: "2025-10-05", category: "AR", amount: 78000, status: "paid" },
  { id: "payroll-2510-1", title: "Biweekly Payroll Run", date: "2025-10-11", category: "PAYROLL", amount: 295000, status: "paid" },
  { id: "loans-2510-1", title: "Term Loan — Principal + Interest", date: "2025-10-12", category: "LOANS", amount: 65000, status: "paid" },
  { id: "treasury-2510-1", title: "FX Hedge Settlement — JPY/USD", date: "2025-10-15", category: "TREASURY", amount: 45000, status: "paid" },
  { id: "ar-2510-2", title: "Vortex Software License Renewal", date: "2025-10-20", category: "AR", amount: 110000, status: "paid" },
  { id: "payroll-2510-2", title: "Biweekly Payroll Run", date: "2025-10-25", category: "PAYROLL", amount: 298000, status: "paid" },

  // --- NOVEMBER 2025 (-9 Months) ---
  { id: "ap-2511-1", title: "AWS Cloud Infrastructure", date: "2025-11-03", category: "AP", amount: 16500, status: "paid" },
  { id: "ar-2511-1", title: "Cyberdyne Systems Invoice #3910", date: "2025-11-08", category: "AR", amount: 64000, status: "paid" },
  { id: "payroll-2511-1", title: "Biweekly Payroll Run", date: "2025-11-08", category: "PAYROLL", amount: 300000, status: "paid" },
  { id: "loans-2511-1", title: "Term Loan — Principal + Interest", date: "2025-11-12", category: "LOANS", amount: 65000, status: "paid" },
  { id: "inv-2511-1", title: "Commercial Paper Redemption", date: "2025-11-18", category: "INVESTMENTS", amount: 250000, status: "paid" },
  { id: "payroll-2511-2", title: "Biweekly Payroll Run", date: "2025-11-22", category: "PAYROLL", amount: 302000, status: "paid" },
  { id: "tax-2511-1", title: "State Payroll Tax Deposit", date: "2025-11-28", category: "TAXES", amount: 34000, status: "paid" },

  // --- DECEMBER 2025 (-8 Months) ---
  { id: "ap-2512-1", title: "Enterprise SaaS Annual Subscriptions", date: "2025-12-02", category: "AP", amount: 89000, status: "paid" },
  { id: "payroll-2512-1", title: "Biweekly Payroll Run", date: "2025-12-06", category: "PAYROLL", amount: 305000, status: "paid" },
  { id: "loans-2512-1", title: "Term Loan — Principal + Interest", date: "2025-12-12", category: "LOANS", amount: 65000, status: "paid" },
  { id: "tax-2512-1", title: "Q4 Estimated Corporate Federal Tax", date: "2025-12-15", category: "TAXES", amount: 105000, status: "paid" },
  { id: "ar-2512-1", title: "Wayne Enterprises Annual Retainer", date: "2025-12-19", category: "AR", amount: 140000, status: "paid" },
  { id: "payroll-2512-2", title: "Biweekly Payroll + Year-End Bonus", date: "2025-12-20", category: "PAYROLL", amount: 480000, status: "paid" },
  { id: "treasury-2512-1", title: "Year-End Liquidity Sweep", date: "2025-12-29", category: "TREASURY", amount: 500000, status: "paid" },

  // --- JANUARY 2026 (-7 Months) ---
  { id: "ap-2601-1", title: "Office Lease — Q1 2026", date: "2026-01-02", category: "AP", amount: 44000, status: "paid" },
  { id: "payroll-2601-1", title: "Biweekly Payroll Run", date: "2026-01-03", category: "PAYROLL", amount: 306000, status: "paid" },
  { id: "ar-2601-1", title: "Stark Ind. Implementation Fee", date: "2026-01-09", category: "AR", amount: 95000, status: "paid" },
  { id: "loans-2601-1", title: "Term Loan — Principal + Interest", date: "2026-01-12", category: "LOANS", amount: 65000, status: "paid" },
  { id: "inv-2601-1", title: "6-Month CD Maturity", date: "2026-01-15", category: "INVESTMENTS", amount: 300000, status: "paid" },
  { id: "payroll-2601-2", title: "Biweekly Payroll Run", date: "2026-01-17", category: "PAYROLL", amount: 307000, status: "paid" },
  { id: "tax-2601-1", title: "Q4 Employer Tax True-up", date: "2026-01-31", category: "TAXES", amount: 41000, status: "paid" },

  // --- FEBRUARY 2026 (-6 Months) ---
  { id: "ap-2602-1", title: "AWS Cloud Usage", date: "2026-02-03", category: "AP", amount: 17800, status: "paid" },
  { id: "payroll-2602-1", title: "Biweekly Payroll Run", date: "2026-02-07", category: "PAYROLL", amount: 308000, status: "paid" },
  { id: "loans-2602-1", title: "Term Loan — Principal + Interest", date: "2026-02-12", category: "LOANS", amount: 65000, status: "paid" },
  { id: "ar-2602-1", title: "Initech Consulting Services", date: "2026-02-14", category: "AR", amount: 52000, status: "paid" },
  { id: "treasury-2602-1", title: "FX Hedge Settlement — EUR/USD", date: "2026-02-18", category: "TREASURY", amount: 75000, status: "paid" },
  { id: "payroll-2602-2", title: "Biweekly Payroll Run", date: "2026-02-21", category: "PAYROLL", amount: 308000, status: "paid" },
  { id: "ap-2602-2", title: "Legal & Audit Retainer Fees", date: "2026-02-26", category: "AP", amount: 28500, status: "paid" },

  // --- MARCH 2026 (-5 Months) ---
  { id: "ar-2603-1", title: "Acme Corp Q1 Milestones", date: "2026-03-04", category: "AR", amount: 84200, status: "paid" },
  { id: "payroll-2603-1", title: "Biweekly Payroll Run", date: "2026-03-07", category: "PAYROLL", amount: 309000, status: "paid" },
  { id: "loans-2603-1", title: "Term Loan — Principal + Interest", date: "2026-03-12", category: "LOANS", amount: 65000, status: "paid" },
  { id: "tax-2603-1", title: "Q1 Federal Estimated Tax Payment", date: "2026-03-15", category: "TAXES", amount: 110000, status: "paid" },
  { id: "inv-2603-1", title: "Treasury Note Yield Disbursement", date: "2026-03-20", category: "INVESTMENTS", amount: 18500, status: "paid" },
  { id: "payroll-2603-2", title: "Biweekly Payroll Run", date: "2026-03-21", category: "PAYROLL", amount: 309000, status: "paid" },
  { id: "ap-2603-1", title: "Global Marketing Campaign Deposit", date: "2026-03-27", category: "AP", amount: 62000, status: "paid" },

  // --- APRIL 2026 (-4 Months) ---
  { id: "ap-2604-1", title: "Office Lease — Q2 2026", date: "2026-01-01", category: "AP", amount: 44000, status: "paid" },
  { id: "payroll-2604-1", title: "Biweekly Payroll Run", date: "2026-04-04", category: "PAYROLL", amount: 310000, status: "paid" },
  { id: "ar-2604-1", title: "Umbrella Corp Project Delivery", date: "2026-04-10", category: "AR", amount: 125000, status: "paid" },
  { id: "loans-2604-1", title: "Term Loan — Principal + Interest", date: "2026-04-12", category: "LOANS", amount: 65000, status: "paid" },
  { id: "treasury-2604-1", title: "Intercompany Transfer to Sub Inc", date: "2026-04-16", category: "TREASURY", amount: 150000, status: "paid" },
  { id: "payroll-2604-2", title: "Biweekly Payroll Run", date: "2026-04-18", category: "PAYROLL", amount: 310000, status: "paid" },
  { id: "ap-2604-2", title: "Annual Corporate Insurance Premium", date: "2026-04-25", category: "AP", amount: 54000, status: "paid" },

  // --- MAY 2026 (-3 Months) ---
  { id: "ap-2605-1", title: "AWS Cloud Infrastructure", date: "2026-05-03", category: "AP", amount: 18100, status: "paid" },
  { id: "payroll-2605-1", title: "Biweekly Payroll Run", date: "2026-05-02", category: "PAYROLL", amount: 310000, status: "paid" },
  { id: "ar-2605-1", title: "Globex Ltd Invoice #4102", date: "2026-05-09", category: "AR", amount: 43000, status: "paid" },
  { id: "loans-2605-1", title: "Term Loan — Principal + Interest", date: "2026-05-12", category: "LOANS", amount: 65000, status: "paid" },
  { id: "payroll-2605-2", title: "Biweekly Payroll Run", date: "2026-05-16", category: "PAYROLL", amount: 310000, status: "paid" },
  { id: "inv-2605-1", title: "T-Bill Purchase Allocation", date: "2026-05-22", category: "INVESTMENTS", amount: 400000, status: "paid" },
  { id: "payroll-2605-3", title: "Biweekly Payroll Run", date: "2026-05-30", category: "PAYROLL", amount: 310000, status: "paid" },

  // --- JUNE 2026 (-2 Months) ---
  { id: "ar-2606-1", title: "Hooli Corp Integration Support", date: "2026-06-05", category: "AR", amount: 67000, status: "paid" },
  { id: "loans-2606-1", title: "Term Loan — Principal + Interest", date: "2026-06-12", category: "LOANS", amount: 65000, status: "paid" },
  { id: "payroll-2606-1", title: "Biweekly Payroll Run", date: "2026-06-13", category: "PAYROLL", amount: 310000, status: "paid" },
  { id: "tax-2606-1", title: "Q2 Estimated Federal Tax Payment", date: "2026-06-15", category: "TAXES", amount: 112000, status: "paid" },
  { id: "treasury-2606-1", title: "Money Market Liquidity Draw", date: "2026-06-20", category: "TREASURY", amount: 200000, status: "paid" },
  { id: "payroll-2606-2", title: "Biweekly Payroll Run", date: "2026-06-27", category: "PAYROLL", amount: 310000, status: "paid" },

  // --- JULY 2026 (-1 Month) ---
  { id: "ap-2607-1", title: "Office Lease — Q3 2026", date: "2026-07-01", category: "AP", amount: 44000, status: "paid" },
  { id: "ap-2607-2", title: "AWS Cloud Infrastructure", date: "2026-07-03", category: "AP", amount: 18250, status: "paid" },
  { id: "payroll-2607-1", title: "Biweekly Payroll Run", date: "2026-07-11", category: "PAYROLL", amount: 310000, status: "paid" },
  { id: "loans-2607-1", title: "Term Loan — Principal + Interest", date: "2026-07-12", category: "LOANS", amount: 65000, status: "paid" },
  { id: "ar-2607-1", title: "Massive Dynamic Annual Renewal", date: "2026-07-17", category: "AR", amount: 115000, status: "paid" },
  { id: "payroll-2607-2", title: "Biweekly Payroll Run", date: "2026-07-25", category: "PAYROLL", amount: 310000, status: "paid" },
  { id: "treasury-2607-1", title: "FX Hedge Settlement — GBP/USD", date: "2026-07-29", category: "TREASURY", amount: 62000, status: "paid" },

  // --- AUGUST 2026 (Current Month) ---
  { id: "ap-1", title: "Office lease — Q3", date: "2026-08-01", category: "AP", amount: 42000, status: "paid" },
  { id: "ap-2", title: "AWS — August usage", date: "2026-08-03", category: "AP", amount: 18340, status: "scheduled" },
  { id: "ar-1", title: "Acme Corp invoice #4471", date: "2026-08-05", category: "AR", amount: 84200, status: "due", description: "Net-30 invoice for the July services retainer." },
  { id: "treasury-1", title: "Sweep to money market", date: "2026-08-07", category: "TREASURY", amount: 250000, status: "scheduled" },
  { id: "payroll-1", title: "Biweekly payroll run", date: "2026-08-08", category: "PAYROLL", amount: 310000, status: "paid" },
  { id: "loans-1", title: "Term loan — principal + interest", date: "2026-08-12", category: "LOANS", amount: 65000, status: "due", description: "Monthly installment, First National credit facility." },
  { id: "treasury-2", title: "FX hedge settlement — EUR/USD", date: "2026-08-14", category: "TREASURY", amount: 90000, status: "pending" },
  { id: "tax-1", title: "Estimated federal tax payment", date: "2026-08-15", category: "TAXES", amount: 112000, status: "due" },
  { id: "ar-2", title: "Globex Ltd invoice #4488", date: "2026-08-18", category: "AR", amount: 21500, status: "overdue", description: "12 days past due — flagged for collections follow-up." },
  { id: "inv-1", title: "T-bill maturity (13-week)", date: "2026-08-20", category: "INVESTMENTS", amount: 500000, status: "scheduled" },
  { id: "payroll-2", title: "Biweekly payroll run", date: "2026-08-22", category: "PAYROLL", amount: 308500, status: "scheduled" },

  // --- SEPTEMBER 2026 (+1 Month) ---
  { id: "ap-2609-1", title: "AWS — September usage", date: "2026-09-03", category: "AP", amount: 18800, status: "scheduled" },
  { id: "ar-2609-1", title: "Soylent Corp implementation #12", date: "2026-09-05", category: "AR", amount: 98000, status: "scheduled" },
  { id: "payroll-2609-1", title: "Biweekly payroll run", date: "2026-09-05", category: "PAYROLL", amount: 312000, status: "scheduled" },
  { id: "loans-2609-1", title: "Term loan — principal + interest", date: "2026-09-12", category: "LOANS", amount: 65000, status: "scheduled" },
  { id: "tax-2609-1", title: "Q3 Federal Estimated Tax Payment", date: "2026-09-15", category: "TAXES", amount: 115000, status: "scheduled" },
  { id: "payroll-2609-2", title: "Biweekly payroll run", date: "2026-09-19", category: "PAYROLL", amount: 312000, status: "scheduled" },
  { id: "treasury-2609-1", title: "Liquidity Sweep back to Main Checking", date: "2026-09-28", category: "TREASURY", amount: 300000, status: "scheduled" },

  // --- OCTOBER 2026 (+2 Months) ---
  { id: "ap-2610-1", title: "Office Lease — Q4 2026", date: "2026-10-01", category: "AP", amount: 44000, status: "scheduled" },
  { id: "payroll-2610-1", title: "Biweekly payroll run", date: "2026-10-03", category: "PAYROLL", amount: 312000, status: "scheduled" },
  { id: "ar-2610-1", title: "Wonka Industries Project Milestone", date: "2026-10-09", category: "AR", amount: 76000, status: "scheduled" },
  { id: "loans-2610-1", title: "Term loan — principal + interest", date: "2026-10-12", category: "LOANS", amount: 65000, status: "scheduled" },
  { id: "payroll-2610-2", title: "Biweekly payroll run", date: "2026-10-17", category: "PAYROLL", amount: 312000, status: "scheduled" },
  { id: "inv-2610-1", title: "Corporate Bond Interest Payment", date: "2026-10-22", category: "INVESTMENTS", amount: 22500, status: "scheduled" },
  { id: "payroll-2610-3", title: "Biweekly payroll run", date: "2026-10-31", category: "PAYROLL", amount: 312000, status: "scheduled" },

  // --- NOVEMBER 2026 (+3 Months) ---
  { id: "ap-2611-1", title: "AWS — November usage", date: "2026-11-03", category: "AP", amount: 19100, status: "scheduled" },
  { id: "ar-2611-1", title: "Tyrell Corp Annual Maintenance", date: "2026-11-06", category: "AR", amount: 135000, status: "scheduled" },
  { id: "loans-2611-1", title: "Term loan — principal + interest", date: "2026-11-12", category: "LOANS", amount: 65000, status: "scheduled" },
  { id: "payroll-2611-1", title: "Biweekly payroll run", date: "2026-11-14", category: "PAYROLL", amount: 315000, status: "scheduled" },
  { id: "treasury-2611-1", title: "FX Hedge Settlement — EUR/USD", date: "2026-11-18", category: "TREASURY", amount: 85000, status: "scheduled" },
  { id: "inv-2611-1", title: "Treasury Note Maturity", date: "2026-11-20", category: "INVESTMENTS", amount: 750000, status: "scheduled" },
  { id: "payroll-2611-2", title: "Biweekly payroll run", date: "2026-11-28", category: "PAYROLL", amount: 315000, status: "scheduled" }
];

export default function FinanceCalendarDemo() {
  return (
    <div style={{ maxWidth: "100%", margin: "0 auto" }}>
      <div style={{ marginBottom: 20 }}>
        <h1
          style={{
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "-0.01em",
            color: "#1F2430",
            margin: "0 0 6px",
          }}
        >
          Cash Flow Calendar
        </h1>
        <p style={{ fontSize: 14, color: "#6B7280", margin: 0, maxWidth: 640 }}>
          One calendar for all your cash flow: receivables, payables, payroll, and tax dates.
        </p>
      </div>

      <FinanceCalendar
        events={mockEvents}
        onEventClick={(event) => console.log("clicked", event)}
        onDateClick={(dateStr) => console.log("date clicked", dateStr)}
      />
    </div>
  );
}