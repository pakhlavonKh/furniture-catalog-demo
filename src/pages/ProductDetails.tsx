import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { Product } from '../types';

interface ProductDetailsProps {
  products: Product[];
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({ products }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const product = products.find(p => p.id === parseInt(id || '0'));

  if (!product) {
    return (
      <div className="product-details-page">
        <div className="product-details-container">
          <button className="back-btn" onClick={() => navigate(-1)}>
            ← {t('back') || 'Back'}
          </button>
          <div className="product-not-found">
            <h2>{t('productNotFound') || 'Product not found'}</h2>
            <button className="cta-btn" onClick={() => navigate('/catalog')}>
              {t('viewCatalog') || 'View Catalog'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="product-details-page">
      <div className="product-details-container">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← {t('back') || 'Back'}
        </button>

        <div className="product-details-content">
          <div className="product-details-image">
            <div className="placeholder-image">[Product Image]</div>
          </div>

          <div className="product-details-info">
            <h1>{product.name}</h1>
            
            <div className="product-details-price">
              <span className="price-label">{t('price') || 'Price'}</span>
              <span className="price-value">{product.price}</span>
            </div>

            <div className="product-details-section">
              <h3>{t('description') || 'Description'}</h3>
              <p>{product.fullDescription || product.description}</p>
            </div>

            {product.category && (
              <div className="product-details-section">
                <h3>{t('category') || 'Category'}</h3>
                <p className="category-badge">{product.category}</p>
              </div>
            )}

            {product.material && (
              <div className="product-details-section">
                <h3>{t('material') || 'Material'}</h3>
                <p>{product.material}</p>
              </div>
            )}

            {product.color && (
              <div className="product-details-section">
                <h3>{t('color') || 'Color'}</h3>
                <p>{product.color}</p>
              </div>
            )}

            {product.dimensions && (
              <div className="product-details-section">
                <h3>{t('dimensions') || 'Dimensions'}</h3>
                <p>{product.dimensions}</p>
              </div>
            )}

            {product.weight && (
              <div className="product-details-section">
                <h3>{t('weight') || 'Weight'}</h3>
                <p>{product.weight}</p>
              </div>
            )}

            {product.specifications && product.specifications.length > 0 && (
              <div className="product-details-section">
                <h3>{t('specifications') || 'Specifications'}</h3>
                <ul className="specifications-list">
                  {product.specifications.map((spec, index) => (
                    <li key={index}>{spec}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="product-details-actions">
              <button className="cta-btn add-to-cart">
                {t('addToCart') || 'Add to Cart'}
              </button>
              <button className="cta-btn secondary-btn">
                {t('askQuestion') || 'Ask a Question'}
              </button>
            </div>

            <div className="product-details-section">
              <p className="in-stock">
                {product.inStock !== false ? (
                  <span className="stock-available">✓ {t('inStock') || 'In Stock'}</span>
                ) : (
                  <span className="stock-unavailable">✗ {t('outOfStock') || 'Out of Stock'}</span>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
