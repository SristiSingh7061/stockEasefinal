import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  Warehouse,
  ArrowLeftRight,
  MessageSquare,
} from 'lucide-react';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/inventory', label: 'Inventory', icon: Package },
  { to: '/transfer', label: 'Stock Transfer', icon: ArrowLeftRight },
  { to: '/orders', label: 'WhatsApp Orders', icon: MessageSquare },
  { to: '/godowns', label: 'Godown Setup', icon: Warehouse },
];

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-slate-200 flex flex-col p-4">
      <h1 className="text-2xl font-bold text-emerald-400 mb-8 px-2">
        TyreFlow
      </h1>
      <nav className="flex flex-col gap-1">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                isActive
                  ? 'bg-emerald-500/10 text-emerald-400'
                  : 'hover:bg-slate-800 text-slate-300'
              }`
            }
          >
            <Icon size={18} />
            <span className="text-sm font-medium">{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;