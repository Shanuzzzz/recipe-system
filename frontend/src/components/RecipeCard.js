import React, { useState } from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Chip,
  IconButton,
  Rating,
  Avatar,
  Tooltip,
  useTheme
} from '@mui/material';
import {
  AccessTime,
  Restaurant,
  Favorite,
  FavoriteBorder,
  Person,
  Visibility
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const RecipeCard = ({ recipe, showAuthor = true, compact = false }) => {
  const navigate = useNavigate();
  const theme = useTheme();
  const [isFavorited, setIsFavorited] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleCardClick = () => {
    navigate(`/recipe/${recipe._id}`);
  };

  const handleFavoriteClick = async (e) => {
    e.stopPropagation();
    setIsLoading(true);
    
    try {
      // Mock favorite toggle - replace with real API call
      await new Promise(resolve => setTimeout(resolve, 500));
      setIsFavorited(!isFavorited);
    } catch (error) {
      console.error('Error toggling favorite:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'easy':
        return theme.palette.success.main;
      case 'medium':
        return theme.palette.warning.main;
      case 'hard':
        return theme.palette.error.main;
      default:
        return theme.palette.grey[500];
    }
  };

  const formatTime = (minutes) => {
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  };

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        '&:hover': {
          '& .recipe-image': {
            transform: 'scale(1.05)',
          },
          '& .recipe-overlay': {
            opacity: 1,
          },
        },
      }}
      onClick={handleCardClick}
    >
      {/* Recipe Image */}
      <Box sx={{ position: 'relative', overflow: 'hidden' }}>
        <CardMedia
          component="img"
          height={compact ? 180 : 220}
          image={recipe.image || 'https://via.placeholder.com/400x300?text=Recipe+Image'}
          alt={recipe.title}
          className="recipe-image"
          sx={{
            transition: 'transform 0.3s ease-in-out',
          }}
        />
        
        {/* Overlay with quick actions */}
        <Box
          className="recipe-overlay"
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.3) 100%)',
            opacity: 0,
            transition: 'opacity 0.3s ease-in-out',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            p: 2,
          }}
        >
          <Chip
            icon={<Visibility />}
            label="View Recipe"
            sx={{
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              color: theme.palette.text.primary,
              fontWeight: 500,
            }}
          />
        </Box>

        {/* Favorite button */}
        <IconButton
          onClick={handleFavoriteClick}
          disabled={isLoading}
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            color: isFavorited ? theme.palette.error.main : theme.palette.grey[600],
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 1)',
              transform: 'scale(1.1)',
            },
            transition: 'all 0.2s ease-in-out',
          }}
          size="small"
        >
          {isFavorited ? <Favorite /> : <FavoriteBorder />}
        </IconButton>

        {/* Difficulty chip */}
        <Chip
          label={recipe.difficulty || 'Medium'}
          size="small"
          sx={{
            position: 'absolute',
            top: 8,
            left: 8,
            backgroundColor: getDifficultyColor(recipe.difficulty),
            color: 'white',
            fontWeight: 500,
            fontSize: '0.75rem',
          }}
        />
      </Box>

      {/* Recipe Content */}
      <CardContent sx={{ flexGrow: 1, p: compact ? 2 : 2.5 }}>
        {/* Title */}
        <Typography
          variant={compact ? 'h6' : 'h5'}
          component="h3"
          gutterBottom
          sx={{
            fontWeight: 600,
            lineHeight: 1.2,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            mb: 1,
          }}
        >
          {recipe.title}
        </Typography>

        {/* Description */}
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            display: '-webkit-box',
            WebkitLineClamp: compact ? 2 : 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            mb: 2,
            lineHeight: 1.4,
          }}
        >
          {recipe.description}
        </Typography>

        {/* Recipe Stats */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            mb: 2,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Tooltip title="Total cooking time">
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <AccessTime sx={{ fontSize: 18, color: 'text.secondary' }} />
                <Typography variant="caption" color="text.secondary">
                  {formatTime((recipe.prepTime || 0) + (recipe.cookTime || 0))}
                </Typography>
              </Box>
            </Tooltip>

            <Tooltip title="Number of servings">
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Restaurant sx={{ fontSize: 18, color: 'text.secondary' }} />
                <Typography variant="caption" color="text.secondary">
                  {recipe.servings || 4} servings
                </Typography>
              </Box>
            </Tooltip>
          </Box>

          {/* Rating */}
          {recipe.rating > 0 && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Rating
                value={recipe.rating || 0}
                readOnly
                size="small"
                precision={0.1}
              />
              <Typography variant="caption" color="text.secondary">
                ({recipe.totalRatings || 0})
              </Typography>
            </Box>
          )}
        </Box>

        {/* Cuisine and Dietary Tags */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
          {recipe.cuisine && (
            <Chip
              label={recipe.cuisine}
              size="small"
              variant="outlined"
              sx={{
                borderColor: theme.palette.primary.main,
                color: theme.palette.primary.main,
                fontSize: '0.7rem',
              }}
            />
          )}
          {recipe.dietaryRestrictions?.slice(0, 2).map((diet) => (
            <Chip
              key={diet}
              label={diet}
              size="small"
              variant="outlined"
              sx={{
                borderColor: theme.palette.secondary.main,
                color: theme.palette.secondary.main,
                fontSize: '0.7rem',
              }}
            />
          ))}
        </Box>

        {/* Author */}
        {showAuthor && recipe.createdBy && (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              pt: 1,
              borderTop: `1px solid ${theme.palette.divider}`,
            }}
          >
            <Avatar
              src={recipe.createdBy.avatar}
              alt={recipe.createdBy.name}
              sx={{ width: 24, height: 24 }}
            >
              <Person sx={{ fontSize: 16 }} />
            </Avatar>
            <Typography variant="caption" color="text.secondary">
              by {recipe.createdBy.name || 'Anonymous Chef'}
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default RecipeCard;