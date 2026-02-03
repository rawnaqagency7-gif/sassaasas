
export interface Article {
  id: number;
  title: string;
  category: string;
  excerpt: string;
  imageUrl: string;
  link: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  avatar?: string;
}

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  features: string[];
  benefits: string[];
}

export interface GlossaryTerm {
  term: string;
  definition: string;
  category: string;
}

export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
  client: string;
}
