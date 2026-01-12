import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguageSelector from './LanguageSelector';

const Header = () => {
  const { t } = useTranslation();
  
  return (
    <header className="bg-slate-700 text-white py-4 shadow-md">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
        <Link 
          to="/" 
          className="text-2xl font-bold text-white hover:text-blue-400 transition-colors duration-300"
        >
          {t('nav.logo')}
        </Link>
        <div className="flex items-center gap-8">
          <nav className="flex gap-8">
            <Link 
              to="/" 
              className="text-white font-medium hover:text-blue-400 transition-colors duration-300"
            >
              {t('nav.home')}
            </Link>
            <Link 
              to="/cocktails" 
              className="text-white font-medium hover:text-blue-400 transition-colors duration-300"
            >
              {t('nav.cocktails')}
            </Link>
          </nav>
          <LanguageSelector />
        </div>
      </div>
    </header>
  );
};

export default Header;

