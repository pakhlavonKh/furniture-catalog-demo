import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { Product } from '../types';

interface ProductCarouselProps {
  products: Product[];
}

export const ProductCarousel: React.FC<ProductCarouselProps> = ({ products }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();
  const { t } = useTranslation();

  const itemsPerView = 3;
  const maxIndex = Math.max(0, products.length - itemsPerView);

  const nextSlide = () => {
    if (currentIndex < maxIndex) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  // Calculate the offset: move by one item width per slide
  // With 3 items per view, each item takes up (100% - gaps) / 3
  // So moving one position moves approximately 33.33% of viewport
  const offsetPercent = (currentIndex * 100) / itemsPerView;

  return (
    <div className="product-carousel-wrapper">
      <div className="product-carousel-container">
        <button 
          className="carousel-nav prev" 
          onClick={prevSlide}
          disabled={currentIndex === 0}
          aria-label="Previous products"
        >
          ‹
        </button>

        <div className="carousel-viewport">
          <div 
            className="product-carousel"
            style={{
              transform: `translateX(-${offsetPercent}%)`,
            }}
          >
            {products.map(product => (
              <div key={product.id} className="carousel-product-card">
                <div className="carousel-product-image">[Product Image]</div>
                <div className="carousel-product-info">
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <p className="price">{product.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button 
          className="carousel-nav next" 
          onClick={nextSlide}
          disabled={currentIndex >= maxIndex}
          aria-label="Next products"
        >
          ›
        </button>
      </div>

      <button 
        className="cta-btn view-all"
        onClick={() => navigate('/catalog')}
      >
        {t('viewCatalog')}
      </button>
    </div>
  );
};