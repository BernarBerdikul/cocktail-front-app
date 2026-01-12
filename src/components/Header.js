import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguageSelector from './LanguageSelector';
import './Header.css';

const Header = () => {
  const { t } = useTranslation();
  
  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">
          {t('nav.logo')}
        </Link>
        <div className="nav-section">
          <nav className="nav">
            <Link to="/" className="nav-link">{t('nav.home')}</Link>
            <Link to="/cocktails" className="nav-link">{t('nav.cocktails')}</Link>
          </nav>
          <LanguageSelector />
        </div>
      </div>
    </header>
  );
};

export default Header;

