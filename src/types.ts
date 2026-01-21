export interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  category?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}