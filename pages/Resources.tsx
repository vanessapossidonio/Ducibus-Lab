
import React from 'react';
import { Page, Product } from '../types';
import { ASSETS } from '../constants';
import Footer from '../components/Footer';

interface ResourcesProps {
  onNavigate: (page: Page) => void;
}

const Resources: React.FC<ResourcesProps> = ({ onNavigate }) => {
  const products: Product[] = [
    {
      id: 'planeamento',
      title: 'Planeamento de Aulas com IA',
      description: 'Pack completo de templates e roteiros para planear aulas inovadoras em minutos, utilizando ferramentas de IA Generativa de forma estratégica.',
      price: '24,90€',
      imageUrl: ASSETS.RESOURCE_PLANNING
    },
    {
      id: 'fichas',
      title: 'Fichas de Trabalho Dinâmicas',
      description: 'Conjunto de materiais editáveis e geradores de exercícios personalizados para diferentes níveis de ensino, focados em competências do séc. XXI.',
      price: '19,90€',
      imageUrl: ASSETS.RESOURCE_WORKSHEETS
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

        <h1 className="text-white text-4xl font-bold leading-tight">Recursos Pedagógicos</h1>
        <p className="text-slate mt-4 text-lg leading-relaxed max-w-2xl">
          Materiais prontos a usar e ferramentas desenhadas para potenciar o ensino e simplificar a preparação de aulas no dia-a-dia docente.
        </p>
      </div>

      {/* Product Grid */}
      <div className="px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        {products.map((product) => (
          <div key={product.id} className="bg-navy-light rounded-3xl border border-white/5 overflow-hidden group shadow-xl flex flex-col">
            <div className="relative aspect-video overflow-hidden">
              <img 
                src={product.imageUrl} 
                alt={product.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
              <div className="absolute bottom-4 right-4 bg-mint text-navy font-black px-4 py-2 rounded-xl shadow-lg">
                {product.price}
              </div>
            </div>
            
            <div className="p-8 flex flex-col flex-1">
              <h3 className="text-white text-xl font-bold mb-4 group-hover:text-mint transition-colors">{product.title}</h3>
              <p className="text-slate text-sm leading-relaxed mb-8 flex-1">
                {product.description}
              </p>
              
              <button 
                onClick={() => alert(`Produto "${product.title}" adicionado ao carrinho (Simulação)`)}
                className="w-full py-4 bg-navy-deep text-white border border-white/10 rounded-xl font-bold hover:bg-mint hover:text-navy hover:border-mint transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-sm">shopping_cart</span>
                Adquirir Recurso
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="px-6 mt-16">
        <div className="bg-gradient-to-r from-mint/5 to-transparent p-8 rounded-3xl border border-mint/10">
            <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-mint/20 text-mint rounded-xl flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined">info</span>
                </div>
                <div>
                    <h4 className="text-white font-bold mb-2">Precisa de algo personalizado?</h4>
                    <p className="text-slate text-sm leading-relaxed">
                        Desenvolvemos recursos específicos para as necessidades da sua escola ou agrupamento. Entre em contacto para soluções à medida.
                    </p>
                    <button 
                        onClick={() => onNavigate('contactos')}
                        className="mt-4 text-mint text-xs font-bold uppercase tracking-widest hover:underline"
                    >
                        Contactar Equipa →
                    </button>
                </div>
            </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Resources;
