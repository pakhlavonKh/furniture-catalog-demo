import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('language', lng);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="logo" onClick={closeMenu}>LUX</Link>
        
        <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <li><Link to="/" onClick={closeMenu}>{t('nav.home')}</Link></li>
          <li><Link to="/catalog" onClick={closeMenu}>{t('nav.catalog')}</Link></li>
          <li><a href="#about" onClick={closeMenu}>{t('nav.about')}</a></li>
          <li><a href="#contact" onClick={closeMenu}>{t('nav.contact')}</a></li>
          <div className="nav-mobile-footer">
            <div className="language-switcher mobile">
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
                UZ
              </button>
            </div>
          </div>
        </ul>

        <div className="navbar-right">
          <div className="language-switcher desktop">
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
              UZ
            </button>
          </div>

          <button className="icon-btn basket-btn" aria-label="Shopping Basket">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
          </button>

          <button className="icon-btn profile-btn" aria-label="Profile">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </button>

          <button 
            className={`hamburger ${isMenuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  );
};