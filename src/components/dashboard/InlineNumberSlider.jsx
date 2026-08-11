import RangeSlider from '../ui/RangeSlider.jsx';

export default function InlineNumberSlider({ value, onChange, min, max, prefix = '₹', suffix = ' Cr', negative = false }) {
  return (
    <span className={`inline-flex items-center gap-2.5 border rounded-[9px] px-[13px] py-2 ${negative ? 'bg-[#fbeeeb] border-[#eed7d3]' : 'bg-[#f2f5f8] border-line'}`}>
      <span className="mono font-bold text-[15px] text-ink whitespace-nowrap min-w-[52px]">
        {prefix}
        {value}
        {suffix}
      </span>
      <RangeSlider
        className="w-[120px]"
        trackColor="#d5deea"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </span>
  );
}
