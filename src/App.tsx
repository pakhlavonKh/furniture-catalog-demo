import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Products } from './components/Products';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Product } from './types';
import './style.css';

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Velvet Lounge Chair",
    description: "Luxurious hand-crafted velvet chair with brass accents",
    price: "$2,450"
  },
  {
    id: 2,
    name: "Marble Coffee Table",
    description: "Premium Italian marble with walnut wood base",
    price: "$3,200"
  },
  {
    id: 3,
    name: "Leather Sectional",
    description: "Italian leather sectional with gold-plated legs",
    price: "$5,900"
  },
  {
    id: 4,
    name: "Brass Floor Lamp",
    description: "Statement lighting with crystal accents",
    price: "$1,650"
  },
  {
    id: 5,
    name: "Walnut Dining Set",
    description: "6-piece dining collection with premium craftsmanship",
    price: "$4,800"
  },
  {
    id: 6,
    name: "Silk Area Rug",
    description: "Hand-woven Persian silk rug in deep charcoal",
    price: "$2,100"
  }
];

export const App: React.FC = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Products products={PRODUCTS} />
      <About />
      <Contact />
      <Footer />
    </>
  );
};