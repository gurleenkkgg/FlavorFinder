import React, { createContext, useContext, useReducer, useCallback } from 'react';

const FavoritesContext = createContext(null);

const ACTIONS = {
  ADD_FAVORITE: 'ADD_FAVORITE',
  REMOVE_FAVORITE: 'REMOVE_FAVORITE',
  TOGGLE_FAVORITE: 'TOGGLE_FAVORITE',
};

/**
 * Reducer managing session-only favorite meals (no local database).
 */
const favoritesReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.ADD_FAVORITE: {
      const meal = action.payload;
      if (!meal?.idMeal) return state;
      const exists = state.favorites.some((item) => item.idMeal === meal.idMeal);
      if (exists) return state;
      return {
        ...state,
        favorites: [meal, ...state.favorites],
      };
    }
    case ACTIONS.REMOVE_FAVORITE: {
      const mealId = action.payload;
      return {
        ...state,
        favorites: state.favorites.filter((item) => item.idMeal !== mealId),
      };
    }
    case ACTIONS.TOGGLE_FAVORITE: {
      const meal = action.payload;
      if (!meal?.idMeal) return state;
      const exists = state.favorites.some((item) => item.idMeal === meal.idMeal);
      if (exists) {
        return {
          ...state,
          favorites: state.favorites.filter((item) => item.idMeal !== meal.idMeal),
        };
      }
      return {
        ...state,
        favorites: [meal, ...state.favorites],
      };
    }
    default:
      return state;
  }
};

/**
 * Provides favorites state and actions across all screens in the session.
 */
export const FavoritesProvider = ({ children }) => {
  const [state, dispatch] = useReducer(favoritesReducer, { favorites: [] });

  const addFavorite = useCallback((meal) => {
    dispatch({ type: ACTIONS.ADD_FAVORITE, payload: meal });
  }, []);

  const removeFavorite = useCallback((mealId) => {
    dispatch({ type: ACTIONS.REMOVE_FAVORITE, payload: mealId });
  }, []);

  const toggleFavorite = useCallback((meal) => {
    dispatch({ type: ACTIONS.TOGGLE_FAVORITE, payload: meal });
  }, []);

  const isFavorite = useCallback(
    (mealId) => state.favorites.some((item) => item.idMeal === mealId),
    [state.favorites]
  );

  return (
    <FavoritesContext.Provider
      value={{
        favorites: state.favorites,
        addFavorite,
        removeFavorite,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

/**
 * Custom hook to access FavoritesContext safely.
 */
export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};
