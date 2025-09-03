import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  Button,
  Rating,
  Avatar,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  TextField,
  Alert,
  Skeleton,
  Container,
  useTheme,
  useMediaQuery
} from '@mui/material';
import {
  AccessTime,
  Restaurant,
  Person,
  CheckCircle,
  Favorite,
  FavoriteBorder,
  Share,
  Print,
  Star,
  LocalDining
} from '@mui/icons-material';
import { useParams, useNavigate } from 'react-router-dom';
import { recipeAPI, handleApiError } from '../services/api';

const RecipeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFavorited, setIsFavorited] = useState(false);
  const [reviewData, setReviewData] = useState({
    rating: 5,
    comment: '',
    userName: 'Anonymous'
  });
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    loadRecipe();
  }, [id]);

  const loadRecipe = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await recipeAPI.getRecipe(id);
      setRecipe(response.data.data);
    } catch (err) {
      const errorInfo = handleApiError(err);
      setError(errorInfo.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFavoriteToggle = async () => {
    // Mock favorite toggle - replace with real implementation
    setIsFavorited(!isFavorited);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: recipe.title,
          text: recipe.description,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      // You could show a toast notification here
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setSubmittingReview(true);
      
      await recipeAPI.addReview(id, reviewData);
      
      // Reload recipe to show new review
      await loadRecipe();
      
      // Reset form
      setReviewData({
        rating: 5,
        comment: '',
        userName: 'Anonymous'
      });
      
    } catch (err) {
      const errorInfo = handleApiError(err);
      console.error('Error submitting review:', errorInfo.message);
    } finally {
      setSubmittingReview(false);
    }
  };

  const formatTime = (minutes) => {
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'easy': return theme.palette.success.main;
      case 'medium': return theme.palette.warning.main;
      case 'hard': return theme.palette.error.main;
      default: return theme.palette.grey[500];
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={8}>
            <Skeleton variant="rectangular" height={400} sx={{ borderRadius: 2, mb: 3 }} />
            <Skeleton variant="text" height={60} />
            <Skeleton variant="text" height={40} />
            <Box sx={{ display: 'flex', gap: 2, my: 2 }}>
              <Skeleton variant="rectangular" width={100} height={40} />
              <Skeleton variant="rectangular" width={100} height={40} />
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 2 }} />
          </Grid>
        </Grid>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg">
        <Alert 
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={loadRecipe}>
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      </Container>
    );
  }

  if (!recipe) {
    return (
      <Container maxWidth="lg">
        <Alert severity="info">
          Recipe not found
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Grid container spacing={4}>
        {/* Main Content */}
        <Grid item xs={12} md={8}>
          {/* Recipe Image */}
          <Box
            sx={{
              position: 'relative',
              borderRadius: 2,
              overflow: 'hidden',
              mb: 3,
              height: { xs: 250, md: 400 }
            }}
          >
            <img
              src={recipe.image || 'https://via.placeholder.com/800x400?text=Recipe+Image'}
              alt={recipe.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
            />
            
            {/* Action buttons overlay */}
            <Box
              sx={{
                position: 'absolute',
                top: 16,
                right: 16,
                display: 'flex',
                gap: 1
              }}
            >
              <Button
                variant="contained"
                onClick={handleFavoriteToggle}
                sx={{
                  minWidth: 'auto',
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  color: isFavorited ? theme.palette.error.main : theme.palette.grey[600],
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 1)',
                  }
                }}
              >
                {isFavorited ? <Favorite /> : <FavoriteBorder />}
              </Button>
              
              <Button
                variant="contained"
                onClick={handleShare}
                sx={{
                  minWidth: 'auto',
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  color: theme.palette.grey[600],
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 1)',
                  }
                }}
              >
                <Share />
              </Button>
              
              <Button
                variant="contained"
                onClick={handlePrint}
                sx={{
                  minWidth: 'auto',
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  color: theme.palette.grey[600],
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 1)',
                  }
                }}
              >
                <Print />
              </Button>
            </Box>
          </Box>

          {/* Recipe Title and Info */}
          <Box sx={{ mb: 3 }}>
            <Typography
              variant="h3"
              component="h1"
              gutterBottom
              sx={{
                fontWeight: 700,
                fontSize: { xs: '2rem', md: '3rem' },
                lineHeight: 1.1
              }}
            >
              {recipe.title}
            </Typography>

            <Typography
              variant="h6"
              color="text.secondary"
              sx={{ mb: 3, lineHeight: 1.5 }}
            >
              {recipe.description}
            </Typography>

            {/* Recipe Stats */}
            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Grid item xs={6} sm={3}>
                <Card sx={{ textAlign: 'center', p: 2 }}>
                  <AccessTime sx={{ color: theme.palette.primary.main, mb: 1 }} />
                  <Typography variant="body2" color="text.secondary">
                    Prep Time
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {formatTime(recipe.prepTime)}
                  </Typography>
                </Card>
              </Grid>
              
              <Grid item xs={6} sm={3}>
                <Card sx={{ textAlign: 'center', p: 2 }}>
                  <LocalDining sx={{ color: theme.palette.primary.main, mb: 1 }} />
                  <Typography variant="body2" color="text.secondary">
                    Cook Time
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {formatTime(recipe.cookTime)}
                  </Typography>
                </Card>
              </Grid>
              
              <Grid item xs={6} sm={3}>
                <Card sx={{ textAlign: 'center', p: 2 }}>
                  <Restaurant sx={{ color: theme.palette.primary.main, mb: 1 }} />
                  <Typography variant="body2" color="text.secondary">
                    Servings
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {recipe.servings}
                  </Typography>
                </Card>
              </Grid>
              
              <Grid item xs={6} sm={3}>
                <Card sx={{ textAlign: 'center', p: 2 }}>
                  <Star sx={{ color: theme.palette.primary.main, mb: 1 }} />
                  <Typography variant="body2" color="text.secondary">
                    Rating
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {recipe.rating?.toFixed(1) || '0.0'}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      ({recipe.totalRatings || 0})
                    </Typography>
                  </Box>
                </Card>
              </Grid>
            </Grid>

            {/* Tags */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
              <Chip
                label={recipe.difficulty}
                sx={{
                  backgroundColor: getDifficultyColor(recipe.difficulty),
                  color: 'white',
                  fontWeight: 600
                }}
              />
              <Chip
                label={recipe.cuisine}
                color="primary"
                variant="outlined"
              />
              {recipe.dietaryRestrictions?.map((diet) => (
                <Chip
                  key={diet}
                  label={diet}
                  color="secondary"
                  variant="outlined"
                />
              ))}
            </Box>

            {/* Author */}
            {recipe.createdBy && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2, backgroundColor: theme.palette.grey[50], borderRadius: 2 }}>
                <Avatar
                  src={recipe.createdBy.avatar}
                  alt={recipe.createdBy.name}
                  sx={{ width: 50, height: 50 }}
                >
                  <Person />
                </Avatar>
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    {recipe.createdBy.name}
                  </Typography>
                  {recipe.createdBy.bio && (
                    <Typography variant="body2" color="text.secondary">
                      {recipe.createdBy.bio}
                    </Typography>
                  )}
                </Box>
              </Box>
            )}
          </Box>

          {/* Instructions */}
          <Card sx={{ mb: 4 }}>
            <CardContent>
              <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}>
                <CheckCircle sx={{ color: theme.palette.primary.main }} />
                Instructions
              </Typography>
              <List>
                {recipe.instructions?.map((instruction, index) => (
                  <ListItem key={index} sx={{ alignItems: 'flex-start', px: 0 }}>
                    <ListItemIcon sx={{ mt: 1 }}>
                      <Chip
                        label={instruction.step || index + 1}
                        size="small"
                        color="primary"
                        sx={{ fontWeight: 600 }}
                      />
                    </ListItemIcon>
                    <ListItemText
                      primary={instruction.instruction || instruction}
                      sx={{
                        '& .MuiListItemText-primary': {
                          fontSize: '1.1rem',
                          lineHeight: 1.6
                        }
                      }}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>

          {/* Reviews Section */}
          <Card>
            <CardContent>
              <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                Reviews ({recipe.reviews?.length || 0})
              </Typography>

              {/* Add Review Form */}
              <Box component="form" onSubmit={handleReviewSubmit} sx={{ mb: 4, p: 3, backgroundColor: theme.palette.grey[50], borderRadius: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Add Your Review
                </Typography>
                
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" gutterBottom>
                    Rating
                  </Typography>
                  <Rating
                    value={reviewData.rating}
                    onChange={(e, value) => setReviewData(prev => ({ ...prev, rating: value }))}
                    size="large"
                  />
                </Box>

                <TextField
                  fullWidth
                  label="Your Name"
                  value={reviewData.userName}
                  onChange={(e) => setReviewData(prev => ({ ...prev, userName: e.target.value }))}
                  sx={{ mb: 2 }}
                />

                <TextField
                  fullWidth
                  label="Your Review"
                  multiline
                  rows={4}
                  value={reviewData.comment}
                  onChange={(e) => setReviewData(prev => ({ ...prev, comment: e.target.value }))}
                  sx={{ mb: 2 }}
                />

                <Button
                  type="submit"
                  variant="contained"
                  disabled={submittingReview}
                  size="large"
                >
                  {submittingReview ? 'Submitting...' : 'Submit Review'}
                </Button>
              </Box>

              {/* Reviews List */}
              {recipe.reviews?.map((review, index) => (
                <Box key={index}>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mb: 2 }}>
                    <Avatar sx={{ width: 40, height: 40 }}>
                      {review.userName?.charAt(0) || 'A'}
                    </Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                          {review.userName || 'Anonymous'}
                        </Typography>
                        <Rating value={review.rating} readOnly size="small" />
                        <Typography variant="caption" color="text.secondary">
                          {new Date(review.date).toLocaleDateString()}
                        </Typography>
                      </Box>
                      {review.comment && (
                        <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                          {review.comment}
                        </Typography>
                      )}
                    </Box>
                  </Box>
                  {index < recipe.reviews.length - 1 && <Divider sx={{ my: 2 }} />}
                </Box>
              ))}

              {recipe.reviews?.length === 0 && (
                <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
                  No reviews yet. Be the first to review this recipe!
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Sidebar */}
        <Grid item xs={12} md={4}>
          {/* Ingredients */}
          <Card sx={{ position: 'sticky', top: 20 }}>
            <CardContent>
              <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}>
                <Restaurant sx={{ color: theme.palette.primary.main }} />
                Ingredients
              </Typography>
              
              <List dense>
                {recipe.ingredients?.map((ingredient, index) => (
                  <ListItem key={index} sx={{ px: 0 }}>
                    <ListItemIcon>
                      <CheckCircle sx={{ color: theme.palette.success.main, fontSize: 20 }} />
                    </ListItemIcon>
                    <ListItemText
                      primary={`${ingredient.amount} ${ingredient.unit} ${ingredient.name}`}
                      sx={{
                        '& .MuiListItemText-primary': {
                          fontSize: '1rem'
                        }
                      }}
                    />
                  </ListItem>
                ))}
              </List>

              {/* Nutrition Info */}
              {recipe.nutrition && Object.keys(recipe.nutrition).length > 0 && (
                <>
                  <Divider sx={{ my: 2 }} />
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                    Nutrition (per serving)
                  </Typography>
                  <Grid container spacing={2}>
                    {Object.entries(recipe.nutrition).map(([key, value]) => (
                      value > 0 && (
                        <Grid item xs={6} key={key}>
                          <Box sx={{ textAlign: 'center', p: 1 }}>
                            <Typography variant="h6" sx={{ fontWeight: 600, color: theme.palette.primary.main }}>
                              {value}{key === 'calories' ? '' : 'g'}
                            </Typography>
                            <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'capitalize' }}>
                              {key}
                            </Typography>
                          </Box>
                        </Grid>
                      )
                    ))}
                  </Grid>
                </>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default RecipeDetail;