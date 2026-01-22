import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { Product } from '../types';

interface CatalogProps {
  products: Product[];
}

export const Catalog: React.FC<CatalogProps> = ({ products }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showFilters, setShowFilters] = useState<boolean>(true);

  const categories = [
    'all',
    'chairs',
    'tables',
    'sofas',
    'lighting',
    'dining',
    'decor'
  ];

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory);

  const handleProductClick = (productId: number) => {
    navigate(`/product/${productId}`);
  };

  return (
    <div className="catalog-page">
      <div className="catalog-hero">
        <h1>{t('catalog.title')}</h1>
      </div>

      <div className="catalog-content">
        <div className={`catalog-filters ${showFilters ? 'open' : 'closed'}`}>
          <div className="filters-header">
            <h3>{t('catalog.filterByCategory')}</h3>
            <button 
              className="filters-toggle"
              onClick={() => setShowFilters(!showFilters)}
              aria-label="Toggle filters"
            >
              {showFilters ? '−' : '+'}
            </button>
          </div>
          <div className="filter-buttons">
            {categories.map(category => (
              <button
                key={category}
                className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category === 'all' ? t('catalog.allProducts') : category}
              </button>
            ))}
          </div>
        </div>

        <div className="catalog-products">
          {filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map(product => (
                <div 
                  key={product.id} 
                  className="product-card"
                  onClick={() => handleProductClick(product.id)}
                >
                  <div className="product-image">[Product Image]</div>
                  <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-description">{product.description}</p>
                    <p className="product-price">{product.price}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-products">
              <p>{t('catalog.noResults')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};