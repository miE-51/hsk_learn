import React from 'react';
import { BookOpen, Trophy, User, Home, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export const Navbar = ({ onNavigate, currentPage }: NavbarProps) => {
  return (
    <>
      {/* Desktop Sidebar */}
      <nav className="fixed left-0 top-0 h-full w-24 lg:w-72 hidden md:flex flex-col py-10 bg-white border-r border-slate-100 z-50 transition-all duration-300">
        <div className="px-6 mb-14 flex items-center gap-4">
          <div className="w-12 h-12 bg-indigo-600 rounded-[1.25rem] flex items-center justify-center text-white shadow-lg shadow-indigo-200 shrink-0">
            <GraduationCap className="w-7 h-7" />
          </div>
          <span className="hidden lg:block text-2xl font-black tracking-tighter text-slate-900">
            HSK <span className="text-indigo-600">Master</span>
          </span>
        </div>
        
        <div className="flex-1 flex flex-col gap-4 px-4">
          <NavIcon 
            icon={<Home size={24} />} 
            label="Home" 
            active={currentPage === 'home'} 
            onClick={() => onNavigate('home')} 
          />
          <NavIcon 
            icon={<BookOpen size={24} />} 
            label="Glossary" 
            active={currentPage === 'learn' || currentPage === 'level'} 
            onClick={() => onNavigate('home')} 
          />
          <NavIcon 
            icon={<Trophy size={24} />} 
            label="Stats" 
            active={currentPage === 'stats'} 
            onClick={() => onNavigate('stats')} 
          />
        </div>

        <div className="mt-auto px-4">
          <NavIcon 
            icon={<User size={24} />} 
            label="Profile" 
            active={currentPage === 'profile'} 
            onClick={() => onNavigate('profile')} 
          />
        </div>
      </nav>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] md:hidden bg-white/90 backdrop-blur-xl border border-white shadow-2xl shadow-slate-200/50 rounded-[2.5rem] px-4 py-3 flex justify-around items-center z-50">
        <NavIcon 
          icon={<Home size={22} />} 
          active={currentPage === 'home'} 
          onClick={() => onNavigate('home')} 
          compact
        />
        <NavIcon 
          icon={<BookOpen size={22} />} 
          active={currentPage === 'learn'} 
          onClick={() => onNavigate('learn')} 
          compact
        />
        <NavIcon 
          icon={<Trophy size={22} />} 
          active={currentPage === 'stats'} 
          onClick={() => onNavigate('stats')} 
          compact
        />
        <NavIcon 
          icon={<User size={22} />} 
          active={currentPage === 'profile'} 
          onClick={() => onNavigate('profile')} 
          compact
        />
      </nav>
    </>
  );
};

const NavIcon = ({ icon, active, onClick, compact = false, label }: { 
  icon: React.ReactNode; 
  active?: boolean; 
  onClick: () => void;
  compact?: boolean;
  label?: string;
}) => (
  <button 
    onClick={onClick}
    className={`relative group p-4 rounded-2xl transition-all duration-300 flex items-center gap-4 w-full ${
      active 
        ? 'bg-indigo-50 text-indigo-600 font-bold shadow-sm' 
        : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
    }`}
  >
    <div className={`${active ? 'scale-110' : 'scale-100'} transition-transform duration-300 flex-shrink-0 md:mx-auto lg:mx-0`}>
      {icon}
    </div>
    {label && !compact && (
      <span className="hidden lg:block text-sm font-bold tracking-tight whitespace-nowrap overflow-hidden">
        {label}
      </span>
    )}
    {active && !compact && (
      <motion.div 
        layoutId="active-nav"
        className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-indigo-600 rounded-l-full hidden lg:block shadow-[0_0_12px_rgba(79,70,229,0.4)]" 
      />
    )}
  </button>
);
