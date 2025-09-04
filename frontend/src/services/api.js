import axios from 'axios';

// Create axios instance with cold start handling
const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 60000, // 60 seconds for cold starts
  headers: {
    'Content-Type': 'application/json',
  },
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
    console.error('API Error:', error);
    
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
    return Promise.reject(error);
  }
);

// Wake up function for cold starts
const wakeUpServer = async () => {
  try {
    console.log('Waking up server...');
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 45000); // 45 second timeout
    
    const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}/test`, {
      signal: controller.signal,
      method: 'GET',
    });
    
    clearTimeout(timeoutId);
    
    if (response.ok) {
      console.log('Server is awake!');
      return true;
    }
  } catch (error) {
    console.error('Wake up failed:', error);
  }
  return false;
};

// Enhanced API call with retry logic
const apiCallWithRetry = async (apiCall, maxRetries = 2) => {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      console.log(`API attempt ${attempt}/${maxRetries}`);
      
      // On first attempt, try to wake up server if it fails
      if (attempt === 1) {
        return await apiCall();
      } else {
        // On retry, wake up server first
        await wakeUpServer();
        return await apiCall();
      }
    } catch (error) {
      console.error(`Attempt ${attempt} failed:`, error.message);
      
      const isLastAttempt = attempt === maxRetries;
      const isNetworkError = !error.response;
      const isTimeout = error.code === 'ECONNABORTED' || error.message.includes('timeout');
      
      if (isLastAttempt || (!isNetworkError && !isTimeout)) {
        throw error;
      }
      
      // Wait before retry (exponential backoff)
      await new Promise(resolve => setTimeout(resolve, attempt * 2000));
    }
  }
};

// Recipe API endpoints with retry logic
export const recipeAPI = {
  // Get all recipes with filters
  getAllRecipes: (params = {}) => apiCallWithRetry(() => API.get('/recipes', { params })),
  
  // Get featured recipes
  getFeaturedRecipes: () => apiCallWithRetry(() => API.get('/recipes/featured')),
  
  // Get random recipes
  getRandomRecipes: (limit = 3) => apiCallWithRetry(() => API.get(`/recipes/random?limit=${limit}`)),
  
  // Get single recipe
  getRecipe: (id) => apiCallWithRetry(() => API.get(`/recipes/${id}`)),
  
  // Create new recipe
  createRecipe: (data) => apiCallWithRetry(() => API.post('/recipes', data)),
  
  // Update recipe
  updateRecipe: (id, data) => apiCallWithRetry(() => API.put(`/recipes/${id}`, data)),
  
  // Delete recipe
  deleteRecipe: (id) => apiCallWithRetry(() => API.delete(`/recipes/${id}`)),
  
  // Add review
  addReview: (id, review) => apiCallWithRetry(() => API.post(`/recipes/${id}/review`, review)),
  
  // Get cuisines
  getCuisines: () => apiCallWithRetry(() => API.get('/recipes/meta/cuisines')),
  
  // Search recipes
  searchRecipes: (query) => apiCallWithRetry(() => API.get(`/recipes?search=${encodeURIComponent(query)}`)),
};

// User API endpoints
export const userAPI = {
  getProfile: (id) => apiCallWithRetry(() => API.get(`/users/${id}`)),
  addToFavorites: (userId, recipeId) => apiCallWithRetry(() => API.post(`/users/${userId}/favorite/${recipeId}`)),
  removeFromFavorites: (userId, recipeId) => apiCallWithRetry(() => API.delete(`/users/${userId}/favorite/${recipeId}`)),
  getFavorites: (userId) => apiCallWithRetry(() => API.get(`/users/${userId}/favorites`)),
  getUserRecipes: (userId) => apiCallWithRetry(() => API.get(`/users/${userId}/recipes`)),
};

// Auth API endpoints
export const authAPI = {
  register: (data) => apiCallWithRetry(() => API.post('/auth/register', data)),
  login: (data) => apiCallWithRetry(() => API.post('/auth/login', data)),
  getMe: () => apiCallWithRetry(() => API.get('/auth/me')),
};

// Enhanced error handling
export const handleApiError = (error) => {
  console.error('API Error Details:', error);
  
  if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
    return {
      message: 'Server is starting up (this may take 30-60 seconds on first visit). Please wait and try again.',
      status: 0,
      isTimeout: true,
    };
  }
  
  if (error.response) {
    const status = error.response.status;
    let message = error.response.data?.message || 'An error occurred';
    
    switch (status) {
      case 404:
        message = 'Resource not found';
        break;
      case 500:
        message = 'Server error. Please try again later.';
        break;
      case 503:
        message = 'Service temporarily unavailable. The server is waking up, please try again.';
        break;
      default:
        break;
    }
    
    return { message, status, data: error.response.data };
  } else if (error.request) {
    return {
      message: 'Unable to connect to server. The backend may be starting up. Please wait 30 seconds and refresh the page.',
      status: 0,
      isNetworkError: true,
    };
  } else {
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