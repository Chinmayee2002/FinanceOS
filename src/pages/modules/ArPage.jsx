import PageHeader from "../../components/layout/PageHeader.jsx";
import BackToHome from "../../components/layout/BackToHome.jsx";
import Card, { CardTitle, CardDesc } from "../../components/ui/Card.jsx";
import Kpi, { KpiRow } from "../../components/ui/Kpi.jsx";
import Button from "../../components/ui/Button.jsx";
import Badge from "../../components/ui/Badge.jsx";
import { Table, Th, Td, Tr } from "../../components/ui/Table.jsx";
import RecommendationCard from "../../components/ui/RecommendationCard.jsx";
import Heatmap from "../../components/dashboard/Heatmap.jsx";
import MiniRecCard from "../../components/ui/Charts/MiniRecCard.jsx";
import { useEffect, useState, useRef } from "react";
import ForcastBarChart from "../../components/ui/Charts/ForcastBarChart.jsx";

const AR_DATA = {
  page: "ar",
  simulation_id: "SIM-012",
  as_of: "2025-06-29",
  horizon_days: 84,

  kpis: [
    {
      key: "outstanding_ar",
      label: "Outstanding AR",
      value: 722.1,
      display: "₹722.1 Cr",
      unit: "cr",
      trend: "",
    },
    {
      key: "expected_collections",
      label: "Expected Collections (12wk)",
      value: 676.0,
      display: "₹676.0 Cr",
      unit: "cr",
      trend: "up",
    },
    {
      key: "overdue",
      label: "Overdue",
      value: 108.2,
      display: "₹108.2 Cr",
      unit: "cr",
      trend: "down",
    },
    {
      key: "dso",
      label: "DSO",
      value: 48.3,
      display: "48.3 days",
      unit: "days",
      trend: "",
    },
    {
      key: "collection_efficiency",
      label: "Collection Efficiency",
      value: 72.2,
      display: "72.2%",
      unit: "pct",
      trend: "up",
    },
  ],

  aging: {
    "0-30": 97.1,
    "31-60": 11.1,
    "61-90": 0.0,
    "90+": 0.0,
  },

top_customers: [
  {
    invoice_id: "INV-202840",
    customer_id: "FCUST-0071",
    amount_cr: 3.8,
    invoice_date: "2025-05-25",
    due_date: "2025-06-25",
    status: "overdue",
    p_collect: 0.05,
    predicted_pay_date: "2025-07-18",
    days_overdue: 5,
    category: "0-30",
  },
  {
    invoice_id: "INV-206467",
    customer_id: "FCUST-0044",
    amount_cr: 2.2,
    invoice_date: "2025-06-17",
    due_date: "2025-07-17",
    status: "open",
    p_collect: 0.05,
    predicted_pay_date: "2025-08-11",
    days_overdue: -18,
    category: "Not yet due",
  },
  {
    invoice_id: "INV-207259",
    customer_id: "FCUST-0058",
    amount_cr: 1.8,
    invoice_date: "2025-07-04",
    due_date: "2025-08-03",
    status: "open",
    p_collect: 0.05,
    predicted_pay_date: "2025-08-27",
    days_overdue: -35,
    category: "Not yet due",
  },
  {
    invoice_id: "INV-191444",
    customer_id: "FCUST-0096",
    amount_cr: 1.5,
    invoice_date: "2025-05-31",
    due_date: "2025-06-30",
    status: "open",
    p_collect: 0.05,
    predicted_pay_date: "2025-07-23",
    days_overdue: -1,
    category: "Not yet due",
  },
  {
    invoice_id: "INV-205209",
    customer_id: "FCUST-0028",
    amount_cr: 1.1,
    invoice_date: "2025-06-29",
    due_date: "2025-07-29",
    status: "open",
    p_collect: 0.05,
    predicted_pay_date: "2025-08-20",
    days_overdue: -30,
    category: "Not yet due",
  },
  {
    invoice_id: "INV-215441",
    customer_id: "FCUST-0096",
    amount_cr: 1.0,
    invoice_date: "2025-07-21",
    due_date: "2025-08-20",
    status: "open",
    p_collect: 0.065,
    predicted_pay_date: "2025-09-06",
    days_overdue: -52,
    category: "Not yet due",
  },
  {
    invoice_id: "INV-216290",
    customer_id: "FCUST-0028",
    amount_cr: 1.0,
    invoice_date: "2025-07-23",
    due_date: "2025-08-22",
    status: "open",
    p_collect: 0.05,
    predicted_pay_date: "2025-09-13",
    days_overdue: -54,
    category: "Not yet due",
  },
  {
    invoice_id: "INV-204598",
    customer_id: "FCUST-0014",
    amount_cr: 0.9,
    invoice_date: "2025-06-28",
    due_date: "2025-07-28",
    status: "open",
    p_collect: 0.05,
    predicted_pay_date: "2025-08-27",
    days_overdue: -29,
    category: "Not yet due",
  },
  {
    invoice_id: "INV-204821",
    customer_id: "FCUST-0017",
    amount_cr: 0.9,
    invoice_date: "2025-05-29",
    due_date: "2025-06-28",
    status: "overdue",
    p_collect: 0.05,
    predicted_pay_date: "2025-07-19",
    days_overdue: 1,
    category: "0-30",
  },
  {
    invoice_id: "INV-192234",
    customer_id: "FCUST-0096",
    amount_cr: 0.8,
    invoice_date: "2025-06-01",
    due_date: "2025-07-01",
    status: "open",
    p_collect: 0.05,
    predicted_pay_date: "2025-07-24",
    days_overdue: -2,
    category: "Not yet due",
  },
  {
    invoice_id: "INV-193714",
    customer_id: "FCUST-0071",
    amount_cr: 0.7,
    invoice_date: "2025-05-06",
    due_date: "2025-06-05",
    status: "overdue",
    p_collect: 0.05,
    predicted_pay_date: "2025-07-07",
    days_overdue: 24,
    category: "0-30",
  },
  {
    invoice_id: "INV-205932",
    customer_id: "FCUST-0028",
    amount_cr: 0.7,
    invoice_date: "2025-07-01",
    due_date: "2025-07-31",
    status: "open",
    p_collect: 0.05,
    predicted_pay_date: "2025-08-21",
    days_overdue: -32,
    category: "Not yet due",
  },
  {
    invoice_id: "INV-210874",
    customer_id: "FCUST-0014",
    amount_cr: 0.7,
    invoice_date: "2025-07-11",
    due_date: "2025-08-10",
    status: "open",
    p_collect: 0.05,
    predicted_pay_date: "2025-09-07",
    days_overdue: -42,
    category: "Not yet due",
  },
  {
    invoice_id: "INV-215208",
    customer_id: "FCUST-0079",
    amount_cr: 0.7,
    invoice_date: "2025-06-21",
    due_date: "2025-07-21",
    status: "open",
    p_collect: 0.05,
    predicted_pay_date: "2025-08-19",
    days_overdue: -22,
    category: "Not yet due",
  },
  {
    invoice_id: "INV-216644",
    customer_id: "FCUST-0017",
    amount_cr: 0.7,
    invoice_date: "2025-06-24",
    due_date: "2025-07-24",
    status: "open",
    p_collect: 0.05,
    predicted_pay_date: "2025-08-28",
    days_overdue: -25,
    category: "Not yet due",
  },
],

  collection_forecast_weekly_cr: [
    91.5, 87.9, 85.2, 66.9, 61.6, 60.2, 53.5, 39.5, 36.8, 36.2, 28.2, 26.7,
  ],

  recommendations: [],
};

export default function ArPage() {
  const [apiData] = useState(AR_DATA);

  const [loading] = useState(false);
  const [error] = useState(null);

  const [modified, setModified] = useState({});

  const actionOptions = ["Escalate", "Follow-up", "Monitor", "Offer discount"];

  const [searchTerm, setSearchTerm] = useState("");

  const [sortField, setSortField] = useState("amountNumeric");

  const [sortDirection, setSortDirection] = useState("desc");

  // =========================================================
  // PAYMENT ACTION ITEM REF
  // =========================================================

  const paymentActionRef = useRef(null);

  const scrollToPaymentAction = () => {
    paymentActionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // =========================================================
  // CUSTOMER DRAWER
  // =========================================================

  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const [showImpactDrawer, setShowImpactDrawer] = useState(false);

  const [impactData, setImpactData] = useState(null);

  const [impactLoading, setImpactLoading] = useState(false);

  // =========================================================
  // CONFIRMATION MODAL
  // =========================================================

  const [pendingAction, setPendingAction] = useState(null);

  const [showConfirmModal, setShowConfirmModal] = useState(false);

  // =========================================================
  // TOAST
  // =========================================================

  const [toast, setToast] = useState(null);

  // =========================================================
  // SORT
  // =========================================================

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  // =========================================================
  // RISK TIER
  // =========================================================

  const getRiskTier = (customer) => {
    if (!customer) {
      return {
        label: "Unknown",
        className: "bg-[#f1f5f9] text-[#64748b]",
      };
    }

    const delay = customer.delayNumeric;
    const probability = customer.probNumeric;

    if (delay > 15 || probability < 0.2) {
      return {
        label: "High Risk",
        className: "bg-[#fee2e2] text-[#b91c1c]",
      };
    }

    if (delay > 7 || probability < 0.5) {
      return {
        label: "Watch",
        className: "bg-[#fef3c7] text-[#a16207]",
      };
    }

    return {
      label: "Current",
      className: "bg-[#dcfce7] text-[#166534]",
    };
  };

  // =========================================================
  // ACTION IMPACT CALCULATION
  // =========================================================

  const calculateActionImpacts = (customer) => {
    if (!customer) return [];

    /*
     * TODO: define impact calculation logic
     *
     * These are temporary frontend estimates.
     *
     * The actual implementation should eventually use
     * the backend scoring / forecasting model.
     *
     * Potential model inputs:
     * - payment history
     * - customer risk score
     * - overdue amount
     * - average payment delay
     * - collection probability
     * - historical response to actions
     * - customer relationship value
     * - discount sensitivity
     */

    const currentProbability = customer.probNumeric;

    const currentExpectedDate = new Date(customer.expectedNumeric);

    const currentAmount = customer.amountNumeric;

    const createDate = (daysToAdd) => {
      const date = new Date(currentExpectedDate);

      date.setDate(date.getDate() + daysToAdd);

      return date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
      });
    };

    const formatProbability = (value) => `${Math.round(value * 100)}%`;

    return [
      {
        key: "Escalate",
        label: "Escalate",
        icon: "↗",
        color: "red",

        probabilityBefore: formatProbability(currentProbability),

        probabilityAfter: formatProbability(
          Math.min(currentProbability + 0.25, 0.95),
        ),

        dateBefore: customer.expected,

        dateAfter: createDate(-14),

        cashRecovered: `₹${(
          currentAmount * Math.min(currentProbability + 0.25, 0.95)
        ).toFixed(1)} Cr`,

        takeaway: "Faster recovery, higher relationship risk.",

        risk: "Higher intervention",
      },

      {
        key: "Monitor",
        label: "Monitor",
        icon: "◷",
        color: "gray",

        probabilityBefore: formatProbability(currentProbability),

        probabilityAfter: formatProbability(
          Math.min(currentProbability + 0.03, 0.95),
        ),

        dateBefore: customer.expected,

        dateAfter: createDate(3),

        cashRecovered: `₹${(
          currentAmount * Math.min(currentProbability + 0.03, 0.95)
        ).toFixed(1)} Cr`,

        takeaway: "Lowest intervention, but slower recovery.",

        risk: "Low intervention",
      },

      {
        key: "Follow-up",
        label: "Follow-up",
        icon: "→",
        color: "blue",

        probabilityBefore: formatProbability(currentProbability),

        probabilityAfter: formatProbability(
          Math.min(currentProbability + 0.15, 0.95),
        ),

        dateBefore: customer.expected,

        dateAfter: createDate(-7),

        cashRecovered: `₹${(
          currentAmount * Math.min(currentProbability + 0.15, 0.95)
        ).toFixed(1)} Cr`,

        takeaway: "Good recovery improvement with moderate effort.",

        risk: "Moderate intervention",
      },

      {
        key: "Offer discount",
        label: "Discount",
        icon: "%",
        color: "amber",

        probabilityBefore: formatProbability(currentProbability),

        probabilityAfter: formatProbability(
          Math.min(currentProbability + 0.3, 0.98),
        ),

        dateBefore: customer.expected,

        dateAfter: createDate(-18),

        cashRecovered: `₹${(
          currentAmount *
          Math.min(currentProbability + 0.3, 0.98) *
          0.95
        ).toFixed(1)} Cr`,

        takeaway: "Fastest recovery, but reduces realized cash value.",

        risk: "Margin impact",
      },
    ];
  };

  // =========================================================
  // OPEN CUSTOMER DRAWER
  // =========================================================

  const handleCustomerClick = (customer) => {
    setSelectedCustomer(customer);

    setShowImpactDrawer(true);

    setImpactLoading(true);

    setImpactData(null);

    // Temporary simulated calculation.
    // Replace this with your backend API call later.
    setTimeout(() => {
      const data = calculateActionImpacts(customer);

      setImpactData(data);

      setImpactLoading(false);
    }, 500);
  };

  // =========================================================
  // CLOSE DRAWER
  // =========================================================

  const closeImpactDrawer = () => {
    setShowImpactDrawer(false);
    setSelectedCustomer(null);
    setImpactData(null);
  };

  // =========================================================
  // ESCAPE KEY
  // =========================================================

  useEffect(() => {
    if (!showImpactDrawer) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeImpactDrawer();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showImpactDrawer]);

  // =========================================================
  // ACTION CHANGE FROM TABLE
  // =========================================================

  const handleModified = (customerName, value) => {
    // Use the mapped/derived customers list
    // instead of the raw apiData array.
    const customer = customers.find((c) => c.name === customerName);

    const previousValue =
      modified[customerName] || customer?.badge?.[0] || "Monitor";

    if (value === previousValue) {
      return;
    }

    const impact = customer
      ? calculateActionImpacts(customer).find((i) => i.key === value)
      : null;

    setPendingAction({
      customerName,
      value,
      previousValue,
      customer,
      impact,
    });

    setShowConfirmModal(true);
  };

  // =========================================================
  // ACTION FROM DRAWER
  // =========================================================

  const handleDrawerAction = (action) => {
    if (!selectedCustomer) return;

    const previousValue =
      modified[selectedCustomer.name] ||
      selectedCustomer.badge?.[0] ||
      "Monitor";

    if (action.key === previousValue) {
      return;
    }

    setPendingAction({
      customerName: selectedCustomer.name,
      value: action.key,
      previousValue,
      customer: selectedCustomer,
      impact: action,
    });

    setShowConfirmModal(true);
  };

  // =========================================================
  // CONFIRM ACTION
  // =========================================================

  const confirmAction = () => {
    if (!pendingAction) return;

    const { customerName, value } = pendingAction;

    setModified((prev) => ({
      ...prev,
      [customerName]: value,
    }));

    setShowConfirmModal(false);

    setToast({
      message: `${value} action selected for ${customerName}`,
      type: "success",
    });

    setPendingAction(null);

    // Close drawer after successful confirmation.
    setShowImpactDrawer(false);
    setSelectedCustomer(null);
    setImpactData(null);

    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  // =========================================================
  // CANCEL ACTION
  // =========================================================

  const cancelAction = () => {
    setShowConfirmModal(false);
    setPendingAction(null);
  };

  // =========================================================
  // LOADING
  // =========================================================

  if (loading) {
    return (
      <div className="p-6">
        <div className="h-32 bg-card border border-line rounded mb-6" />

        <div className="h-64 bg-card border border-line rounded mb-6" />
      </div>
    );
  }

  // =========================================================
  // ERROR
  // =========================================================

  if (error) {
    return <div>{error}</div>;
  }

  // =========================================================
  // HEATMAP
  // =========================================================

  const rawAging = apiData?.aging || {};

  const totalAging = Object.values(rawAging).reduce((a, b) => a + b, 0);

  const getSub = (val, label) => {
    const pct = totalAging > 0 ? Math.round((val / totalAging) * 100) : 0;

    let status = "current";

    if (label.includes("31")) status = "watch";

    if (label.includes("61")) status = "aging";

    if (label.includes("90")) status = "overdue";

    return `${pct}% · ${status}`;
  };

  const HEAT_CELLS = [
    {
      label: "0–30 days",
      value: "₹174 Cr",
      sub: "41% · current",
      color: "#2f8f5f",
    },
    {
      label: "31–60 days",
      value: "₹112 Cr",
      sub: "26% · watch",
      color: "#6f9a4e",
    },
    {
      label: "61–90 days",
      value: "₹69 Cr",
      sub: "16% · aging",
      color: "#c39a2a",
    },
    {
      label: "90+ days",
      value: "₹71 Cr",
      sub: "17% · overdue",
      color: "#bb6b2e",
    },
    {
      label: "At Risk",
      value: "₹42 Cr",
      sub: "flagged for reserve",
      color: "#b91c1c",
    },
  ];

  // =========================================================
  // CUSTOMER HELPERS
  // =========================================================

  const calculateDelay = (due, predicted) => {
    const diff = (new Date(predicted) - new Date(due)) / (1000 * 60 * 60 * 24);

    return diff > 0 ? `+${Math.round(diff)}d` : `${Math.round(diff)}d`;
  };

  const getDelayColor = (delayStr) => {
    const days = parseInt(delayStr.replace("+", ""));

    if (days > 15) return "text-red";

    if (days > 7) return "text-amber";

    return "";
  };

  const getBadge = (status, prob) => {
    if (status === "overdue" && prob < 0.5) {
      return ["Escalate", "red"];
    }

    if (status === "overdue") {
      return ["Follow-up", "blue"];
    }

    return ["Monitor", "gray"];
  };

  // =========================================================
  // MAP CUSTOMERS
  // =========================================================

  const customers =
    apiData?.top_customers?.map((c) => {
      const delayStr = calculateDelay(c.due_date, c.predicted_pay_date);

      const delayDays =
        parseInt(delayStr.replace("+", "").replace("d", "")) || 0;

      return {
        name: c.customer_id,

        due: `₹${c.amount_cr.toFixed(1)} Cr`,

        amountNumeric: c.amount_cr,

        terms: "Net 30",

        invoice_date: c.invoice_date,

        invoice_dateNumeric: new Date(c.invoice_date).getTime(),

        due_date: c.due_date,

        dueDateNumeric: new Date(c.due_date).getTime(),

        delay: delayStr,

        delayNumeric: delayDays,

        delayColor: getDelayColor(delayStr),

        prob: `${(c.p_collect * 100).toFixed(0)}%`,

        probNumeric: c.p_collect,

        expected: new Date(c.predicted_pay_date).toLocaleDateString("en-GB", {
          month: "short",
          day: "numeric",
        }),

        expectedNumeric: new Date(c.predicted_pay_date).getTime(),

        badge: getBadge(c.status, c.p_collect),
      };
    }) || [];

  // =========================================================
  // SEARCH
  // =========================================================

  const filteredCustomers = customers.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // =========================================================
  // SORT
  // =========================================================

  const sortedCustomers = [...filteredCustomers].sort((a, b) => {
    let aVal = a[sortField];

    let bVal = b[sortField];

    if (typeof aVal === "string") {
      aVal = aVal.toLowerCase();

      bVal = bVal.toLowerCase();
    }

    if (aVal < bVal) {
      return sortDirection === "asc" ? -1 : 1;
    }

    if (aVal > bVal) {
      return sortDirection === "asc" ? 1 : -1;
    }

    return 0;
  });

  // =========================================================
  // BARS
  // =========================================================

  const rawBars = apiData?.collection_forecast_weekly_cr?.slice(0, 4) || [];

  const maxBar = Math.max(...rawBars, 1);

// Aging buckets computed from (Due date − Invoice date), in days —
// i.e. the credit term length, not how overdue the invoice is.
const AGING_BUCKETS = [
  { label: "0–30", min: 0, max: 30 },
  { label: "31–60", min: 31, max: 60 },
  { label: "61–90", min: 61, max: 90 },
  { label: "91–120", min: 91, max: 120 },
  { label: "120+", min: 121, max: Infinity },
];

function daysBetween(start, end) {
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.round((new Date(end).getTime() - new Date(start).getTime()) / msPerDay);
}

function getAgingCategory(invoice_date, dueDate) {
  const days = daysBetween(invoice_date, dueDate);
  const bucket =
    AGING_BUCKETS.find((b) => days >= b.min && days <= b.max) ??
    AGING_BUCKETS[AGING_BUCKETS.length - 1];
  return { label: bucket.label, days };
}

function formatDate(value) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

  return (
    <div>
      <PageHeader
        eyebrow="Collections Command Center"
        title="Accounts Receivable"
        subtitle="Who owes us, when it will land, and where collection effort creates the most liquidity."
        actions={<></>}
      />

      {/* =====================================================
          KPI
      ====================================================== */}

      <KpiRow interactive className="grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
        <Kpi
          label="Outstanding AR"
          value="₹426 Cr"
          delta="across 218 accounts"
        />

        <Kpi
          label="Expected Collections"
          value="₹180 Cr"
          delta="▲ next 12 weeks"
          deltaDir="up"
        />

        <Kpi
          label="Overdue"
          value={<span className="text-red">₹71 Cr</span>}
          delta="▲ ₹6 Cr vs last mo."
          deltaDir="dn"
        />

        <Kpi label="DSO" value="51 days" delta="▼ target 45" deltaDir="up" />

        <Kpi
          label="Collection Efficiency"
          value="78%"
          delta="▲ 3%"
          deltaDir="up"
        />
      </KpiRow>

      {/* =====================================================
          AR AGING HEATMAP
      ====================================================== */}

      <Card className="mb-[18px]">
        <CardTitle>AR Aging Heatmap</CardTitle>

        <CardDesc>Exposure concentration by days outstanding.</CardDesc>

        <Heatmap cells={HEAT_CELLS} />
      </Card>

      {/* =====================================================
          CUSTOMER PAYMENT ACTION ITEM
      ====================================================== */}

      <div ref={paymentActionRef}>
        <Card className="mb-[18px]">
          <div className="px-[18px] pt-4 pb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-line">
            <div>
              <CardTitle>Customer Payment Action Item</CardTitle>

              <CardDesc>Ranked by collection leverage.</CardDesc>
            </div>

            <div className="relative flex items-center">
              <input
                type="text"
                placeholder="Search customers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full sm:w-[220px] px-3.5 py-1.5 rounded-md text-[12px] font-medium border border-line bg-white text-ink outline-none focus:border-blue placeholder:text-mut focus:ring-1 focus:ring-blue/10"
              />
            </div>
          </div>

          <div className="max-h-[380px] overflow-y-auto scrollbar-thin">
            <Table>
              <thead>
                <tr>
                  {/* CUSTOMER */}
                  <Th
                    onClick={() => handleSort("name")}
                    className="cursor-pointer select-none hover:text-ink transition-colors"
                  >
                    Customer{" "}
                    {sortField === "name" ? (sortDirection === "asc" ? "▲" : "▼") : "↕"}
                  </Th>

                  {/* DUE */}
                  <Th
                    num
                    onClick={() => handleSort("amountNumeric")}
                    className="cursor-pointer select-none hover:text-ink transition-colors"
                  >
                    Due{" "}
                    {sortField === "amountNumeric" ? (sortDirection === "asc" ? "▲" : "▼") : "↕"}
                  </Th>

                  {/* TERMS */}
                  <Th>Terms</Th>

                  {/* INVOICE DATE — new */}
                  <Th
                    num
                    onClick={() => handleSort("invoice_dateNumeric")}
                    className="cursor-pointer select-none hover:text-ink transition-colors"
                  >
                    Invoice date{" "}
                    {sortField === "invoice_dateNumeric" ? (sortDirection === "asc" ? "▲" : "▼") : "↕"}
                  </Th>

                  {/* DUE DATE — new */}
                  <Th
                    num
                    onClick={() => handleSort("dueDateNumeric")}
                    className="cursor-pointer select-none hover:text-ink transition-colors"
                  >
                    Due date{" "}
                    {sortField === "dueDateNumeric" ? (sortDirection === "asc" ? "▲" : "▼") : "↕"}
                  </Th>

                  {/* CATEGORY — new */}
                  <Th>Category</Th>

                  {/* DELAY */}
                  <Th
                    num
                    onClick={() => handleSort("delayNumeric")}
                    className="cursor-pointer select-none hover:text-ink transition-colors"
                  >
                    Avg delay{" "}
                    {sortField === "delayNumeric" ? (sortDirection === "asc" ? "▲" : "▼") : "↕"}
                  </Th>

                  {/* P COLLECT */}
                  <Th
                    num
                    onClick={() => handleSort("probNumeric")}
                    className="cursor-pointer select-none hover:text-ink transition-colors"
                  >
                    P(collect){" "}
                    {sortField === "probNumeric" ? (sortDirection === "asc" ? "▲" : "▼") : "↕"}
                  </Th>

                  {/* EXPECTED */}
                  <Th
                    onClick={() => handleSort("expectedNumeric")}
                    className="cursor-pointer select-none hover:text-ink transition-colors"
                  >
                    Expected{" "}
                    {sortField === "expectedNumeric" ? (sortDirection === "asc" ? "▲" : "▼") : "↕"}
                  </Th>

                  {/* ACTION */}
                  <Th>Action</Th>
                </tr>
              </thead>

              <tbody>
                {sortedCustomers.map((c, i) => {
                  const category = getAgingCategory(c.invoice_date, c.due_date);
                  return (
                    <Tr key={`${c.name}-${i}`}>
                      {/* CUSTOMER */}
                      <Td strong>
                        <button
                          type="button"
                          onClick={() => handleCustomerClick(c)}
                          className="cursor-pointer text-blue hover:underline font-semibold"
                        >
                          {c.name}
                        </button>
                      </Td>

                      {/* DUE */}
                      <Td num>{c.due}</Td>

                      {/* TERMS */}
                      <Td>{c.terms}</Td>

                      {/* INVOICE DATE — new */}
                      <Td num className="mono">{formatDate(c.invoice_date)}</Td>

                      {/* DUE DATE — new */}
                      <Td num className="mono">{formatDate(c.due_date)}</Td>

                      {/* CATEGORY — new */}
                      <Td>
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#eef1f5] text-[#33394a] mono">
                          {category.label}
                        </span>
                      </Td>

                      {/* DELAY */}
                      <Td num className={c.delayColor}>
                        {c.delay}
                      </Td>

                      {/* P COLLECT */}
                      <Td num>{c.prob}</Td>

                      {/* EXPECTED */}
                      <Td>{c.expected}</Td>

                      {/* ACTION */}
                      <Td>
                        <select
                          value={modified[c.name] || c.badge[0]}
                          onChange={(e) => handleModified(c.name, e.target.value)}
                          className="px-2 py-1.5 rounded-md text-[12px] font-medium border border-[#d5dce5] bg-white text-ink cursor-pointer hover:border-[#aeb9c9]"
                        >
                          {actionOptions.map((option) => (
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
      </div>

      {/* =====================================================
          FORECAST
      ====================================================== */}

      <Card className="mb-[18px]">
        <CardTitle>Forecast vs Actual — collections</CardTitle>

        <CardDesc>Weekly variance, ₹ Cr</CardDesc>

        <ForcastBarChart
          bars={[
            {
              label: "Jun W1",
              forecast: 42.0,
              actual: 43.6,
            },
            {
              label: "Jun W2",
              forecast: 44.5,
              actual: 44.0,
            },
            {
              label: "Jun W3",
              forecast: 43.0,
              actual: 43.4,
            },
            {
              label: "Jun W4",
              forecast: 45.0,
              actual: 44.8,
            },
            {
              label: "Jul W1",
              forecast: 46.5,
              actual: 44.5,
            },
            {
              label: "Jul W2",
              forecast: 47.0,
              actual: 43.0,
            },
            {
              label: "Jul W3",
              forecast: 45.5,
              actual: 44.0,
            },
            {
              label: "Jul W4",
              forecast: 48.0,
              actual: 47.5,
            },
          ]}
        />
      </Card>

      {/* =====================================================
          RECOMMENDATIONS
      ====================================================== */}

      <Card className="mt-[18px] border-l-[3px] border-l-green">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <CardTitle>Recommendations</CardTitle>

            <CardDesc>
              Targeted actions for overdue and high-risk invoices.
            </CardDesc>
          </div>

          <Badge tone="blue">2 actions</Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* RECOMMENDATION 1 */}

          <div onClick={scrollToPaymentAction} className="cursor-pointer">
            <RecommendationCard
              title="Escalate Overdue Account"
              description="FCUST-0071 has an overdue invoice of ₹0.7 Cr since June 05."
              category="Accounts Receivable"
              categoryTone="red"
              linkedDataStr={`${
                apiData?.invoices?.find((i) => i.customer_id === "FCUST-0071")
                  ?.invoice_id
              } — ${
                apiData?.invoices?.find((i) => i.customer_id === "FCUST-0071")
                  ?.customer_id
              }`}
              whyRecommended="Invoice is severely overdue and collection probability is low."
              impactIfApproved="Expected to accelerate collection of ₹0.7 Cr."
              impactIfRejected="Invoice may become bad debt."
            />
          </div>

          {/* RECOMMENDATION 2 */}

          <div onClick={scrollToPaymentAction} className="cursor-pointer">
            <RecommendationCard
              title="Offer Early Pay Discount"
              description="Offer discount for FCUST-0096 to accelerate ₹0.8 Cr collection."
              category="Accounts Receivable"
              categoryTone="blue"
              linkedDataStr={`${
                apiData?.invoices?.find((i) => i.customer_id === "FCUST-0096")
                  ?.invoice_id
              } — ${
                apiData?.invoices?.find((i) => i.customer_id === "FCUST-0096")
                  ?.customer_id
              }`}
              whyRecommended="Customer is likely to pay early if a small discount is offered."
              impactIfApproved="Improves short-term liquidity by ₹0.8 Cr."
              impactIfRejected="Wait until predicted pay date (July 24)."
            />
          </div>
        </div>
      </Card>

      {/* =====================================================
          CUSTOMER IMPACT DRAWER
      ====================================================== */}

      {showImpactDrawer && selectedCustomer && (
        <div className="fixed inset-0 z-[90]">
          {/* BACKDROP */}

          <div
            className="absolute inset-0 bg-black/30"
            onClick={closeImpactDrawer}
          />

          {/* DRAWER */}

          <div
            className="
              absolute
              right-0
              top-0
              h-full
              w-full
              sm:w-[520px]
              bg-white
              border-l
              border-line
              shadow-2xl
              flex
              flex-col
            "
          >
            {/* DRAWER HEADER */}

            <div className="px-5 py-4 border-b border-line flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-[16px] font-semibold text-ink">
                    {selectedCustomer.name}
                  </h2>

                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                      getRiskTier(selectedCustomer).className
                    }`}
                  >
                    {getRiskTier(selectedCustomer).label}
                  </span>
                </div>

                <div className="text-[12px] text-mut mt-1">
                  Outstanding{" "}
                  <span className="font-semibold text-ink">
                    {selectedCustomer.due}
                  </span>
                </div>
              </div>

              {/* CLOSE */}

              <button
                type="button"
                onClick={closeImpactDrawer}
                aria-label="Close drawer"
                className="
                  w-8
                  h-8
                  rounded-md
                  flex
                  items-center
                  justify-center
                  text-mut
                  hover:text-ink
                  hover:bg-[#f3f5f8]
                  transition
                  text-[20px]
                "
              >
                ×
              </button>
            </div>

            {/* DRAWER BODY */}

            <div className="flex-1 overflow-y-auto">
              {/* CURRENT STATE */}

              <div className="px-5 py-4 border-b border-line">
                <div className="text-[13px] font-semibold text-ink">
                  Current State
                </div>

                <div className="text-[11px] text-mut mt-0.5">
                  Baseline used to compare each action.
                </div>

                <div className="grid grid-cols-2 gap-2 mt-3">
                  {/* DUE */}

                  <div className="p-3 rounded-lg bg-[#f8fafc] border border-line">
                    <div className="text-[10px] text-mut">Due Amount</div>

                    <div className="text-[13px] font-semibold text-ink mt-1">
                      {selectedCustomer.due}
                    </div>
                  </div>

                  {/* TERMS */}

                  <div className="p-3 rounded-lg bg-[#f8fafc] border border-line">
                    <div className="text-[10px] text-mut">Terms</div>

                    <div className="text-[13px] font-semibold text-ink mt-1">
                      {selectedCustomer.terms}
                    </div>
                  </div>

                  {/* DELAY */}

                  <div className="p-3 rounded-lg bg-[#f8fafc] border border-line">
                    <div className="text-[10px] text-mut">Avg Delay</div>

                    <div
                      className={`text-[13px] font-semibold mt-1 ${
                        selectedCustomer.delayColor || "text-ink"
                      }`}
                    >
                      {selectedCustomer.delay}
                    </div>
                  </div>

                  {/* PROBABILITY */}

                  <div className="p-3 rounded-lg bg-[#f8fafc] border border-line">
                    <div className="text-[10px] text-mut">P(collect)</div>

                    <div className="text-[13px] font-semibold text-ink mt-1">
                      {selectedCustomer.prob}
                    </div>
                  </div>
                </div>

                {/* EXPECTED DATE */}

                <div className="mt-2 p-3 rounded-lg bg-[#f8fafc] border border-line">
                  <div className="text-[10px] text-mut">
                    Expected Collection
                  </div>

                  <div className="text-[13px] font-semibold text-ink mt-1">
                    {selectedCustomer.expected}
                  </div>
                </div>
              </div>

              {/* ACTION IMPACT */}

              <div className="px-5 py-4">
                <div className="text-[13px] font-semibold text-ink">
                  Action Impact Preview
                </div>

                <div className="text-[11px] text-mut mt-0.5">
                  Estimated outcome compared with the current state.
                </div>

                {/* LOADING */}

                {impactLoading && (
                  <div className="space-y-3 mt-4">
                    {[1, 2, 3, 4].map((item) => (
                      <div
                        key={item}
                        className="border border-line rounded-xl p-4 animate-pulse"
                      >
                        <div className="h-4 bg-[#eef1f5] rounded w-32" />

                        <div className="grid grid-cols-2 gap-3 mt-4">
                          <div className="h-10 bg-[#eef1f5] rounded" />

                          <div className="h-10 bg-[#eef1f5] rounded" />
                        </div>

                        <div className="h-3 bg-[#eef1f5] rounded w-3/4 mt-4" />

                        <div className="h-8 bg-[#eef1f5] rounded mt-4" />
                      </div>
                    ))}
                  </div>
                )}

                {/* IMPACT CARDS */}

                {!impactLoading && impactData && (
                  <div className="space-y-3 mt-4">
                    {impactData.map((impact) => (
                      <div
                        key={impact.key}
                        className="border border-line rounded-xl p-4 bg-white"
                      >
                        {/* CARD HEADER */}

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div
                              className={`
                                w-7
                                h-7
                                rounded-md
                                flex
                                items-center
                                justify-center
                                text-[12px]
                                font-bold
                                ${
                                  impact.color === "red"
                                    ? "bg-[#fee2e2] text-[#b91c1c]"
                                    : impact.color === "blue"
                                      ? "bg-[#e0ecff] text-[#2563eb]"
                                      : impact.color === "amber"
                                        ? "bg-[#fef3c7] text-[#a16207]"
                                        : "bg-[#eef1f5] text-[#64748b]"
                                }
                              `}
                            >
                              {impact.icon}
                            </div>

                            <div>
                              <div className="text-[13px] font-semibold text-ink">
                                {impact.label}
                              </div>

                              <div className="text-[10px] text-mut">
                                {impact.risk}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* METRICS */}

                        <div className="grid grid-cols-2 gap-2 mt-3">
                          {/* P COLLECT */}

                          <div className="p-2.5 rounded-md bg-[#f8fafc]">
                            <div className="text-[9px] uppercase tracking-wide text-mut">
                              P(collect)
                            </div>

                            <div className="flex items-center gap-1.5 mt-1">
                              <span className="text-[11px] text-mut line-through">
                                {impact.probabilityBefore}
                              </span>

                              <span className="text-[12px] font-semibold text-ink">
                                →
                              </span>

                              <span className="text-[12px] font-semibold text-green">
                                {impact.probabilityAfter}
                              </span>
                            </div>
                          </div>

                          {/* EXPECTED DATE */}

                          <div className="p-2.5 rounded-md bg-[#f8fafc]">
                            <div className="text-[9px] uppercase tracking-wide text-mut">
                              Expected Date
                            </div>

                            <div className="flex items-center gap-1.5 mt-1">
                              <span className="text-[11px] text-mut line-through">
                                {impact.dateBefore}
                              </span>

                              <span className="text-[12px] font-semibold text-ink">
                                →
                              </span>

                              <span className="text-[12px] font-semibold text-blue">
                                {impact.dateAfter}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* CASH RECOVERED */}

                        <div className="mt-2 p-2.5 rounded-md bg-[#f8fafc]">
                          <div className="text-[9px] uppercase tracking-wide text-mut">
                            Projected Cash Recovered
                          </div>

                          <div className="text-[13px] font-semibold text-ink mt-1">
                            {impact.cashRecovered}
                          </div>
                        </div>

                        {/* TAKEAWAY */}

                        <div className="text-[11px] text-mut mt-3 leading-[1.4]">
                          {impact.takeaway}
                        </div>

                        {/* TAKE ACTION */}

                        <button
                          type="button"
                          onClick={() => handleDrawerAction(impact)}
                          className="
                            w-full
                            mt-3
                            px-3
                            py-2
                            rounded-md
                            border
                            border-line
                            bg-ink
                            text-[11px]
                            font-semibold
                            text-white
                            hover:bg-[#f7f9fc]
                            transition
                          "
                        >
                          Take this action
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* NO IMPACT DATA */}

                {!impactLoading && !impactData && (
                  <div className="py-10 text-center text-[12px] text-mut">
                    Not enough data to estimate impact.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================
          CONFIRMATION MODAL
      ====================================================== */}

      {showConfirmModal && pendingAction && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-[420px] rounded-xl bg-white shadow-2xl border border-line">
            {/* HEADER */}

            <div className="px-5 py-4 border-b border-line">
              <h3 className="text-[16px] font-semibold text-ink">
                Confirm Action
              </h3>

              <p className="text-[12px] text-mut mt-1">
                Confirm this collection action before applying it.
              </p>
            </div>

            {/* BODY */}

            <div className="px-5 py-5">
              <div className="rounded-lg bg-[#f7f9fc] border border-line p-4 space-y-3">
                {/* CUSTOMER */}

                <div className="flex justify-between gap-4">
                  <span className="text-[12px] text-mut">Customer</span>

                  <span className="text-[12px] font-semibold text-ink">
                    {pendingAction.customerName}
                  </span>
                </div>

                {/* CURRENT ACTION */}

                <div className="flex justify-between gap-4">
                  <span className="text-[12px] text-mut">Current Action</span>

                  <span className="text-[12px] font-medium text-ink">
                    {pendingAction.previousValue}
                  </span>
                </div>

                {/* NEW ACTION */}

                <div className="flex justify-between gap-4">
                  <span className="text-[12px] text-mut">Selected Action</span>

                  <span className="text-[12px] font-semibold text-blue">
                    {pendingAction.value}
                  </span>
                </div>

                {/* OUTSTANDING */}

                {pendingAction.customer && (
                  <div className="flex justify-between gap-4">
                    <span className="text-[12px] text-mut">Outstanding</span>

                    <span className="text-[12px] font-semibold text-ink">
                      {pendingAction.customer.due}
                    </span>
                  </div>
                )}
              </div>

              {/* ESTIMATED IMPACT */}

              {pendingAction.impact && (
                <div className="rounded-lg bg-[#f0f7ff] border border-[#d5e6fb] p-4 mt-3 space-y-3">
                  <div className="text-[12px] font-semibold text-ink">
                    Estimated Impact
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {/* P COLLECT */}

                    <div className="p-2.5 rounded-md bg-white border border-line">
                      <div className="text-[9px] uppercase tracking-wide text-mut">
                        P(collect)
                      </div>

                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="text-[11px] text-mut line-through">
                          {pendingAction.impact.probabilityBefore}
                        </span>

                        <span className="text-[12px] font-semibold text-ink">
                          →
                        </span>

                        <span className="text-[12px] font-semibold text-green">
                          {pendingAction.impact.probabilityAfter}
                        </span>
                      </div>
                    </div>

                    {/* EXPECTED DATE */}

                    <div className="p-2.5 rounded-md bg-white border border-line">
                      <div className="text-[9px] uppercase tracking-wide text-mut">
                        Expected Date
                      </div>

                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="text-[11px] text-mut line-through">
                          {pendingAction.impact.dateBefore}
                        </span>

                        <span className="text-[12px] font-semibold text-ink">
                          →
                        </span>

                        <span className="text-[12px] font-semibold text-blue">
                          {pendingAction.impact.dateAfter}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* CASH RECOVERED */}

                  <div className="p-2.5 rounded-md bg-white border border-line">
                    <div className="text-[9px] uppercase tracking-wide text-mut">
                      Projected Cash Recovered
                    </div>

                    <div className="text-[13px] font-semibold text-ink mt-1">
                      {pendingAction.impact.cashRecovered}
                    </div>
                  </div>

                  {/* TAKEAWAY */}

                  <div className="text-[11px] text-mut leading-[1.4]">
                    {pendingAction.impact.takeaway}
                  </div>

                  {/* IMPACT SUMMARY PARAGRAPH */}

                  <p className="text-[12px] text-mut leading-relaxed mt-2">
                    Choosing{" "}
                    <span className="font-semibold text-ink">
                      {pendingAction.value}
                    </span>{" "}
                    is expected to raise the collection probability to{" "}
                    <span className="font-semibold text-green">
                      {pendingAction.impact.probabilityAfter}
                    </span>
                    , with payment now expected by{" "}
                    <span className="font-semibold text-blue">
                      {pendingAction.impact.dateAfter}
                    </span>
                    , recovering{" "}
                    <span className="font-semibold text-green">
                      {pendingAction.impact.cashRecovered}
                    </span>
                    . Trade-off:{" "}
                    <span className="font-medium text-ink">
                      {pendingAction.impact.risk.toLowerCase()}
                    </span>
                    .
                  </p>
                </div>
              )}

              <p className="text-[12px] text-mut mt-4">
                Are you sure you want to apply this action?
              </p>
            </div>

            {/* FOOTER */}

            <div className="px-5 py-4 border-t border-line flex justify-end gap-2">
              <Button onClick={cancelAction}>Cancel</Button>

              <Button variant="primary" onClick={confirmAction}>
                Confirm
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================
          SUCCESS TOAST
      ====================================================== */}

      {toast && (
        <div className="fixed top-5 right-5 z-[200]">
          <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-white border border-[#d7e0ea] shadow-lg">
            {/* ICON */}

            <div className="w-6 h-6 rounded-full bg-green/10 flex items-center justify-center">
              <span className="text-green text-[13px]">✓</span>
            </div>

            {/* MESSAGE */}

            <div>
              <div className="text-[12px] font-semibold text-ink">
                Action Updated
              </div>

              <div className="text-[11px] text-mut mt-0.5">{toast.message}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
