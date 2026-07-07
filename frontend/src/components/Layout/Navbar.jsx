import { HiMenu, HiBell, HiLogout, HiMail, HiPhone, HiLocationMarker, HiSearch } from 'react-icons/hi';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { FaCircle } from 'react-icons/fa';

export default function Navbar({ onToggleSidebar }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex flex-col z-10">
      
      {/* Top Info Bar */}
      <div className="bg-gradient-to-r from-secondary via-secondary to-primary-dark text-white px-6 py-2 flex items-center justify-between text-xs">
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2">
            <HiMail size={13} className="text-blue-300" />
            <span className="font-medium">admin@vform.in</span>
          </div>
          <div className="flex items-center gap-2 border-l border-white/10 pl-5">
            <HiPhone size={13} className="text-blue-300" />
            <span className="font-medium">+91-8657533268</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <HiLocationMarker size={13} className="text-blue-300" />
          <span className="font-medium">Turbhe, Navi Mumbai</span>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="bg-white/80 backdrop-blur-xl border-b border-gray-100 px-6 py-3 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={onToggleSidebar} 
            className="p-2 text-gray-500 hover:text-primary hover:bg-primary-light rounded-xl transition">
            <HiMenu size={22} />
          </button>
          <div>
            <h1 className="text-base font-black text-secondary">Asset Management System</h1>
            <p className="text-[11px] text-gray-500 font-medium">Manage company assets & staff assignments</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          
          {/* Search */}
          <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-xl border border-gray-200 transition cursor-pointer w-64">
            <HiSearch className="text-gray-400" size={16} />
            <span className="text-xs text-gray-400 font-medium">Quick search...</span>
            <kbd className="ml-auto text-[10px] px-1.5 py-0.5 bg-white border border-gray-200 rounded font-mono text-gray-500">⌘K</kbd>
          </div>

          {/* Notifications */}
          <button className="relative p-2.5 text-gray-500 hover:text-primary hover:bg-primary-light rounded-xl transition border border-transparent hover:border-primary/20">
            <HiBell size={18} />
            <span className="absolute top-1 right-1 w-4 h-4 bg-gradient-to-br from-accent to-red-600 rounded-full text-white text-[9px] flex items-center justify-center font-black shadow-lg shadow-accent/50">
              3
            </span>
          </button>

          {/* User */}
          <div className="flex items-center gap-3 pl-3 border-l border-gray-200">
            <div className="text-right hidden md:block">
              <p className="text-sm font-bold text-secondary leading-tight">{user?.name}</p>
              <div className="flex items-center gap-1 justify-end">
                <FaCircle className="text-emerald-500" size={5} />
                <p className="text-[10px] text-gray-500 capitalize font-semibold">{user?.role}</p>
              </div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-dark shadow-lg shadow-primary/30 flex items-center justify-center text-white font-black">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="btn-shine flex items-center gap-1.5 px-4 py-2.5 text-sm text-white bg-gradient-to-r from-accent to-red-600 hover:shadow-xl hover:shadow-accent/40 rounded-xl transition font-bold shadow-lg shadow-accent/30"
          >
            <HiLogout size={16} />
            <span className="hidden md:block">Logout</span>
          </button>
        </div>
      </header>
    </div>
  );
}