
import React from 'react';
import { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  return (
    <header className="hidden md:flex fixed top-0 left-0 right-0 bg-navy/80 backdrop-blur-md border-b border-white/5 z-50">
      <div className="max-w-4xl mx-auto w-full px-6 h-16 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('inicio')}>
          <div className="bg-mint text-navy p-1 rounded-lg">
            <span className="material-symbols-outlined font-bold !text-base">school</span>
          </div>
          <h2 className="text-white text-lg font-bold">Ducibus Lab</h2>
        </div>
        <nav className="flex gap-8">
          <button 
            onClick={() => onNavigate('inicio')} 
            className={`font-semibold uppercase text-[10px] tracking-[0.2em] transition-colors ${
              currentPage === 'inicio' ? 'text-mint' : 'text-slate hover:text-white'
            }`}
          >
            Início
          </button>
          <button 
            onClick={() => onNavigate('servicos')} 
            className={`font-semibold uppercase text-[10px] tracking-[0.2em] transition-colors ${
              currentPage === 'servicos' ? 'text-mint' : 'text-slate hover:text-white'
            }`}
          >
            Serviços
          </button>
          <button 
            onClick={() => onNavigate('recursos')} 
            className={`font-semibold uppercase text-[10px] tracking-[0.2em] transition-colors ${
              currentPage === 'recursos' ? 'text-mint' : 'text-slate hover:text-white'
            }`}
          >
            Recursos
          </button>
          <button 
            onClick={() => onNavigate('contactos')} 
            className={`font-semibold uppercase text-[10px] tracking-[0.2em] transition-colors ${
              currentPage === 'contactos' ? 'text-mint' : 'text-slate hover:text-white'
            }`}
          >
            Contactos
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
