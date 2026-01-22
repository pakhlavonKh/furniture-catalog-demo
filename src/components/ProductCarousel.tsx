import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import type { Product } from "../types";

interface ProductCarouselProps {
  products: Product[];
}

export const ProductCarousel: React.FC<ProductCarouselProps> = ({ products }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [visibleCount, setVisibleCount] = useState(getVisibleCount());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  function getVisibleCount() {
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  }

  useEffect(() => {
    const handleResize = () => {
      setVisibleCount(getVisibleCount());
      setCurrentIndex(0);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!products.length) return null;

  const slides = [
    ...products.slice(-visibleCount),
    ...products,
    ...products.slice(0, visibleCount),
  ];

  const totalSlides = products.length;

  const moveToIndex = (index: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex(index);
  };

  const handleNext = () => moveToIndex(currentIndex + 1);
  const handlePrev = () => moveToIndex(currentIndex - 1);

  const handleTransitionEnd = () => {
    let index = currentIndex;

    if (index >= totalSlides) index = 0;
    if (index < 0) index = totalSlides - 1;

    setIsTransitioning(false);
    setCurrentIndex(index);

    if (!trackRef.current) return;

    trackRef.current.style.transition = "none";
    trackRef.current.style.transform = `translateX(-${((index + visibleCount) * 100) / slides.length}%)`;

    requestAnimationFrame(() => {
      if (trackRef.current) {
        trackRef.current.style.transition = "transform 0.5s ease-in-out";
      }
    });
  };

  // Get the actual product index (accounting for clones)
  const getActualIndex = () => {
    let index = (currentIndex - visibleCount) % totalSlides;
    if (index < 0) index += totalSlides;
    return index;
  };

  const goToSlide = (index: number) => {
    // Account for cloned slides at the beginning
    moveToIndex(index + visibleCount);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].clientX;
    handleSwipe();
  };

  const handleSwipe = () => {
    const distance = touchStartX.current - touchEndX.current;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      handleNext();
    } else if (isRightSwipe) {
      handlePrev();
    }
  };

  return (
    <section className="product-carousel-wrapper">
      <h2>{t('featured')}</h2>
      <div className="carousel-wrapper">
        <button className="carousel-btn prev" onClick={handlePrev} aria-label="Previous">
          ‹
        </button>

        <div className="carousel-track-wrapper" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
          <div
            className="carousel-track"
            ref={trackRef}
            style={{
              display: "flex",
              width: `${(slides.length * 100) / visibleCount}%`,
              transform: `translateX(-${((currentIndex + visibleCount) * 100) / slides.length}%)`,
              transition: "transform 0.5s ease-in-out",
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {slides.map((product, i) => (
              <div
                key={i}
                className="carousel-item"
                style={{
                  flex: `0 0 ${100 / slides.length}%`,
                  maxWidth: `${100 / slides.length}%`,
                  boxSizing: "border-box",
                  padding: "0.5rem",
                }}
              >
                <div
                  className="carousel-product-card"
                  onClick={() => navigate(`/product/${product.id}`)}
                >
                  <div className="carousel-product-image">[Product Image]</div>
                  <div className="carousel-product-info">
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <p className="price">{product.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button className="carousel-btn next" onClick={handleNext} aria-label="Next">
          ›
        </button>
      </div>

      <div className="product-carousel-dots">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <button
            key={index}
            className={`product-dot ${getActualIndex() === index ? "active" : ""}`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      <button
        className="cta-btn view-all"
        onClick={() => navigate("/catalog")}
      >
        {t("viewCatalog")}
      </button>
    </section>
  );
};
