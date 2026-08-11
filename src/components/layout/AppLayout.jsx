import { Outlet, useLocation } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import Sidebar from './Sidebar.jsx';
import Ribbon from './Ribbon.jsx';
import Drawer from './Drawer.jsx';
import { useToggle } from '../../hooks/useToggle';

export default function AppLayout() {
  const [sidebarOpen, sidebarActions] = useToggle(false);
  const { pathname } = useLocation();
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    sidebarActions.close();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <div className="flex min-h-screen bg-bg">
      <Sidebar open={sidebarOpen} onClose={sidebarActions.close} />
      <div className="flex-1 min-w-0 flex flex-col">
        <Ribbon onMenuClick={sidebarActions.toggle} />
        <div ref={scrollRef} className="flex-1 overflow-y-auto">
          <Outlet />
        </div>
      </div>
      <Drawer />
    </div>
  );
}
