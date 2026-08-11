import PageHeader from "../../components/layout/PageHeader.jsx";
import BackToHome from "../../components/layout/BackToHome.jsx";
import Card, { CardTitle, CardDesc } from "../../components/ui/Card.jsx";
import Kpi, { KpiRow } from "../../components/ui/Kpi.jsx";
import Badge from "../../components/ui/Badge.jsx";
import { Table, Th, Td, Tr } from "../../components/ui/Table.jsx";
import RecommendationCard from "../../components/ui/RecommendationCard.jsx";
import MaturityLadderChart from "../../components/ui/Charts/MaturityLadderChart.jsx";
import InterestForecastChart from "../../components/ui/Charts/InterestForecastChart.jsx";

import { X, AlertTriangle } from "lucide-react";
import { useEffect, useState } from "react";

/* =========================================================
   DATA
========================================================= */

const LOANS = [
  {
    name: "Loan A",
    lender: "HDFC Bank",
    type: "Term Loan",
    balance: "₹50 Cr",
    balanceNumeric: 50,
    rate: "12.0%",
    rateNumeric: 12.0,
    rateColor: "text-red",
    maturity: "Mar 2028",
    maturityNumeric: new Date("2028-03-01").getTime(),
    interest: "₹0.50 Cr",
    interestNumeric: 0.5,
    emi: "₹0.62 Cr",
    emiNumeric: 0.62,
    action: "Repay ₹30 Cr",
    saving: "₹3.6 Cr",
    risk: ["High", "red"],
  },

  {
    name: "Loan B",
    lender: "ICICI Bank",
    type: "Working Capital",
    balance: "₹75 Cr",
    balanceNumeric: 75,
    rate: "10.8%",
    rateNumeric: 10.8,
    rateColor: "text-amber",
    maturity: "Dec 2027",
    maturityNumeric: new Date("2027-12-01").getTime(),
    interest: "₹0.68 Cr",
    interestNumeric: 0.68,
    emi: "₹0.85 Cr",
    emiNumeric: 0.85,
    action: "Repay ₹50 Cr",
    saving: "₹5.0 Cr",
    risk: ["Medium", "amber"],
  },

  {
    name: "Loan C",
    lender: "State Bank of India",
    type: "NCD",
    balance: "₹93 Cr",
    balanceNumeric: 93,
    rate: "6.8%",
    rateNumeric: 6.8,
    rateColor: "text-green",
    maturity: "Sep 2030",
    maturityNumeric: new Date("2030-09-01").getTime(),
    interest: "₹0.53 Cr",
    interestNumeric: 0.53,
    emi: "₹0.71 Cr",
    emiNumeric: 0.71,
    action: "Hold",
    saving: "—",
    risk: ["Low", "green"],
  },

  {
    name: "Loan D",
    lender: "Axis Bank",
    type: "Term Loan",
    balance: "₹42 Cr",
    balanceNumeric: 42,
    rate: "9.4%",
    rateNumeric: 9.4,
    rateColor: "text-amber",
    maturity: "Jun 2029",
    maturityNumeric: new Date("2029-06-01").getTime(),
    interest: "₹0.33 Cr",
    interestNumeric: 0.33,
    emi: "₹0.45 Cr",
    emiNumeric: 0.45,
    action: "Refinance",
    saving: "₹1.8 Cr",
    risk: ["Medium", "amber"],
  },

  {
    name: "Loan E",
    lender: "Kotak Mahindra Bank",
    type: "Bridge Loan",
    balance: "₹61 Cr",
    balanceNumeric: 61,
    rate: "8.2%",
    rateNumeric: 8.2,
    rateColor: "text-green",
    maturity: "Jan 2031",
    maturityNumeric: new Date("2031-01-01").getTime(),
    interest: "₹0.42 Cr",
    interestNumeric: 0.42,
    emi: "₹0.58 Cr",
    emiNumeric: 0.58,
    action: "Hold",
    saving: "—",
    risk: ["Low", "green"],
  },

  {
    name: "Loan F",
    lender: "Yes Bank",
    type: "Working Capital",
    balance: "₹36 Cr",
    balanceNumeric: 36,
    rate: "11.5%",
    rateNumeric: 11.5,
    rateColor: "text-red",
    maturity: "Nov 2028",
    maturityNumeric: new Date("2028-11-01").getTime(),
    interest: "₹0.35 Cr",
    interestNumeric: 0.35,
    emi: "₹0.48 Cr",
    emiNumeric: 0.48,
    action: "Repay ₹30 Cr",
    saving: "₹2.4 Cr",
    risk: ["High", "red"],
  },
];

/* =========================================================
   OPTIONS
========================================================= */

const ACTION_OPTIONS = ["Repay ₹30 Cr", "Repay ₹50 Cr", "Hold", "Refinance"];

const RISK_OPTIONS = ["Low", "Medium", "High", "Critical"];

/* =========================================================
   TONES
========================================================= */

const RISK_TONES = {
  Low: "green",
  Medium: "amber",
  High: "red",
  Critical: "red",
};

/* =========================================================
   ACTION IMPACT
========================================================= */

function getLoanAmount(loan) {
  return (
    parseFloat(
      String(loan.balance).replace("₹", "").replace("Cr", "").trim(),
    ) || 0
  );
}

function getActionImpact(loan, action) {
  const amount = getLoanAmount(loan);

  const impactMap = {
    "Repay ₹30 Cr": {
      balance: `₹${Math.max(amount - 30, 0).toFixed(1)} Cr`,
      timing: "Immediate",
      risk: "Lower interest and debt exposure",
      saving: "₹3.6 Cr/yr",
      summary:
        "Repaying ₹30 Cr reduces outstanding principal immediately and lowers annual interest expense while improving the overall debt position.",
    },

    "Repay ₹50 Cr": {
      balance: `₹${Math.max(amount - 50, 0).toFixed(1)} Cr`,
      timing: "Immediate",
      risk: "Significantly lower debt exposure",
      saving: "₹5.0 Cr/yr",
      summary:
        "Repaying ₹50 Cr materially reduces outstanding debt and interest cost, but requires a larger near-term cash outflow.",
    },

    Hold: {
      balance: loan.balance,
      timing: "No immediate change",
      risk: "Debt exposure remains unchanged",
      saving: "₹0",
      summary:
        "Holding the facility preserves near-term liquidity but keeps the current interest expense and debt exposure unchanged.",
    },

    Refinance: {
      balance: loan.balance,
      timing: "30–60 days",
      risk: "Rate exposure potentially reduced",
      saving: loan.saving !== "—" ? loan.saving : "Potential saving",
      summary:
        "Refinancing could reduce the cost of debt if a lower rate is secured, although the final benefit depends on market rates and refinancing terms.",
    },
  };

  return impactMap[action] || null;
}

/* =========================================================
   PAGE
========================================================= */

export default function LoansPage() {
  /* ---- action state ---- */
  const [modified, setModified] = useState({});

  /* ---- risk state ---- */
  const [riskValues, setRiskValues] = useState({});
  const [editingRisk, setEditingRisk] = useState({});

  /* ---- confirmation ---- */
  const [pendingAction, setPendingAction] = useState(null);

  /* ---- toast ---- */
  const [toast, setToast] = useState(null);

  /* ---- drawer ---- */
  const [selectedLoan, setSelectedLoan] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  /* ---- table ---- */
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState("balanceNumeric");
  const [sortDirection, setSortDirection] = useState("desc");

  /* =========================================================
     AUTO HIDE TOAST
  ========================================================= */

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      setToast(null);
    }, 3000);

    return () => clearTimeout(timer);
  }, [toast]);

  /* =========================================================
     ESCAPE KEY
  ========================================================= */

  useEffect(() => {
    const onKey = (event) => {
      if (event.key !== "Escape") return;

      if (pendingAction) {
        setPendingAction(null);
        return;
      }

      if (drawerOpen) {
        setDrawerOpen(false);
        setSelectedLoan(null);
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [pendingAction, drawerOpen]);

  /* =========================================================
     GET CURRENT ACTION
  ========================================================= */

  const getCurrentAction = (loan) => {
    return modified[loan.name] || loan.action;
  };

  /* =========================================================
     GET CURRENT RISK
  ========================================================= */

  const getCurrentRisk = (loan) => {
    return riskValues[loan.name] || loan.risk[0];
  };

  /* =========================================================
     RISK EDIT
     
     Same behavior as AP Priority:
     Click badge → dropdown
     Change → immediately saved
     No popup
     No toast
  ========================================================= */

  const handleRiskEdit = (loanName) => {
    setEditingRisk((previous) => ({
      ...previous,
      [loanName]: !previous[loanName],
    }));
  };

  const handleRiskChange = (loanName, value) => {
    setRiskValues((previous) => ({
      ...previous,
      [loanName]: value,
    }));
  };

  /* =========================================================
     ACTION CHANGE
     
     Action still requires confirmation.
  ========================================================= */

  const handleActionSelect = (loan, newAction) => {
    const currentAction = getCurrentAction(loan);

    if (currentAction === newAction) {
      return;
    }

    setPendingAction({
      row: loan,
      newAction,
      currentAction,
    });
  };

  /* =========================================================
     CONFIRM ACTION
  ========================================================= */

  const confirmAction = () => {
    if (!pendingAction) return;

    const { row, newAction } = pendingAction;

    setModified((previous) => ({
      ...previous,
      [row.name]: newAction,
    }));

    setToast({
      message: `${newAction} set for ${row.name}.`,
    });

    setPendingAction(null);

    /*
     * Keep drawer action state synchronized
     */
    if (selectedLoan?.name === row.name) {
      setSelectedLoan((previous) =>
        previous
          ? {
              ...previous,
              selectedAction: newAction,
            }
          : previous,
      );
    }
  };

  /* =========================================================
     OPEN DRAWER
  ========================================================= */

  const openDrawer = (loan) => {
    setSelectedLoan({
      ...loan,
      selectedAction: getCurrentAction(loan),
      selectedRisk: getCurrentRisk(loan),
    });

    setDrawerOpen(true);
  };

  /* =========================================================
     SORT
  ========================================================= */

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection((previous) => (previous === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  const getSortIndicator = (field) => {
    if (sortField !== field) {
      return "↕";
    }

    return sortDirection === "asc" ? "▲" : "▼";
  };

  /* =========================================================
     DATA FOR TABLE
  ========================================================= */

  const loansMapped = LOANS.map((loan) => {
    const currentRisk = getCurrentRisk(loan);

    const riskMap = {
      Low: 1,
      Medium: 2,
      High: 3,
      Critical: 4,
    };

    return {
      ...loan,
      currentRisk,
      riskNumeric: riskMap[currentRisk] || 0,
    };
  });

  /* =========================================================
     SEARCH
     
     Search ONLY by loan name.
  ========================================================= */

  const filteredLoans = loansMapped.filter((loan) =>
    loan.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  /* =========================================================
     SORT
  ========================================================= */

  const sortedLoans = [...filteredLoans].sort((a, b) => {
    let aValue = a[sortField];
    let bValue = b[sortField];

    if (typeof aValue === "string") {
      aValue = aValue.toLowerCase();
      bValue = bValue.toLowerCase();
    }

    if (aValue < bValue) {
      return sortDirection === "asc" ? -1 : 1;
    }

    if (aValue > bValue) {
      return sortDirection === "asc" ? 1 : -1;
    }

    return 0;
  });

  /* =========================================================
     RENDER
  ========================================================= */

  return (
    <>
      <PageHeader
        eyebrow="Debt Command Center"
        title="Loans"
        subtitle="The debt stack, what it costs, and where repayment or refinancing lowers interest and debt risk."
        actions={<BackToHome />}
      />

      {/* =====================================================
          KPI
      ===================================================== */}

      <KpiRow interactive className="grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
        <Kpi label="Outstanding Balance" value="₹357 Cr" delta="6 facilities" />

        <Kpi label="Avg Interest Rate" value="9.9%" delta="blended" />

        <Kpi label="Interest Forecast" value="₹42 Cr" delta="current path" />

        <Kpi
          accent
          label="Optimized Interest"
          value="₹31 Cr"
          delta="▼ ₹11 Cr saving"
          deltaDir="up"
        />

        <Kpi label="High Risk Debt" value="₹86 Cr" delta="2 facilities" />
      </KpiRow>

      {/* =====================================================
          DEBT STACK TABLE
      ===================================================== */}

      <Card pad0 className="mb-[18px]">
        <div className="px-[18px] pt-4 pb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-line">
          <div>
            <CardTitle>Debt Stack</CardTitle>

            <CardDesc>
              Facility-level position. Click a loan name to see impact details.
            </CardDesc>
          </div>

          {/* SEARCH ONLY BY LOAN */}
          <input
            type="text"
            placeholder="Search loans..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            className="w-full sm:w-[220px] px-3.5 py-1.5 rounded-md text-[12px] font-medium border border-line bg-white text-ink outline-none focus:border-blue placeholder:text-mut focus:ring-1 focus:ring-blue/10"
          />
        </div>

        {/* =================================================
            SCROLLABLE TABLE
        ================================================= */}

        <div className="max-h-[420px] overflow-auto scrollbar-thin">
          <Table>
            <thead>
              <tr>
                <Th
                  onClick={() => handleSort("name")}
                  className="cursor-pointer select-none hover:text-ink transition-colors whitespace-nowrap"
                >
                  Loan {getSortIndicator("name")}
                </Th>

                <Th
                  onClick={() => handleSort("lender")}
                  className="cursor-pointer select-none hover:text-ink transition-colors whitespace-nowrap"
                >
                  Lender {getSortIndicator("lender")}
                </Th>

                <Th
                  onClick={() => handleSort("type")}
                  className="cursor-pointer select-none hover:text-ink transition-colors whitespace-nowrap"
                >
                  Type {getSortIndicator("type")}
                </Th>

                <Th
                  num
                  onClick={() => handleSort("balanceNumeric")}
                  className="cursor-pointer select-none hover:text-ink transition-colors whitespace-nowrap"
                >
                  Balance {getSortIndicator("balanceNumeric")}
                </Th>

                <Th
                  num
                  onClick={() => handleSort("rateNumeric")}
                  className="cursor-pointer select-none hover:text-ink transition-colors whitespace-nowrap"
                >
                  Rate {getSortIndicator("rateNumeric")}
                </Th>

                <Th
                  onClick={() => handleSort("maturityNumeric")}
                  className="cursor-pointer select-none hover:text-ink transition-colors whitespace-nowrap pl-8"
                >
                  Maturity {getSortIndicator("maturityNumeric")}
                </Th>

                <Th
                  num
                  onClick={() => handleSort("interestNumeric")}
                  className="cursor-pointer select-none hover:text-ink transition-colors whitespace-nowrap"
                >
                  Monthly Interest {getSortIndicator("interestNumeric")}
                </Th>

                <Th
                  num
                  onClick={() => handleSort("emiNumeric")}
                  className="cursor-pointer select-none hover:text-ink transition-colors whitespace-nowrap"
                >
                  EMI {getSortIndicator("emiNumeric")}
                </Th>

                {/* RISK IS EDITABLE HERE */}
                <Th
                  onClick={() => handleSort("riskNumeric")}
                  className="cursor-pointer select-none hover:text-ink transition-colors whitespace-nowrap"
                >
                  Risk {getSortIndicator("riskNumeric")}
                </Th>

                <Th className="whitespace-nowrap">Action</Th>
              </tr>
            </thead>

            <tbody>
              {sortedLoans.length > 0 ? (
                sortedLoans.map((loan) => {
                  const currentAction = getCurrentAction(loan);
                  const currentRisk = getCurrentRisk(loan);
                  const isModified = !!modified[loan.name];

                  return (
                    <Tr key={loan.name}>
                      {/* LOAN */}

                      <Td strong>
                        <button
                          type="button"
                          onClick={() => openDrawer(loan)}
                          className="text-blue hover:underline font-medium cursor-pointer text-left whitespace-nowrap"
                        >
                          {loan.name}
                        </button>
                      </Td>

                      {/* LENDER */}

                      <Td>{loan.lender}</Td>

                      {/* TYPE */}

                      <Td>{loan.type}</Td>

                      {/* BALANCE */}

                      <Td num>{loan.balance}</Td>

                      {/* RATE */}

                      <Td num className={loan.rateColor}>
                        {loan.rate}
                      </Td>

                      {/* MATURITY */}

                      <Td className="pl-8">{loan.maturity}</Td>

                      {/* INTEREST */}

                      <Td num>{loan.interest}</Td>

                      {/* EMI */}

                      <Td num>{loan.emi}</Td>

                      {/* =================================================
                          RISK
                          
                          Same pattern as AP Priority:
                          Badge → click → select
                          
                          NO confirmation
                          NO toast
                      ================================================= */}

                      <Td>
                        {editingRisk[loan.name] ? (
                          <select
                            autoFocus
                            value={currentRisk}
                            onChange={(event) =>
                              handleRiskChange(loan.name, event.target.value)
                            }
                            onBlur={() => handleRiskEdit(loan.name)}
                            className="min-w-[90px] px-2 py-1.5 rounded-md text-[12px] font-medium border border-line bg-white text-ink outline-none cursor-pointer"
                          >
                            {RISK_OPTIONS.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleRiskEdit(loan.name)}
                            className="cursor-pointer"
                          >
                            <Badge tone={RISK_TONES[currentRisk] || "gray"}>
                              {currentRisk}
                            </Badge>
                          </button>
                        )}
                      </Td>

                      {/* ACTION */}

                      <Td>
                        <select
                          value={currentAction}
                          onChange={(event) =>
                            handleActionSelect(loan, event.target.value)
                          }
                          className={`min-w-[125px] px-2 py-1.5 rounded-md text-[12px] font-medium border cursor-pointer outline-none ${
                            isModified
                              ? "border-black bg-blue/5 text-black"
                              : "border-[#d5dce5] bg-white text-ink"
                          }`}
                        >
                          {ACTION_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </Td>
                    </Tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan={10}
                    className="px-4 py-8 text-center text-[12px] text-mut"
                  >
                    No loans found.
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>
      </Card>

      {/* =====================================================
          CHARTS
      ===================================================== */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[18px] mb-[18px]">
        <Card>
          <CardTitle>Maturity Ladder</CardTitle>

          <CardDesc>Principal maturing by year, ₹ Cr.</CardDesc>

          <MaturityLadderChart
            bars={[
              { year: "2026", amount: 92 },
              { year: "2027", amount: 38 },
              { year: "2028", amount: 45 },
              { year: "2029", amount: 66 },
              { year: "2030", amount: 41 },
              { year: "2031+", amount: 75 },
            ]}
          />
        </Card>

        <Card>
          <CardTitle>Interest Forecast — before vs after</CardTitle>

          <CardDesc>Annual interest cost path, ₹ Cr.</CardDesc>

          <InterestForecastChart
            data={[
              {
                year: "FY26",
                current: 52,
                optimized: 52,
              },
              {
                year: "FY27",
                current: 50,
                optimized: 44,
              },
              {
                year: "FY28",
                current: 48,
                optimized: 39,
              },
              {
                year: "FY29",
                current: 45,
                optimized: 34,
              },
              {
                year: "FY30",
                current: 42,
                optimized: 31,
              },
            ]}
          />
        </Card>
      </div>

      {/* =====================================================
          RECOMMENDATIONS
      ===================================================== */}

      <Card className="border-l-[3px] border-l-blue mt-[18px]">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <CardTitle>Recommendations</CardTitle>

            <CardDesc>
              Targeted actions to optimize the debt stack and save interest.
            </CardDesc>
          </div>

          <Badge tone="blue">3 actions</Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <RecommendationCard
            title="Repay Loan B partially"
            description="Repay ₹50 Cr from Loan B to save ₹5.0 Cr/yr."
            category="Loans"
            categoryTone="amber"
            linkedDataStr={`${LOANS[1].name} — Bal ${LOANS[1].balance} at ${LOANS[1].rate}`}
            whyRecommended="Loan B carries a high 10.8% interest rate and medium risk. A partial repayment reduces interest burden and debt exposure."
            impactIfApproved="Saves ₹5.0 Cr/yr and lowers debt risk."
            impactIfRejected="Continued high interest payments and debt exposure."
          />

          <RecommendationCard
            title="Refinance Loan A balance"
            description="Refinance the remaining balance of Loan A currently at 12.0%."
            category="Loans"
            categoryTone="red"
            linkedDataStr={`${LOANS[0].name} — Bal ${LOANS[0].balance} at ${LOANS[0].rate}`}
            whyRecommended="Loan A has the highest interest rate in the stack at 12.0%. Refinancing can reduce the blended cost of capital."
            impactIfApproved="Expected interest saving of ₹3.6 Cr/yr."
            impactIfRejected="Blended borrowing cost remains elevated."
          />

          <RecommendationCard
            title="Review Loan F repayment"
            description="Prioritize Loan F because of its 11.5% interest rate and high risk."
            category="Loans"
            categoryTone="red"
            linkedDataStr={`${LOANS[5].name} — Bal ${LOANS[5].balance} at ${LOANS[5].rate}`}
            whyRecommended="Loan F combines a high interest rate with high debt risk, making it a strong candidate for partial repayment."
            impactIfApproved="Potentially saves ₹2.4 Cr/yr."
            impactIfRejected="High-cost debt remains outstanding."
          />
        </div>
      </Card>

      {/* =====================================================
          CONFIRMATION MODAL
      ===================================================== */}

      <ActionConfirmationModal
        pendingAction={pendingAction}
        onCancel={() => setPendingAction(null)}
        onConfirm={confirmAction}
      />

      {/* =====================================================
          TOAST
          
          Only used for ACTION changes.
          Risk changes DO NOT trigger this.
      ===================================================== */}

      <ActionToast toast={toast} onClose={() => setToast(null)} />

      {/* =====================================================
          IMPACT DRAWER
      ===================================================== */}

      <LoanImpactDrawer
        loan={selectedLoan}
        modified={modified}
        riskValues={riskValues}
        open={drawerOpen}
        onClose={() => {
          setDrawerOpen(false);
          setSelectedLoan(null);
        }}
        onTakeAction={(loan, action) => {
          handleActionSelect(loan, action);
        }}
      />
    </>
  );
}

/* =========================================================
   CONFIRMATION MODAL
========================================================= */

function ActionConfirmationModal({ pendingAction, onCancel, onConfirm }) {
  if (!pendingAction) {
    return null;
  }

  const { row, newAction, currentAction } = pendingAction;

  const impact = getActionImpact(row, newAction);

  return (
    <div className="fixed inset-0 z-[100] bg-black/20 flex items-center justify-center p-4">
      <div
        className="w-full max-w-[440px] bg-white border border-line rounded-xl shadow-2xl p-5"
        onClick={(event) => event.stopPropagation()}
      >
        {/* HEADER */}

        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-[15px] font-semibold text-ink">
              Confirm action change
            </div>

            <div className="text-[11px] text-mut mt-1">
              Review the expected impact before applying this action.
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            className="w-7 h-7 rounded-md flex items-center justify-center text-mut hover:text-ink hover:bg-card"
          >
            <X size={17} />
          </button>
        </div>

        {/* DETAILS */}

        <div className="rounded-lg border border-line bg-card p-3.5 mt-5">
          <div className="text-[10px] text-mut uppercase tracking-wide">
            Loan
          </div>

          <div className="text-[13px] font-semibold text-ink mt-1">
            {row.name}
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4">
            <div>
              <div className="text-[9px] text-mut">Current action</div>

              <div className="text-[12px] font-medium text-ink mt-1">
                {currentAction}
              </div>
            </div>

            <div>
              <div className="text-[9px] text-mut">New action</div>

              <div className="text-[12px] font-semibold text-blue mt-1">
                {newAction}
              </div>
            </div>
          </div>

          <div className="border-t border-line mt-4 pt-4">
            <div className="text-[9px] text-mut">Outstanding balance</div>

            <div className="text-[14px] font-semibold text-ink mt-1">
              {row.balance}
            </div>
          </div>
        </div>

        {/* =================================================
            IMPACT SUMMARY
        ================================================= */}

        {impact && (
          <div className="rounded-lg bg-[#f0f7ff] border border-[#d5e6fb] p-4 mt-3">
            <div className="text-[12px] font-semibold text-ink">
              Impact Summary
            </div>

            <div className="grid grid-cols-2 gap-2 mt-3">
              <div className="rounded-md bg-white border border-[#d5e6fb] p-2.5">
                <div className="text-[9px] uppercase tracking-wide text-mut">
                  Balance after action
                </div>

                <div className="text-[12px] font-semibold text-green mt-1">
                  {impact.balance}
                </div>
              </div>

              <div className="rounded-md bg-white border border-[#d5e6fb] p-2.5">
                <div className="text-[9px] uppercase tracking-wide text-mut">
                  Timing
                </div>

                <div className="text-[12px] font-semibold text-ink mt-1">
                  {impact.timing}
                </div>
              </div>

              <div className="rounded-md bg-white border border-[#d5e6fb] p-2.5">
                <div className="text-[9px] uppercase tracking-wide text-mut">
                  Estimated saving
                </div>

                <div className="text-[12px] font-semibold text-green mt-1">
                  {impact.saving}
                </div>
              </div>

              <div className="rounded-md bg-white border border-[#d5e6fb] p-2.5">
                <div className="text-[9px] uppercase tracking-wide text-mut">
                  Risk impact
                </div>

                <div className="text-[11px] font-medium text-ink mt-1">
                  {impact.risk}
                </div>
              </div>
            </div>

            <div className="border-t border-[#d5e6fb] mt-3 pt-3">
              <div className="text-[9px] uppercase tracking-wide text-mut">
                Summary
              </div>

              <p className="text-[11px] text-mut leading-relaxed mt-1">
                {impact.summary}
              </p>
            </div>
          </div>
        )}

        {/* WARNING */}

        <div className="flex gap-2 mt-4 text-[11px] text-mut leading-relaxed">
          <AlertTriangle size={14} className="text-amber shrink-0 mt-0.5" />

          <span>This will update the selected action for this loan.</span>
        </div>

        {/* BUTTONS */}

        <div className="flex justify-end gap-2 mt-5">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-md border border-line bg-white text-ink text-[11px] font-medium hover:bg-card"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 rounded-md bg-ink text-white text-[11px] font-medium hover:opacity-90"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   TOAST
========================================================= */

function ActionToast({ toast, onClose }) {
  if (!toast) {
    return null;
  }

  return (
    <div className="fixed bottom-5 right-5 z-[120]">
      <div className="min-w-[280px] max-w-[360px] bg-white border border-line rounded-lg shadow-xl px-4 py-3 flex items-start gap-3">
        <div className="flex-1">
          <div className="text-[12px] font-semibold text-ink">
            Action updated
          </div>

          <div className="text-[11px] text-mut mt-0.5">{toast.message}</div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="text-mut hover:text-ink"
        >
          <X size={15} />
        </button>
      </div>
    </div>
  );
}

/* =========================================================
   IMPACT DRAWER
========================================================= */

function LoanImpactDrawer({
  loan,
  modified,
  riskValues,
  open,
  onClose,
  onTakeAction,
}) {
  if (!loan || !open) {
    return null;
  }

  const currentAction =
    modified[loan.name] || loan.selectedAction || loan.action;

  const currentRisk =
    riskValues?.[loan.name] || loan.selectedRisk || loan.risk?.[0] || "Low";

  const riskTone = RISK_TONES[currentRisk] || "gray";

  return (
    <>
      {/* BACKDROP */}

      <div className="fixed inset-0 z-[80] bg-black/20" onClick={onClose} />

      {/* DRAWER */}

      <aside
        className="
          fixed
          top-0
          right-0
          bottom-0
          z-[90]
          w-full
          sm:w-[520px]
          bg-white
          border-l
          border-line
          shadow-2xl
          overflow-y-auto
        "
        onClick={(event) => event.stopPropagation()}
      >
        {/* HEADER */}

        <div className="sticky top-0 z-10 bg-white border-b border-line px-5 py-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-[17px] font-semibold text-ink">
                  {loan.name}
                </h2>

                <Badge tone={riskTone}>{currentRisk} Risk</Badge>
              </div>

              <div className="text-[11px] text-mut mt-1">
                Loan action impact preview
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-md flex items-center justify-center text-mut hover:text-ink hover:bg-card"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* BODY */}

        <div className="p-5">
          {/* CURRENT STATE */}

          <section className="mb-6">
            <div className="text-[13px] font-semibold text-ink">
              Current state
            </div>

            <div className="text-[11px] text-mut mt-0.5">
              Current loan information used as the baseline.
            </div>

            <div className="grid grid-cols-2 gap-2 mt-3">
              <div className="rounded-lg border border-line bg-card p-3">
                <div className="text-[10px] text-mut">Lender</div>

                <div className="text-[14px] font-semibold text-ink mt-1">
                  {loan.lender}
                </div>
              </div>

              <div className="rounded-lg border border-line bg-card p-3">
                <div className="text-[10px] text-mut">Loan Type</div>

                <div className="text-[14px] font-semibold text-ink mt-1">
                  {loan.type}
                </div>
              </div>

              <div className="rounded-lg border border-line bg-card p-3">
                <div className="text-[10px] text-mut">Outstanding Balance</div>

                <div className="text-[14px] font-semibold text-ink mt-1">
                  {loan.balance}
                </div>
              </div>

              <div className="rounded-lg border border-line bg-card p-3">
                <div className="text-[10px] text-mut">Interest Rate</div>

                <div
                  className={`text-[14px] font-semibold mt-1 ${loan.rateColor}`}
                >
                  {loan.rate}
                </div>
              </div>

              <div className="rounded-lg border border-line bg-card p-3">
                <div className="text-[10px] text-mut">Maturity</div>

                <div className="text-[14px] font-semibold text-ink mt-1">
                  {loan.maturity}
                </div>
              </div>

              <div className="rounded-lg border border-line bg-card p-3">
                <div className="text-[10px] text-mut">Monthly Interest</div>

                <div className="text-[14px] font-semibold text-ink mt-1">
                  {loan.interest}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-2">
              <div className="rounded-lg border border-line bg-card p-3">
                <div className="text-[10px] text-mut">Current Risk</div>

                <div className="mt-1">
                  <Badge tone={riskTone}>{currentRisk}</Badge>
                </div>
              </div>

              <div className="rounded-lg border border-line bg-card p-3">
                <div className="text-[10px] text-mut">Current Action</div>

                <div className="text-[12px] font-semibold text-ink mt-1">
                  {currentAction}
                </div>
              </div>
            </div>
          </section>

          {/* ACTION IMPACT */}

          <section>
            <div className="text-[13px] font-semibold text-ink">
              Action impact
            </div>

            <div className="text-[11px] text-mut mt-0.5">
              Preview what each action could do.
            </div>

            <div className="space-y-3 mt-4">
              {ACTION_OPTIONS.map((action) => {
                const impact = getActionImpact(loan, action);

                return (
                  <div
                    key={action}
                    className="border border-line rounded-lg p-4 bg-white"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-[13px] font-semibold text-ink">
                          {action}
                        </div>

                        {currentAction === action && (
                          <div className="text-[10px] text-blue mt-0.5">
                            Current action
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-3">
                      <div className="rounded-md bg-card border border-line p-2.5">
                        <div className="text-[9px] uppercase tracking-wide text-mut">
                          Balance
                        </div>

                        <div className="flex items-center gap-1.5 mt-1">
                          <span className="text-[10px] text-mut line-through">
                            {loan.balance}
                          </span>

                          <span className="text-[10px]">→</span>

                          <span className="text-[12px] font-semibold text-green">
                            {impact.balance}
                          </span>
                        </div>
                      </div>

                      <div className="rounded-md bg-card border border-line p-2.5">
                        <div className="text-[9px] uppercase tracking-wide text-mut">
                          Timing
                        </div>

                        <div className="text-[12px] font-semibold text-ink mt-1">
                          {impact.timing}
                        </div>
                      </div>

                      <div className="rounded-md bg-card border border-line p-2.5">
                        <div className="text-[9px] uppercase tracking-wide text-mut">
                          Saving
                        </div>

                        <div className="text-[12px] font-semibold text-green mt-1">
                          {impact.saving}
                        </div>
                      </div>

                      <div className="rounded-md bg-card border border-line p-2.5">
                        <div className="text-[9px] uppercase tracking-wide text-mut">
                          Risk impact
                        </div>

                        <div className="text-[11px] font-medium text-ink mt-1">
                          {impact.risk}
                        </div>
                      </div>
                    </div>

                    <div className="text-[10.5px] text-mut mt-3">
                      <strong className="text-ink">Impact summary:</strong>{" "}
                      {impact.summary}
                    </div>

                    <button
                      type="button"
                      onClick={() => onTakeAction(loan, action)}
                      className="w-full mt-3 px-3 py-2 rounded-md bg-ink text-white text-[11px] font-medium hover:opacity-90"
                    >
                      Take this action
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </aside>
    </>
  );
}
