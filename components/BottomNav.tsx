
import React from 'react';
import { Page, NavItem } from '../types';

interface BottomNavProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentPage, onNavigate }) => {
  const navItems: NavItem[] = [
    { id: 'inicio', label: 'Início', icon: 'home' },
    { id: 'servicos', label: 'Serviços', icon: 'grid_view' },
    { id: 'recursos', label: 'Recursos', icon: 'auto_stories' },
    { id: 'contactos', label: 'Contactos', icon: 'alternate_email' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-navy/90 backdrop-blur-xl border-t border-white/5 px-4 pb-8 pt-3 flex justify-around items-center z-50 md:hidden">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id)}
          className={`flex flex-col items-center gap-1 transition-all ${
            currentPage === item.id ? 'text-mint' : 'text-slate'
          }`}
        >
          <span className={`material-symbols-outlined ${currentPage === item.id ? 'fill-1' : ''}`}>
            {item.icon}
          </span>
          <span className="text-[9px] font-bold uppercase tracking-tighter">
            {item.label}
          </span>
        </button>
      ))}
    </nav>
  );
};

export default BottomNav;
