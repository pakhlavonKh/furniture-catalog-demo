import React from 'react';
import type { Product } from './types';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { ProductDetails } from './pages/ProductDetails';
import './style.css';

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Velvet Lounge Chair",
    category: "chairs",
    description: "Luxurious hand-crafted velvet chair with brass accents",
    fullDescription: "Experience ultimate luxury with our handcrafted Velvet Lounge Chair. This masterpiece combines comfort with elegance, featuring premium velvet upholstery and meticulously designed brass accents that exude sophistication.",
    price: "$2,450",
    material: "Premium Velvet, Brass",
    color: "Deep Charcoal",
    dimensions: "32\" W x 35\" D x 38\" H",
    weight: "85 lbs",
    specifications: ["Hand-stitched velvet", "Solid hardwood frame", "Brass leg details", "High-density foam cushioning", "Easy-clean fabric"],
    inStock: true
  },
  {
    id: 2,
    name: "Marble Coffee Table",
    category: "tables",
    description: "Premium Italian marble with walnut wood base",
    fullDescription: "Elevate your living space with our stunning Marble Coffee Table, crafted from premium Italian marble and complemented by a walnut wood base. This sophisticated piece is both functional and a true statement of refined taste.",
    price: "$3,200",
    material: "Italian Marble, Walnut Wood",
    color: "Black & White Marble",
    dimensions: "48\" W x 24\" D x 18\" H",
    weight: "320 lbs",
    specifications: ["Authentic Italian marble top", "Solid walnut base", "Polished finish", "Reinforced joints", "Heirloom quality"],
    inStock: true
  },
  {
    id: 3,
    name: "Leather Sectional",
    category: "sofas",
    description: "Italian leather sectional with gold-plated legs",
    fullDescription: "Transform your living room with our exquisite Italian Leather Sectional, featuring genuine leather seating and elegant gold-plated legs. This generous sectional provides unparalleled comfort and sophisticated style.",
    price: "$5,900",
    material: "Genuine Italian Leather, Gold-plated Steel",
    color: "Cognac Brown",
    dimensions: "120\" W x 90\" D x 38\" H",
    weight: "520 lbs",
    specifications: ["Full grain Italian leather", "Deep comfort seating", "Modular design", "Gold-plated metal legs", "Reversible cushions"],
    inStock: true
  },
  {
    id: 4,
    name: "Brass Floor Lamp",
    category: "lighting",
    description: "Statement lighting with crystal accents",
    fullDescription: "Illuminate your space with our stunning Brass Floor Lamp, featuring hand-blown glass elements and crystal accents. This architectural lighting fixture serves as both functional illumination and a bold design statement.",
    price: "$1,650",
    material: "Solid Brass, Crystal Glass",
    color: "Brushed Gold",
    dimensions: "18\" W x 68\" H (adjustable head)",
    weight: "45 lbs",
    specifications: ["Solid brass construction", "Hand-blown glass", "Crystal accents", "Dimmer compatible", "3-way bulb socket"],
    inStock: true
  },
  {
    id: 5,
    name: "Walnut Dining Set",
    category: "dining",
    description: "6-piece dining collection with premium craftsmanship",
    fullDescription: "Host memorable dinners with our exquisite Walnut Dining Set. This 6-piece collection features a stunning walnut table and five elegant chairs, handcrafted with attention to every detail.",
    price: "$4,800",
    material: "Solid Walnut, Premium Upholstery",
    color: "Walnut Brown",
    dimensions: "72\" W x 42\" D x 30\" H (table)",
    weight: "480 lbs (set)",
    specifications: ["Solid walnut construction", "Seats 6 comfortably", "Dovetail joinery", "Premium cushioned chairs", "Expandable leaf option"],
    inStock: false
  },
  {
    id: 6,
    name: "Silk Area Rug",
    category: "decor",
    description: "Hand-woven Persian silk rug in deep charcoal",
    fullDescription: "Add warmth and elegance to any room with our Hand-Woven Silk Area Rug. Crafted using traditional Persian techniques, this stunning rug features intricate patterns and premium silk fibers.",
    price: "$2,100",
    material: "100% Pure Silk",
    color: "Deep Charcoal",
    dimensions: "8' x 10'",
    weight: "85 lbs",
    specifications: ["Hand-knotted Persian knots", "100% pure silk", "Intricate traditional patterns", "Professional stain protection available", "Vibrant colors"],
    inStock: true
  },
  {
    id: 7,
    name: "Minimalist Accent Chair",
    category: "chairs",
    description: "Sleek modern design in premium materials",
    fullDescription: "Discover modern elegance with our Minimalist Accent Chair. Its clean lines and contemporary silhouette are crafted from premium materials, perfect for adding sophistication to any space.",
    price: "$1,950",
    material: "Linen Blend Fabric, Chrome Base",
    color: "Soft Grey",
    dimensions: "28\" W x 32\" D x 34\" H",
    weight: "62 lbs",
    specifications: ["Modern minimalist design", "Comfortable seat depth", "Chrome-plated base", "Durable linen blend", "Moveable design"],
    inStock: true
  },
  {
    id: 8,
    name: "Crystal Chandelier",
    category: "lighting",
    description: "Luxury crystal lighting fixture",
    fullDescription: "Make a grand statement with our Crystal Chandelier, featuring hand-cut Swarovski crystals and a luxury brass frame. This breathtaking fixture transforms any space into an elegant showcase.",
    price: "$3,500",
    material: "Swarovski Crystal, Brass",
    color: "Clear Crystal with Brass",
    dimensions: "36\" Diameter x 42\" H",
    weight: "95 lbs",
    specifications: ["Swarovski crystals", "Hand-polished brass arms", "12 light sources", "Candelabra bulbs", "Dimmable technology"],
    inStock: true
  }
];

export const App: React.FC = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home products={PRODUCTS} />} />
        <Route path="/catalog" element={<Catalog products={PRODUCTS} />} />
        <Route path="/product/:id" element={<ProductDetails products={PRODUCTS} />} />
      </Routes>
      <Footer />
    </Router>
  );
};