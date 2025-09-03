import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
  Button,
  Tabs,
  Tab,
  Badge,
  Chip,
  Container,
  useTheme
} from '@mui/material';
import {
  Person,
  Restaurant,
  Favorite,
  Star,
  Edit,
  Share,
  TrendingUp
} from '@mui/icons-material';
import RecipeCard from '../components/RecipeCard';

const Profile = () => {
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState(0);

  // Mock user data - replace with real auth
  const [user] = useState({
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b647?w=150&h=150&fit=crop&crop=face',
    bio: 'Home cook passionate about healthy, delicious meals. Love experimenting with Mediterranean and Asian cuisines.',
    joinDate: '2023-01-15',
    location: 'San Francisco, CA',
    dietaryPreferences: ['Vegetarian', 'Gluten-Free'],
    cuisinePreferences: ['Italian', 'Asian', 'Mediterranean'],
    skillLevel: 'Intermediate',
    stats: {
      recipesCreated: 24,
      favorites: 156,
      followers: 342,
      following: 89,
      totalRatings: 4.7,
      totalReviews: 127
    }
  });

  // Mock recipes data
  const [myRecipes] = useState([
    {
      _id: '1',
      title: 'Mediterranean Quinoa Bowl',
      description: 'Healthy and colorful quinoa bowl with fresh vegetables and tahini dressing',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
      prepTime: 15,
      cookTime: 20,
      servings: 4,
      difficulty: 'Easy',
      cuisine: 'Mediterranean',
      rating: 4.8,
      totalRatings: 23,
      dietaryRestrictions: ['Vegetarian', 'Gluten-Free'],
      createdBy: { name: 'Sarah Johnson', avatar: user.avatar }
    },
    {
      _id: '2',
      title: 'Asian Lettuce Wraps',
      description: 'Light and fresh lettuce wraps with seasoned tofu and crunchy vegetables',
      image: 'https://images.unsplash.com/photo-1559847844-d587b68d4ea5?w=400&h=300&fit=crop',
      prepTime: 20,
      cookTime: 15,
      servings: 3,
      difficulty: 'Medium',
      cuisine: 'Asian',
      rating: 4.6,
      totalRatings: 18,
      dietaryRestrictions: ['Vegetarian', 'Dairy-Free'],
      createdBy: { name: 'Sarah Johnson', avatar: user.avatar }
    }
  ]);

  const [favoriteRecipes] = useState([
    {
      _id: '3',
      title: 'Classic Margherita Pizza',
      description: 'Homemade pizza with fresh mozzarella, basil, and tomato sauce',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop',
      prepTime: 30,
      cookTime: 15,
      servings: 4,
      difficulty: 'Medium',
      cuisine: 'Italian',
      rating: 4.9,
      totalRatings: 87,
      dietaryRestrictions: ['Vegetarian'],
      createdBy: { name: 'Marco Romano', avatar: 'https://via.placeholder.com/40x40?text=MR' }
    }
  ]);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const TabPanel = ({ children, value, index }) => (
    <div hidden={value !== index}>
      {value === index && <Box>{children}</Box>}
    </div>
  );

  return (
    <Container maxWidth="lg">
      {/* Profile Header */}
      <Card sx={{ mb: 4, overflow: 'visible' }}>
        <Box
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            height: 200,
            position: 'relative'
          }}
        />
        <CardContent sx={{ pt: 0 }}>
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: { xs: 'center', md: 'flex-start' }, gap: 3, mt: -8 }}>
            {/* Avatar */}
            <Avatar
              src={user.avatar}
              alt={user.name}
              sx={{
                width: 120,
                height: 120,
                border: `4px solid ${theme.palette.background.paper}`,
                boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
              }}
            />

            {/* User Info */}
            <Box sx={{ flex: 1, textAlign: { xs: 'center', md: 'left' }, mt: 2 }}>
              <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
                {user.name}
              </Typography>
              
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2, maxWidth: 600 }}>
                {user.bio}
              </Typography>

              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: { xs: 'center', md: 'flex-start' }, mb: 2 }}>
                <Chip
                  icon={<Person />}
                  label={`${user.skillLevel} Cook`}
                  color="primary"
                  variant="outlined"
                />
                <Chip
                  label={user.location}
                  variant="outlined"
                />
                <Chip
                  label={`Member since ${formatDate(user.joinDate)}`}
                  variant="outlined"
                />
              </Box>

              {/* Dietary Preferences */}
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: { xs: 'center', md: 'flex-start' }, mb: 3 }}>
                {user.dietaryPreferences.map((diet) => (
                  <Chip
                    key={diet}
                    label={diet}
                    size="small"
                    color="secondary"
                  />
                ))}
              </Box>

              {/* Action Buttons */}
              <Box sx={{ display: 'flex', gap: 2, justifyContent: { xs: 'center', md: 'flex-start' } }}>
                <Button
                  variant="contained"
                  startIcon={<Edit />}
                  sx={{ fontWeight: 600 }}
                >
                  Edit Profile
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<Share />}
                >
                  Share Profile
                </Button>
              </Box>
            </Box>

            {/* Stats Cards */}
            <Grid container spacing={2} sx={{ minWidth: { md: 300 }, mt: { xs: 2, md: 0 } }}>
              <Grid item xs={6}>
                <Card sx={{ textAlign: 'center', p: 2 }}>
                  <Typography variant="h4" sx={{ fontWeight: 700, color: theme.palette.primary.main }}>
                    {user.stats.recipesCreated}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Recipes
                  </Typography>
                </Card>
              </Grid>
              <Grid item xs={6}>
                <Card sx={{ textAlign: 'center', p: 2 }}>
                  <Typography variant="h4" sx={{ fontWeight: 700, color: theme.palette.secondary.main }}>
                    {user.stats.favorites}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Favorites
                  </Typography>
                </Card>
              </Grid>
              <Grid item xs={6}>
                <Card sx={{ textAlign: 'center', p: 2 }}>
                  <Typography variant="h4" sx={{ fontWeight: 700, color: theme.palette.success.main }}>
                    {user.stats.followers}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Followers
                  </Typography>
                </Card>
              </Grid>
              <Grid item xs={6}>
                <Card sx={{ textAlign: 'center', p: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5, mb: 1 }}>
                    <Typography variant="h4" sx={{ fontWeight: 700, color: theme.palette.warning.main }}>
                      {user.stats.totalRatings}
                    </Typography>
                    <Star sx={{ color: theme.palette.warning.main, fontSize: 20 }} />
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    Avg Rating
                  </Typography>
                </Card>
              </Grid>
            </Grid>
          </Box>
        </CardContent>
      </Card>

      {/* Content Tabs */}
      <Card>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={activeTab} onChange={handleTabChange} variant="fullWidth">
            <Tab
              icon={
                <Badge badgeContent={myRecipes.length} color="primary">
                  <Restaurant />
                </Badge>
              }
              label="My Recipes"
              sx={{ fontWeight: 600 }}
            />
            <Tab
              icon={
                <Badge badgeContent={favoriteRecipes.length} color="secondary">
                  <Favorite />
                </Badge>
              }
              label="Favorites"
              sx={{ fontWeight: 600 }}
            />
            <Tab
              icon={<TrendingUp />}
              label="Activity"
              sx={{ fontWeight: 600 }}
            />
          </Tabs>
        </Box>

        {/* My Recipes Tab */}
        <TabPanel value={activeTab} index={0}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h5" sx={{ fontWeight: 600 }}>
                My Recipes ({myRecipes.length})
              </Typography>
              <Button variant="contained" startIcon={<Restaurant />}>
                Create New Recipe
              </Button>
            </Box>

            {myRecipes.length > 0 ? (
              <Grid container spacing={3}>
                {myRecipes.map((recipe) => (
                  <Grid item xs={12} sm={6} md={4} key={recipe._id}>
                    <RecipeCard recipe={recipe} showAuthor={false} />
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Box sx={{ textAlign: 'center', py: 8 }}>
                <Restaurant sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h6" color="text.secondary" gutterBottom>
                  No recipes yet
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Start sharing your favorite recipes with the community
                </Typography>
                <Button variant="contained" startIcon={<Restaurant />}>
                  Create Your First Recipe
                </Button>
              </Box>
            )}
          </CardContent>
        </TabPanel>

        {/* Favorites Tab */}
        <TabPanel value={activeTab} index={1}>
          <CardContent>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
              Favorite Recipes ({favoriteRecipes.length})
            </Typography>

            {favoriteRecipes.length > 0 ? (
              <Grid container spacing={3}>
                {favoriteRecipes.map((recipe) => (
                  <Grid item xs={12} sm={6} md={4} key={recipe._id}>
                    <RecipeCard recipe={recipe} />
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Box sx={{ textAlign: 'center', py: 8 }}>
                <Favorite sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h6" color="text.secondary" gutterBottom>
                  No favorites yet
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Explore recipes and save your favorites here
                </Typography>
                <Button variant="contained">
                  Explore Recipes
                </Button>
              </Box>
            )}
          </CardContent>
        </TabPanel>

        {/* Activity Tab */}
        <TabPanel value={activeTab} index={2}>
          <CardContent>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
              Recent Activity
            </Typography>

            <Box sx={{ textAlign: 'center', py: 8 }}>
              <TrendingUp sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
              <Typography variant="h6" color="text.secondary" gutterBottom>
                Activity Feed Coming Soon
              </Typography>
              <Typography variant="body2" color="text.secondary">
                We're working on a feature to show your cooking journey and interactions
              </Typography>
            </Box>
          </CardContent>
        </TabPanel>
      </Card>
    </Container>
  );
};

export default Profile;