import { NavLink } from 'react-router-dom';
import { MODULES } from '../../constants/navigation';

export default function ModuleStrip() {
  return (
    <div className="flex gap-1 bg-[#e6eaf0] p-[5px] rounded-[11px] mb-[22px] overflow-x-auto">
      {MODULES.map((m) => (
        <NavLink
          key={m.key}
          to={m.path}
          end
          className={({ isActive }) =>
            `px-[15px] py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer whitespace-nowrap transition-all duration-[120ms] ${
              isActive ? 'bg-white text-ink shadow-[0_1px_3px_rgba(0,0,0,.08)]' : 'text-mut hover:text-ink2'
            }`
          }
        >
          {m.label}
        </NavLink>
      ))}
    </div>
  );
}
