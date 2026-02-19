
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="pb-16 text-center border-t border-white/5 pt-12 mt-20 px-6">
      <div className="flex justify-center items-center gap-4 mb-6">
         <div className="h-px w-8 bg-white/10" />
         <span className="text-white/20 text-[10px] font-black uppercase tracking-[0.5em]">Ducibus Lab</span>
         <div className="h-px w-8 bg-white/10" />
      </div>
      <p className="text-slate/40 text-[9px] font-medium uppercase tracking-widest">
        Inovação e Gestão Educativa • © 2026
      </p>
    </footer>
  );
};

export default Footer;
