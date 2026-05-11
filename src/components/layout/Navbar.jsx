import { Menu, Bell, Search, User } from 'lucide-react';
import useAuthStore from '../../store/authStore';

export default function Navbar({ onMenuClick }) {
  const user = useAuthStore((state) => state.user);

  return (
    <header className="h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 bg-background/80 backdrop-blur-md border-b border-border sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="md:hidden text-foreground/70 hover:text-foreground"
        >
          <Menu size={24} />
        </button>
        
        {/* Search Bar (Optional) */}
        <div className="hidden sm:flex items-center gap-2 bg-surface px-3 py-1.5 rounded-full border border-border/50 focus-within:border-primary/50 transition-colors">
          <Search size={16} className="text-foreground/40" />
          <input 
            type="text" 
            placeholder="Search quizzes..." 
            className="bg-transparent text-sm focus:outline-none w-48 placeholder:text-foreground/40"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 text-foreground/70 hover:bg-surface-hover rounded-full transition-colors">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
        </button>
        
        <div className="flex items-center gap-3 pl-4 border-l border-border">
          <div className="flex flex-col items-end hidden sm:block">
            <p className="text-sm font-medium leading-none">{user?.name || 'User'}</p>
            <p className="text-xs text-foreground/50 mt-1">{user?.email || 'admin@quiz.ai'}</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-primary to-purple-400 flex items-center justify-center text-white font-bold shadow-lg">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
        </div>
      </div>
    </header>
  );
}
