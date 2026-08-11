import { useState } from "react";
import { useAppState } from "../../hooks/useAppState.jsx";
import { OUTCOME_FORMULAS } from "../../constants/outcomeFormulas.jsx";
import InlineNumberSlider from "./InlineNumberSlider.jsx";
import Button from "../ui/Button.jsx";
import Badge from "../ui/Badge.jsx";

const STATUS_MAP = {
  Approve: { text: "Approved", tone: "green" },
  "Take action": { text: "Actioned", tone: "blue" },
  "Proceed anyway": { text: "Proceeding", tone: "red" },
};

const TONE_CLASS = {
  pos: "text-ink2 [&>b]:text-green",
  neg: "text-ink2 [&>b]:text-red",
  "": "text-ink2 [&>b]:text-ink",
};

export default function ActionRow({
  id,
  title,
  subtitle,
  ctrlLabel,
  min,
  max,
  initial,
  buttonLabel,
  buttonVariant,
  noRec = false,
}) {
  const { openDrawer } = useAppState();
  const [value, setValue] = useState(initial);
  const [status, setStatus] = useState(null);

  // Use formula if available, otherwise provide a default
  const formulaFn =
    OUTCOME_FORMULAS[id] ||
    ((v) => ({
      tone: noRec ? "neg" : "pos",
      node: (
        <>
          Impact: <b>₹{Math.round(v)} Cr</b>
        </>
      ),
    }));
  const outcome = formulaFn(value);

  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-[1.45fr_1fr] rounded-[11px] border overflow-hidden mb-2.5 ${noRec ? "bg-[#fdf7f6] border-[#eed7d3]" : "bg-card border-line"}`}
    >
      <div className="px-[18px] py-[15px] md:border-r border-line2">
        <div className="text-[14.5px] font-semibold mb-1 tracking-[-.1px]">
          <span
            onClick={() => openDrawer(id)}
            className="border-b border-dashed border-[#9db4cf] cursor-pointer text-ink hover:text-blue hover:border-blue after:content-['↗'] after:text-[11px] after:text-mut2 after:ml-1 after:align-super"
          >
            {title}
          </span>
        </div>
        <div className="text-[12px] text-mut mb-[13px] leading-[1.5]">
          {subtitle}
        </div>
        <div className="text-[10px] uppercase tracking-[.5px] text-mut font-bold mb-2">
          {ctrlLabel}
        </div>
        <InlineNumberSlider
          value={value}
          onChange={setValue}
          min={min}
          max={max}
          negative={noRec}
        />
      </div>
      <div
        className={`px-[18px] py-[15px] flex flex-col justify-center gap-2.5 ${noRec ? "bg-[#fbf1ef]" : "bg-[#fafbfc]"}`}
      >
        <div
          className={`text-[12.5px] leading-[1.55] ${TONE_CLASS[outcome.tone]}`}
        >
          {outcome.node}
        </div>
        <div className="flex items-center gap-2.5">
          <Button
            variant={buttonVariant}
            onClick={() => setStatus(STATUS_MAP[buttonLabel])}
            style={status ? { opacity: 1 } : undefined}
          >
            {buttonLabel}
          </Button>
          {status && (
            <Badge tone={status.tone} className="mt-1.5">
              {status.text}
            </Badge>
          )}
        </div>
      </div>
    </div>
  );
}
