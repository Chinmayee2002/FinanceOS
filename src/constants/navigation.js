import {
  Home,
  CheckSquare,
  LayoutGrid,
  RotateCw,
  Target,
  Settings,
  ArrowDownToLine,
  ArrowUpFromLine,
  Landmark,
  TrendingUp,
  Vault,
  Percent,
  Users,
} from "lucide-react";

// const NAV_ITEMS = {
//   home: {
//     group: "Overview",
//     label: "Cashflow Statement",
//     icon: Home,
//     path: "/",
//     enabled: true,
//   },
//   recs: {
//     group: "Overview",
//     label: "Cashflow Recommendations",
//     icon: CheckSquare,
//     path: "/recommendations",
//     badge: 5,
//     enabled: false,
//   },
//   workbench: {
//     group: "Decision Tools",
//     label: "Decision Workbench",
//     icon: LayoutGrid,
//     path: "/workbench",
//     enabled: false,
//   },
//   sim: {
//     group: "Decision Tools",
//     label: "Cash Flow Simulator",
//     icon: RotateCw,
//     path: "/simulator",
//     enabled: false,
//   },
//   opt: {
//     group: "Decision Tools",
//     label: "Cash Flow Optimizer",
//     icon: Target,
//     path: "/optimizer",
//     enabled: false,
//   },
//   admin: {
//     group: "System",
//     label: "Administration",
//     icon: Settings,
//     path: "/admin",
//     enabled: false,
//   },
// };

// const GROUP_ORDER = ["Overview", "Decision Tools", "System"];

// export const NAV_GROUPS = GROUP_ORDER.map((label) => ({
//   label,
//   items: Object.entries(NAV_ITEMS)
//     .filter(([, item]) => item.group === label && item.enabled)
//     .map(([key, item]) => ({ key, ...item })),
// })).filter((group) => group.items.length > 0);

export const MODULES = [
  { key: "home", label: "Overview", icon: Home, path: "/" },
  {
    key: "ar",
    label: "Accounts Receivable",
    icon: ArrowDownToLine,
    path: "/modules/ar",
  },
  {
    key: "ap",
    label: "Accounts Payable",
    icon: ArrowUpFromLine,
    path: "/modules/ap",
  },
  { key: "loans", label: "Loans", icon: Landmark, path: "/modules/loans" },
  {
    key: "inv",
    label: "Investments",
    icon: TrendingUp,
    path: "/modules/investments",
  },
  {
    key: "treasury",
    label: "Treasury",
    icon: Vault,
    path: "/modules/treasury",
  },
  { key: "tax", label: "Taxes", icon: Percent, path: "/modules/tax" },
  { key: "payroll", label: "Payroll", icon: Users, path: "/modules/payroll" },
];
