import React from 'react';
import type { Product } from './types';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import './style.css';

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Velvet Lounge Chair",
    category: "chairs",
    description: "Luxurious hand-crafted velvet chair with brass accents",
    price: "$2,450"
  },
  {
    id: 2,
    name: "Marble Coffee Table",
    category: "tables",
    description: "Premium Italian marble with walnut wood base",
    price: "$3,200"
  },
  {
    id: 3,
    name: "Leather Sectional",
    category: "sofas",
    description: "Italian leather sectional with gold-plated legs",
    price: "$5,900"
  },
  {
    id: 4,
    name: "Brass Floor Lamp",
    category: "lighting",
    description: "Statement lighting with crystal accents",
    price: "$1,650"
  },
  {
    id: 5,
    name: "Walnut Dining Set",
    category: "dining",
    description: "6-piece dining collection with premium craftsmanship",
    price: "$4,800"
  },
  {
    id: 6,
    name: "Silk Area Rug",
    category: "decor",
    description: "Hand-woven Persian silk rug in deep charcoal",
    price: "$2,100"
  },
  {
    id: 7,
    name: "Minimalist Accent Chair",
    category: "chairs",
    description: "Sleek modern design in premium materials",
    price: "$1,950"
  },
  {
    id: 8,
    name: "Crystal Chandelier",
    category: "lighting",
    description: "Luxury crystal lighting fixture",
    price: "$3,500"
  }
];

export const App: React.FC = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home products={PRODUCTS} />} />
        <Route path="/catalog" element={<Catalog products={PRODUCTS} />} />
      </Routes>
      <Footer />
    </Router>
  );
};