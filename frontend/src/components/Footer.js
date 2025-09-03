import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Link,
  IconButton,
  Divider,
  useTheme
} from '@mui/material';
import {
  Facebook,
  Twitter,
  Instagram,
  YouTube,
  Email,
  Phone,
  LocationOn,
  Restaurant
} from '@mui/icons-material';

const Footer = () => {
  const theme = useTheme();

  const footerLinks = {
    recipes: [
      { name: 'Browse All Recipes', href: '/search' },
      { name: 'Popular Recipes', href: '/search?sort=rating' },
      { name: 'Quick & Easy', href: '/search?maxTime=30' },
      { name: 'Healthy Recipes', href: '/search?dietary=Vegetarian' },
    ],
    categories: [
      { name: 'Italian Cuisine', href: '/search?cuisine=Italian' },
      { name: 'Asian Cuisine', href: '/search?cuisine=Asian' },
      { name: 'Desserts', href: '/search?cuisine=American' },
      { name: 'Breakfast', href: '/search?cuisine=American' },
    ],
    about: [
      { name: 'About Us', href: '/about' },
      { name: 'Contact', href: '/contact' },
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
    ]
  };

  const socialMedia = [
    { name: 'Facebook', icon: <Facebook />, href: '#' },
    { name: 'Twitter', icon: <Twitter />, href: '#' },
    { name: 'Instagram', icon: <Instagram />, href: '#' },
    { name: 'YouTube', icon: <YouTube />, href: '#' },
  ];

  return (
    <Box
      component="footer"
      sx={{
        background: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)',
        color: 'white',
        pt: 6,
        pb: 3,
        mt: 'auto'
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Brand Section */}
          <Grid item xs={12} md={4}>
            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Restaurant sx={{ mr: 1, fontSize: 28, color: theme.palette.primary.main }} />
                <Typography
                  variant="h5"
                  component="div"
                  sx={{
                    fontWeight: 'bold',
                    background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  RecipeHub
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ mb: 3, color: '#bdc3c7', lineHeight: 1.6 }}>
                Discover, create, and share amazing recipes with food lovers around the world. 
                From quick weeknight dinners to gourmet masterpieces, find your next favorite dish.
              </Typography>
              
              {/* Contact Info */}
              <Box sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Email sx={{ mr: 1, fontSize: 18, color: theme.palette.primary.main }} />
                  <Typography variant="body2" sx={{ color: '#bdc3c7' }}>
                    hello@recipehub.com
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Phone sx={{ mr: 1, fontSize: 18, color: theme.palette.primary.main }} />
                  <Typography variant="body2" sx={{ color: '#bdc3c7' }}>
                    +1 (555) 123-4567
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <LocationOn sx={{ mr: 1, fontSize: 18, color: theme.palette.primary.main }} />
                  <Typography variant="body2" sx={{ color: '#bdc3c7' }}>
                    New York, NY 10001
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={4} md={2}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: theme.palette.primary.main }}>
              Recipes
            </Typography>
            <Box component="nav">
              {footerLinks.recipes.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  sx={{
                    display: 'block',
                    color: '#bdc3c7',
                    textDecoration: 'none',
                    py: 0.5,
                    fontSize: '0.9rem',
                    '&:hover': {
                      color: theme.palette.primary.main,
                      textDecoration: 'underline',
                    },
                  }}
                >
                  {link.name}
                </Link>
              ))}
            </Box>
          </Grid>

          {/* Categories */}
          <Grid item xs={12} sm={4} md={2}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: theme.palette.primary.main }}>
              Categories
            </Typography>
            <Box component="nav">
              {footerLinks.categories.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  sx={{
                    display: 'block',
                    color: '#bdc3c7',
                    textDecoration: 'none',
                    py: 0.5,
                    fontSize: '0.9rem',
                    '&:hover': {
                      color: theme.palette.primary.main,
                      textDecoration: 'underline',
                    },
                  }}
                >
                  {link.name}
                </Link>
              ))}
            </Box>
          </Grid>

          {/* About */}
          <Grid item xs={12} sm={4} md={2}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: theme.palette.primary.main }}>
              Company
            </Typography>
            <Box component="nav">
              {footerLinks.about.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  sx={{
                    display: 'block',
                    color: '#bdc3c7',
                    textDecoration: 'none',
                    py: 0.5,
                    fontSize: '0.9rem',
                    '&:hover': {
                      color: theme.palette.primary.main,
                      textDecoration: 'underline',
                    },
                  }}
                >
                  {link.name}
                </Link>
              ))}
            </Box>
          </Grid>

          {/* Social Media & Newsletter */}
          <Grid item xs={12} md={2}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: theme.palette.primary.main }}>
              Follow Us
            </Typography>
            <Box sx={{ mb: 3 }}>
              {socialMedia.map((social) => (
                <IconButton
                  key={social.name}
                  href={social.href}
                  sx={{
                    color: '#bdc3c7',
                    mr: 1,
                    '&:hover': {
                      color: theme.palette.primary.main,
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  {social.icon}
                </IconButton>
              ))}
            </Box>
            
            <Typography variant="body2" sx={{ color: '#bdc3c7', mb: 1 }}>
              Stay updated with new recipes
            </Typography>
            <Typography variant="caption" sx={{ color: '#95a5a6' }}>
              Join 10,000+ food lovers
            </Typography>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, backgroundColor: '#34495e' }} />

        {/* Bottom Section */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            pt: 2
          }}
        >
          <Typography variant="body2" sx={{ color: '#95a5a6', mb: { xs: 2, sm: 0 } }}>
            © {new Date().getFullYear()} RecipeHub. All rights reserved. Made with ❤️ for food lovers.
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Link
              href="/privacy"
              sx={{
                color: '#95a5a6',
                textDecoration: 'none',
                fontSize: '0.875rem',
                '&:hover': {
                  color: theme.palette.primary.main,
                },
              }}
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              sx={{
                color: '#95a5a6',
                textDecoration: 'none',
                fontSize: '0.875rem',
                '&:hover': {
                  color: theme.palette.primary.main,
                },
              }}
            >
              Terms
            </Link>
            <Link
              href="/cookies"
              sx={{
                color: '#95a5a6',
                textDecoration: 'none',
                fontSize: '0.875rem',
                '&:hover': {
                  color: theme.palette.primary.main,
                },
              }}
            >
              Cookies
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;