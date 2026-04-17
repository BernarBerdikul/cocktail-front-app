import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './Home.css';
import { SimpleGrid } from '@mantine/core';

const Home = () => {
  const { t } = useTranslation();
  
  return (
    <div className="min-h-[calc(100vh-140px)]">
      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white py-16 text-center">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">{t('home.title')}</h1>
          <p className="text-xl mb-8 opacity-90">{t('home.subtitle')}</p>
          <Link 
            to="/cocktails" 
            className="inline-block bg-blue-500 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:bg-blue-600 hover:-translate-y-0.5 hover:shadow-lg"
          >
            {t('home.cta')}
          </Link>
        </div>
      </div>
      
      <div className="features">
        <div className="container">
          <h2>{t('home.features.title')}</h2>
          <SimpleGrid cols={3} spacing="xl">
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
          </SimpleGrid>
        </div>
      </div>
    </div>
  );
};

export default Home;

