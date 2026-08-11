import { useEffect } from 'react';
import { X } from 'lucide-react';
import { useAppState } from '../../hooks/useAppState.jsx';
import { ACTIONS, TONE_BADGE } from '../../constants/actions';
import Button from '../ui/Button.jsx';

function DrawerSection({ section }) {
  return (
    <div className="mb-5">
      <div className="text-[10.5px] uppercase tracking-[.6px] text-blue font-bold mb-2.5">{section.label}</div>
      {section.type === 'p' && <p className="text-[13px] text-ink2 leading-[1.55] m-0">{section.text}</p>}
      {section.type === 'ul' && (
        <ul className="m-0 pl-[17px] text-[12.5px] text-ink2 leading-[1.7]">
          {section.items.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ul>
      )}
      {section.type === 'table' && (
        <table className="w-full border-collapse text-[12.5px]">
          <tbody>
            {section.rows.map((row, i) => {
              const [label, before, cls, after] = row;
              return (
                <tr key={i}>
                  <td className="py-2 px-1.5 border-b border-line2 text-ink2">{label}</td>
                  <td className="py-2 px-1.5 border-b border-line2 text-ink2 mono">{before}</td>
                  <td
                    className={`py-2 px-1.5 border-b border-line2 mono ${
                      cls === 'g' ? 'text-green font-bold text-right' : cls === 'r' ? 'text-red font-bold text-right' : 'text-ink2'
                    }`}
                    colSpan={after ? 1 : 2}
                  >
                    {after}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default function Drawer() {
  const { drawerOpen, drawerActionId, closeDrawer, approveDrawerAction, approvedActions } = useAppState();
  const action = drawerActionId ? ACTIONS[drawerActionId] : null;
  const approved = drawerActionId ? approvedActions.has(drawerActionId) : false;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') closeDrawer();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [closeDrawer]);

  return (
    <>
      <div
        onClick={closeDrawer}
        className={`fixed inset-0 bg-[rgba(12,22,38,.42)] transition-opacity duration-250 z-[60] ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />
      <aside
        className={`fixed top-0 right-0 h-screen w-[470px] max-w-[92vw] bg-white shadow-[-8px_0_34px_rgba(12,22,38,.2)] z-[61] flex flex-col transition-transform duration-[280ms] ease-[cubic-bezier(.4,0,.2,1)] ${
          drawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {action && (
          <>
            <div className="px-[22px] py-5 border-b border-line">
              <div className="flex items-center gap-2.5 mb-2.5">
                <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full ${TONE_BADGE[action.tone]}`}>
                  {action.tier}
                </span>
                <button onClick={closeDrawer} className="ml-auto cursor-pointer text-[22px] text-mut leading-none bg-transparent border-none p-0">
                  <X size={20} />
                </button>
              </div>
              <div className="text-[17px] font-semibold tracking-[-.2px] leading-[1.3]">{action.title}</div>
            </div>
            <div className="px-[22px] py-5 overflow-y-auto flex-1 scrollbar-thin">
              {action.sections.map((s) => (
                <DrawerSection key={s.label} section={s} />
              ))}
            </div>
            <div className="px-[22px] py-[15px] border-t border-line flex gap-2.5">
              <Button variant={approved ? 'default' : 'ok'} className="flex-1" onClick={approveDrawerAction}>
                {approved ? '✓ Approved' : 'Approve'}
              </Button>
              <Button onClick={closeDrawer}>Close</Button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
