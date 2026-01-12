import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import './CocktailList.css';

const CocktailList = () => {
  const { t } = useTranslation();
  const [cocktails, setCocktails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchLetter, setSearchLetter] = useState('a');

  const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('');

  const fetchCocktails = useCallback(async (letter) => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(`https://www.thecocktaildb.com/api/json/v1/1/search.php?f=${letter}`);
      setCocktails(response.data.drinks || []);
    } catch (err) {
      setError(t('cocktailList.error'));
      console.error('Error fetching cocktails:', err);
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    fetchCocktails(searchLetter);
  }, [searchLetter, fetchCocktails]);

  const handleLetterClick = (letter) => {
    setSearchLetter(letter);
  };

  if (loading) {
    return (
      <div className="cocktail-list">
        <div className="container">
          <div className="loading">{t('cocktailList.loading')}</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="cocktail-list">
        <div className="container">
          <div className="error">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="cocktail-list">
      <div className="container">
        <h1>{t('cocktailList.title')}</h1>
        
        <div className="alphabet-filter">
          <h3>{t('cocktailList.browseByLetter')}</h3>
          <div className="letter-buttons">
            {alphabet.map(letter => (
              <button
                key={letter}
                className={`letter-btn ${searchLetter === letter ? 'active' : ''}`}
                onClick={() => handleLetterClick(letter)}
              >
                {letter.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="cocktails-grid">
          {cocktails.length > 0 ? (
            cocktails.map(cocktail => (
              <div key={cocktail.idDrink} className="cocktail-card">
                <Link to={`/cocktail/${cocktail.idDrink}`} className="cocktail-link">
                  <div className="cocktail-image">
                    <img 
                      src={cocktail.strDrinkThumb} 
                      alt={cocktail.strDrink}
                      loading="lazy"
                    />
                  </div>
                  <div className="cocktail-info">
                    <h3>{cocktail.strDrink}</h3>
                    <p className="cocktail-category">{cocktail.strCategory}</p>
                    <p className="cocktail-type">{cocktail.strAlcoholic}</p>
                  </div>
                </Link>
              </div>
            ))
          ) : (
            <div className="no-results">
              <p>{t('cocktailList.noResults', { letter: searchLetter.toUpperCase() })}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CocktailList;

