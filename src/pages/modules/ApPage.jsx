import PageHeader from "../../components/layout/PageHeader.jsx";
import BackToHome from "../../components/layout/BackToHome.jsx";
import Card, { CardTitle, CardDesc } from "../../components/ui/Card.jsx";
import Kpi, { KpiRow } from "../../components/ui/Kpi.jsx";
import Badge from "../../components/ui/Badge.jsx";
import { Table, Th, Td, Tr } from "../../components/ui/Table.jsx";
import MiniRecCard from "../../components/ui/Charts/MiniRecCard.jsx";
import RecommendationCard from "../../components/ui/RecommendationCard.jsx";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";

import { useRef, useState, useEffect } from "react";

import {
  X,
  AlertTriangle,
  Eye,
  MessageCircle,
  Tag,
  CheckCircle2,
} from "lucide-react";

/* =========================================================
   ACTION OPTIONS
   Keep this OUTSIDE ApPage because the drawer also uses it.
========================================================= */

const ACTION_OPTIONS = ["Escalate", "Follow-up", "Monitor", "Offer discount"];

const RISK_OPTIONS = ["Low", "Medium", "High", "Critical"];

/* =========================================================
   ACTION CONFIG
========================================================= */

const ACTION_CONFIG = {
  Escalate: {
    icon: AlertTriangle,
    iconBg: "bg-red/10",
    iconText: "text-red",
  },

  "Follow-up": {
    icon: MessageCircle,
    iconBg: "bg-blue/10",
    iconText: "text-blue",
  },

  Monitor: {
    icon: Eye,
    iconBg: "bg-gray/10",
    iconText: "text-mut",
  },

  "Offer discount": {
    icon: Tag,
    iconBg: "bg-green/10",
    iconText: "text-green",
  },
};

/* =========================================================
   ACTION IMPACT CALCULATION (shared)

   TODO: define impact calculation logic
   These are temporary UI estimates. Replace with the
   actual AP backend/scoring model when available.
========================================================= */

function getVendorAmount(vendor) {
  return (
    parseFloat(String(vendor.due).replace("₹", "").replace("Cr", "").trim()) ||
    0
  );
}

function getActionImpact(vendor, action) {
  const amount = getVendorAmount(vendor);

  const impactMap = {
    Escalate: {
      cash: `₹${(amount * 0.95).toFixed(1)} Cr`,
      timing: "Immediate review",
      risk: "Higher relationship risk",
      takeaway:
        "Useful for critical vendors, but requires stronger intervention.",
    },

    "Follow-up": {
      cash: `₹${(amount * 0.92).toFixed(1)} Cr`,
      timing: "1–3 days",
      risk: "Moderate relationship impact",
      takeaway: "Balanced approach for resolving payment uncertainty.",
    },

    Monitor: {
      cash: `₹${(amount * 0.85).toFixed(1)} Cr`,
      timing: "3–7 days",
      risk: "Low relationship impact",
      takeaway: "Lowest intervention, suitable when payment risk is limited.",
    },

    "Offer discount": {
      cash: `₹${(amount * 0.96).toFixed(1)} Cr`,
      timing: "Immediate / early pay",
      risk: "Discount cost",
      takeaway: "Can accelerate payment, but reduces realized cash value.",
    },
  };

  return impactMap[action] || null;
}

/* =========================================================
   STATIC DATA
========================================================= */

const PAYMENT_PATTERNS = [
  {
    day: 4,
    title: "AP payment: Rs 24 Cr",
    kind: "ap",
  },
  {
    day: 5,
    title: "Plant: Rs 16 Cr",
    kind: "critical",
  },
  {
    day: 7,
    title: "Utilities",
    kind: "critical",
  },
  {
    day: 11,
    title: "Apex discount",
    kind: "discount",
  },
  {
    day: 15,
    title: "AP payment: Rs 9 Cr",
    kind: "ap",
  },
  {
    day: 20,
    title: "GST: Rs 9 Cr",
    kind: "tax",
  },
  {
    day: 25,
    title: "Global: Rs 8 Cr",
    kind: "ap",
  },
];

const PAYMENT_EVENTS = Array.from({ length: 13 }, (_, yearIndex) =>
  PAYMENT_PATTERNS.flatMap((event) =>
    Array.from({ length: 12 }, (_, monthIndex) => ({
      title: event.title,

      start: `${2021 + yearIndex}-${String(monthIndex + 1).padStart(
        2,
        "0",
      )}-${String(event.day).padStart(2, "0")}`,

      allDay: true,

      classNames: ["payment-event", `payment-event--${event.kind}`],
    })),
  ),
)
  .flat()
  .filter(({ start }) => start <= "2026-08-31");

const VENDORS = [
  {
    name: "NorthStar Components",
    due: "₹24 Cr",
    date: "Aug 05",
    priority: ["Medium", "amber"],
    risk: ["Low", "green"],
    strategy: "Delay 7 days",
    impact: "+₹11 Cr",
    impactColor: "text-green",
    action: ["Follow-up", "blue"],
  },

  {
    name: "Apex Logistics",
    due: "₹12 Cr",
    date: "Aug 11",
    priority: ["High", "red"],
    risk: ["Low", "green"],
    strategy: "Pay early",
    impact: "+₹1.2 Cr disc.",
    impactColor: "text-green",
    action: ["Escalate", "red"],
  },

  {
    name: "Global Media",
    due: "₹8 Cr",
    date: "Aug 25",
    priority: ["Low", "gray"],
    risk: ["Low", "green"],
    strategy: "Delay 10 days",
    impact: "+₹6 Cr",
    impactColor: "text-green",
    action: ["Monitor", "gray"],
  },

  {
    name: "Plant Utilities",
    due: "₹16 Cr",
    date: "Aug 07",
    priority: ["Critical", "red"],
    risk: ["High", "red"],
    strategy: "Pay on time",
    impact: "₹0",
    impactColor: "text-ink2",
    action: ["Escalate", "red"],
  },
];

/* =========================================================
   LEGEND
========================================================= */

function LegendDot({ color, label }) {
  return (
    <span className="inline-flex items-center gap-1.5">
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
   ACTION IMPACT DRAWER
========================================================= */

function VendorImpactDrawer({ vendor, onClose, onTakeAction }) {
  if (!vendor) {
    return null;
  }

  const currentAction =
    vendor.selectedAction || vendor.action?.[0] || "Monitor";

  return (
    <>
      {/* BACKDROP */}

      <div className="fixed inset-0 z-[80] bg-black/20" onClick={onClose} />

      {/* DRAWER */}

      <aside
        className="fixed top-0 right-0 bottom-0 z-[90] w-full sm:w-[520px] bg-white border-l border-line shadow-2xl overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}

        <div className="sticky top-0 z-10 bg-white border-b border-line px-5 py-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-[17px] font-semibold text-ink">
                  {vendor.name}
                </h2>

                <Badge tone={vendor.risk?.[1] || "gray"}>
                  {vendor.risk?.[0] || "Low"} Risk
                </Badge>
              </div>

              <div className="text-[11px] text-mut mt-1">
                Payment action impact preview
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-md flex items-center justify-center text-mut hover:text-ink hover:bg-card transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="p-5">
          {/* CURRENT STATE */}

          <section className="mb-6">
            <div className="text-[13px] font-semibold text-ink">
              Current state
            </div>

            <div className="text-[11px] text-mut mt-0.5">
              Current vendor information used as the baseline.
            </div>

            <div className="grid grid-cols-2 gap-2 mt-3">
              <div className="rounded-lg border border-line bg-card p-3">
                <div className="text-[10px] text-mut">Amount Due</div>

                <div className="text-[14px] font-semibold text-ink mt-1">
                  {vendor.due}
                </div>
              </div>

              <div className="rounded-lg border border-line bg-card p-3">
                <div className="text-[10px] text-mut">Due Date</div>

                <div className="text-[14px] font-semibold text-ink mt-1">
                  {vendor.date}
                </div>
              </div>

              <div className="rounded-lg border border-line bg-card p-3">
                <div className="text-[10px] text-mut">Priority</div>

                <div className="text-[14px] font-semibold text-ink mt-1">
                  {vendor.priority?.[0]}
                </div>
              </div>

              <div className="rounded-lg border border-line bg-card p-3">
                <div className="text-[10px] text-mut">Relationship Risk</div>

                <div className="text-[14px] font-semibold text-ink mt-1">
                  {vendor.risk?.[0]}
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-line bg-card p-3 mt-2">
              <div className="text-[10px] text-mut">Current Strategy</div>

              <div className="text-[13px] font-semibold text-ink mt-1">
                {vendor.strategy}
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

                const impact = getActionImpact(vendor, action);

                return (
                  <div
                    key={action}
                    className="border border-line rounded-lg p-4 bg-white"
                  >
                    {/* ACTION HEADER */}

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-8 h-8 rounded-md flex items-center justify-center ${config.iconBg}`}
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
                            {vendor.due}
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

                    <div className="text-[11px] text-mut leading-relaxed mt-2">
                      {impact.takeaway}
                    </div>

                    {/* TAKE ACTION */}

                    <button
                      type="button"
                      onClick={() => onTakeAction(vendor, action)}
                      className="w-full mt-3 px-3 py-2 rounded-md bg-ink text-white text-[11px] font-medium hover:opacity-90 transition-opacity"
                    >
                      Take this action
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="text-[10px] text-mut2 italic mt-4">
              {/* TODO: define impact calculation logic */}
              Impact values are temporary estimates and should later come from
              the AP optimization model.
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

  const { vendor, action, previousAction } = pendingAction;

  const config = ACTION_CONFIG[action];

  const Icon = config.icon;

  const impact = getActionImpact(vendor, action);

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/30 px-4"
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
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center ${config.iconBg}`}
              >
                <Icon size={19} className={config.iconText} />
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
              Vendor
            </div>

            <div className="text-[13px] font-semibold text-ink mt-1">
              {vendor.name}
            </div>

            <div className="grid grid-cols-2 gap-4 mt-4">
              <div>
                <div className="text-[10px] text-mut">Current action</div>

                <div className="text-[12px] font-medium text-ink mt-1">
                  {previousAction}
                </div>
              </div>

              <div>
                <div className="text-[10px] text-mut">New action</div>

                <div className="text-[12px] font-semibold text-blue mt-1">
                  {action}
                </div>
              </div>
            </div>

            <div className="border-t border-line mt-4 pt-4">
              <div className="text-[10px] text-mut">Amount due</div>

              <div className="text-[15px] font-semibold text-ink mt-1">
                {vendor.due}
              </div>
            </div>
          </div>

          {/* ESTIMATED IMPACT */}

          {impact && (
            <div className="rounded-lg bg-[#f0f7ff] border border-[#d5e6fb] p-4 mt-3">
              <div className="text-[12px] font-semibold text-ink">
                Estimated impact
              </div>

              <p className="text-[12px] text-mut leading-relaxed mt-2">
                Choosing{" "}
                <span className="font-semibold text-ink">{action}</span> is
                expected to recover{" "}
                <span className="font-semibold text-green">{impact.cash}</span>{" "}
                of the{" "}
                <span className="font-semibold text-ink">{vendor.due}</span>{" "}
                due, with payment expected within{" "}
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
              This will update the selected payment action for this vendor.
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
              className="px-4 py-2 rounded-md bg-ink text-white text-[12px] font-medium hover:opacity-90 transition-opacity"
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
  if (!toast) {
    return null;
  }

  return (
    <div className="fixed right-5 bottom-5 z-[150]">
      <div className="min-w-[300px] max-w-[380px] bg-white border border-line rounded-lg shadow-xl px-4 py-3 flex items-start gap-3">
        <div className="w-7 h-7 rounded-full bg-green/10 flex items-center justify-center shrink-0">
          <CheckCircle2 size={16} className="text-green" />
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
   AP PAGE
========================================================= */

export default function ApPage() {
  const calendarRef = useRef(null);

  const [calendarMonth, setCalendarMonth] = useState("2026-08");

  const [calendarLabel, setCalendarLabel] = useState("August 2026");

  const [modified, setModified] = useState({});

  const [editingPriority, setEditingPriority] = useState({});

  const [priorityValues, setPriorityValues] = useState({});

  const [editingRisk, setEditingRisk] = useState({});

  const [riskValues, setRiskValues] = useState({});

  const [strategyValues, setStrategyValues] = useState({});

  const [searchTerm, setSearchTerm] = useState("");

  const [sortField, setSortField] = useState("dueNumeric");

  const [sortDirection, setSortDirection] = useState("desc");

  /* =====================================================
     DRAWER STATE
  ====================================================== */

  const [selectedVendor, setSelectedVendor] = useState(null);

  const [drawerOpen, setDrawerOpen] = useState(false);

  /* =====================================================
     MODAL STATE
  ====================================================== */

  const [pendingAction, setPendingAction] = useState(null);

  /* =====================================================
     TOAST STATE
  ====================================================== */

  const [toast, setToast] = useState(null);

  const priorityOptions = ["Low", "Medium", "High", "Critical"];

  const strategyOptions = [
    "Pay on time",
    "Pay early",
    "Delay 5 days",
    "Delay 7 days",
    "Delay 10 days",
  ];

  /* =====================================================
     AUTO HIDE TOAST
  ====================================================== */

  useEffect(() => {
    if (!toast) {
      return;
    }

    const timer = setTimeout(() => {
      setToast(null);
    }, 3000);

    return () => clearTimeout(timer);
  }, [toast]);

  /* =====================================================
     ESCAPE
  ====================================================== */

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
        setSelectedVendor(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [pendingAction, drawerOpen]);

  /* =====================================================
     SORT
  ====================================================== */

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection((previous) => (previous === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  /* =====================================================
     PRIORITY
  ====================================================== */

  const handlePriorityEdit = (vendorName) => {
    setEditingPriority((previous) => ({
      ...previous,
      [vendorName]: !previous[vendorName],
    }));
  };

  const handlePriorityChange = (vendorName, value) => {
    setPriorityValues((previous) => ({
      ...previous,
      [vendorName]: value,
    }));
  };

  /* =====================================================
     RISK
  ====================================================== */

  const handleRiskEdit = (vendorName) => {
    setEditingRisk((previous) => ({
      ...previous,
      [vendorName]: !previous[vendorName],
    }));
  };

  const handleRiskChange = (vendorName, value) => {
    setRiskValues((previous) => ({
      ...previous,
      [vendorName]: value,
    }));
  };

  /* =====================================================
     STRATEGY
  ====================================================== */

  const handleStrategyChange = (vendorName, value) => {
    setStrategyValues((previous) => ({
      ...previous,
      [vendorName]: value,
    }));
  };

  /* =====================================================
     GET CURRENT ACTION
  ====================================================== */

  const getCurrentAction = (vendor) => {
    return modified[vendor.name] || vendor.action?.[0] || "Monitor";
  };

  /* =====================================================
     ACTION CHANGE
     
     IMPORTANT:
     Do NOT update immediately.
     First open confirmation modal.
  ====================================================== */

  const handleActionChange = (vendor, newAction) => {
    const currentAction = getCurrentAction(vendor);

    if (currentAction === newAction) {
      return;
    }

    setPendingAction({
      vendor,
      action: newAction,
      previousAction: currentAction,
    });
  };

  /* =====================================================
     CONFIRM ACTION
  ====================================================== */

  const confirmAction = () => {
    if (!pendingAction) {
      return;
    }

    const { vendor, action } = pendingAction;

    setModified((previous) => ({
      ...previous,
      [vendor.name]: action,
    }));

    setPendingAction(null);

    setToast({
      message: `${action} selected for ${vendor.name}.`,
    });

    /*
     * If the drawer is open for this same vendor,
     * update its displayed current action too.
     */

    if (selectedVendor?.name === vendor.name) {
      setSelectedVendor((previous) =>
        previous
          ? {
              ...previous,
              selectedAction: action,
            }
          : previous,
      );
    }
  };

  /* =====================================================
     OPEN DRAWER
  ====================================================== */

  const openVendorDrawer = (vendor) => {
    setSelectedVendor({
      ...vendor,
      selectedAction: getCurrentAction(vendor),
    });

    setDrawerOpen(true);
  };

  /* =====================================================
     CLOSE DRAWER
  ====================================================== */

  const closeVendorDrawer = () => {
    setDrawerOpen(false);
    setSelectedVendor(null);
  };

  /* =====================================================
     DRAWER ACTION
     
     Drawer does NOT directly apply action.
     It opens the same confirmation modal.
  ====================================================== */

  const handleDrawerAction = (vendor, action) => {
    const currentAction = getCurrentAction(vendor);

    if (currentAction === action) {
      return;
    }

    setPendingAction({
      vendor,
      action,
      previousAction: currentAction,
    });
  };

  /* =====================================================
     VENDOR DATA
  ====================================================== */

  const vendorsMapped = VENDORS.map((vendor) => {
    const dueNumeric =
      parseFloat(
        String(vendor.due).replace("₹", "").replace("Cr", "").trim(),
      ) || 0;

    const priorityMap = {
      Low: 1,
      Medium: 2,
      High: 3,
      Critical: 4,
    };

    const priority = priorityValues[vendor.name] || vendor.priority[0];

    const priorityNumeric = priorityMap[priority] || 0;

    const riskMap = { Low: 1, Medium: 2, High: 3, Critical: 4 };
    const currentRisk = riskValues[vendor.name] || vendor.risk[0];
    const riskNumeric = riskMap[currentRisk] || 0;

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

    const [monthString, dayString] = vendor.date.split(" ");

    const month = monthMap[monthString] || 0;

    const day = parseInt(dayString) || 0;

    const dateNumeric = month * 100 + day;

    return {
      ...vendor,

      dueNumeric,

      priorityNumeric,

      riskNumeric,

      dateNumeric,
    };
  });

  /* =====================================================
     FILTER
  ====================================================== */

  const filteredVendors = vendorsMapped.filter((vendor) =>
    vendor.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  /* =====================================================
     SORT
  ====================================================== */

  const sortedVendors = [...filteredVendors].sort((a, b) => {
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

  /* =====================================================
     CALENDAR
  ====================================================== */

  const handleMonthChange = (event) => {
    const value = event.target.value;

    setCalendarMonth(value);

    calendarRef.current?.getApi().gotoDate(`${value}-01`);
  };

  /* =====================================================
     RENDER
  ====================================================== */

  return (
    <div>
      {/* =================================================
          HEADER
      ================================================= */}

      <PageHeader
        eyebrow="Payment Control Room"
        title="Accounts Payable"
        subtitle="What we owe, what can wait, and where paying early or late preserves cash without breaking relationships."
        actions={<BackToHome />}
      />

      {/* =================================================
          KPI
      ================================================= */}

      <KpiRow interactive className="grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
        <Kpi label="Outstanding AP" value="₹311 Cr" delta="142 vendors" />

        <Kpi label="Due This Month" value="₹124 Cr" delta="38 invoices" />

        <Kpi
          label="Deferrable AP"
          value={<span className="text-green">₹25 Cr</span>}
          delta="without risk"
          deltaDir="up"
        />

        <Kpi label="Early-Pay Discounts" value="₹4.8 Cr" delta="available" />

        <Kpi label="Critical Vendors" value="64%" delta="of spend" />
      </KpiRow>

      {/* =================================================
          PAYMENT CALENDAR
      ================================================= */}

      {/* <Card className="mb-[18px]">
        <div className="flex justify-between items-start gap-3 flex-wrap mb-1">
          <div>
            <CardTitle>
              Payment Calendar
            </CardTitle>

            <CardDesc>
              {calendarLabel} · AP, tax, discount and critical-vendor events.
            </CardDesc>
          </div>

          <div className="flex items-center justify-end gap-3 text-[11px] text-mut flex-wrap">
            <input
              type="month"
              value={
                calendarMonth
              }
              onChange={
                handleMonthChange
              }
              min="2021-01"
              max="2033-12"
              className="rounded-md border border-line bg-white px-2 py-1 text-[12px] font-medium text-ink outline-none focus:border-blue"
            />

            <span className="h-4 w-px bg-line" />

            <LegendDot
              color="var(--color-blue)"
              label="AP"
            />

            <LegendDot
              color="var(--color-violet)"
              label="Tax"
            />

            <LegendDot
              color="var(--color-green)"
              label="Discount"
            />

            <LegendDot
              color="var(--color-red)"
              label="Critical"
            />
          </div>
        </div>

        <div className="payment-calendar">
          <FullCalendar
            ref={calendarRef}
            plugins={[
              dayGridPlugin,
              interactionPlugin,
            ]}
            initialView="dayGridMonth"
            initialDate="2026-08-01"
            headerToolbar={{
              left: "prev,next today",
              center: "title",
              right: "",
            }}
            buttonText={{
              today: "Today",
            }}
            firstDay={1}
            fixedWeekCount={false}
            height="auto"
            dayMaxEvents={2}
            events={
              PAYMENT_EVENTS
            }
            datesSet={(info) => {
              const monthStart =
                info.view.currentStart;

              setCalendarMonth(
                `${monthStart.getFullYear()}-${String(
                  monthStart.getMonth() +
                  1
                ).padStart(
                  2,
                  "0"
                )}`
              );

              setCalendarLabel(
                new Intl.DateTimeFormat(
                  "en-IN",
                  {
                    month:
                      "long",
                    year: "numeric",
                  }
                ).format(
                  monthStart
                )
              );
            }}
          />
        </div>
      </Card> */}

      {/* =================================================
          VENDOR PRIORITY BOARD
      ================================================= */}

      <Card pad0 className="mb-[18px]">
        <div className="px-[18px] pt-4 pb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-line">
          <div>
            <CardTitle>Vendor Priority Board</CardTitle>

            <CardDesc>
              Recommended payment strategy by relationship risk.
            </CardDesc>
          </div>

          <input
            type="text"
            placeholder="Search vendors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full sm:w-[220px] px-3.5 py-1.5 rounded-md text-[12px] font-medium border border-line bg-white text-ink outline-none focus:border-blue placeholder:text-mut focus:ring-1 focus:ring-blue/10"
          />
        </div>

        <div className="max-h-[380px] overflow-y-auto scrollbar-thin">
          <Table>
            <thead>
              <tr>
                <Th>Vendor</Th>

                <Th
                  num
                  onClick={() => handleSort("dueNumeric")}
                  className="cursor-pointer select-none"
                >
                  Due{" "}
                  {sortField === "dueNumeric"
                    ? sortDirection === "asc"
                      ? "▲"
                      : "▼"
                    : "↕"}
                </Th>

                <Th
                  onClick={() => handleSort("dateNumeric")}
                  className="cursor-pointer select-none"
                >
                  Due date{" "}
                  {sortField === "dateNumeric"
                    ? sortDirection === "asc"
                      ? "▲"
                      : "▼"
                    : "↕"}
                </Th>

                <Th
                  onClick={() => handleSort("priorityNumeric")}
                  className="cursor-pointer select-none"
                >
                  Priority{" "}
                  {sortField === "priorityNumeric"
                    ? sortDirection === "asc"
                      ? "▲"
                      : "▼"
                    : "↕"}
                </Th>

                <Th
                  onClick={() => handleSort("riskNumeric")}
                  className="cursor-pointer select-none"
                >
                  Relationship risk{" "}
                  {sortField === "riskNumeric"
                    ? sortDirection === "asc"
                      ? "▲"
                      : "▼"
                    : "↕"}
                </Th>

                <Th>Strategy</Th>

                <Th>Action</Th>
              </tr>
            </thead>

            <tbody>
              {sortedVendors.map((vendor) => {
                const currentAction = getCurrentAction(vendor);

                const isModified = !!modified[vendor.name];

                return (
                  <Tr key={vendor.name}>
                    {/* VENDOR */}

                    <Td strong>
                      <button
                        type="button"
                        onClick={() => openVendorDrawer(vendor)}
                        className="text-blue hover:underline cursor-pointer text-left font-semibold"
                      >
                        {vendor.name}
                      </button>
                    </Td>

                    {/* DUE */}

                    <Td num>{vendor.due}</Td>

                    {/* DATE */}

                    <Td>{vendor.date}</Td>

                    {/* PRIORITY */}

                    <Td>
                      {editingPriority[vendor.name] ? (
                        <select
                          autoFocus
                          value={
                            priorityValues[vendor.name] || vendor.priority[0]
                          }
                          onChange={(e) =>
                            handlePriorityChange(vendor.name, e.target.value)
                          }
                          onBlur={() => handlePriorityEdit(vendor.name)}
                          className="px-2 py-1.5 rounded-md text-[12px] border border-line bg-white text-ink"
                        >
                          {priorityOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handlePriorityEdit(vendor.name)}
                        >
                          <Badge tone={vendor.priority[1]}>
                            {priorityValues[vendor.name] || vendor.priority[0]}
                          </Badge>
                        </button>
                      )}
                    </Td>

                    {/* RISK */}

                    <Td>
                      {editingRisk[vendor.name] ? (
                        <select
                          autoFocus
                          value={riskValues[vendor.name] || vendor.risk[0]}
                          onChange={(e) =>
                            handleRiskChange(vendor.name, e.target.value)
                          }
                          onBlur={() => handleRiskEdit(vendor.name)}
                          className="px-2 py-1.5 rounded-md text-[12px] border border-line bg-white text-ink"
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
                          onClick={() => handleRiskEdit(vendor.name)}
                        >
                          <Badge
                            tone={
                              { Low: "green", Medium: "amber", High: "red", Critical: "red" }[
                                riskValues[vendor.name] || vendor.risk[0]
                              ] || "gray"
                            }
                          >
                            {riskValues[vendor.name] || vendor.risk[0]}
                          </Badge>
                        </button>
                      )}
                    </Td>

                    {/* STRATEGY */}

                    <Td>
                      <select
                        value={strategyValues[vendor.name] || vendor.strategy}
                        onChange={(e) =>
                          handleStrategyChange(vendor.name, e.target.value)
                        }
                        className="px-2 py-1.5 rounded-md text-[12px] font-medium border border-[#d5dce5] bg-white text-ink cursor-pointer"
                      >
                        {strategyOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </Td>

                    {/* ACTION */}

                    <Td>
                      <select
                        value={currentAction}
                        onChange={(e) =>
                          handleActionChange(vendor, e.target.value)
                        }
                        className={`px-2 py-1.5 rounded-md text-[12px] font-medium border cursor-pointer ${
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
              })}
            </tbody>
          </Table>
        </div>
      </Card>

      {/* =================================================
    RECOMMENDATIONS
================================================= */}
      <Card className="border-l-[3px] border-l-green">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <CardTitle>Payment Recommendations</CardTitle>
            <CardDesc>
              Suggested actions based on payment timing, vendor risk and cash
              impact.
            </CardDesc>
          </div>
          <Badge tone="blue">3 actions</Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <RecommendationCard
            title="Delay low-priority vendor payments"
            description="Delay selected low-risk payments by 7–10 days to preserve near-term liquidity."
            category="Accounts Payable"
            categoryTone="green"
            linkedDataStr={`${VENDORS[2].name} — Due ${VENDORS[2].date}, ${VENDORS[2].due}`}
            whyRecommended="Delaying these payments will preserve liquidity without significant relationship impact, as the vendor risk is low."
            impactIfApproved="Cash preserved: +₹18 Cr"
            impactIfRejected="Loss of potential short-term liquidity."
          />
          <RecommendationCard
            title="Capture Apex Logistics early-pay discount"
            description="Paying Apex Logistics early unlocks an available supplier discount."
            category="Accounts Payable"
            categoryTone="blue"
            linkedDataStr={`${VENDORS[1].name} — Due ${VENDORS[1].date}, ${VENDORS[1].due}`}
            whyRecommended="An early payment unlocks a supplier discount and improves effective payment cost."
            impactIfApproved="Expected benefit: +₹1.2 Cr discount"
            impactIfRejected="Missed opportunity to save costs."
          />
          <RecommendationCard
            title="Protect critical utility payments"
            description="Keep Plant Utilities on schedule to avoid operational disruption."
            category="Accounts Payable"
            categoryTone="red"
            linkedDataStr={`${VENDORS[3].name} — Due ${VENDORS[3].date}, ${VENDORS[3].due}`}
            whyRecommended="Avoiding disruption from critical vendors ensures operations continue smoothly."
            impactIfApproved="Operational continuity maintained."
            impactIfRejected="High risk of disruption and supplier relationship damage."
          />
        </div>
      </Card>
      {/* =================================================
          DRAWER
      ================================================= */}

      {drawerOpen && (
        <VendorImpactDrawer
          vendor={selectedVendor}
          onClose={closeVendorDrawer}
          onTakeAction={handleDrawerAction}
        />
      )}

      {/* =================================================
          CONFIRMATION MODAL
      ================================================= */}

      {pendingAction && (
        <ActionConfirmationModal
          pendingAction={pendingAction}
          onCancel={() => setPendingAction(null)}
          onConfirm={confirmAction}
        />
      )}

      {/* =================================================
          TOAST
      ================================================= */}

      <ActionToast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
