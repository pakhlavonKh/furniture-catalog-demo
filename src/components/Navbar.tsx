import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('language', lng);
  };

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="logo">LUX</Link>
        <ul className="nav-links">
          <li><Link to="/">{t('nav.home')}</Link></li>
          <li><Link to="/catalog">{t('nav.catalog')}</Link></li>
          <li><a href="#about">{t('nav.about')}</a></li>
          <li><a href="#contact">{t('nav.contact')}</a></li>
        </ul>
        <div className="language-switcher">
          <button 
            onClick={() => changeLanguage('en')} 
            className={`lang-btn ${i18n.language === 'en' ? 'active' : ''}`}
          >
            EN
          </button>
          <button 
            onClick={() => changeLanguage('ru')} 
            className={`lang-btn ${i18n.language === 'ru' ? 'active' : ''}`}
          >
            РУ
          </button>
          <button 
            onClick={() => changeLanguage('uz')} 
            className={`lang-btn ${i18n.language === 'uz' ? 'active' : ''}`}
          >
            УЗ
          </button>
        </div>
      </div>
    </nav>
  );
};