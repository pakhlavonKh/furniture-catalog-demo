import React from 'react';
import { useTranslation } from 'react-i18next';
import type { Product } from '../types';
import { Carousel } from '../components/Carousel';
import { ProductCarousel } from '../components/ProductCarousel';
import { About } from '../components/About';
import { Contact } from '../components/Contact';

interface HomeProps {
  products: Product[];
}

export const Home: React.FC<HomeProps> = ({ products }) => {
  const { t } = useTranslation();

  const heroSlides = [
    {
      id: 1,
      title: t('hero.title'),
      subtitle: t('hero.subtitle')
    },
    {
      id: 2,
      title: 'Timeless Design',
      subtitle: 'Crafted for generations'
    },
    {
      id: 3,
      title: 'Premium Quality',
      subtitle: 'Uncompromising excellence'
    }
  ];

  return (
    <>
      <Carousel slides={heroSlides} autoPlay interval={5000} />
      <section className="featured-section">
        <div className="container">
          <h2 className="section-title">{t('featured')}</h2>
          <ProductCarousel products={products.slice(0, 6)} />
        </div>
      </section>
      <About />
      <Contact />
    </>
  );
};