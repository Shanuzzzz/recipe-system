import React, { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Alert,
  Container,
  useTheme
} from '@mui/material';
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  CloudUpload,
  Save,
  Preview
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { recipeAPI, handleApiError } from '../services/api';

const AddRecipe = () => {
  const navigate = useNavigate();
  const theme = useTheme();

  const [recipeData, setRecipeData] = useState({
    title: '',
    description: '',
    image: '',
    prepTime: 15,
    cookTime: 30,
    servings: 4,
    difficulty: 'Medium',
    cuisine: '',
    dietaryRestrictions: [],
    ingredients: [
      { name: '', amount: '', unit: 'cups' }
    ],
    instructions: [
      { step: 1, instruction: '' }
    ],
    nutrition: {
      calories: '',
      protein: '',
      carbs: '',
      fat: '',
      fiber: ''
    },
    tags: []
  });

  const [newTag, setNewTag] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const difficultyOptions = ['Easy', 'Medium', 'Hard'];
  const unitOptions = [
    'cups', 'tbsp', 'tsp', 'oz', 'lbs', 'grams', 'kg', 
    'ml', 'liters', 'pieces', 'cloves', 'pinch', 'dash'
  ];

  const cuisineOptions = [
    'Italian', 'Asian', 'Mexican', 'Indian', 'American', 'French',
    'Mediterranean', 'Thai', 'Chinese', 'Japanese', 'Korean', 'Greek',
    'Spanish', 'Middle Eastern', 'African', 'Caribbean'
  ];

  const dietaryOptions = [
    'Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 
    'Keto', 'Paleo', 'Low-Carb', 'Nut-Free'
  ];

  const handleInputChange = (field, value) => {
    setRecipeData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleIngredientChange = (index, field, value) => {
    const updatedIngredients = [...recipeData.ingredients];
    updatedIngredients[index][field] = value;
    setRecipeData(prev => ({
      ...prev,
      ingredients: updatedIngredients
    }));
  };

  const addIngredient = () => {
    setRecipeData(prev => ({
      ...prev,
      ingredients: [...prev.ingredients, { name: '', amount: '', unit: 'cups' }]
    }));
  };

  const removeIngredient = (index) => {
    if (recipeData.ingredients.length > 1) {
      const updatedIngredients = recipeData.ingredients.filter((_, i) => i !== index);
      setRecipeData(prev => ({
        ...prev,
        ingredients: updatedIngredients
      }));
    }
  };

  const handleInstructionChange = (index, value) => {
    const updatedInstructions = [...recipeData.instructions];
    updatedInstructions[index].instruction = value;
    setRecipeData(prev => ({
      ...prev,
      instructions: updatedInstructions
    }));
  };

  const addInstruction = () => {
    setRecipeData(prev => ({
      ...prev,
      instructions: [...prev.instructions, { 
        step: prev.instructions.length + 1, 
        instruction: '' 
      }]
    }));
  };

  const removeInstruction = (index) => {
    if (recipeData.instructions.length > 1) {
      const updatedInstructions = recipeData.instructions
        .filter((_, i) => i !== index)
        .map((instruction, i) => ({ ...instruction, step: i + 1 }));
      setRecipeData(prev => ({
        ...prev,
        instructions: updatedInstructions
      }));
    }
  };

  const handleNutritionChange = (field, value) => {
    setRecipeData(prev => ({
      ...prev,
      nutrition: {
        ...prev.nutrition,
        [field]: value
      }
    }));
  };

  const handleDietaryToggle = (dietary) => {
    setRecipeData(prev => ({
      ...prev,
      dietaryRestrictions: prev.dietaryRestrictions.includes(dietary)
        ? prev.dietaryRestrictions.filter(d => d !== dietary)
        : [...prev.dietaryRestrictions, dietary]
    }));
  };

  const addTag = () => {
    if (newTag.trim() && !recipeData.tags.includes(newTag.trim())) {
      setRecipeData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }));
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove) => {
    setRecipeData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const validateForm = () => {
    if (!recipeData.title.trim()) return 'Recipe title is required';
    if (!recipeData.description.trim()) return 'Recipe description is required';
    if (!recipeData.cuisine) return 'Cuisine type is required';
    if (recipeData.ingredients.some(ing => !ing.name.trim() || !ing.amount.trim())) {
      return 'All ingredients must have name and amount';
    }
    if (recipeData.instructions.some(inst => !inst.instruction.trim())) {
      return 'All instruction steps must be filled';
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setSubmitting(true);
      setError(null);

      // Convert nutrition values to numbers
      const processedData = {
        ...recipeData,
        prepTime: parseInt(recipeData.prepTime),
        cookTime: parseInt(recipeData.cookTime),
        servings: parseInt(recipeData.servings),
        nutrition: Object.keys(recipeData.nutrition).reduce((acc, key) => {
          acc[key] = recipeData.nutrition[key] ? parseFloat(recipeData.nutrition[key]) : 0;
          return acc;
        }, {}),
        // Add mock user ID - replace with real auth
        createdBy: '507f1f77bcf86cd799439011'
      };

      const response = await recipeAPI.createRecipe(processedData);
      setSuccess(true);
      
      // Redirect to the new recipe after 2 seconds
      setTimeout(() => {
        navigate(`/recipe/${response.data.data._id}`);
      }, 2000);

    } catch (err) {
      const errorInfo = handleApiError(err);
      setError(errorInfo.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <Container maxWidth="md" sx={{ textAlign: 'center', py: 8 }}>
        <Alert severity="success" sx={{ mb: 3 }}>
          Recipe created successfully! Redirecting to your new recipe...
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h3"
          component="h1"
          gutterBottom
          sx={{ fontWeight: 600, textAlign: 'center' }}
        >
          Share Your Recipe
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ textAlign: 'center' }}
        >
          Create and share your favorite recipes with the community
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit}>
        <Grid container spacing={4}>
          {/* Basic Information */}
          <Grid item xs={12} md={8}>
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                  Basic Information
                </Typography>
                
                <TextField
                  fullWidth
                  label="Recipe Title"
                  value={recipeData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  required
                  sx={{ mb: 3 }}
                />

                <TextField
                  fullWidth
                  label="Description"
                  multiline
                  rows={3}
                  value={recipeData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  required
                  sx={{ mb: 3 }}
                />

                <TextField
                  fullWidth
                  label="Image URL"
                  value={recipeData.image}
                  onChange={(e) => handleInputChange('image', e.target.value)}
                  placeholder="https://example.com/recipe-image.jpg"
                  sx={{ mb: 3 }}
                />

                <Grid container spacing={2}>
                  <Grid item xs={6} sm={3}>
                    <TextField
                      fullWidth
                      label="Prep Time (min)"
                      type="number"
                      value={recipeData.prepTime}
                      onChange={(e) => handleInputChange('prepTime', e.target.value)}
                      required
                      inputProps={{ min: 1 }}
                    />
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <TextField
                      fullWidth
                      label="Cook Time (min)"
                      type="number"
                      value={recipeData.cookTime}
                      onChange={(e) => handleInputChange('cookTime', e.target.value)}
                      required
                      inputProps={{ min: 1 }}
                    />
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <TextField
                      fullWidth
                      label="Servings"
                      type="number"
                      value={recipeData.servings}
                      onChange={(e) => handleInputChange('servings', e.target.value)}
                      required
                      inputProps={{ min: 1 }}
                    />
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <FormControl fullWidth required>
                      <InputLabel>Difficulty</InputLabel>
                      <Select
                        value={recipeData.difficulty}
                        label="Difficulty"
                        onChange={(e) => handleInputChange('difficulty', e.target.value)}
                      >
                        {difficultyOptions.map((option) => (
                          <MenuItem key={option} value={option}>
                            {option}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>

            {/* Ingredients */}
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Ingredients
                  </Typography>
                  <Button
                    variant="outlined"
                    startIcon={<AddIcon />}
                    onClick={addIngredient}
                  >
                    Add Ingredient
                  </Button>
                </Box>

                {recipeData.ingredients.map((ingredient, index) => (
                  <Grid container spacing={2} key={index} sx={{ mb: 2 }}>
                    <Grid item xs={12} sm={4}>
                      <TextField
                        fullWidth
                        label="Ingredient"
                        value={ingredient.name}
                        onChange={(e) => handleIngredientChange(index, 'name', e.target.value)}
                        required
                      />
                    </Grid>
                    <Grid item xs={6} sm={3}>
                      <TextField
                        fullWidth
                        label="Amount"
                        value={ingredient.amount}
                        onChange={(e) => handleIngredientChange(index, 'amount', e.target.value)}
                        required
                      />
                    </Grid>
                    <Grid item xs={6} sm={3}>
                      <FormControl fullWidth>
                        <InputLabel>Unit</InputLabel>
                        <Select
                          value={ingredient.unit}
                          label="Unit"
                          onChange={(e) => handleIngredientChange(index, 'unit', e.target.value)}
                        >
                          {unitOptions.map((unit) => (
                            <MenuItem key={unit} value={unit}>
                              {unit}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={2} sx={{ display: 'flex', alignItems: 'center' }}>
                      <IconButton
                        onClick={() => removeIngredient(index)}
                        disabled={recipeData.ingredients.length === 1}
                        color="error"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Grid>
                  </Grid>
                ))}
              </CardContent>
            </Card>

            {/* Instructions */}
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Instructions
                  </Typography>
                  <Button
                    variant="outlined"
                    startIcon={<AddIcon />}
                    onClick={addInstruction}
                  >
                    Add Step
                  </Button>
                </Box>

                {recipeData.instructions.map((instruction, index) => (
                  <Box key={index} sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                      <Chip
                        label={`Step ${instruction.step}`}
                        color="primary"
                        sx={{ mt: 1 }}
                      />
                      <TextField
                        fullWidth
                        label={`Step ${instruction.step} Instructions`}
                        multiline
                        rows={2}
                        value={instruction.instruction}
                        onChange={(e) => handleInstructionChange(index, e.target.value)}
                        required
                      />
                      <IconButton
                        onClick={() => removeInstruction(index)}
                        disabled={recipeData.instructions.length === 1}
                        color="error"
                        sx={{ mt: 1 }}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                  </Box>
                ))}
              </CardContent>
            </Card>
          </Grid>

          {/* Sidebar */}
          <Grid item xs={12} md={4}>
            {/* Category & Dietary */}
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  Category & Diet
                </Typography>

                <FormControl fullWidth sx={{ mb: 3 }} required>
                  <InputLabel>Cuisine</InputLabel>
                  <Select
                    value={recipeData.cuisine}
                    label="Cuisine"
                    onChange={(e) => handleInputChange('cuisine', e.target.value)}
                  >
                    {cuisineOptions.map((cuisine) => (
                      <MenuItem key={cuisine} value={cuisine}>
                        {cuisine}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <Typography variant="body2" gutterBottom sx={{ fontWeight: 500 }}>
                  Dietary Restrictions
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                  {dietaryOptions.map((dietary) => (
                    <Chip
                      key={dietary}
                      label={dietary}
                      onClick={() => handleDietaryToggle(dietary)}
                      color={recipeData.dietaryRestrictions.includes(dietary) ? 'primary' : 'default'}
                      variant={recipeData.dietaryRestrictions.includes(dietary) ? 'filled' : 'outlined'}
                      size="small"
                    />
                  ))}
                </Box>
              </CardContent>
            </Card>

            {/* Tags */}
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  Tags
                </Typography>
                
                <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                  <TextField
                    size="small"
                    label="Add tag"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addTag()}
                  />
                  <Button onClick={addTag} variant="outlined" size="small">
                    Add
                  </Button>
                </Box>

                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {recipeData.tags.map((tag) => (
                    <Chip
                      key={tag}
                      label={tag}
                      onDelete={() => removeTag(tag)}
                      size="small"
                      color="secondary"
                    />
                  ))}
                </Box>
              </CardContent>
            </Card>

            {/* Nutrition */}
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  Nutrition (per serving)
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
                  Optional - helps users make informed choices
                </Typography>

                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      label="Calories"
                      type="number"
                      value={recipeData.nutrition.calories}
                      onChange={(e) => handleNutritionChange('calories', e.target.value)}
                      inputProps={{ min: 0 }}
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      label="Protein (g)"
                      type="number"
                      value={recipeData.nutrition.protein}
                      onChange={(e) => handleNutritionChange('protein', e.target.value)}
                      inputProps={{ min: 0 }}
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      label="Carbs (g)"
                      type="number"
                      value={recipeData.nutrition.carbs}
                      onChange={(e) => handleNutritionChange('carbs', e.target.value)}
                      inputProps={{ min: 0 }}
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      label="Fat (g)"
                      type="number"
                      value={recipeData.nutrition.fat}
                      onChange={(e) => handleNutritionChange('fat', e.target.value)}
                      inputProps={{ min: 0 }}
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      label="Fiber (g)"
                      type="number"
                      value={recipeData.nutrition.fiber}
                      onChange={(e) => handleNutritionChange('fiber', e.target.value)}
                      inputProps={{ min: 0 }}
                      size="small"
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>

            {/* Submit Buttons */}
            <Card>
              <CardContent>
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  size="large"
                  disabled={submitting}
                  startIcon={<Save />}
                  sx={{ mb: 2, py: 1.5, fontSize: '1.1rem', fontWeight: 600 }}
                >
                  {submitting ? 'Creating Recipe...' : 'Publish Recipe'}
                </Button>
                
                <Button
                  fullWidth
                  variant="outlined"
                  size="large"
                  startIcon={<Preview />}
                  sx={{ py: 1.5 }}
                >
                  Preview Recipe
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default AddRecipe;