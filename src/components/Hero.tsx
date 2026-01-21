import React from 'react';
import { useTranslation } from 'react-i18next';

export const Hero: React.FC = () => {
  const { t } = useTranslation();
  
  const handleExplore = () => {
    const section = document.getElementById('collection');
    section?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header id="home" className="hero">
      <div className="hero-content">
        <h1 className="hero-title">{t('hero.title')}</h1>
        <p className="hero-subtitle">{t('hero.subtitle')}</p>
        <button className="cta-btn" onClick={handleExplore}>{t('hero.explore')}</button>
      </div>
      <div className="hero-image">
        <div className="placeholder-hero"></div>
      </div>
    </header>
  );
};