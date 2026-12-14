import axios from 'axios';

/**
 * Central Axios instance configured for TheMealDB public API.
 * No API key is required for development endpoints.
 */
const mealApi = axios.create({
  baseURL: 'https://www.themealdb.com/api/json/v1/1',
  timeout: 10000,
});

/**
 * Search meals by name/keyword.
 * @param {string} query - Search keyword.
 * @returns {Promise<Array>} Array of matching meal objects (empty array if none).
 */
export const searchMeals = async (query = '') => {
  try {
    const response = await mealApi.get(`/search.php?s=${encodeURIComponent(query.trim())}`);
    return response.data?.meals ?? [];
  } catch (error) {
    throw new Error(error?.message || 'Failed to search recipes. Please try again.');
  }
};

/**
 * Fetch all available recipe categories with thumbnails.
 * @returns {Promise<Array>} Array of category objects.
 */
export const getCategories = async () => {
  try {
    const response = await mealApi.get('/categories.php');
    return response.data?.categories ?? [];
  } catch (error) {
    throw new Error(error?.message || 'Failed to load recipe categories.');
  }
};

/**
 * Fetch meals belonging to a specific category.
 * @param {string} category - Category name (e.g., "Seafood").
 * @returns {Promise<Array>} Array of meal summary objects.
 */
export const getMealsByCategory = async (category) => {
  try {
    const response = await mealApi.get(`/filter.php?c=${encodeURIComponent(category)}`);
    return response.data?.meals ?? [];
  } catch (error) {
    throw new Error(error?.message || `Failed to load meals for ${category}.`);
  }
};

/**
 * Fetch full details for a single meal by its ID.
 * @param {string} id - TheMealDB meal identifier (idMeal).
 * @returns {Promise<Object|null>} Full meal object or null if not found.
 */
export const getMealById = async (id) => {
  try {
    const response = await mealApi.get(`/lookup.php?i=${encodeURIComponent(id)}`);
    return response.data?.meals?.[0] ?? null;
  } catch (error) {
    throw new Error(error?.message || 'Failed to load meal details.');
  }
};

/**
 * Fetch a single random meal ("Surprise Me" feature).
 * @returns {Promise<Object|null>} Random meal object or null.
 */
export const getRandomMeal = async () => {
  try {
    const response = await mealApi.get('/random.php');
    return response.data?.meals?.[0] ?? null;
  } catch (error) {
    throw new Error(error?.message || 'Failed to fetch a random recipe.');
  }
};

/**
 * Defensively parse TheMealDB's strIngredient1..20 and strMeasure1..20 fields
 * into a clean list, filtering out null or empty entries.
 * @param {Object} meal - Full meal object from TheMealDB.
 * @returns {Array<{id: string, ingredient: string, measure: string}>}
 */
export const extractIngredients = (meal) => {
  if (!meal) return [];

  const items = [];
  for (let i = 1; i <= 20; i += 1) {
    const ingredient = meal[`strIngredient${i}`]?.trim();
    const measure = meal[`strMeasure${i}`]?.trim() || '';

    if (ingredient) {
      items.push({
        id: `${meal.idMeal || 'meal'}-ing-${i}`,
        ingredient,
        measure,
      });
    }
  }
  return items;
};

export default mealApi;
