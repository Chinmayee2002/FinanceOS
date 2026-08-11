import PageHeader from "../../components/layout/PageHeader.jsx";
import BackToHome from "../../components/layout/BackToHome.jsx";
import Card, { CardTitle, CardDesc } from "../../components/ui/Card.jsx";
import Kpi, { KpiRow } from "../../components/ui/Kpi.jsx";
import Badge from "../../components/ui/Badge.jsx";
import { Table, Th, Td, Tr } from "../../components/ui/Table.jsx";
import RecommendationCard from "../../components/ui/RecommendationCard.jsx";
import { X, AlertTriangle, CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";

/* =========================================================
   DATA
========================================================= */

const BANKS = [
  {
    name: "HDFC Main",
    cash: "₹86 Cr",
    cashNumeric: 86,
    yield: "2.1%",
    yieldNumeric: 2.1,
    restriction: "None",
    action: "Sweep ₹30 Cr",
    risk: "Low",
  },
  {
    name: "SBI Payroll",
    cash: "₹45 Cr",
    cashNumeric: 45,
    yield: "1.8%",
    yieldNumeric: 1.8,
    restriction: "Payroll",
    action: "Hold",
    risk: "Critical",
  },
  {
    name: "Citi Treasury",
    cash: "₹112 Cr",
    cashNumeric: 112,
    yield: "5.2%",
    yieldNumeric: 5.2,
    restriction: "None",
    action: "Add ₹42 Cr",
    risk: "Low",
  },
  {
    name: "Axis Operating",
    cash: "₹67 Cr",
    cashNumeric: 67,
    yield: "2.4%",
    yieldNumeric: 2.4,
    restriction: "None",
    action: "Sweep ₹20 Cr",
    risk: "Low",
  },
  {
    name: "ICICI Tax",
    cash: "₹28 Cr",
    cashNumeric: 28,
    yield: "1.9%",
    yieldNumeric: 1.9,
    restriction: "Taxes",
    action: "Reserve",
    risk: "High",
  },
  {
    name: "Yes Bank Collections",
    cash: "₹39 Cr",
    cashNumeric: 39,
    yield: "2.8%",
    yieldNumeric: 2.8,
    restriction: "Collections",
    action: "Hold",
    risk: "Medium",
  },
  {
    name: "IndusInd Liquidity",
    cash: "₹76 Cr",
    cashNumeric: 76,
    yield: "4.7%",
    yieldNumeric: 4.7,
    restriction: "None",
    action: "Add ₹25 Cr",
    risk: "Low",
  },
  {
    name: "HSBC Corporate",
    cash: "₹92 Cr",
    cashNumeric: 92,
    yield: "4.9%",
    yieldNumeric: 4.9,
    restriction: "None",
    action: "Sweep ₹30 Cr",
    risk: "Low",
  },
  {
    name: "IDFC Payroll",
    cash: "₹48 Cr",
    cashNumeric: 48,
    yield: "1.7%",
    yieldNumeric: 1.7,
    restriction: "Payroll",
    action: "Hold",
    risk: "Critical",
  },
  {
    name: "Standard Chartered",
    cash: "₹105 Cr",
    cashNumeric: 105,
    yield: "5.0%",
    yieldNumeric: 5.0,
    restriction: "None",
    action: "Add ₹42 Cr",
    risk: "Low",
  },
];

const ACTION_OPTIONS = ["Sweep ₹30 Cr", "Hold", "Add ₹42 Cr", "Reserve"];

const ACTION_TONES = {
  "Sweep ₹30 Cr": "blue",
  Hold: "gray",
  "Add ₹42 Cr": "green",
  Reserve: "amber",
};

const RISK_OPTIONS = ["Low", "Medium", "High", "Critical"];

const RISK_TONES = {
  Low: "green",
  Medium: "amber",
  High: "amber",
  Critical: "red",
};

/* =========================================================
   TREASURY ACTION IMPACT
   Shared by the confirmation modal and impact drawer.
========================================================= */

function getTreasuryActionImpact(bank, action) {
  if (!bank) return null;

  const cashAmount =
    parseFloat(String(bank.cash).replace("₹", "").replace(" Cr", "").trim()) ||
    0;

  const impactMap = {
    "Sweep ₹30 Cr": {
      cash: `₹${(cashAmount - 30).toFixed(0)} Cr`,
      timing: "Same day",
      risk: "Idle cash optimized; slight reduction in liquidity buffer",
      takeaway:
        "Moves excess unrestricted cash to a higher-yield account, earning 3.1% more.",
    },
    Hold: {
      cash: bank.cash,
      timing: "N/A",
      risk: "No yield improvement",
      takeaway:
        "Maintains current balance and liquidity; no action taken on idle cash.",
    },
    "Add ₹42 Cr": {
      cash: `₹${(cashAmount + 42).toFixed(0)} Cr`,
      timing: "Same day",
      risk: "Increased concentration in one account",
      takeaway: "Increases cash earning the highest yield (5.2%) in the stack.",
    },
    Reserve: {
      cash: bank.cash,
      timing: "Locked until event",
      risk: "Cash unavailable for other uses",
      takeaway:
        "Earmarks cash for a specific upcoming obligation (tax / payroll).",
    },
  };

  return impactMap[action] || null;
}

/* =========================================================
   PAGE
========================================================= */

export default function TreasuryPage() {
  /* ---- action state ---- */
  const [actions, setActions] = useState({});
  const [risks, setRisks] = useState({});
  const [editingRisk, setEditingRisk] = useState({});

  /* ---- pending action (modal gate) ---- */
  const [pendingAction, setPendingAction] = useState(null);

  /* ---- toast ---- */
  const [toast, setToast] = useState(null);

  /* ---- impact drawer ---- */
  const [selectedBank, setSelectedBank] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  /* ---- table ---- */
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState("cashNumeric");
  const [sortDirection, setSortDirection] = useState("desc");

  /* ---- auto-hide toast after 3 s ---- */
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  /* ---- escape key ---- */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (pendingAction) setPendingAction(null);
      if (drawerOpen) {
        setDrawerOpen(false);
        setSelectedBank(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pendingAction, drawerOpen]);

  /* ---- helpers ---- */
  const getCurrentAction = (bank) => actions[bank.name] || bank.action;
  const getCurrentRisk = (bank) => risks[bank.name] || bank.risk;

  /* ---- when user picks a new action ---- */
  const handleActionSelect = (bank, newAction) => {
    const currentAction = getCurrentAction(bank);
    if (currentAction === newAction) return;
    setPendingAction({ row: bank, newAction, currentAction });
  };

  /* ---- confirm modal ---- */
  const confirmAction = () => {
    if (!pendingAction) return;
    const { row, newAction } = pendingAction;
    setActions((prev) => ({ ...prev, [row.name]: newAction }));
    setToast({ message: `${newAction} set for ${row.name}.` });
    setPendingAction(null);
  };

  /* ---- risk edit ---- */
  const handleRiskChange = (bankName, value) => {
    setRisks((prev) => ({ ...prev, [bankName]: value }));
  };

  /* ---- open drawer when bank name clicked ---- */
  const openDrawer = (bank) => {
    setSelectedBank(bank);
    setDrawerOpen(true);
  };

  /* ---- sort ---- */
  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection((p) => (p === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  const getSortIndicator = (field) => {
    if (sortField !== field) return "↕";
    return sortDirection === "asc" ? "▲" : "▼";
  };

  const filteredBanks = BANKS.filter((b) => {
    const s = searchTerm.trim().toLowerCase();
    if (!s) return true;
    return (
      b.name.toLowerCase().includes(s) ||
      b.cash.toLowerCase().includes(s) ||
      b.restriction.toLowerCase().includes(s) ||
      getCurrentAction(b).toLowerCase().includes(s) ||
      getCurrentRisk(b).toLowerCase().includes(s)
    );
  });

  const sortedBanks = [...filteredBanks].sort((a, b) => {
    let av, bv;
    if (sortField === "cashNumeric") {
      av = a.cashNumeric;
      bv = b.cashNumeric;
    } else if (sortField === "yieldNumeric") {
      av = a.yieldNumeric;
      bv = b.yieldNumeric;
    } else if (sortField === "risk") {
      av = getCurrentRisk(a).toLowerCase();
      bv = getCurrentRisk(b).toLowerCase();
    } else {
      av = a.name.toLowerCase();
      bv = b.name.toLowerCase();
    }
    if (av < bv) return sortDirection === "asc" ? -1 : 1;
    if (av > bv) return sortDirection === "asc" ? 1 : -1;
    return 0;
  });

  /* =========================================================
     RENDER
  ========================================================= */
  return (
    <>
      <div>
        <PageHeader
          eyebrow="Treasury Control Room"
          title="Treasury"
          subtitle="Cash across every bank, the runway it buys, and where sweeps or reserves protect the enterprise."
          actions={<BackToHome />}
        />

        <KpiRow
          interactive
          className="grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
        >
          <Kpi label="Cash Position" value="₹384 Cr" delta="12 accounts" />
          <Kpi
            accent
            label="Projected Cash"
            value="₹482 Cr"
            delta="▲ ₹18 Cr"
            deltaDir="up"
          />
          <Kpi
            label="Liquidity Buffer"
            value="31%"
            delta="▲ 4%"
            deltaDir="up"
          />
          <Kpi
            label="Funding Requirement"
            value={<span className="text-green">₹0</span>}
            delta="no revolver draw"
          />
          <Kpi label="Bank Accounts" value="12" delta="4 banks" />
        </KpiRow>

        {/* ── Bank Cash Board ── */}
        <div className="grid grid-cols-1 gap-[18px] mb-[18px]">
          <Card pad0>
            <div className="px-[18px] pt-4 pb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-line">
              <div>
                <CardTitle>Bank Cash Board</CardTitle>
                <CardDesc>
                  Balances, yield, restrictions and current action. Click a bank
                  name to see impact.
                </CardDesc>
              </div>
              <input
                type="text"
                placeholder="Search banks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full sm:w-[220px] px-3.5 py-1.5 rounded-md text-[12px] font-medium border border-line bg-white text-ink outline-none focus:border-blue placeholder:text-mut focus:ring-1 focus:ring-blue/10"
              />
            </div>

            <div className="max-h-[380px] overflow-y-auto overflow-x-auto scrollbar-thin">
              <Table>
                <thead>
                  <tr>
                    <Th>Bank</Th>
                    <Th
                      num
                      onClick={() => handleSort("cashNumeric")}
                      className="cursor-pointer select-none hover:text-ink transition-colors"
                    >
                      Cash {getSortIndicator("cashNumeric")}
                    </Th>
                    <Th
                      num
                      onClick={() => handleSort("yieldNumeric")}
                      className="cursor-pointer select-none hover:text-ink transition-colors"
                    >
                      Yield {getSortIndicator("yieldNumeric")}
                    </Th>
                    <Th>Restriction</Th>
                    <Th
                      onClick={() => handleSort("risk")}
                      className="cursor-pointer select-none hover:text-ink transition-colors"
                    >
                      Risk {getSortIndicator("risk")}
                    </Th>
                    <Th>Action</Th>
                  </tr>
                </thead>

                <tbody>
                  {sortedBanks.length > 0 ? (
                    sortedBanks.map((bank) => {
                      const currentAction = getCurrentAction(bank);
                      const currentRisk = getCurrentRisk(bank);
                      return (
                        <Tr key={bank.name}>
                          {/* Clickable bank name → opens drawer */}
                          <Td strong>
                            <button
                              type="button"
                              onClick={() => openDrawer(bank)}
                              className="text-blue hover:underline font-medium cursor-pointer"
                            >
                              {bank.name}
                            </button>
                          </Td>

                          <Td num>{bank.cash}</Td>

                          <Td
                            num
                            className={
                              bank.yieldNumeric >= 5 ? "text-green" : ""
                            }
                          >
                            {bank.yield}
                          </Td>

                          <Td>{bank.restriction}</Td>

                          {/* Risk (inline edit) */}
                          <Td>
                            {editingRisk[bank.name] ? (
                              <select
                                value={currentRisk}
                                onChange={(e) =>
                                  handleRiskChange(bank.name, e.target.value)
                                }
                                onBlur={() =>
                                  setEditingRisk((p) => ({
                                    ...p,
                                    [bank.name]: false,
                                  }))
                                }
                                className="px-2 py-1.5 rounded-md text-[12px] font-medium border border-[#d5dce5] bg-white text-ink cursor-pointer outline-none"
                                autoFocus
                              >
                                {RISK_OPTIONS.map((r) => (
                                  <option key={r} value={r}>
                                    {r}
                                  </option>
                                ))}
                              </select>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  setEditingRisk((p) => ({
                                    ...p,
                                    [bank.name]: true,
                                  }))
                                }
                                className="cursor-pointer"
                              >
                                <Badge tone={RISK_TONES[currentRisk] || "gray"}>
                                  {currentRisk}
                                </Badge>
                              </button>
                            )}
                          </Td>

                          {/* Action dropdown */}
                          <Td>
                            <select
                              value={currentAction}
                              onChange={(e) =>
                                handleActionSelect(bank, e.target.value)
                              }
                              className="px-2 py-1.5 rounded-md text-[12px] font-medium border border-[#d5dce5] bg-white text-ink cursor-pointer hover:border-[#aeb9c9] outline-none"
                            >
                              {ACTION_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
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
                        colSpan={6}
                        className="px-4 py-8 text-center text-[12px] text-mut"
                      >
                        No banks found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </div>
          </Card>
        </div>

        {/* ── Recommendations ── */}
        <Card className="mt-[18px] border-l-[3px] border-l-green">
          <div className="flex items-start justify-between gap-3 mb-4">
            <div>
              <CardTitle>Recommendations</CardTitle>
              <CardDesc>
                Targeted actions for cash sweep and liquidity reserves.
              </CardDesc>
            </div>
            <Badge tone="blue">2 actions</Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <RecommendationCard
              title="Sweep idle bank cash"
              description="Sweep ₹30 Cr from HDFC Main to Citi Treasury."
              category="Treasury"
              categoryTone="green"
              linkedDataStr={`${BANKS[0].name} — Cash ${BANKS[0].cash}, Yield ${BANKS[0].yield}`}
              whyRecommended="HDFC Main has excess unrestricted cash earning 2.1%. Sweeping to Citi Treasury increases yield to 5.2%."
              impactIfApproved="Expected yield improvement of 3.1% on ₹30 Cr."
              impactIfRejected="Cash remains underutilized."
            />
            <RecommendationCard
              title="Maintain payroll reserve"
              description="Hold ₹45 Cr in SBI Payroll to cover upcoming payroll cycle."
              category="Treasury"
              categoryTone="blue"
              linkedDataStr={`${BANKS[1].name} — Cash ${BANKS[1].cash}, Restricted`}
              whyRecommended="SBI Payroll cash is restricted for the upcoming payroll run. Do not sweep this cash."
              impactIfApproved="Ensures full coverage of critical payroll obligations."
              impactIfRejected="Risk of delayed payroll if funds are moved."
            />
          </div>
        </Card>
      </div>

      {/* ── Confirmation Modal ── */}
      <ActionConfirmationModal
        pendingAction={pendingAction}
        onCancel={() => setPendingAction(null)}
        onConfirm={confirmAction}
      />

      {/* ── Toast ── */}
      <ActionToast toast={toast} onClose={() => setToast(null)} />

      {/* ── Impact Drawer ── */}
      <BankImpactDrawer
        bank={selectedBank}
        actions={actions}
        open={drawerOpen}
        onClose={() => {
          setDrawerOpen(false);
          setSelectedBank(null);
        }}
        onTakeAction={(bank, action) => {
          handleActionSelect(bank, action);
          setDrawerOpen(false);
          setSelectedBank(null);
        }}
      />
    </>
  );
}

/* =========================================================
   CONFIRMATION MODAL
========================================================= */
function ActionConfirmationModal({ pendingAction, onCancel, onConfirm }) {
  if (!pendingAction) return null;

  const { row, newAction, currentAction } = pendingAction;
  const impact = getTreasuryActionImpact(row, newAction);

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/30 px-4"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-[430px] bg-white border border-line rounded-xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5">
          {/* HEADER */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-green/10">
                <AlertTriangle size={19} className="text-green" />
              </div>

              <div>
                <div className="text-[15px] font-semibold text-ink">
                  Confirm action
                </div>

                <div className="text-[11px] text-mut mt-0.5">
                  Review this change before applying it.
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onCancel}
              className="text-mut hover:text-ink"
            >
              <X size={17} />
            </button>
          </div>

          {/* DETAILS */}
          <div className="mt-5 rounded-lg border border-line bg-card p-4">
            <div className="text-[10px] uppercase tracking-wide text-mut">
              Bank
            </div>

            <div className="text-[13px] font-semibold text-ink mt-1">
              {row.name}
            </div>

            <div className="grid grid-cols-2 gap-4 mt-4">
              <div>
                <div className="text-[10px] text-mut">Current action</div>

                <div className="text-[12px] font-medium text-ink mt-1">
                  {currentAction}
                </div>
              </div>

              <div>
                <div className="text-[10px] text-mut">New action</div>

                <div className="text-[12px] font-semibold text-blue mt-1">
                  {newAction}
                </div>
              </div>
            </div>

            <div className="border-t border-line mt-4 pt-4">
              <div className="text-[10px] text-mut">Cash balance</div>

              <div className="text-[15px] font-semibold text-ink mt-1">
                {row.cash}
              </div>
            </div>
          </div>

          {/* IMPACT SUMMARY */}
          {impact && (
            <div className="rounded-lg bg-[#f0f7ff] border border-[#d5e6fb] p-4 mt-3">
              <div className="text-[12px] font-semibold text-ink">
                Impact Summary
              </div>

              <p className="text-[12px] text-mut leading-relaxed mt-2">
                Choosing{" "}
                <span className="font-semibold text-ink">{newAction}</span> will
                change the cash position from{" "}
                <span className="font-semibold text-ink">{row.cash}</span> to{" "}
                <span className="font-semibold text-green">{impact.cash}</span>.
                The expected timing is{" "}
                <span className="font-semibold text-ink">
                  {impact.timing.toLowerCase()}
                </span>
                . Trade-off:{" "}
                <span className="font-medium text-ink">
                  {impact.risk.toLowerCase()}
                </span>
                . {impact.takeaway}
              </p>
            </div>
          )}

          {/* WARNING */}
          <div className="flex gap-2 mt-4 text-[11px] text-mut leading-relaxed">
            <AlertTriangle size={14} className="text-amber shrink-0 mt-0.5" />

            <span>
              This will update the selected treasury action for this bank.
            </span>
          </div>

          {/* BUTTONS */}
          <div className="flex justify-end gap-2 mt-6">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 rounded-md border border-line bg-white text-ink text-[12px] font-medium hover:bg-card transition-colors"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={onConfirm}
              className="px-4 py-2 rounded-md bg-green text-white text-[12px] font-medium hover:opacity-90 transition-opacity"
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   TOAST
========================================================= */
function ActionToast({ toast, onClose }) {
  if (!toast) return null;
  return (
    <div className="fixed right-5 bottom-5 z-[300]">
      <div className="min-w-[300px] bg-white border border-line rounded-lg shadow-xl px-4 py-3 flex items-center gap-3">
        <div className="w-7 h-7 rounded-full bg-green/10 flex items-center justify-center shrink-0">
          <CheckCircle2 size={15} className="text-green" />
        </div>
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
          <X size={14} />
        </button>
      </div>
    </div>
  );
}

/* =========================================================
   BANK IMPACT DRAWER  (opens when bank name is clicked)
========================================================= */
function BankImpactDrawer({ bank, actions, open, onClose, onTakeAction }) {
  if (!bank || !open) return null;

  const currentAction = actions[bank.name] || bank.action;
  const impactMap = Object.fromEntries(
    ACTION_OPTIONS.map((action) => [
      action,
      getTreasuryActionImpact(bank, action),
    ]),
  );

  const riskTone = RISK_TONES[bank.risk] || "gray";

  return (
    <>
      {/* DRAWER BACKDROP */}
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
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="sticky top-0 z-10 bg-white border-b border-line px-5 py-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-[17px] font-semibold text-ink">
                  {bank.name}
                </h2>
                <Badge tone={riskTone}>{bank.risk} Risk</Badge>
              </div>
              <div className="text-[11px] text-mut mt-1">
                Treasury action impact preview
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
              Current bank information used as the baseline.
            </div>

            <div className="grid grid-cols-2 gap-2 mt-3">
              <div className="rounded-lg border border-line bg-card p-3">
                <div className="text-[10px] text-mut">Cash Balance</div>
                <div className="text-[14px] font-semibold text-ink mt-1">
                  {bank.cash}
                </div>
              </div>

              <div className="rounded-lg border border-line bg-card p-3">
                <div className="text-[10px] text-mut">Yield</div>
                <div
                  className={`text-[14px] font-semibold mt-1 ${bank.yieldNumeric >= 5 ? "text-green" : "text-ink"}`}
                >
                  {bank.yield}
                </div>
              </div>

              <div className="rounded-lg border border-line bg-card p-3">
                <div className="text-[10px] text-mut">Restriction</div>
                <div className="text-[14px] font-semibold text-ink mt-1">
                  {bank.restriction}
                </div>
              </div>

              <div className="rounded-lg border border-line bg-card p-3">
                <div className="text-[10px] text-mut">Risk Level</div>
                <div className="text-[14px] font-semibold text-ink mt-1">
                  {bank.risk}
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-line bg-card p-3 mt-2">
              <div className="text-[10px] text-mut">Current Action</div>
              <div className="text-[13px] font-semibold text-ink mt-1">
                {currentAction}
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
                const impact = impactMap[action];
                return (
                  <div
                    key={action}
                    className="border border-line rounded-lg p-4 bg-white"
                  >
                    <div className="text-[13px] font-semibold text-ink">
                      {action}
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-3">
                      <div className="rounded-md bg-card border border-line p-2.5">
                        <div className="text-[9px] uppercase tracking-wide text-mut">
                          Cash
                        </div>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className="text-[10px] text-mut line-through">
                            {bank.cash}
                          </span>
                          <span className="text-[10px]">→</span>
                          <span className="text-[12px] font-semibold text-green">
                            {impact.cash}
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
                    </div>

                    <div className="text-[10.5px] text-mut mt-3">
                      <strong className="text-ink">Trade-off:</strong>{" "}
                      {impact.risk}
                    </div>

                    <div className="text-[11px] text-mut leading-relaxed mt-2">
                      {impact.takeaway}
                    </div>

                    <button
                      type="button"
                      onClick={() => onTakeAction(bank, action)}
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
