import React from 'react';

export const Hero: React.FC = () => {
  const handleExplore = () => {
    const section = document.getElementById('collection');
    section?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header id="home" className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Refined Elegance</h1>
        <p className="hero-subtitle">Curated premium furniture for the discerning taste</p>
        <button className="cta-btn" onClick={handleExplore}>Explore Collection</button>
      </div>
      <div className="hero-image">
        <div className="placeholder-hero"></div>
      </div>
    </header>
  );
};