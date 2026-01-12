import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import './CocktailDetail.css';

const CocktailDetail = () => {
  const { id } = useParams();
  const { t } = useTranslation();
  const [cocktail, setCocktail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

useEffect(() => {
  const controller = new AbortController();

  (async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await axios.get(
        `https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`,
        { signal: controller.signal }
      );

      if (response.data.drinks?.length) setCocktail(response.data.drinks[0]);
      else setError(t('cocktailDetail.notFound'));
    } catch (err) {
      if (err.name !== 'CanceledError' && err.name !== 'AbortError') {
        setError(t('cocktailDetail.error'));
        console.error(err);
      }
    } finally {
      setLoading(false);
    }
  })();
  return () => controller.abort();
}, [id, t]);

  const getIngredients = () => {
    if (!cocktail) return [];
    
    const ingredients = [];
    for (let i = 1; i <= 15; i++) {
      const ingredient = cocktail[`strIngredient${i}`];
      const measure = cocktail[`strMeasure${i}`];
      
      if (ingredient && ingredient.trim()) {
        ingredients.push({
          name: ingredient.trim(),
          measure: measure ? measure.trim() : ''
        });
      }
    }
    return ingredients;
  };

  if (loading) {
    return (
      <div className="cocktail-detail">
        <div className="container">
          <div className="loading">{t('cocktailDetail.loading')}</div>
        </div>
      </div>
    );
  }

  if (error || !cocktail) {
    return (
      <div className="cocktail-detail">
        <div className="container">
          <div className="error">{error || t('cocktailDetail.notFound')}</div>
          <Link to="/cocktails" className="back-link">{t('cocktailDetail.backToCocktails')}</Link>
        </div>
      </div>
    );
  }

  const ingredients = getIngredients();

  return (
    <div className="cocktail-detail">
      <div className="container">
        <Link to="/cocktails" className="back-link">{t('cocktailDetail.backToCocktails')}</Link>
        
        <div className="detail-content">
          <div className="cocktail-image-large">
            <img src={cocktail.strDrinkThumb} alt={cocktail.strDrink} />
          </div>
          
          <div className="cocktail-details">
            <h1>{cocktail.strDrink}</h1>
            
            <div className="cocktail-meta">
              <span className="category">{cocktail.strCategory}</span>
              <span className="alcoholic">{cocktail.strAlcoholic}</span>
              {cocktail.strGlass && <span className="glass">{t('cocktailDetail.servedIn', { glass: cocktail.strGlass })}</span>}
            </div>

            <div className="ingredients-section">
              <h2>{t('cocktailDetail.ingredients')}</h2>
              <ul className="ingredients-list">
                {ingredients.map((ingredient, index) => (
                  <li key={index} className="ingredient-item">
                    <span className="measure">{ingredient.measure}</span>
                    <span className="name">{ingredient.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            {cocktail.strInstructions && (
              <div className="instructions-section">
                <h2>{t('cocktailDetail.instructions')}</h2>
                <p className="instructions">{cocktail.strInstructions}</p>
              </div>
            )}

            {cocktail.strTags && (
              <div className="tags-section">
                <h3>{t('cocktailDetail.tags')}</h3>
                <div className="tags">
                  {cocktail.strTags.split(',').map((tag, index) => (
                    <span key={index} className="tag">{tag.trim()}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CocktailDetail;

