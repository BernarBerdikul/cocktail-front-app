import React from 'react';
import { useTranslation } from 'react-i18next';
import './Footer.css';

const Footer = () => {
  const { t } = useTranslation();
  
  return (
    <footer className="footer">
      <div className="container">
        <p>{t('footer.copyright')}</p>
        <p>
          <a 
            href="https://www.thecocktaildb.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="footer-link"
          >
            {t('footer.visitApi')}
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;

