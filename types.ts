
export type Page = 'inicio' | 'servicos' | 'recursos' | 'contactos';

export interface NavItem {
  id: Page;
  label: string;
  icon: string;
}

export interface Service {
  id: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  imageUrl: string;
  icon: string;
  buttonLabel: string;
}

export interface Pillar {
  id?: Page;
  sectionId?: string; // Novo: para identificar a secção dentro da página
  title: string;
  description: string;
  icon: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: string;
  imageUrl: string;
}
