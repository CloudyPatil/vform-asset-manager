import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  HiHome, HiCube, HiUsers, HiClipboardList,
  HiCog, HiTag, HiInbox, HiChartBar
} from 'react-icons/hi';
import { FaCircle } from 'react-icons/fa';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: HiHome, roles: ['admin', 'manager', 'staff'] },
  { path: '/assets', label: 'Assets', icon: HiCube, roles: ['admin', 'manager', 'staff'] },
  { path: '/assignments', label: 'Assignments', icon: HiClipboardList, roles: ['admin', 'manager', 'staff'] },
  { path: '/categories', label: 'Categories', icon: HiTag, roles: ['admin', 'manager'] },
  { path: '/maintenance', label: 'Maintenance', icon: HiCog, roles: ['admin', 'manager', 'staff'] },
  { path: '/requests', label: 'Requests', icon: HiInbox, roles: ['admin', 'manager', 'staff'] },
  { path: '/users', label: 'Staff', icon: HiUsers, roles: ['admin', 'manager'] },
  { path: '/reports', label: 'Reports', icon: HiChartBar, roles: ['admin', 'manager'] },
];

export default function Sidebar({ isOpen }) {
  const { user } = useAuth();

  return (
    <div className={`${isOpen ? 'w-72' : 'w-0 overflow-hidden'} transition-all duration-300 flex flex-col bg-white border-r border-gray-100 min-h-screen relative`}>
      
      {/* Logo */}
      <div className="px-6 py-6 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-dark shadow-lg shadow-primary/30 rounded-2xl flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7">
              <path d="M4 4L12 20L20 4" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="18" cy="6" r="2" fill="#E63946"/>
            </svg>
          </div>
          <div>
            <p className="font-black text-lg text-secondary tracking-tight">Vform AMS</p>
            <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Enterprise Portal</p>
          </div>
        </div>
      </div>

      {/* User Card */}
      <div className="mx-4 mt-5 mb-3 p-4 bg-gradient-to-br from-secondary via-secondary to-primary-dark rounded-2xl relative overflow-hidden">
        <div className="absolute -top-8 -right-8 w-32 h-32 bg-white/5 rounded-full"></div>
        <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-accent/20 rounded-full blur-2xl"></div>
        <div className="relative flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center text-white font-black text-lg border border-white/30">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-white truncate">{user?.name}</p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <FaCircle className="text-emerald-400 animate-pulse" size={6} />
              <span className="text-[10px] px-2 py-0.5 bg-white/20 text-white rounded-full capitalize font-bold tracking-wide">
                {user?.role}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        <p className="px-4 pb-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">Main Menu</p>
        <div className="space-y-1">
          {navItems
            .filter(item => item.roles.includes(user?.role))
            .map(({ path, label, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) =>
                  `group flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all
                  ${isActive
                    ? 'nav-active'
                    : 'text-gray-600 hover:bg-primary-light hover:text-primary'}`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className={`p-1.5 rounded-lg transition ${isActive ? 'bg-white/20' : 'group-hover:bg-white'}`}>
                      <Icon size={18} />
                    </div>
                    <span className="flex-1">{label}</span>
                    {isActive && <FaCircle className="text-white" size={5} />}
                  </>
                )}
              </NavLink>
            ))}
        </div>
      </nav>

      {/* Bottom Card */}
      <div className="p-4 border-t border-gray-100">
        <div className="bg-gradient-to-br from-primary-light to-white p-3 rounded-xl border border-primary/10">
          <div className="flex items-center gap-2 mb-1">
            <FaCircle className="text-emerald-500 animate-pulse" size={7} />
            <p className="text-xs font-bold text-secondary">System Online</p>
          </div>
          <p className="text-[10px] text-gray-500">All services operational</p>
        </div>
        <p className="text-[10px] text-gray-400 text-center mt-3 font-medium">© 2024 Vform Tecnopacks</p>
      </div>
    </div>
  );
}