import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Receipt, PieChart, LogOut } from 'lucide-react';
import clsx from 'clsx';
import { useAuth } from '../../contexts/AuthContext';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/transactions', label: 'Transações', icon: Receipt },
  { path: '/reports', label: 'Relatórios', icon: PieChart },
];

export function Sidebar() {
  const location = useLocation();
  const { logout } = useAuth();

  return (
    <aside className="w-64 h-screen fixed left-0 top-0 p-4 flex flex-col bg-white border-r border-gray-200 z-50">
      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="w-10 h-10 bg-[#14121E]/10 rounded-xl flex items-center justify-center">
            <span className="text-[#14121E] font-bold text-2xl">$</span>
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight leading-none">FinancePlus</h1>
          <span className="inline-block mt-1 px-1.5 py-0.5 bg-gray-100 text-gray-500 text-[10px] font-bold rounded border border-gray-200 tracking-wider">BETA</span>
        </div>
      </div>
      
      <nav className="flex-1">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={clsx(
                    'flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 group',
                    isActive
                      ? 'bg-[#14121E] text-white shadow-lg shadow-gray-900/10 font-medium'
                      : 'text-gray-500 hover:bg-gray-50 hover:text-[#14121E]'
                  )}
                >
                  <Icon size={20} className={clsx(isActive ? 'text-white' : 'text-gray-400 group-hover:text-[#14121E] transition-colors')} />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="pt-6 border-t border-gray-100">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-gray-500 hover:bg-red-50 hover:text-red-600 transition-all cursor-pointer group"
        >
          <LogOut size={20} className="text-gray-400 group-hover:text-red-600 transition-colors" />
          <span>Sair</span>
        </button>
      </div>
    </aside>
  );
}
