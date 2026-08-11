import PageHeader from "../../components/layout/PageHeader.jsx";
import BackToHome from "../../components/layout/BackToHome.jsx";
import Card, { CardTitle, CardDesc } from "../../components/ui/Card.jsx";
import Kpi, { KpiRow } from "../../components/ui/Kpi.jsx";
import Badge from "../../components/ui/Badge.jsx";
import { Table, Th, Td, Tr } from "../../components/ui/Table.jsx";
import RecommendationCard from "../../components/ui/RecommendationCard.jsx";

import { useEffect, useState } from "react";

import {
  X,
  AlertTriangle,
  Eye,
  MessageCircle,
  Tag,
  ShieldCheck,
} from "lucide-react";

/* =========================================================
   TAX ACTION OPTIONS
   ========================================================= */

const ACTION_OPTIONS = [
  "Pay on time",
  "Pre-fund ₹6 Cr",
  "Review exposure",
  "Escalate",
];

/* =========================================================
   ACTION CONFIG
   ========================================================= */

const ACTION_CONFIG = {
  "Pay on time": {
    icon: ShieldCheck,
    iconBg: "bg-green/10",
    iconText: "text-green",
  },

  "Pre-fund ₹6 Cr": {
    icon: Tag,
    iconBg: "bg-blue/10",
    iconText: "text-blue",
  },

  "Review exposure": {
    icon: Eye,
    iconBg: "bg-amber/10",
    iconText: "text-amber",
  },

  Escalate: {
    icon: AlertTriangle,
    iconBg: "bg-red/10",
    iconText: "text-red",
  },
};

/* =========================================================
   TAX DATA
   ========================================================= */

const TAX_DATA = [
  {
    name: "GST",
    dueDate: "Aug 20",
    amount: "₹9 Cr",
    confidence: 98,
    action: "Pay on time",
    risk: ["Low", "green"],
    strategy: "Pay on time",
    summary:
      "GST is a high-confidence, low-risk obligation. Paying on time avoids penalties and keeps the tax position clean.",
  },

  {
    name: "Corporate Tax",
    dueDate: "Sep 15",
    amount: "₹16 Cr",
    confidence: 92,
    action: "Pre-fund ₹6 Cr",
    risk: ["Med", "amber"],
    strategy: "Pre-fund ₹6 Cr",
    summary:
      "Pre-funding ₹6 Cr creates a protected liquidity reserve ahead of the Corporate Tax deadline while keeping the remaining cash available for near-term obligations.",
  },

  {
    name: "Withholding",
    dueDate: "Sep 30",
    amount: "₹5 Cr",
    confidence: 96,
    action: "Pay on time",
    risk: ["Low", "green"],
    strategy: "Pay on time",
    summary:
      "Withholding has high confidence and low risk. Paying on time protects compliance and avoids unnecessary tax exposure.",
  },

  {
    name: "Transfer Pricing",
    dueDate: "Oct 10",
    amount: "₹12 Cr",
    confidence: 79,
    action: "Review exposure",
    risk: ["High", "red"],
    strategy: "Review exposure",
    summary:
      "Transfer Pricing has lower confidence and high risk. Reviewing the exposure before committing the full amount can identify potential adjustments and reduce avoidable cash leakage.",
  },
  {
    name: "Advance Tax",
    dueDate: "Dec 15",
    amount: "₹11 Cr",
    confidence: 89,
    action: "Reserve ₹8 Cr",
    risk: ["Med", "amber"],
    strategy: "Reserve ₹8 Cr",
    summary:
      "Advance Tax requires a planned liquidity reserve. Setting aside ₹8 Cr ahead of the deadline reduces funding pressure while preserving flexibility for other obligations.",
  },

  {
    name: "Customs Duty",
    dueDate: "Oct 25",
    amount: "₹7 Cr",
    confidence: 94,
    action: "Pay on time",
    risk: ["Low", "green"],
    strategy: "Pay on time",
    summary:
      "Customs Duty has high confidence and low risk. Timely payment avoids clearance delays, penalties, and unnecessary disruption to operations.",
  },

  {
    name: "Professional Tax",
    dueDate: "Nov 10",
    amount: "₹2 Cr",
    confidence: 97,
    action: "Pay on time",
    risk: ["Low", "green"],
    strategy: "Pay on time",
    summary:
      "Professional Tax is a predictable, low-risk obligation. Paying on time maintains compliance with minimal impact on liquidity.",
  },

  {
    name: "Equalisation Levy",
    dueDate: "Nov 30",
    amount: "₹4 Cr",
    confidence: 86,
    action: "Review exposure",
    risk: ["Med", "amber"],
    strategy: "Review exposure",
    summary:
      "Equalisation Levy has moderate confidence due to the underlying transaction exposure. Reviewing the liability before payment can reduce the risk of overfunding.",
  },
];

/* =========================================================
   GET TAX AMOUNT
   ========================================================= */

function getTaxAmount(tax) {
  return (
    parseFloat(String(tax.amount).replace("₹", "").replace("Cr", "").trim()) ||
    0
  );
}

/* =========================================================
   ACTION IMPACT CALCULATION
   ========================================================= */

function getActionImpact(tax, action) {
  const amount = getTaxAmount(tax);

  const impactMap = {
    "Pay on time": {
      cash: `₹${amount.toFixed(1)} Cr`,
      timing: "On due date",
      risk: "Low compliance risk",
      summary: `Paying ${tax.name} on time releases the full ₹${amount.toFixed(
        1,
      )} Cr obligation on the scheduled date and avoids late-payment exposure.`,
      takeaway:
        "Best suited when compliance certainty is more important than preserving short-term liquidity.",
    },

    "Pre-fund ₹6 Cr": {
      cash: `₹${Math.min(6, amount).toFixed(1)} Cr`,
      timing: "Before due date",
      risk: "Lower liquidity buffer",
      summary: `Pre-funding ₹${Math.min(6, amount).toFixed(
        1,
      )} Cr creates a protected reserve for ${tax.name} while keeping the remaining cash available until the payment deadline.`,
      takeaway:
        "Useful when the upcoming tax obligation is certain and management wants to ring-fence part of the required cash.",
    },

    "Review exposure": {
      cash: `₹${(amount * 0.85).toFixed(1)} Cr`,
      timing: "Before commitment",
      risk: "Higher review effort",
      summary: `Reviewing the ₹${amount.toFixed(
        1,
      )} Cr ${tax.name} exposure can identify adjustments before the final payment decision is made.`,
      takeaway:
        "Most appropriate when confidence is lower or the tax exposure carries higher financial or compliance risk.",
    },

    Escalate: {
      cash: `₹${(amount * 0.9).toFixed(1)} Cr`,
      timing: "Immediate review",
      risk: "Management intervention",
      summary: `Escalating the ${tax.name} obligation triggers immediate management review of the ₹${amount.toFixed(
        1,
      )} Cr exposure and its liquidity implications.`,
      takeaway:
        "Useful when the tax obligation requires senior review before a final payment decision.",
    },
  };

  return impactMap[action] || null;
}

/* =========================================================
   LEGEND DOT
   ========================================================= */

function LegendDot({ color, label }) {
  return (
    <span className="flex items-center gap-1.5">
      <i
        className="w-1.5 h-1.5 rounded-full inline-block"
        style={{
          background: color,
        }}
      />
      {label}
    </span>
  );
}

/* =========================================================
   TAX IMPACT DRAWER
   ========================================================= */

function TaxImpactDrawer({ tax, onClose, onTakeAction }) {
  if (!tax) {
    return null;
  }

  const currentAction = tax.selectedAction || tax.action || "Pay on time";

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
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}

        <div className="sticky top-0 z-10 bg-white border-b border-line px-5 py-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-[17px] font-semibold text-ink">
                  {tax.name}
                </h2>

                <Badge tone={tax.risk?.[1] || "gray"}>
                  {tax.risk?.[0] || "Low"} Risk
                </Badge>
              </div>

              <div className="text-[11px] text-mut mt-1">
                Tax obligation impact preview
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="
                w-8
                h-8
                rounded-md
                flex
                items-center
                justify-center
                text-mut
                hover:text-ink
                hover:bg-card
                transition-colors
              "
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
              Current tax information used as the baseline.
            </div>

            <div className="grid grid-cols-2 gap-2 mt-3">
              {/* AMOUNT */}

              <div className="rounded-lg border border-line bg-card p-3">
                <div className="text-[10px] text-mut">Amount</div>

                <div className="text-[14px] font-semibold text-ink mt-1">
                  {tax.amount}
                </div>
              </div>

              {/* DUE DATE */}

              <div className="rounded-lg border border-line bg-card p-3">
                <div className="text-[10px] text-mut">Due Date</div>

                <div className="text-[14px] font-semibold text-ink mt-1">
                  {tax.dueDate}
                </div>
              </div>

              {/* CONFIDENCE */}

              <div className="rounded-lg border border-line bg-card p-3">
                <div className="text-[10px] text-mut">Confidence</div>

                <div className="text-[14px] font-semibold text-ink mt-1">
                  {tax.confidence}%
                </div>
              </div>

              {/* RISK */}

              <div className="rounded-lg border border-line bg-card p-3">
                <div className="text-[10px] text-mut">Tax Risk</div>

                <div className="text-[14px] font-semibold text-ink mt-1">
                  {tax.risk?.[0]}
                </div>
              </div>
            </div>

            {/* CURRENT ACTION */}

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
                const config = ACTION_CONFIG[action];

                const Icon = config.icon;

                const impact = getActionImpact(tax, action);

                return (
                  <div
                    key={action}
                    className="border border-line rounded-lg p-4 bg-white"
                  >
                    {/* ACTION HEADER */}

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`
                            w-8
                            h-8
                            rounded-md
                            flex
                            items-center
                            justify-center
                            ${config.iconBg}
                          `}
                        >
                          <Icon size={16} className={config.iconText} />
                        </div>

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
                    </div>

                    {/* BEFORE / AFTER */}

                    <div className="grid grid-cols-2 gap-2 mt-3">
                      <div className="rounded-md bg-card border border-line p-2.5">
                        <div className="text-[9px] uppercase tracking-wide text-mut">
                          Amount
                        </div>

                        <div className="flex items-center gap-1.5 mt-1">
                          <span className="text-[10px] text-mut line-through">
                            {tax.amount}
                          </span>

                          <span className="text-[11px]">→</span>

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

                    {/* TRADE OFF */}

                    <div className="text-[10.5px] text-mut mt-3">
                      <span className="font-semibold text-ink">Trade-off:</span>{" "}
                      {impact.risk}
                    </div>

                    {/* TAKEAWAY */}

                    <div className="text-[11px] text-mut leading-relaxed mt-2">
                      {impact.takeaway}
                    </div>

                    {/* TAKE ACTION */}

                    <button
                      type="button"
                      onClick={() => onTakeAction(tax, action)}
                      className="
                        w-full
                        mt-3
                        px-3
                        py-2
                        rounded-md
                        bg-ink
                        text-white
                        text-[11px]
                        font-medium
                        hover:opacity-90
                        transition-opacity
                      "
                    >
                      Take this action
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="text-[10px] text-mut2 italic mt-4">
              Impact values are UI estimates and can later be connected to the
              tax optimization model/API.
            </div>
          </section>
        </div>
      </aside>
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

  const { tax, action, previousAction } = pendingAction;

  const config = ACTION_CONFIG[action] || ACTION_CONFIG["Pay on time"];

  const Icon = config.icon;

  const impact = getActionImpact(tax, action);

  return (
    <div
      className="
        fixed
        inset-0
        z-[100]
        bg-black/20
        flex
        items-center
        justify-center
        p-4
      "
      onClick={onCancel}
    >
      <div
        className="
          w-full
          max-w-[430px]
          bg-white
          border
          border-line
          rounded-xl
          shadow-2xl
          p-5
        "
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}

        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className={`
                w-10
                h-10
                rounded-lg
                flex
                items-center
                justify-center
                ${config.iconBg}
              `}
            >
              <Icon size={19} className={config.iconText} />
            </div>

            <div>
              <div className="text-[15px] font-semibold text-ink">
                Confirm action
              </div>

              <div className="text-[11px] text-mut mt-0.5">
                Review the tax impact before applying this change.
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

        {/* TAX DETAILS */}

        <div className="mt-5 rounded-lg border border-line bg-card p-4">
          <div className="text-[10px] uppercase tracking-wide text-mut">
            Tax obligation
          </div>

          <div className="text-[13px] font-semibold text-ink mt-1">
            {tax.name}
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4">
            {/* CURRENT ACTION */}

            <div>
              <div className="text-[10px] text-mut">Current action</div>

              <div className="text-[12px] font-medium text-ink mt-1">
                {previousAction}
              </div>
            </div>

            {/* NEW ACTION */}

            <div>
              <div className="text-[10px] text-mut">New action</div>

              <div className="text-[12px] font-semibold text-blue mt-1">
                {action}
              </div>
            </div>
          </div>

          {/* AMOUNT */}

          <div className="border-t border-line mt-4 pt-4">
            <div className="text-[10px] text-mut">Amount due</div>

            <div className="text-[15px] font-semibold text-ink mt-1">
              {tax.amount}
            </div>
          </div>

          {/* DUE DATE */}

          <div className="border-t border-line mt-3 pt-3">
            <div className="text-[10px] text-mut">Due date</div>

            <div className="text-[12px] font-semibold text-ink mt-1">
              {tax.dueDate}
            </div>
          </div>
        </div>

        {/* IMPACT SUMMARY */}

        {impact && (
          <div
            className="
              rounded-lg
              bg-[#f0f7ff]
              border
              border-[#d5e6fb]
              p-4
              mt-3
            "
          >
            <div className="text-[12px] font-semibold text-ink">
              Impact summary
            </div>

            <p className="text-[12px] text-mut leading-relaxed mt-2">
              {impact.summary}{" "}
              <span className="font-medium text-ink">
                Trade-off: {impact.risk.toLowerCase()}.
              </span>
            </p>

            <div className="grid grid-cols-2 gap-2 mt-3">
              <div className="rounded-md bg-white border border-[#d5e6fb] p-2.5">
                <div className="text-[9px] uppercase tracking-wide text-mut">
                  Expected amount
                </div>

                <div className="text-[12px] font-semibold text-green mt-1">
                  {impact.cash}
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
            </div>
          </div>
        )}

        {/* WARNING */}

        <div className="flex gap-2 mt-4 text-[11px] text-mut leading-relaxed">
          <AlertTriangle size={14} className="text-amber shrink-0 mt-0.5" />

          <span>
            This will update the selected tax action for{" "}
            <span className="font-medium text-ink">{tax.name}</span>.
          </span>
        </div>

        {/* BUTTONS */}

        <div className="flex justify-end gap-2 mt-6">
          <button
            type="button"
            onClick={onCancel}
            className="
              px-4
              py-2
              rounded-md
              border
              border-line
              bg-white
              text-ink
              text-[12px]
              font-medium
              hover:bg-card
              transition-colors
            "
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="
              px-4
              py-2
              rounded-md
              bg-ink
              text-white
              text-[12px]
              font-medium
              hover:opacity-90
              transition-opacity
            "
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
    <div
      className="
        fixed
        bottom-5
        right-5
        z-[110]
        w-[320px]
        bg-white
        border
        border-line
        rounded-lg
        shadow-xl
        p-3.5
      "
    >
      <div className="flex items-start gap-3">
        <div className="w-7 h-7 rounded-full bg-green/10 flex items-center justify-center shrink-0">
          <ShieldCheck size={15} className="text-green" />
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
          <X size={15} />
        </button>
      </div>
    </div>
  );
}

/* =========================================================
   TAX PAGE
   ========================================================= */

export default function TaxPage() {
  /* =========================================================
     STATE
     ========================================================= */

  const [modifiedActions, setModifiedActions] = useState({});

  const [searchTerm, setSearchTerm] = useState("");

  const [sortField, setSortField] = useState("dueDateNumeric");

  const [sortDirection, setSortDirection] = useState("asc");

  /* =========================================================
     DRAWER STATE
     ========================================================= */

  const [selectedTax, setSelectedTax] = useState(null);

  const [drawerOpen, setDrawerOpen] = useState(false);

  /* =========================================================
     CONFIRMATION STATE
     ========================================================= */

  const [pendingAction, setPendingAction] = useState(null);

  /* =========================================================
     TOAST STATE
     ========================================================= */

  const [toast, setToast] = useState(null);

  /* =========================================================
     AUTO HIDE TOAST
     ========================================================= */

  useEffect(() => {
    if (!toast) {
      return;
    }

    const timer = setTimeout(() => {
      setToast(null);
    }, 3000);

    return () => clearTimeout(timer);
  }, [toast]);

  /* =========================================================
     ESCAPE KEY
     ========================================================= */

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== "Escape") {
        return;
      }

      if (pendingAction) {
        setPendingAction(null);
        return;
      }

      if (drawerOpen) {
        setDrawerOpen(false);
        setSelectedTax(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [pendingAction, drawerOpen]);

  /* =========================================================
     GET CURRENT ACTION
     ========================================================= */

  const getCurrentAction = (tax) => {
    return modifiedActions[tax.name] || tax.action || "Pay on time";
  };

  /* =========================================================
     SORT
     ========================================================= */

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection((previous) => (previous === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  /* =========================================================
     ACTION CHANGE
     
     Do NOT update immediately.
     Open confirmation first.
     ========================================================= */

  const handleActionChange = (tax, newAction) => {
    const currentAction = getCurrentAction(tax);

    if (currentAction === newAction) {
      return;
    }

    setPendingAction({
      tax,
      action: newAction,
      previousAction: currentAction,
    });
  };

  /* =========================================================
     CONFIRM ACTION
     ========================================================= */

  const confirmAction = () => {
    if (!pendingAction) {
      return;
    }

    const { tax, action } = pendingAction;

    /* Update table */

    setModifiedActions((previous) => ({
      ...previous,
      [tax.name]: action,
    }));

    /* Update drawer if the same tax is open */

    if (selectedTax?.name === tax.name) {
      setSelectedTax((previous) =>
        previous
          ? {
              ...previous,
              selectedAction: action,
            }
          : previous,
      );
    }

    /* Close modal */

    setPendingAction(null);

    /* Toast */

    setToast({
      message: `${action} selected for ${tax.name}.`,
    });
  };

  /* =========================================================
     OPEN DRAWER
     ========================================================= */

  const openTaxDrawer = (tax) => {
    setSelectedTax({
      ...tax,
      selectedAction: getCurrentAction(tax),
    });

    setDrawerOpen(true);
  };

  /* =========================================================
     CLOSE DRAWER
     ========================================================= */

  const closeTaxDrawer = () => {
    setDrawerOpen(false);
    setSelectedTax(null);
  };

  /* =========================================================
     DRAWER ACTION
     
     Drawer also uses confirmation modal.
     ========================================================= */

  const handleDrawerAction = (tax, action) => {
    const currentAction = getCurrentAction(tax);

    if (currentAction === action) {
      return;
    }

    setPendingAction({
      tax,
      action,
      previousAction: currentAction,
    });
  };

  /* =========================================================
     MAP TAX DATA
     ========================================================= */

  const monthMap = {
    Jan: 1,
    Feb: 2,
    Mar: 3,
    Apr: 4,
    May: 5,
    Jun: 6,
    Jul: 7,
    Aug: 8,
    Sep: 9,
    Oct: 10,
    Nov: 11,
    Dec: 12,
  };

  const taxesMapped = TAX_DATA.map((tax) => {
    const amountNumeric = getTaxAmount(tax);

    const [monthString, dayString] = tax.dueDate.split(" ");

    const month = monthMap[monthString] || 0;

    const day = parseInt(dayString, 10) || 0;

    const dueDateNumeric = month * 100 + day;

    const riskMap = {
      Low: 1,
      Med: 2,
      High: 3,
    };

    const riskNumeric = riskMap[tax.risk?.[0]] || 0;

    return {
      ...tax,
      amountNumeric,
      dueDateNumeric,
      riskNumeric,
      currentAction: getCurrentAction(tax),
    };
  });

  /* =========================================================
     FILTER
     ========================================================= */

  const filteredTaxes = taxesMapped.filter((tax) =>
    tax.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  /* =========================================================
     SORT
     ========================================================= */

  const sortedTaxes = [...filteredTaxes].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];

    if (aValue < bValue) {
      return sortDirection === "asc" ? -1 : 1;
    }

    if (aValue > bValue) {
      return sortDirection === "asc" ? 1 : -1;
    }

    return 0;
  });

  /* =========================================================
     SORT ICON
     ========================================================= */

  const sortIcon = (field) => {
    if (sortField !== field) {
      return "↕";
    }

    return sortDirection === "asc" ? "▲" : "▼";
  };

  /* =========================================================
     RENDER
     ========================================================= */

  return (
    <div>
      {/* =====================================================
          PAGE HEADER
      ===================================================== */}

      <PageHeader
        eyebrow="Tax Control Room"
        title="Taxes"
        subtitle="Track upcoming tax obligations, assess payment confidence, and choose the right action to protect liquidity and compliance."
        actions={<BackToHome />}
      />

      {/* =====================================================
          KPI
      ===================================================== */}

      <KpiRow interactive className="grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
        <Kpi label="Total Tax Due" value="₹42 Cr" delta="4 obligations" />

        <Kpi label="Due Next 30 Days" value="₹9 Cr" delta="GST" />

        <Kpi
          label="High Risk Exposure"
          value={<span className="text-red">₹12 Cr</span>}
          delta="Transfer Pricing"
        />

        <Kpi label="Avg. Confidence" value="91%" delta="across obligations" />

        <Kpi
          label="Pre-fund Opportunity"
          value={<span className="text-blue">₹6 Cr</span>}
          delta="Corporate Tax"
        />
      </KpiRow>

      {/* =====================================================
          TAX OBLIGATION TABLE
      ===================================================== */}

      <Card pad0 className="mb-[18px]">
        {/* TABLE HEADER */}

        <div
          className="
            px-[18px]
            pt-4
            pb-3
            flex
            flex-col
            sm:flex-row
            sm:items-center
            sm:justify-between
            gap-3
            border-b
            border-line
          "
        >
          <div>
            <CardTitle>Tax Payment Timing</CardTitle>

            <CardDesc>
              Upcoming tax obligations and recommended payment actions.
            </CardDesc>
          </div>

          {/* SEARCH */}

          <input
            type="text"
            placeholder="Search tax..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="
              w-full
              sm:w-[220px]
              px-3.5
              py-1.5
              rounded-md
              text-[12px]
              font-medium
              border
              border-line
              bg-white
              text-ink
              outline-none
              focus:border-blue
              placeholder:text-mut
              focus:ring-1
              focus:ring-blue/10
            "
          />
        </div>

        {/* TABLE */}

        <div className="max-h-[380px] overflow-y-auto scrollbar-thin">
          <Table>
            <thead>
              <tr>
                {/* TAX */}

                <Th>Tax</Th>

                {/* DUE DATE */}

                <Th
                  onClick={() => handleSort("dueDateNumeric")}
                  className="cursor-pointer select-none"
                >
                  Due Date {sortIcon("dueDateNumeric")}
                </Th>

                {/* AMOUNT */}

                <Th
                  num
                  onClick={() => handleSort("amountNumeric")}
                  className="cursor-pointer select-none"
                >
                  Amount {sortIcon("amountNumeric")}
                </Th>

                {/* CONFIDENCE */}

                <Th
                  num
                  onClick={() => handleSort("confidence")}
                  className="cursor-pointer select-none"
                >
                  Confidence {sortIcon("confidence")}
                </Th>

                {/* RISK */}

                <Th
                  onClick={() => handleSort("riskNumeric")}
                  className="cursor-pointer select-none"
                >
                  Risk {sortIcon("riskNumeric")}
                </Th>

                {/* ACTION - LAST COLUMN */}

                <Th>Action</Th>
              </tr>
            </thead>

            <tbody>
              {sortedTaxes.map((tax) => {
                const currentAction = getCurrentAction(tax);

                const isModified = !!modifiedActions[tax.name];

                return (
                  <Tr key={tax.name}>
                    {/* TAX */}

                    <Td strong>
                      <button
                        type="button"
                        onClick={() => openTaxDrawer(tax)}
                        className="
                          text-blue
                          hover:underline
                          cursor-pointer
                          text-left
                          font-semibold
                        "
                      >
                        {tax.name}
                      </button>
                    </Td>

                    {/* DUE DATE */}

                    <Td>{tax.dueDate}</Td>

                    {/* AMOUNT */}

                    <Td num>{tax.amount}</Td>

                    {/* CONFIDENCE */}

                    <Td num>
                      <span
                        className={
                          tax.confidence < 85
                            ? "font-semibold text-red"
                            : tax.confidence < 95
                              ? "font-semibold text-amber"
                              : "font-semibold text-green"
                        }
                      >
                        {tax.confidence}%
                      </span>
                    </Td>

                    {/* RISK */}

                    <Td>
                      <Badge tone={tax.risk?.[1] || "gray"}>
                        {tax.risk?.[0]}
                      </Badge>
                    </Td>

                    {/* ACTION */}

                    <Td>
                      <select
                        value={currentAction}
                        onChange={(e) =>
                          handleActionChange(tax, e.target.value)
                        }
                        className={`
                          px-2
                          py-1.5
                          rounded-md
                          text-[12px]
                          font-medium
                          border
                          cursor-pointer
                          ${
                            isModified
                              ? "border-black bg-blue/5 text-black"
                              : "border-[#d5dce5] bg-white text-ink"
                          }
                        `}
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
              })}
            </tbody>
          </Table>

          {/* EMPTY STATE */}

          {sortedTaxes.length === 0 && (
            <div className="px-5 py-8 text-center text-[12px] text-mut">
              No tax obligations found.
            </div>
          )}
        </div>
      </Card>

      {/* =====================================================
          TAX PAYMENT RECOMMENDATIONS
      ===================================================== */}

      <Card className="border-l-[3px] border-l-green">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <CardTitle>Payment Recommendations</CardTitle>

            <CardDesc>
              Suggested actions based on tax timing, confidence, risk and cash
              impact.
            </CardDesc>
          </div>

          <Badge tone="green">3 actions</Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* CORPORATE TAX */}

          <RecommendationCard
            title="Pre-fund Corporate Tax"
            description="Ring-fence ₹6 Cr ahead of the Corporate Tax deadline."
            category="Tax"
            categoryTone="blue"
            linkedDataStr="Corporate Tax — ₹16 Cr due Sep 15 · 92% confidence"
            whyRecommended="Corporate Tax is a material upcoming obligation. Pre-funding ₹6 Cr creates a protected reserve while keeping the remaining liquidity available for other near-term commitments."
            impactIfApproved="Protects ₹6 Cr of the upcoming tax requirement and reduces last-minute liquidity pressure."
            impactIfRejected="The full ₹16 Cr obligation remains unfunded until closer to the due date."
          />

          {/* TRANSFER PRICING */}

          <RecommendationCard
            title="Review Transfer Pricing exposure"
            description="Review the ₹12 Cr exposure before committing the payment."
            category="Tax"
            categoryTone="red"
            linkedDataStr="Transfer Pricing — ₹12 Cr due Oct 10 · 79% confidence · High risk"
            whyRecommended="Transfer Pricing has the lowest confidence and highest risk among the listed obligations. Reviewing the exposure can identify adjustments before the final payment decision."
            impactIfApproved="Potentially reduces avoidable cash leakage and improves confidence in the final obligation."
            impactIfRejected="A high-risk, lower-confidence exposure remains unresolved."
          />

          {/* GST */}

          <RecommendationCard
            title="Keep GST on schedule"
            description="Pay GST on time to maintain compliance and avoid penalties."
            category="Tax"
            categoryTone="green"
            linkedDataStr="GST — ₹9 Cr due Aug 20 · 98% confidence · Low risk"
            whyRecommended="GST has the highest confidence among the listed obligations and is due shortly. Paying on time avoids unnecessary compliance and penalty exposure."
            impactIfApproved="Maintains compliance and avoids late-payment exposure."
            impactIfRejected="Creates avoidable compliance and penalty risk."
          />
        </div>
      </Card>

      {/* =====================================================
          IMPACT DRAWER
      ===================================================== */}

      {drawerOpen && (
        <TaxImpactDrawer
          tax={selectedTax}
          onClose={closeTaxDrawer}
          onTakeAction={handleDrawerAction}
        />
      )}

      {/* =====================================================
          CONFIRMATION MODAL
      ===================================================== */}

      {pendingAction && (
        <ActionConfirmationModal
          pendingAction={pendingAction}
          onCancel={() => setPendingAction(null)}
          onConfirm={confirmAction}
        />
      )}

      {/* =====================================================
          TOAST
      ===================================================== */}

      <ActionToast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
