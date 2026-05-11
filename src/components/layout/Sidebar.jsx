import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  FileText, 
  Wand2, 
  LogOut, 
  Settings,
  Sparkles,
  Menu,
  X
} from 'lucide-react';
import useAuthStore from '../../store/authStore';

export default function Sidebar({ isOpen, setIsOpen }) {
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Manual Quiz', path: '/quiz/create', icon: FileText },
    { name: 'AI Generator', path: '/quiz/ai-gen', icon: Wand2 },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 md:hidden" 
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: isOpen ? 0 : -280 }}
        transition={{ duration: 0.3 }}
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-surface/80 backdrop-blur-xl border-r border-border flex flex-col md:translate-x-0 md:static md:block`}
      >
        <div className="h-16 flex items-center px-6 border-b border-border justify-between">
          <div className="flex items-center gap-2 text-xl font-bold tracking-tighter">
            <Sparkles className="text-primary" size={20} />
            <span>Quiz<span className="text-primary">AI</span></span>
          </div>
          <button className="md:hidden text-foreground/70" onClick={() => setIsOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          <p className="px-2 text-xs font-semibold text-foreground/40 uppercase tracking-wider mb-4">
            Menu
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-foreground/70 hover:bg-surface-hover hover:text-foreground'
                  }`
                }
                onClick={() => setIsOpen(false)}
              >
                <Icon size={18} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-sm font-medium text-red-500/80 hover:bg-red-500/10 hover:text-red-500 transition-colors"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </motion.aside>
    </>
  );
}
