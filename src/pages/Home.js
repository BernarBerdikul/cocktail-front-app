import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './Home.css';

const Home = () => {
  const { t } = useTranslation();
  
  return (
    <div className="home">
      <div className="hero">
        <div className="container">
          <h1>{t('home.title')}</h1>
          <p>{t('home.subtitle')}</p>
          <Link to="/cocktails" className="cta-button">
            {t('home.cta')}
          </Link>
        </div>
      </div>
      
      <div className="features">
        <div className="container">
          <h2>{t('home.features.title')}</h2>
          <div className="feature-grid">
            <div className="feature-card">
              <div className="feature-icon">🍹</div>
              <h3>{t('home.features.collection.title')}</h3>
              <p>{t('home.features.collection.description')}</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📋</div>
              <h3>{t('home.features.instructions.title')}</h3>
              <p>{t('home.features.instructions.description')}</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔍</div>
              <h3>{t('home.features.search.title')}</h3>
              <p>{t('home.features.search.description')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

