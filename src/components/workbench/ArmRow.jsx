export default function ArmRow({ arm, onToggle }) {
  return (
    <div
      onClick={onToggle}
      className={`flex items-start gap-2.5 px-2.5 py-2.5 border rounded-[9px] mb-2 cursor-pointer transition-all duration-[180ms] bg-white/[.015] ${
        arm.on ? 'border-[#2f7a52] bg-[rgba(31,138,91,.12)]' : 'border-[#1e3050] hover:border-[#33507b] hover:bg-[rgba(109,176,236,.06)]'
      }`}
    >
      <span
        className={`w-[34px] h-[19px] rounded-full flex-none relative mt-px transition-colors duration-200 ${arm.on ? 'bg-green' : 'bg-[#26385a]'}`}
      >
        <span
          className={`absolute w-[15px] h-[15px] rounded-full top-0.5 transition-all duration-200 ${
            arm.on ? 'left-[17px] bg-white' : 'left-0.5 bg-[#8296b3]'
          }`}
        />
      </span>
      <div className="flex-1 min-w-0">
        <div className="text-[12.5px] font-semibold text-[#eaf0f7] flex items-center gap-1.5">
          {arm.name}
          <span className="mono font-bold text-[#5fd79a] text-[12.5px] ml-auto whitespace-nowrap">+₹{arm.delta}</span>
        </div>
        <div className="text-[10.5px] text-[#8296b3] mt-1">
          {arm.verb} <span className="text-[#8fc0f0]">{arm.target}</span>
          {arm.owner && ` · owner ${arm.owner}`}
          {arm.days && ` · ${arm.days}`}
        </div>
      </div>
    </div>
  );
}
