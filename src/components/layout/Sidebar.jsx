import { NavLink, useLocation } from "react-router-dom";
import { X, ChevronDown } from "lucide-react";
import { MODULES } from "../../constants/navigation";
import { useNavPulse } from "../../hooks/useNavPulse";
import { useState } from "react";

function NavItem({ item, active, onClose }) {
  const pulsing = useNavPulse(item.key);
  const Icon = item.icon;
  return (
    <NavLink
      to={item.path}
      onClick={onClose}
      style={
        pulsing
          ? { background: "#2a6aa6", transition: "background 0.1s" }
          : { transition: "background .7s" }
      }
      className={`flex items-center gap-2.5 px-3 py-2.5 rounded-[7px] cursor-pointer text-[13.5px] font-medium mb-px transition-colors duration-[120ms] ${
        active && !pulsing
          ? "bg-navy3 text-white"
          : !pulsing
            ? "text-[#aeb9c9] hover:bg-navy2 hover:text-[#e6ecf4]"
            : "text-white"
      }`}
    >
      <Icon
        size={16}
        className={`flex-none ${active ? "text-[#6db0ec]" : "text-[#7688a0]"}`}
      />
      {item.label}
      {item.badge != null && (
        <span className="ml-auto text-[10px] text-[#8fb8e6] bg-navy3 px-1.5 py-px rounded-[10px] mono">
          {item.badge}
        </span>
      )}
    </NavLink>
  );
}

function ExpandableNavItem({ item, active, expanded, onToggle, onClose }) {
  const pulsing = useNavPulse(item.key);
  const Icon = item.icon;

  return (
    <button
      onClick={onToggle}
      style={
        pulsing
          ? { background: "#2a6aa6", transition: "background 0.1s" }
          : { transition: "background .7s" }
      }
      className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-[7px] cursor-pointer text-[13.5px] font-medium mb-px transition-colors duration-[120ms] ${
        active && !pulsing
          ? "bg-navy3 text-white"
          : !pulsing
            ? "text-[#aeb9c9] hover:bg-navy2 hover:text-[#e6ecf4]"
            : "text-white"
      }`}
    >
      <Icon
        size={16}
        className={`flex-none ${active ? "text-[#6db0ec]" : "text-[#7688a0]"}`}
      />
      <span className="flex-1">{item.label}</span>
      {item.badge != null && (
        <span className="text-[10px] text-[#8fb8e6] bg-navy3 px-1.5 py-px rounded-[10px] mono mr-1">
          {item.badge}
        </span>
      )}
      <ChevronDown
        size={16}
        className={`flex-none transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
      />
    </button>
  );
}

function ModuleItem({ module, active, onClose }) {
  // Nested one level under "Cashflow Statement", so the icon reads slightly
  // smaller (14px vs 16px) than a top-level NavItem — keeps the hierarchy
  // visible without the module list competing with the main nav for
  // attention. Falls back to the old bullet if a module has no icon set.
  const Icon = module.icon;
  return (
    <NavLink
      to={module.path}
      onClick={onClose}
      className={`flex items-center gap-2.5 px-3 py-2 rounded-[7px] cursor-pointer text-[12.5px] font-medium mb-px transition-colors duration-[120ms] ${
        active
          ? "bg-navy3 text-white"
          : "text-[#aeb9c9] hover:bg-navy2 hover:text-[#e6ecf4]"
      }`}
    >
      {Icon ? (
        <Icon
          size={14}
          className={`flex-none ${active ? "text-[#6db0ec]" : "text-[#7688a0]"}`}
        />
      ) : (
        <span className="w-1 h-1 rounded-full bg-current flex-none" />
      )}
      {module.label}
    </NavLink>
  );
}

export default function Sidebar({ open, onClose }) {
  const { pathname } = useLocation();
  const isHomeActive = pathname === "/";
  const [expandedHome, setExpandedHome] = useState(true);

  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        />
      )}
      <aside
        className={`w-[236px] flex-none bg-navy text-[#c8d2e0] flex flex-col fixed lg:sticky top-0 h-screen z-50 transition-transform duration-200 ${
          open ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="px-[22px] pt-5 pb-4 border-b border-navline flex items-center gap-2.5">
          <div className="w-[30px] h-[30px] rounded-[7px] bg-linear-to-br from-[#3a7fc4] to-[#2a5f96] flex items-center justify-center text-white font-bold text-[15px] shadow-[0_2px_8px_rgba(42,106,166,.4)]">
            F
          </div>
          <div className="flex-1">
            <div className="font-semibold text-[15.5px] text-white tracking-[.2px]">
              FinanceOS
            </div>
            <div className="text-[10.5px] text-[#7b8aa0] tracking-[.3px] mt-px">
              Decision Workbench
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden text-[#7b8aa0]">
            <X size={20} />
          </button>
        </div>

        <nav className="px-3 py-4 overflow-y-auto flex-1 scrollbar-hidden">
          {/* {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              <div className="text-[#61728c] text-[10px] tracking-[.9px] uppercase px-3.5 pt-4 pb-1.5">
                {group.label}
              </div>
              {group.items.map((item) => {
                const active =
                  item.key === "home"
                    ? isHomeActive
                    : pathname.startsWith(item.path);
                return (
                  <div key={item.key}>
                    {item.key === "home" ? (
                      <>
                        <ExpandableNavItem
                          item={item}
                          active={active}
                          expanded={expandedHome}
                          onToggle={() => setExpandedHome(!expandedHome)}
                          onClose={onClose}
                        />
                        {expandedHome && (
                          <div className="mt-1 mb-2 space-y-0.5">
                            {MODULES.filter((m) => m.key !== "home").map(
                              (module) => {
                                const moduleActive = pathname.startsWith(
                                  module.path,
                                );
                                return (
                                  <ModuleItem
                                    key={module.key}
                                    module={module}
                                    active={moduleActive}
                                    onClose={onClose}
                                  />
                                );
                              },
                            )}
                          </div>
                        )}
                      </>
                    ) : (
                      <NavItem item={item} active={active} onClose={onClose} />
                    )}
                  </div>
                );
              })}
            </div>
          ))} */}

          <div className="mt-1 mb-2 space-y-0.5">
            {MODULES.map((module) => {
              const moduleActive =
                module.path === "/"
                  ? pathname === "/"
                  : pathname.startsWith(module.path);
              return (
                <ModuleItem
                  key={module.key}
                  module={module}
                  active={moduleActive}
                  onClose={onClose}
                />
              );
            })}
          </div>
        </nav>

        {/* <div className="px-5 py-3.5 border-t border-navline text-[11px] text-[#6b7c94] flex items-center gap-2.5">
          <span className="w-[7px] h-[7px] rounded-full bg-[#3ec37a] shadow-[0_0_0_3px_rgba(62,195,122,.18)]" />
          Live &middot; Synced 2 min ago
        </div> */}
      </aside>
    </>
  );
}
