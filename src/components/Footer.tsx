import React from 'react';
import { useTranslation } from 'react-i18next';

export const Footer: React.FC = () => {
  const { t } = useTranslation();
  
  return (
    <footer className="footer">
      <div className="container">
        <p>{t('footer.copyright')}</p>
        <div className="social-links">
          <a href="#">{t('footer.instagram')}</a>
          <a href="#">{t('footer.linkedin')}</a>
          <a href="#">{t('footer.contact')}</a>
        </div>
      </div>
    </footer>
  );
};