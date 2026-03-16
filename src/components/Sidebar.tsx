import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Overview', icon: '⊞' },
  { to: '/transactions', label: 'Transactions', icon: '↕' },
  { to: '/budget', label: 'Budget', icon: '◎' },
];

export default function Sidebar() {
  return (
    <aside className="w-56 min-h-screen bg-gray-900 border-r border-gray-700 flex flex-col">
      <div className="p-6 border-b border-gray-700">
        <h1 className="text-white font-bold text-lg tracking-tight">💰 FinanceIQ</h1>
        <p className="text-gray-400 text-xs mt-1">Personal Dashboard</p>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-indigo-600 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
              }`
            }
          >
            <span className="text-base">{icon}</span>
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-sm font-bold">
            U
          </div>
          <div>
            <p className="text-white text-sm font-medium">User</p>
            <p className="text-gray-400 text-xs">user@email.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
