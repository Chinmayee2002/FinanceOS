import { useState } from 'react';
import RangeSlider from '../ui/RangeSlider.jsx';

export default function Lever({ label, min, max, step = 1, initial, labels, format, onChange }) {
  const [value, setValue] = useState(initial);
  const display = labels ? labels[value] : format ? format(value) : value;

  const handleChange = (e) => {
    const v = Number(e.target.value);
    setValue(v);
    onChange?.(v);
  };

  return (
    <div>
      <div className="flex justify-between text-[12.5px] mb-1.5">
        <span>{label}</span>
        <span className="mono font-semibold text-blue">{display}</span>
      </div>
      <RangeSlider min={min} max={max} step={step} value={value} onChange={handleChange} trackColor="#dbe2ec" thumbColor="#122036" />
    </div>
  );
}
