import { useNavigate } from "react-router-dom";
import { Menu } from "lucide-react";
import { useAppState } from "../../hooks/useAppState.jsx";
import { useFlashPulse } from "../../hooks/useFlashPulse";

const RISK_CHIP = {
  med: "bg-[rgba(183,128,26,.25)] text-[#f2c266]",
  low: "bg-[rgba(31,138,91,.25)] text-[#5fd79a]",
  high: "bg-[rgba(187,57,47,.25)] text-[#f39189]",
};

const TERM_HELP = {
  cash: "Expected cash balance at a future date.",
  buffer: "Cash kept aside for unexpected needs.",
  runway: "How long your cash can keep the business running.",
  interest: "Cost of borrowing money through loans or debt.",
  fcf: "Cash left after operating and investment expenses.",
  risk: "Overall financial health and risk level.",
};

function RibbonItem({
  label,
  value,
  delta,
  deltaDir,
  metricKey,
  clickable,
  onClick,
  tooltip,
  className = "",
}) {
  const pulsing = useFlashPulse(metricKey);

  return (
    <div
      onClick={clickable ? onClick : undefined}
      className={`group px-[18px] pt-[11px] pb-2.5 border-r border-white/[.06] min-w-[112px] relative transition-colors duration-150 ${clickable ? "cursor-pointer hover:bg-white/5" : "cursor-default"
        } ${pulsing ? "animate-rbflash" : ""} ${className}`}
    >
      <div className="text-[10px] uppercase tracking-[0.04em] text-[#8fa1b8] whitespace-nowrap">
        {label}
      </div>

      {value != null && (
        <div className="text-[15px] font-semibold text-[#edf3fb] mt-0.5 whitespace-nowrap">
          {value}
        </div>
      )}

      {delta && (
        <div
          className={`text-[10px] mt-0.5 mono whitespace-nowrap ${deltaDir === "up"
              ? "text-[#4fd08a]"
              : deltaDir === "dn"
                ? "text-[#f0857a]"
                : "text-[#9fb0c6]"
            }`}
        >
          {delta}
        </div>
      )}

      {/* Custom Tooltip */}
      <div className="absolute left-0 top-full mt-1 w-[200px] p-3 bg-[#132238] border border-white/10 rounded-md shadow-xl z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none">
        {tooltip && (
          <div className="text-[10px] uppercase tracking-[0.04em] text-[#8fa1b8] mb-1.5 pb-1.5 border-b border-white/10 font-semibold">
            {tooltip}
          </div>
        )}
        <div className="text-[11px] text-[#edf3fb] leading-relaxed whitespace-normal">
          {TERM_HELP[metricKey]}
        </div>
      </div>
    </div>
  );
}

export default function Ribbon({ onMenuClick }) {
  const navigate = useNavigate();
  const { metrics, flashNav } = useAppState();

  const goto = (moduleKey, path) => {
    navigate(path);
    flashNav(moduleKey === "recs" ? "recs" : "home");
  };

  return (
    <div className="sticky top-0 z-30 bg-gradient-to-b from-[#0e1a2c] to-navy border-b border-navline px-5 flex items-stretch flex-wrap">
      <RibbonItem
        label="Projected Cash"
        value={metrics.cash || "₹482 Cr"}
        delta={metrics.cashd || "▲ ₹18 Cr"}
        deltaDir="up"
        metricKey="cash"
        tooltip="By Nov 2026"
      // clickable
      // onClick={() => goto("treasury", "/modules/treasury")}
      />

      <RibbonItem
        label="Liquidity Buffer"
        value={metrics.buffer || "31%"}
        delta={metrics.bufferd || "▲ 4%"}
        deltaDir="up"
        metricKey="buffer"
        tooltip="Next 12 Weeks"
      // clickable
      // onClick={() => goto("treasury", "/modules/treasury")}
      />

      <RibbonItem
        label="Cash Runway"
        value={metrics.runway || "8.4 Mo"}
        delta={metrics.runwayd || "▲ 0.7 Mo"}
        deltaDir="up"
        metricKey="runway"
        tooltip="Through Apr 2027"
      // clickable
      // onClick={() => goto("treasury", "/modules/treasury")}
      />

      <RibbonItem
        label="Interest Cost"
        value={metrics.interest || "₹31 Cr"}
        delta={metrics.interestd || "▼ ₹4 Cr"}
        deltaDir="dn"
        metricKey="interest"
        tooltip="FY 2026–27"
      // clickable
      // onClick={() => goto("loans", "/modules/loans")}
      />

      <RibbonItem
        label="Free Cash Flow"
        value={metrics.fcf || "₹186 Cr"}
        delta={metrics.fcfd || "▲ ₹24 Cr"}
        deltaDir="up"
        metricKey="fcf"
        tooltip="Next 12 Weeks"
      />

      <div
        className="group px-[18px] pt-[11px] pb-2.5 min-w-[112px] relative"
      >
        <div className="text-[10px] uppercase tracking-[0.04em] text-[#8fa1b8] whitespace-nowrap">
          Enterprise Risk
        </div>

        <span
          className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full inline-block mt-1 ${RISK_CHIP[metrics.riskClass] || RISK_CHIP.med
            }`}
        >
          {metrics.risk || "Medium"}
        </span>

        <div className="text-[10px] mt-0.5 mono text-[#9fb0c6] whitespace-nowrap">
          → Stable
        </div>

        {/* Custom Tooltip */}
        <div className="absolute left-0 top-full mt-1 w-[200px] p-3 bg-[#132238] border border-white/10 rounded-md shadow-xl z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none">
          <div className="text-[10px] uppercase tracking-[0.04em] text-[#8fa1b8] mb-1.5 pb-1.5 border-b border-white/10 font-semibold">
            Timeline: Q3 2026
          </div>
          <div className="text-[11px] text-[#edf3fb] leading-relaxed whitespace-normal">
            {TERM_HELP.risk}
          </div>
        </div>
      </div>

      {/*
      Active Scenario

      {metrics.scenario}

      <div
        onClick={() => goto("recs", "/recommendations")}
        className="px-[18px] pt-[11px] pb-2.5 text-center cursor-pointer border-none"
      >
        Pending
        {metrics.pending}
      </div>
      */}
    </div>
  );
}