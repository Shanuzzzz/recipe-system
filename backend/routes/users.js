const express = require('express');
const User = require('../models/User');
const Recipe = require('../models/Recipe');
const router = express.Router();

// @route   GET /api/users/:id
// @desc    Get user profile
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
            .populate('myRecipes', 'title image rating totalRatings createdAt')
            .populate('favorites', 'title image rating totalRatings');

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.json({
            success: true,
            data: user.toPublicProfile()
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching user profile'
        });
    }
});

// @route   POST /api/users/:id/favorite/:recipeId
// @desc    Add recipe to favorites
// @access  Private
router.post('/:id/favorite/:recipeId', async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        const recipe = await Recipe.findById(req.params.recipeId);

        if (!user || !recipe) {
            return res.status(404).json({
                success: false,
                message: 'User or recipe not found'
            });
        }

        // Check if already favorited
        if (user.favorites.includes(req.params.recipeId)) {
            return res.status(400).json({
                success: false,
                message: 'Recipe already in favorites'
            });
        }

        user.favorites.push(req.params.recipeId);
        await user.save();

        res.json({
            success: true,
            message: 'Recipe added to favorites'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error adding to favorites'
        });
    }
});

// @route   DELETE /api/users/:id/favorite/:recipeId
// @desc    Remove recipe from favorites
// @access  Private
router.delete('/:id/favorite/:recipeId', async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        user.favorites = user.favorites.filter(
            fav => fav.toString() !== req.params.recipeId
        );
        await user.save();

        res.json({
            success: true,
            message: 'Recipe removed from favorites'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error removing from favorites'
        });
    }
});

// @route   GET /api/users/:id/favorites
// @desc    Get user's favorite recipes
// @access  Private
router.get('/:id/favorites', async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
            .populate({
                path: 'favorites',
                populate: {
                    path: 'createdBy',
                    select: 'name avatar'
                }
            });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.json({
            success: true,
            data: user.favorites
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching favorites'
        });
    }
});

// @route   GET /api/users/:id/recipes
// @desc    Get user's recipes
// @access  Public
router.get('/:id/recipes', async (req, res) => {
    try {
        const recipes = await Recipe.find({ createdBy: req.params.id })
            .populate('createdBy', 'name avatar')
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            data: recipes
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching user recipes'
        });
    }
});

module.exports = router;