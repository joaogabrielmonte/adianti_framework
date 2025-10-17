export interface Company {
  name: string;
  sector: string;
  color: string;
  logo: string;
}

export interface Sistema {
  name: string;
  url: string;
  image: string;
  desc: string;
}

export interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
}

export interface NavigationItem {
  id: string;
  label: string;
  href?: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
}

export interface SocialLinks {
  linkedin?: string;
  instagram?: string;
  facebook?: string;
}

export interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export type SectionId = 'home' | 'grupo' | 'servicos' | 'meio-ambiente' | 'pessoas & Cultura' | 'contato' | 'comunicados';