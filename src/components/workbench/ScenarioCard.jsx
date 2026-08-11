export default function ScenarioCard({ scn, selected, onSelect }) {
  const metrics = [
    ['Cash', scn.cash],
    ['Buffer', scn.buffer],
    ['Interest', scn.interest],
    ['Return', scn.return],
    ['Risk', scn.risk],
    ['Goal', scn.goal],
  ];
  return (
    <div
      onClick={onSelect}
      className={`border rounded-[11px] p-4 bg-white cursor-pointer transition-all duration-150 hover:border-[#b9c6d6] hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(20,40,70,.08)] ${
        selected ? 'border-blue shadow-[0_0_0_2px_rgba(42,106,166,.18)]' : 'border-line'
      }`}
    >
      <div className="font-semibold text-[13.5px] mb-0.5">{scn.name}</div>
      <div className="text-[11px] text-mut mb-3">{scn.tag}</div>
      {metrics.map(([label, value]) => (
        <div key={label} className="flex justify-between text-[11.5px] py-1 border-b border-line2 text-mut last:border-b-0">
          <span>{label}</span>
          <b className="text-ink mono font-semibold">{value}</b>
        </div>
      ))}
      <div className="text-[11.5px] text-ink2 mt-2.5 leading-[1.45] italic">{scn.post}</div>
    </div>
  );
}
