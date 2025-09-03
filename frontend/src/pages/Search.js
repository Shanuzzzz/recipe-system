import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Typography,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Chip,
  Card,
  CardContent,
  Skeleton,
  Alert,
  Pagination,
  Slider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  useTheme,
  useMediaQuery,
  Drawer,
  IconButton
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList,
  Clear,
  ExpandMore,
  Tune
} from '@mui/icons-material';
import { useNavigate, useSearchParams } from 'react-router-dom';
import RecipeCard from '../components/RecipeCard';
import { recipeAPI, handleApiError } from '../services/api';

const Search = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [searchParams, setSearchParams] = useSearchParams();

  // State
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Filter states
  const [filters, setFilters] = useState({
    search: searchParams.get('q') || '',
    cuisine: searchParams.get('cuisine') || 'all',
    difficulty: searchParams.get('difficulty') || 'all',
    maxTime: parseInt(searchParams.get('maxTime')) || 120,
    dietary: searchParams.get('dietary') || '',
    sort: searchParams.get('sort') || 'newest'
  });

  // Filter options
  const cuisineOptions = [
    'all', 'Italian', 'Asian', 'Mexican', 'Indian', 'American', 'French', 
    'Mediterranean', 'Thai', 'Chinese', 'Japanese', 'Korean', 'Greek'
  ];

  const difficultyOptions = [
    { value: 'all', label: 'All Levels' },
    { value: 'Easy', label: 'Easy' },
    { value: 'Medium', label: 'Medium' },
    { value: 'Hard', label: 'Hard' }
  ];

  const dietaryOptions = [
    'Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 
    'Keto', 'Paleo', 'Low-Carb'
  ];

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'time-asc', label: 'Quick to Cook' },
    { value: 'time-desc', label: 'Longest to Cook' }
  ];

  useEffect(() => {
    searchRecipes();
  }, [currentPage]);

  useEffect(() => {
    // Update filters from URL params
    const newFilters = {
      search: searchParams.get('q') || '',
      cuisine: searchParams.get('cuisine') || 'all',
      difficulty: searchParams.get('difficulty') || 'all',
      maxTime: parseInt(searchParams.get('maxTime')) || 120,
      dietary: searchParams.get('dietary') || '',
      sort: searchParams.get('sort') || 'newest'
    };
    setFilters(newFilters);
    
    if (Object.keys(Object.fromEntries(searchParams)).length > 0) {
      searchRecipes();
    }
  }, [searchParams]);

  const searchRecipes = async () => {
    try {
      setLoading(true);
      setError(null);

      const params = {
        page: currentPage,
        limit: 12,
        ...filters
      };

      // Clean up params
      Object.keys(params).forEach(key => {
        if (params[key] === '' || params[key] === 'all') {
          delete params[key];
        }
      });

      const response = await recipeAPI.getAllRecipes(params);
      const data = response.data;

      setRecipes(data.data || []);
      setTotalPages(data.pagination?.totalPages || 1);
    } catch (err) {
      const errorInfo = handleApiError(err);
      setError(errorInfo.message);
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const applyFilters = () => {
    setCurrentPage(1);
    
    // Update URL params
    const params = new URLSearchParams();
    Object.keys(filters).forEach(key => {
      if (filters[key] && filters[key] !== 'all' && filters[key] !== '') {
        params.set(key, filters[key]);
      }
    });
    
    setSearchParams(params);
    setFiltersOpen(false);
  };

  const clearFilters = () => {
    const clearedFilters = {
      search: '',
      cuisine: 'all',
      difficulty: 'all',
      maxTime: 120,
      dietary: '',
      sort: 'newest'
    };
    setFilters(clearedFilters);
    setSearchParams({});
    setCurrentPage(1);
  };

  const handlePageChange = (event, page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (filters.search) count++;
    if (filters.cuisine !== 'all') count++;
    if (filters.difficulty !== 'all') count++;
    if (filters.maxTime !== 120) count++;
    if (filters.dietary) count++;
    return count;
  };

  const FilterPanel = () => (
    <Card sx={{ p: 3, position: 'sticky', top: 20 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Filters
        </Typography>
        {getActiveFilterCount() > 0 && (
          <Button
            size="small"
            onClick={clearFilters}
            startIcon={<Clear />}
            color="error"
          >
            Clear All
          </Button>
        )}
      </Box>

      {/* Search Input */}
      <TextField
        fullWidth
        label="Search recipes or ingredients"
        value={filters.search}
        onChange={(e) => handleFilterChange('search', e.target.value)}
        sx={{ mb: 3 }}
        InputProps={{
          startAdornment: <SearchIcon sx={{ color: 'text.secondary', mr: 1 }} />
        }}
      />

      {/* Cuisine Filter */}
      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>Cuisine</InputLabel>
        <Select
          value={filters.cuisine}
          label="Cuisine"
          onChange={(e) => handleFilterChange('cuisine', e.target.value)}
        >
          {cuisineOptions.map((cuisine) => (
            <MenuItem key={cuisine} value={cuisine}>
              {cuisine === 'all' ? 'All Cuisines' : cuisine}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Difficulty Filter */}
      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>Difficulty</InputLabel>
        <Select
          value={filters.difficulty}
          label="Difficulty"
          onChange={(e) => handleFilterChange('difficulty', e.target.value)}
        >
          {difficultyOptions.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Cooking Time Slider */}
      <Typography gutterBottom sx={{ fontWeight: 500 }}>
        Max Cooking Time: {filters.maxTime} minutes
      </Typography>
      <Slider
        value={filters.maxTime}
        onChange={(e, value) => handleFilterChange('maxTime', value)}
        min={10}
        max={240}
        step={10}
        marks={[
          { value: 10, label: '10m' },
          { value: 60, label: '1h' },
          { value: 120, label: '2h' },
          { value: 240, label: '4h' }
        ]}
        sx={{ mb: 3 }}
      />

      {/* Dietary Restrictions */}
      <Typography gutterBottom sx={{ fontWeight: 500 }}>
        Dietary Preferences
      </Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
        {dietaryOptions.map((diet) => (
          <Chip
            key={diet}
            label={diet}
            onClick={() => {
              const currentDietary = filters.dietary ? filters.dietary.split(',') : [];
              const newDietary = currentDietary.includes(diet)
                ? currentDietary.filter(d => d !== diet)
                : [...currentDietary, diet];
              handleFilterChange('dietary', newDietary.join(','));
            }}
            color={filters.dietary?.includes(diet) ? 'primary' : 'default'}
            variant={filters.dietary?.includes(diet) ? 'filled' : 'outlined'}
            size="small"
          />
        ))}
      </Box>

      {/* Sort Options */}
      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>Sort By</InputLabel>
        <Select
          value={filters.sort}
          label="Sort By"
          onChange={(e) => handleFilterChange('sort', e.target.value)}
        >
          {sortOptions.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Apply Filters Button */}
      <Button
        fullWidth
        variant="contained"
        onClick={applyFilters}
        size="large"
        sx={{ fontWeight: 600 }}
      >
        Apply Filters
      </Button>
    </Card>
  );

  return (
    <Box>
      {/* Search Header */}
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h3"
          component="h1"
          gutterBottom
          sx={{ fontWeight: 600, textAlign: { xs: 'center', md: 'left' } }}
        >
          Search Recipes
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ textAlign: { xs: 'center', md: 'left' } }}
        >
          Find your perfect recipe from thousands of delicious options
        </Typography>
      </Box>

      {/* Mobile Filter Button */}
      {isMobile && (
        <Box sx={{ mb: 3 }}>
          <Button
            fullWidth
            variant="outlined"
            onClick={() => setFiltersOpen(true)}
            startIcon={<Tune />}
            size="large"
          >
            Filters {getActiveFilterCount() > 0 && `(${getActiveFilterCount()})`}
          </Button>
        </Box>
      )}

      <Grid container spacing={4}>
        {/* Desktop Filters Sidebar */}
        {!isMobile && (
          <Grid item md={3}>
            <FilterPanel />
          </Grid>
        )}

        {/* Results */}
        <Grid item xs={12} md={9}>
          {/* Results Header */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6" color="text.secondary">
              {loading ? 'Searching...' : `${recipes.length} recipes found`}
            </Typography>
            
            {/* Quick Sort (Mobile) */}
            {isMobile && (
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <Select
                  value={filters.sort}
                  onChange={(e) => {
                    handleFilterChange('sort', e.target.value);
                    applyFilters();
                  }}
                  displayEmpty
                >
                  {sortOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
          </Box>

          {/* Active Filters */}
          {getActiveFilterCount() > 0 && (
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle2" gutterBottom>
                Active Filters:
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {filters.search && (
                  <Chip
                    label={`Search: ${filters.search}`}
                    onDelete={() => handleFilterChange('search', '')}
                    size="small"
                  />
                )}
                {filters.cuisine !== 'all' && (
                  <Chip
                    label={`Cuisine: ${filters.cuisine}`}
                    onDelete={() => handleFilterChange('cuisine', 'all')}
                    size="small"
                  />
                )}
                {filters.difficulty !== 'all' && (
                  <Chip
                    label={`Difficulty: ${filters.difficulty}`}
                    onDelete={() => handleFilterChange('difficulty', 'all')}
                    size="small"
                  />
                )}
                {filters.maxTime !== 120 && (
                  <Chip
                    label={`Max Time: ${filters.maxTime}m`}
                    onDelete={() => handleFilterChange('maxTime', 120)}
                    size="small"
                  />
                )}
                {filters.dietary && (
                  <Chip
                    label={`Dietary: ${filters.dietary}`}
                    onDelete={() => handleFilterChange('dietary', '')}
                    size="small"
                  />
                )}
              </Box>
            </Box>
          )}

          {/* Error State */}
          {error && (
            <Alert 
              severity="error" 
              sx={{ mb: 3 }}
              action={
                <Button color="inherit" size="small" onClick={searchRecipes}>
                  Retry
                </Button>
              }
            >
              {error}
            </Alert>
          )}

          {/* Loading State */}
          {loading ? (
            <Grid container spacing={3}>
              {[...Array(12)].map((_, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Card>
                    <Skeleton variant="rectangular" height={220} />
                    <CardContent>
                      <Skeleton variant="text" height={32} />
                      <Skeleton variant="text" height={60} />
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
                        <Skeleton variant="text" width={80} />
                        <Skeleton variant="text" width={60} />
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          ) : recipes.length === 0 ? (
            /* No Results */
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <Typography variant="h5" gutterBottom>
                No recipes found
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                Try adjusting your search criteria or browse all recipes
              </Typography>
              <Button
                variant="contained"
                onClick={clearFilters}
                size="large"
              >
                Clear Filters
              </Button>
            </Box>
          ) : (
            /* Recipe Results */
            <>
              <Grid container spacing={3}>
                {recipes.map((recipe) => (
                  <Grid item xs={12} sm={6} md={4} key={recipe._id}>
                    <RecipeCard recipe={recipe} />
                  </Grid>
                ))}
              </Grid>

              {/* Pagination */}
              {totalPages > 1 && (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                  <Pagination
                    count={totalPages}
                    page={currentPage}
                    onChange={handlePageChange}
                    color="primary"
                    size="large"
                    showFirstButton
                    showLastButton
                  />
                </Box>
              )}
            </>
          )}
        </Grid>
      </Grid>

      {/* Mobile Filters Drawer */}
      <Drawer
        anchor="bottom"
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        PaperProps={{
          sx: {
            height: '90vh',
            borderRadius: '16px 16px 0 0',
            p: 2
          }
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Filter Recipes
          </Typography>
          <IconButton onClick={() => setFiltersOpen(false)}>
            <Clear />
          </IconButton>
        </Box>
        <FilterPanel />
      </Drawer>
    </Box>
  );
};

export default Search;