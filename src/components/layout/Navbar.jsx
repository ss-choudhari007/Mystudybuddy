import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { BrainCircuit, LogOut, LayoutDashboard, Calendar, BarChart2 } from 'lucide-react';
import { cn } from '../../utils/cn';

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  if (!currentUser) return null;

  return (
    <nav className="fixed top-0 left-0 h-screen w-64 bg-surface border-r border-slate-700/50 p-4 flex flex-col z-10">
      <div className="flex items-center gap-3 px-2 mb-10 mt-4">
        <div className="p-2 bg-primary/20 rounded-lg">
          <BrainCircuit className="w-6 h-6 text-primary" />
        </div>
        <span className="text-xl font-bold tracking-tight text-text">StudyBuddy</span>
      </div>

      <div className="flex-1 flex flex-col gap-2">
        <NavLink to="/" icon={<LayoutDashboard size={20} />} label="Dashboard" />
        <NavLink to="/planner" icon={<Calendar size={20} />} label="Planner" />
        <NavLink to="/stats" icon={<BarChart2 size={20} />} label="Stats" />
      </div>

      <div className="mt-auto pt-4 border-t border-slate-700/50">
        <div className="px-3 py-3 mb-2 rounded-lg bg-slate-800/50 flex flex-col">
          <span className="text-xs text-text-muted uppercase tracking-wider mb-1">Logged in as</span>
          <span className="text-sm font-medium text-text truncate">{currentUser.email}</span>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-muted hover:text-danger hover:bg-danger/10 transition-colors"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </nav>
  );
}

function NavLink({ to, icon, label }) {
  // Simple active check for nav links (in a real app, use useLocation)
  const isActive = window.location.pathname === to;
  
  return (
    <Link
      to={to}
      className={cn(
        "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 font-medium",
        isActive 
          ? "bg-primary text-white shadow-lg shadow-primary/20" 
          : "text-text-muted hover:bg-slate-800 hover:text-text"
      )}
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
}
