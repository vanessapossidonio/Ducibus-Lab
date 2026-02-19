
import React from 'react';
import { Page, Pillar } from '../types';
import { ASSETS } from '../constants';
import Footer from '../components/Footer';

interface HomeProps {
  onNavigate: (page: Page, sectionId?: string) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const pillars: Pillar[] = [
    {
      id: 'servicos',
      sectionId: 'consultoria',
      title: 'Estratégia e Gestão',
      description: 'Roteiro digital institucional e consultoria estratégica personalizada para o ecossistema escolar.',
      icon: 'strategy'
    },
    {
      id: 'servicos',
      sectionId: 'formacao',
      title: 'Capacitação Docente',
      description: 'Formação especializada e capacitação contínua de professores para abraçar a era digital com confiança.',
      icon: 'school'
    },
    {
      id: 'recursos',
      title: 'Recursos Pedagógicos',
      description: 'Ferramentas práticas e materiais pedagógicos baseados em IA desenhados especificamente para a sala de aula.',
      icon: 'menu_book'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      {/* Hero Section */}
      <section className="flex flex-col gap-8 mb-20 md:mt-12 animate-in fade-in duration-700">
        <div className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-navy-light group">
          <img 
            src={ASSETS.HERO_IMAGE} 
            alt="Ambiente Educativo Moderno e Inovador" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            loading="eager"
          />
          
          {/* Tecnologia Integrada Overlay (SVG Network) */}
          <div className="absolute inset-0 z-10 pointer-events-none opacity-60">
            <svg width="100%" height="100%" viewBox="0 0 1000 400" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
              <defs>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              
              {/* Linhas de conexão */}
              <g stroke="#64FFDA" strokeWidth="0.5" strokeOpacity="0.4">
                <line x1="150" y1="100" x2="300" y2="180" />
                <line x1="300" y1="180" x2="450" y2="120" />
                <line x1="450" y1="120" x2="600" y2="200" />
                <line x1="600" y1="200" x2="800" y2="150" />
                <line x1="300" y1="180" x2="250" y2="300" />
                <line x1="450" y1="120" x2="550" y2="50" />
                <line x1="600" y1="200" x2="750" y2="280" />
              </g>

              {/* Nós/Círculos de tecnologia */}
              <g fill="#64FFDA" filter="url(#glow)">
                <circle cx="150" cy="100" r="4" className="animate-pulse" />
                <circle cx="300" cy="180" r="6" />
                <circle cx="450" cy="120" r="5" />
                <circle cx="600" cy="200" r="7" className="animate-pulse" />
                <circle cx="800" cy="150" r="4" />
                <circle cx="250" cy="300" r="3" />
                <circle cx="550" cy="50" r="3" />
                <circle cx="750" cy="280" r="5" />
              </g>
              
              {/* Pequenos ícones abstratos dentro dos nós maiores */}
              <text x="296" y="184" fill="#0A192F" fontSize="10" fontWeight="bold" className="select-none">AI</text>
              <text x="594" y="204" fill="#0A192F" fontSize="10" fontWeight="bold" className="select-none">Ed</text>
            </svg>
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" />
        </div>
        
        <div className="flex flex-col gap-6 max-w-2xl relative z-20">
          <h1 className="text-white text-4xl md:text-5xl font-black leading-tight tracking-tight">
            A inteligência artificial ao serviço da educação
          </h1>
          <p className="text-slate text-lg leading-relaxed">
            Desenhamos a ponte entre a inovação tecnológica e a realidade escolar. Facilitamos uma integração prática e ética da IA, para que a tecnologia sirva de impulso ao pleno desenvolvimento de cada aluno.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <button 
              onClick={() => onNavigate('contactos')}
              className="flex-1 bg-mint text-navy h-14 rounded-xl font-bold shadow-lg hover:brightness-110 hover:-translate-y-1 transition-all active:scale-95"
            >
              Agendar Consultoria
            </button>
            <button 
              onClick={() => onNavigate('servicos')}
              className="flex-1 border-2 border-mint text-mint h-14 rounded-xl font-bold hover:bg-mint/10 transition-all active:scale-95"
            >
              Ver Serviços
            </button>
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="mb-24">
        <div className="flex flex-col gap-2 mb-10">
          <h2 className="text-white text-3xl font-extrabold tracking-tight">Áreas de Atuação</h2>
          <div className="h-1.5 w-12 bg-mint rounded-full" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => (
            <div 
              key={idx} 
              onClick={() => pillar.id && onNavigate(pillar.id, pillar.sectionId)}
              className={`bg-navy-light/50 backdrop-blur-sm p-8 rounded-2xl border border-white/5 hover:border-mint/30 hover:bg-navy-light transition-all group ${pillar.id ? 'cursor-pointer active:scale-[0.98]' : 'cursor-default'}`}
            >
              <div className="w-14 h-14 bg-mint/10 text-mint rounded-2xl flex items-center justify-center mb-6 group-hover:bg-mint group-hover:text-navy transition-all duration-300">
                <span className="material-symbols-outlined !text-[32px]">{pillar.icon}</span>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <h3 className="text-white text-xl font-bold group-hover:text-mint transition-colors">{pillar.title}</h3>
                {pillar.id && <span className="material-symbols-outlined text-mint text-sm opacity-0 group-hover:opacity-100 transition-opacity">arrow_forward</span>}
              </div>
              <p className="text-slate text-sm leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Founder */}
      <section className="bg-gradient-to-br from-navy-light/40 to-navy-deep/40 p-8 md:p-14 rounded-[2.5rem] border border-white/5 relative overflow-hidden mb-20">
        <div className="absolute top-0 right-0 w-80 h-80 bg-mint/5 blur-[100px] rounded-full -mr-40 -mt-40" />
        <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
          <div className="relative shrink-0">
            <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-mint/20 p-2 bg-black shadow-2xl">
              <img 
                src={ASSETS.FOUNDER_PHOTO} 
                alt="Espaço Fundadora" 
                className="w-full h-full object-cover rounded-full transition-all duration-700 brightness-50"
              />
              <div className="absolute inset-0 bg-black/40" />
            </div>
          </div>
          <div className="flex flex-col gap-6 text-center md:text-left">
            <div>
              <h3 className="text-white text-4xl font-bold tracking-tight">Vanessa Possidónio</h3>
              <p className="text-mint text-sm font-bold uppercase tracking-[0.2em] mt-2 opacity-80">Fundadora</p>
            </div>
            <p className="text-slate-light text-lg leading-relaxed font-light">
              Facilitadora na transição digital de escolas, unindo anos de experiência em gestão à paixão pela educação. O meu foco é simplificar a integração da IA, tornando-a uma ferramenta prática e acessível para transformar o dia-a-dia das instituições de ensino.
            </p>
            <div className="flex justify-center md:justify-start gap-6">
               <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate hover:text-mint transition-colors group">
                  <span className="material-symbols-outlined !text-xl group-hover:scale-110 transition-transform">link</span>
                  <span className="text-xs font-bold uppercase tracking-widest">LinkedIn</span>
               </a>
               <a href="mailto:contato@ducibuslab.pt" className="flex items-center gap-2 text-slate hover:text-mint transition-colors group">
                  <span className="material-symbols-outlined !text-xl group-hover:scale-110 transition-transform">mail</span>
                  <span className="text-xs font-bold uppercase tracking-widest">Email</span>
               </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
