import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Button,
  Container,
  Card,
  CardContent,
  Skeleton,
  Alert,
  Chip,
  useTheme,
  useMediaQuery
} from '@mui/material';
import {
  TrendingUp,
  Restaurant,
  Timer,
  Star,
 RestaurantMenu,
  Search,
  Add,
  ArrowForward
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import RecipeCard from '../components/RecipeCard';
import { recipeAPI, handleApiError } from '../services/api';

const Home = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [featuredRecipes, setFeaturedRecipes] = useState([]);
  const [randomRecipes, setRandomRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadHomeData();
  }, []);

  const loadHomeData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Load featured and random recipes in parallel
      const [featuredResponse, randomResponse] = await Promise.all([
        recipeAPI.getFeaturedRecipes(),
        recipeAPI.getRandomRecipes(6)
      ]);

      setFeaturedRecipes(featuredResponse.data.data || []);
      setRandomRecipes(randomResponse.data.data || []);
    } catch (err) {
      const errorInfo = handleApiError(err);
      setError(errorInfo.message);
      console.error('Error loading home data:', err);
    } finally {
      setLoading(false);
    }
  };

  const features = [
    {
      icon: <Search sx={{ fontSize: 40 }} />,
      title: 'Discover Recipes',
      description: 'Search through thousands of delicious recipes from around the world',
      action: () => navigate('/search')
    },
    {
      icon: <Add sx={{ fontSize: 40 }} />,
      title: 'Share Your Recipes',
      description: 'Upload and share your favorite recipes with the community',
      action: () => navigate('/add-recipe')
    },
    {
      icon: <Star sx={{ fontSize: 40 }} />,
      title: 'Rate & Review',
      description: 'Help others find the best recipes by rating and reviewing',
      action: () => navigate('/search')
    },
    {
      icon: <RestaurantMenu sx={{ fontSize: 40 }} />,
      title: 'Learn & Improve',
      description: 'Follow step-by-step instructions and improve your cooking skills',
      action: () => navigate('/search')
    }
  ];

  const cuisineCategories = [
    { name: 'Italian', color: '#e74c3c', emoji: '🍝' },
    { name: 'Asian', color: '#f39c12', emoji: '🍜' },
    { name: 'Mexican', color: '#27ae60', emoji: '🌮' },
    { name: 'Indian', color: '#9b59b6', emoji: '🍛' },
    { name: 'American', color: '#3498db', emoji: '🍔' },
    { name: 'French', color: '#e67e22', emoji: '🥐' }
  ];

  const quickStats = [
    { icon: <Restaurant />, number: '10,000+', label: 'Recipes' },
    { icon: <Timer />, number: '500+', label: 'Quick Meals' },
    { icon: <Star />, number: '50,000+', label: 'Reviews' },
    { icon: <RestaurantMenu/>, number: '5,000+', label: 'Chefs' }
  ];

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert 
          severity="error" 
          action={
            <Button color="inherit" size="small" onClick={loadHomeData}>
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      </Container>
    );
  }

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          py: { xs: 6, md: 10 },
          mb: 6,
          borderRadius: '0 0 50px 50px',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography
                variant="h2"
                component="h1"
                gutterBottom
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
                  lineHeight: 1.1,
                  mb: 2
                }}
              >
                Discover Your Next
                <Box
                  component="span"
                  sx={{
                    background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    display: 'block'
                  }}
                >
                  Favorite Recipe
                </Box>
              </Typography>
              
              <Typography
                variant="h6"
                sx={{
                  mb: 4,
                  opacity: 0.9,
                  fontSize: { xs: '1.1rem', md: '1.3rem' },
                  lineHeight: 1.5
                }}
              >
                Join thousands of food lovers sharing and discovering amazing recipes from around the world
              </Typography>

              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  size="large"
                  onClick={() => navigate('/search')}
                  endIcon={<Search />}
                  sx={{
                    background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
                    px: 4,
                    py: 1.5,
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 8px 25px rgba(0,0,0,0.2)'
                    },
                    transition: 'all 0.3s ease'
                  }}
                >
                  Explore Recipes
                </Button>
                
                <Button
                  variant="outlined"
                  size="large"
                  onClick={() => navigate('/add-recipe')}
                  endIcon={<Add />}
                  sx={{
                    borderColor: 'rgba(255,255,255,0.5)',
                    color: 'white',
                    px: 4,
                    py: 1.5,
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    '&:hover': {
                      borderColor: 'white',
                      backgroundColor: 'rgba(255,255,255,0.1)',
                      transform: 'translateY(-2px)'
                    },
                    transition: 'all 0.3s ease'
                  }}
                >
                  Add Recipe
                </Button>
              </Box>

              {/* Quick Stats */}
              <Grid container spacing={3} sx={{ mt: 4 }}>
                {quickStats.map((stat, index) => (
                  <Grid item xs={6} sm={3} key={index}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Box sx={{ color: '#4ecdc4', mb: 1 }}>
                        {stat.icon}
                      </Box>
                      <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
                        {stat.number}
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.8 }}>
                        {stat.label}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  position: 'relative',
                  textAlign: 'center',
                  '& img': {
                    maxWidth: '100%',
                    height: 'auto',
                    borderRadius: 4,
                    boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
                  }
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop&crop=center"
                  alt="Delicious food"
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="lg">
        {/* Cuisine Categories */}
        <Box sx={{ mb: 6 }}>
          <Typography
            variant="h3"
            component="h2"
            gutterBottom
            sx={{ textAlign: 'center', mb: 4, fontWeight: 600 }}
          >
            Explore by Cuisine
          </Typography>
          
          <Grid container spacing={2} justifyContent="center">
            {cuisineCategories.map((cuisine) => (
              <Grid item key={cuisine.name}>
                <Chip
                  label={`${cuisine.emoji} ${cuisine.name}`}
                  onClick={() => navigate(`/search?cuisine=${cuisine.name}`)}
                  sx={{
                    backgroundColor: cuisine.color,
                    color: 'white',
                    fontSize: '1rem',
                    fontWeight: 600,
                    py: 2,
                    px: 1,
                    height: 'auto',
                    '&:hover': {
                      transform: 'scale(1.05)',
                      boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
                    },
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }}
                />
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Featured Recipes */}
        <Box sx={{ mb: 6 }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 3
            }}
          >
            <Box>
              <Typography
                variant="h3"
                component="h2"
                gutterBottom
                sx={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}
              >
                <TrendingUp sx={{ color: theme.palette.primary.main }} />
                Featured Recipes
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Our most popular and highly-rated recipes
              </Typography>
            </Box>
            
            <Button
              endIcon={<ArrowForward />}
              onClick={() => navigate('/search?sort=rating')}
              sx={{ display: { xs: 'none', sm: 'flex' } }}
            >
              View All
            </Button>
          </Box>

          {loading ? (
            <Grid container spacing={3}>
              {[...Array(6)].map((_, index) => (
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
          ) : (
            <Grid container spacing={3}>
              {featuredRecipes.slice(0, 6).map((recipe) => (
                <Grid item xs={12} sm={6} md={4} key={recipe._id}>
                  <RecipeCard recipe={recipe} />
                </Grid>
              ))}
            </Grid>
          )}
        </Box>

        {/* Random Recipes */}
        <Box sx={{ mb: 6 }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 3
            }}
          >
            <Box>
              <Typography
                variant="h3"
                component="h2"
                gutterBottom
                sx={{ fontWeight: 600 }}
              >
                Discover Something New
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Random recipes to inspire your next meal
              </Typography>
            </Box>
            
            <Button
              endIcon={<ArrowForward />}
              onClick={loadHomeData}
              variant="outlined"
            >
              Refresh
            </Button>
          </Box>

          {loading ? (
            <Grid container spacing={3}>
              {[...Array(6)].map((_, index) => (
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
          ) : (
            <Grid container spacing={3}>
              {randomRecipes.map((recipe) => (
                <Grid item xs={12} sm={6} md={4} key={recipe._id}>
                  <RecipeCard recipe={recipe} compact />
                </Grid>
              ))}
            </Grid>
          )}
        </Box>

        {/* Features Section */}
        <Box sx={{ mb: 6 }}>
          <Typography
            variant="h3"
            component="h2"
            gutterBottom
            sx={{ textAlign: 'center', mb: 4, fontWeight: 600 }}
          >
            Why Choose RecipeHub?
          </Typography>
          
          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    textAlign: 'center',
                    p: 3,
                    cursor: 'pointer',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 12px 40px rgba(0,0,0,0.15)'
                    },
                    transition: 'all 0.3s ease'
                  }}
                  onClick={feature.action}
                >
                  <Box
                    sx={{
                      color: theme.palette.primary.main,
                      mb: 2,
                      '& svg': {
                        fontSize: 48
                      }
                    }}
                  >
                    {feature.icon}
                  </Box>
                  <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {feature.description}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* CTA Section */}
        <Box
          sx={{
            background: 'linear-gradient(135deg, #ff6b6b 0%, #4ecdc4 100%)',
            borderRadius: 4,
            p: { xs: 4, md: 6 },
            textAlign: 'center',
            color: 'white',
            mb: 4
          }}
        >
          <Typography
            variant="h3"
            component="h2"
            gutterBottom
            sx={{ fontWeight: 700, mb: 2 }}
          >
            Ready to Start Cooking?
          </Typography>
          <Typography
            variant="h6"
            sx={{ mb: 4, opacity: 0.9 }}
          >
            Join our community of food lovers and start sharing your culinary creations
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/add-recipe')}
              sx={{
                backgroundColor: 'rgba(255,255,255,0.2)',
                color: 'white',
                px: 4,
                py: 1.5,
                fontSize: '1.1rem',
                fontWeight: 600,
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.3)',
                  transform: 'translateY(-2px)'
                },
                transition: 'all 0.3s ease'
              }}
            >
              Share Your Recipe
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => navigate('/search')}
              sx={{
                borderColor: 'rgba(255,255,255,0.5)',
                color: 'white',
                px: 4,
                py: 1.5,
                fontSize: '1.1rem',
                fontWeight: 600,
                '&:hover': {
                  borderColor: 'white',
                  backgroundColor: 'rgba(255,255,255,0.1)'
                }
              }}
            >
              Browse Recipes
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Home;