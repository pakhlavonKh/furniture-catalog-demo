export interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  category?: string;
  fullDescription?: string;
  material?: string;
  dimensions?: string;
  weight?: string;
  color?: string;
  specifications?: string[];
  inStock?: boolean;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}