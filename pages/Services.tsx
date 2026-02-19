
import React, { useEffect } from 'react';
import { Page, Service } from '../types';
import { ASSETS } from '../constants';
import Footer from '../components/Footer';

interface ServicesProps {
  onNavigate: (page: Page) => void;
  activeSection?: string;
}

const Services: React.FC<ServicesProps> = ({ onNavigate, activeSection }) => {
  useEffect(() => {
    if (activeSection) {
      const element = document.getElementById(activeSection);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
      }
    }
  }, [activeSection]);

  const services: Service[] = [
    {
      id: 'consultoria',
      title: 'Consultoria para Escolas',
      category: 'Estratégia e Gestão',
      description: 'Diagnóstico de necessidades, automação de fluxos burocráticos e desenho de políticas de uso ético de IA para transformar a gestão da sua instituição.',
      features: ['Auditoria Digital Completa', 'Otimização de Processos', 'Políticas de Ética em IA'],
      imageUrl: ASSETS.SERVICE_CONSULTANCY,
      icon: 'strategy',
      buttonLabel: 'Saber Mais sobre Consultoria'
    },
    {
      id: 'formacao',
      title: 'Formação para Professores',
      category: 'Capacitação Docente',
      description: 'Aprender a Ensinar com IA: formações personalizadas sobre Prompt Engineering, criação de materiais didáticos e avaliação assistida.',
      features: ['Prompt Engineering Educativo', 'Criação de Conteúdos com IA', 'Avaliação Dinâmica Assistida'],
      imageUrl: ASSETS.SERVICE_TRAINING,
      icon: 'school',
      buttonLabel: 'Saber Mais sobre Formação'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto py-10">
      {/* Header */}
      <div className="px-6 mb-12">
        <button 
          onClick={() => onNavigate('inicio')}
          className="flex items-center gap-1 text-mint mb-8 hover:opacity-80 transition-opacity"
        >
          <span className="material-symbols-outlined">chevron_left</span>
          <span className="text-lg font-medium">Voltar</span>
        </button>

        <h1 className="text-white text-4xl font-bold leading-tight">Inovação ao Serviço de Quem Ensina</h1>
        <p className="text-slate mt-4 text-lg leading-relaxed max-w-2xl">
          Facilitamos a integração da Inteligência Artificial em contexto escolar de forma simples e humana. Capacitamos a sua instituição para uma transição digital que valoriza o papel do professor.
        </p>
      </div>

      {/* Service Cards */}
      <div className="px-6 grid gap-10">
        {services.map((service) => (
          <div 
            key={service.id} 
            id={service.id}
            className={`bg-navy-light rounded-3xl border transition-all duration-500 overflow-hidden group shadow-xl ${
              activeSection === service.id ? 'border-mint ring-1 ring-mint/20' : 'border-white/5'
            }`}
          >
            <div className="relative h-60 md:h-72 bg-navy-deep/50">
              <img 
                src={service.imageUrl} 
                alt={service.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                loading="lazy"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = ASSETS.IMAGE_PLACEHOLDER;
                }}
              />
              <div className="absolute inset-0 bg-navy/40" />
              <div className="absolute bottom-6 left-6">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-navy shadow-2xl">
                  <span className="material-symbols-outlined !text-[32px]">{service.icon}</span>
                </div>
              </div>
            </div>
            <div className="p-8 md:p-10">
              <span className={`inline-block text-[10px] font-bold px-3 py-1 rounded-md uppercase tracking-wider mb-4 ${
                service.id === 'consultoria' ? 'bg-mint text-navy' : 'bg-navy-deep text-mint border border-mint/20'
              }`}>
                {service.category}
              </span>
              <h3 className="text-white text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-slate mb-8 leading-relaxed">{service.description}</p>
              
              <ul className="space-y-4 mb-10">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-4">
                    <span className="material-symbols-outlined text-mint font-bold text-xl">check_circle</span>
                    <span className="font-medium text-slate-light">{feature}</span>
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => onNavigate('contactos')}
                className="w-full py-5 bg-navy-deep text-white border border-white/10 rounded-2xl font-bold hover:bg-mint hover:text-navy hover:border-mint transition-all shadow-lg active:scale-95"
              >
                {service.buttonLabel}
              </button>
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
};

export default Services;
