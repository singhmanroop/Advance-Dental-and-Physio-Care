export interface Service {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  price?: string;
  category: 'dental' | 'physio';
  icon: string;
  image?: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  description: string;
  image?: string;
  category: 'dental' | 'physio';
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  service: string;
}
