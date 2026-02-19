
import React from 'react';
import { Page } from '../types';
import Footer from '../components/Footer';

interface ContactsProps {
  onNavigate: (page: Page) => void;
}

const Contacts: React.FC<ContactsProps> = ({ onNavigate }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Mensagem enviada com sucesso! Entraremos em contacto em breve.");
  };

  return (
    <div className="min-h-screen bg-navy flex flex-col">
      {/* Mobile Top Header */}
      <header className="flex items-center sticky top-0 z-30 px-6 py-6 border-b border-white/5 bg-navy/95 backdrop-blur-md md:hidden">
        <button onClick={() => onNavigate('inicio')} className="text-mint flex items-center gap-1 group">
          <span className="material-symbols-outlined">chevron_left</span>
          <span className="text-xs font-bold uppercase tracking-widest">Início</span>
        </button>
        <div className="absolute left-1/2 -translate-x-1/2 text-center">
          <span className="text-white text-[10px] font-bold uppercase tracking-[0.3em]">Ducibus Lab</span>
        </div>
      </header>

      <main className="max-w-2xl mx-auto w-full px-8 pt-8 md:pt-16">
        <button 
          onClick={() => onNavigate('inicio')}
          className="flex items-center gap-1 text-mint mb-8 hover:opacity-80 transition-opacity"
        >
          <span className="material-symbols-outlined">chevron_left</span>
          <span className="text-lg font-medium">Voltar</span>
        </button>

        <section className="mb-16">
          <h1 className="text-white text-4xl md:text-5xl font-light tracking-tight leading-tight mb-6">
            Contactos <span className="text-mint font-medium block">Profissionais</span>
          </h1>
          <div className="w-12 h-[1px] bg-mint mb-8" />
          <p className="text-slate text-xl font-light leading-relaxed">
            Dúvidas sobre como integrar a IA na sala de aula ou na instituição? Entre em contacto.
          </p>
        </section>

        <form onSubmit={handleSubmit} className="space-y-12">
          <div className="group relative">
            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-mint/80 mb-1 block">Nome</label>
            <input 
              type="text" 
              required
              className="w-full bg-transparent border-b border-white/10 py-4 text-white text-lg font-light focus:border-mint focus:ring-0 transition-colors placeholder:text-slate/20"
              placeholder="Seu nome completo"
            />
          </div>

          <div className="group relative">
            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-mint/80 mb-1 block">E-mail</label>
            <input 
              type="email" 
              required
              className="w-full bg-transparent border-b border-white/10 py-4 text-white text-lg font-light focus:border-mint focus:ring-0 transition-colors placeholder:text-slate/20"
              placeholder="exemplo@instituicao.pt"
            />
          </div>

          <div className="group relative">
            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-mint/80 mb-1 block">Escola / Instituição</label>
            <input 
              type="text" 
              required
              className="w-full bg-transparent border-b border-white/10 py-4 text-white text-lg font-light focus:border-mint focus:ring-0 transition-colors placeholder:text-slate/20"
              placeholder="Nome da sua organização"
            />
          </div>

          <div className="group relative">
            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-mint/80 mb-1 block">Assunto</label>
            <div className="relative">
              <select className="w-full bg-transparent border-b border-white/10 py-4 text-white text-lg font-light focus:border-mint focus:ring-0 transition-colors appearance-none">
                <option className="bg-navy" value="" disabled selected>Selecione a área de interesse</option>
                <option className="bg-navy" value="consultoria">Consultoria Estratégica</option>
                <option className="bg-navy" value="formacao">Formação de Professores</option>
                <option className="bg-navy" value="recursos">Recursos Pedagógicos</option>
                <option className="bg-navy" value="outros">Outros Assuntos</option>
              </select>
              <span className="material-symbols-outlined absolute right-0 bottom-4 text-mint/40 pointer-events-none">expand_more</span>
            </div>
          </div>

          <div className="group relative">
            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-mint/80 mb-1 block">Mensagem</label>
            <textarea 
              rows={4}
              className="w-full bg-transparent border-b border-white/10 py-4 text-white text-lg font-light focus:border-mint focus:ring-0 transition-colors placeholder:text-slate/20 resize-none"
              placeholder="Descreva brevemente o seu projeto ou necessidade"
            />
          </div>

          <div className="pt-8">
            <button 
              type="submit"
              className="w-full group relative overflow-hidden border border-mint text-mint px-8 py-5 rounded-none font-bold uppercase text-xs tracking-[0.25em] hover:bg-mint hover:text-navy transition-all duration-300 flex items-center justify-center gap-3 active:scale-95"
            >
              Enviar Mensagem
              <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
            <p className="text-center text-xs text-slate mt-8 font-light italic">
              A nossa equipa entrará em contacto brevemente.
            </p>
          </div>
        </form>
      </main>

      <Footer />
    </div>
  );
};

export default Contacts;
