const express = require('express');
const Recipe = require('../models/Recipe');
const User = require('../models/User');
const router = express.Router();

// @route   GET /api/recipes
// @desc    Get all recipes with advanced search and filtering
// @access  Public
router.get('/', async (req, res) => {
    try {
        const {
            search,
            cuisine,
            difficulty,
            maxTime,
            minTime,
            dietary,
            ingredients,
            sort,
            page = 1,
            limit = 12
        } = req.query;

        let query = { isPublic: true };
        let sortOption = {};

        // Text search
        if (search) {
            query.$text = { $search: search };
        }

        // Filter by cuisine
        if (cuisine && cuisine !== 'all') {
            query.cuisine = { $regex: cuisine, $options: 'i' };
        }

        // Filter by difficulty
        if (difficulty && difficulty !== 'all') {
            query.difficulty = difficulty;
        }

        // Filter by cooking time
        if (maxTime) {
            query.cookTime = { $lte: parseInt(maxTime) };
        }
        if (minTime) {
            query.cookTime = { ...query.cookTime, $gte: parseInt(minTime) };
        }

        // Filter by dietary restrictions
        if (dietary) {
            const dietaryArray = dietary.split(',');
            query.dietaryRestrictions = { $in: dietaryArray };
        }

        // Filter by ingredients
        if (ingredients) {
            const ingredientArray = ingredients.split(',');
            query['ingredients.name'] = { 
                $in: ingredientArray.map(ing => new RegExp(ing.trim(), 'i'))
            };
        }

        // Sorting options
        switch (sort) {
            case 'rating':
                sortOption = { rating: -1, totalRatings: -1 };
                break;
            case 'time-asc':
                sortOption = { cookTime: 1 };
                break;
            case 'time-desc':
                sortOption = { cookTime: -1 };
                break;
            case 'newest':
                sortOption = { createdAt: -1 };
                break;
            case 'oldest':
                sortOption = { createdAt: 1 };
                break;
            default:
                sortOption = { createdAt: -1 };
        }

        // Calculate skip value for pagination
        const skip = (parseInt(page) - 1) * parseInt(limit);

        // Execute query with pagination
        const recipes = await Recipe.find(query)
            .sort(sortOption)
            .skip(skip)
            .limit(parseInt(limit))
            .populate('createdBy', 'name avatar')
            .select('-reviews'); // Exclude reviews for performance

        // Get total count for pagination
        const totalRecipes = await Recipe.countDocuments(query);
        const totalPages = Math.ceil(totalRecipes / parseInt(limit));

        res.json({
            success: true,
            data: recipes,
            pagination: {
                currentPage: parseInt(page),
                totalPages,
                totalRecipes,
                hasNext: parseInt(page) < totalPages,
                hasPrev: parseInt(page) > 1
            }
        });
    } catch (error) {
        console.error('Get recipes error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching recipes',
            error: error.message
        });
    }
});

// @route   GET /api/recipes/featured
// @desc    Get featured recipes (highest rated)
// @access  Public
router.get('/featured', async (req, res) => {
    try {
        const featuredRecipes = await Recipe.find({ isPublic: true })
            .sort({ rating: -1, totalRatings: -1 })
            .limit(6)
            .populate('createdBy', 'name avatar');

        res.json({
            success: true,
            data: featuredRecipes
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching featured recipes'
        });
    }
});

// @route   GET /api/recipes/random
// @desc    Get random recipes
// @access  Public
router.get('/random', async (req, res) => {
    try {
        const { limit = 3 } = req.query;
        
        const randomRecipes = await Recipe.aggregate([
            { $match: { isPublic: true } },
            { $sample: { size: parseInt(limit) } },
            {
                $lookup: {
                    from: 'users',
                    localField: 'createdBy',
                    foreignField: '_id',
                    as: 'createdBy'
                }
            },
            {
                $unwind: '$createdBy'
            },
            {
                $project: {
                    title: 1,
                    description: 1,
                    image: 1,
                    rating: 1,
                    totalRatings: 1,
                    prepTime: 1,
                    cookTime: 1,
                    difficulty: 1,
                    cuisine: 1,
                    'createdBy.name': 1,
                    'createdBy.avatar': 1
                }
            }
        ]);

        res.json({
            success: true,
            data: randomRecipes
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching random recipes'
        });
    }
});

// @route   GET /api/recipes/:id
// @desc    Get single recipe by ID
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id)
            .populate('createdBy', 'name avatar bio')
            .populate('reviews.user', 'name avatar');

        if (!recipe) {
            return res.status(404).json({
                success: false,
                message: 'Recipe not found'
            });
        }

        res.json({
            success: true,
            data: recipe
        });
    } catch (error) {
        if (error.kind === 'ObjectId') {
            return res.status(404).json({
                success: false,
                message: 'Recipe not found'
            });
        }
        res.status(500).json({
            success: false,
            message: 'Error fetching recipe'
        });
    }
});

// @route   POST /api/recipes
// @desc    Create a new recipe
// @access  Public (should be protected later)
router.post('/', async (req, res) => {
    try {
        const recipeData = req.body;
        
        // Create new recipe
        const recipe = new Recipe(recipeData);
        await recipe.save();

        // Populate created recipe
        await recipe.populate('createdBy', 'name avatar');

        res.status(201).json({
            success: true,
            data: recipe,
            message: 'Recipe created successfully'
        });
    } catch (error) {
        console.error('Create recipe error:', error);
        res.status(400).json({
            success: false,
            message: 'Error creating recipe',
            error: error.message
        });
    }
});

// @route   PUT /api/recipes/:id
// @desc    Update recipe
// @access  Private (owner only)
router.put('/:id', async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);
        
        if (!recipe) {
            return res.status(404).json({
                success: false,
                message: 'Recipe not found'
            });
        }

        // Update recipe
        const updatedRecipe = await Recipe.findByIdAndUpdate(
            req.params.id,
            { ...req.body, updatedAt: Date.now() },
            { new: true, runValidators: true }
        ).populate('createdBy', 'name avatar');

        res.json({
            success: true,
            data: updatedRecipe,
            message: 'Recipe updated successfully'
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error updating recipe',
            error: error.message
        });
    }
});

// @route   DELETE /api/recipes/:id
// @desc    Delete recipe
// @access  Private (owner only)
router.delete('/:id', async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);
        
        if (!recipe) {
            return res.status(404).json({
                success: false,
                message: 'Recipe not found'
            });
        }

        await Recipe.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: 'Recipe deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting recipe'
        });
    }
});

// @route   POST /api/recipes/:id/review
// @desc    Add review to recipe
// @access  Public (should be protected later)
router.post('/:id/review', async (req, res) => {
    try {
        const { rating, comment, userName } = req.body;
        
        const recipe = await Recipe.findById(req.params.id);
        
        if (!recipe) {
            return res.status(404).json({
                success: false,
                message: 'Recipe not found'
            });
        }

        // Add review
        const newReview = {
            user: req.body.userId || new mongoose.Types.ObjectId(), // Temporary for demo
            userName: userName || 'Anonymous',
            rating: parseInt(rating),
            comment,
            date: new Date()
        };

        recipe.reviews.push(newReview);
        recipe.updateRating();
        
        await recipe.save();
        await recipe.populate('reviews.user', 'name avatar');

        res.json({
            success: true,
            data: recipe,
            message: 'Review added successfully'
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error adding review',
            error: error.message
        });
    }
});

// @route   GET /api/recipes/cuisine/types
// @desc    Get all available cuisine types
// @access  Public
router.get('/meta/cuisines', async (req, res) => {
    try {
        const cuisines = await Recipe.distinct('cuisine');
        res.json({
            success: true,
            data: cuisines.filter(cuisine => cuisine && cuisine.trim() !== '')
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching cuisines'
        });
    }
});

module.exports = router;