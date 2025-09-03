import axios from 'axios';

// Create axios instance
const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
});

// Add request interceptor for auth token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // Redirect to login if needed
    }
    return Promise.reject(error);
  }
);

// Recipe API endpoints
export const recipeAPI = {
  // Get all recipes with filters
  getAllRecipes: (params = {}) => API.get('/recipes', { params }),
  
  // Get featured recipes
  getFeaturedRecipes: () => API.get('/recipes/featured'),
  
  // Get random recipes
  getRandomRecipes: (limit = 3) => API.get(`/recipes/random?limit=${limit}`),
  
  // Get single recipe
  getRecipe: (id) => API.get(`/recipes/${id}`),
  
  // Create new recipe
  createRecipe: (data) => API.post('/recipes', data),
  
  // Update recipe
  updateRecipe: (id, data) => API.put(`/recipes/${id}`, data),
  
  // Delete recipe
  deleteRecipe: (id) => API.delete(`/recipes/${id}`),
  
  // Add review
  addReview: (id, review) => API.post(`/recipes/${id}/review`, review),
  
  // Get cuisines
  getCuisines: () => API.get('/recipes/meta/cuisines'),
  
  // Search recipes
  searchRecipes: (query) => API.get(`/recipes?search=${encodeURIComponent(query)}`),
};

// User API endpoints
export const userAPI = {
  // Get user profile
  getProfile: (id) => API.get(`/users/${id}`),
  
  // Add to favorites
  addToFavorites: (userId, recipeId) => API.post(`/users/${userId}/favorite/${recipeId}`),
  
  // Remove from favorites
  removeFromFavorites: (userId, recipeId) => API.delete(`/users/${userId}/favorite/${recipeId}`),
  
  // Get favorites
  getFavorites: (userId) => API.get(`/users/${userId}/favorites`),
  
  // Get user's recipes
  getUserRecipes: (userId) => API.get(`/users/${userId}/recipes`),
};

// Auth API endpoints
export const authAPI = {
  // Register
  register: (data) => API.post('/auth/register', data),
  
  // Login
  login: (data) => API.post('/auth/login', data),
  
  // Get current user
  getMe: () => API.get('/auth/me'),
};

// Utility functions
export const handleApiError = (error) => {
  if (error.response) {
    // Server responded with error status
    return {
      message: error.response.data?.message || 'An error occurred',
      status: error.response.status,
      data: error.response.data,
    };
  } else if (error.request) {
    // Request made but no response
    return {
      message: 'Network error. Please check your connection.',
      status: 0,
    };
  } else {
    // Something else happened
    return {
      message: error.message || 'An unexpected error occurred',
      status: -1,
    };
  }
};

// Search and filter helpers
export const buildSearchQuery = (filters) => {
  const params = new URLSearchParams();
  
  Object.keys(filters).forEach(key => {
    if (filters[key] && filters[key] !== '' && filters[key] !== 'all') {
      if (Array.isArray(filters[key])) {
        params.append(key, filters[key].join(','));
      } else {
        params.append(key, filters[key]);
      }
    }
  });
  
  return params.toString();
};

// Format recipe data for display
export const formatRecipeData = (recipe) => {
  return {
    ...recipe,
    totalTime: recipe.prepTime + recipe.cookTime,
    formattedRating: recipe.rating ? recipe.rating.toFixed(1) : '0.0',
    ingredientCount: recipe.ingredients?.length || 0,
    instructionCount: recipe.instructions?.length || 0,
  };
};

export default API;