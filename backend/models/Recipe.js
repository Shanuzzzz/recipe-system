const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
    title: { 
        type: String, 
        required: [true, 'Recipe title is required'],
        trim: true
    },
    description: { 
        type: String, 
        required: [true, 'Recipe description is required'],
        trim: true
    },
    ingredients: [{
        name: { type: String, required: true },
        amount: { type: String, required: true },
        unit: { type: String, required: true }
    }],
    instructions: [{
        step: Number,
        instruction: String
    }],
    prepTime: { 
        type: Number, 
        required: [true, 'Preparation time is required'],
        min: 0
    },
    cookTime: { 
        type: Number, 
        required: [true, 'Cooking time is required'],
        min: 0
    },
    servings: { 
        type: Number, 
        required: [true, 'Number of servings is required'],
        min: 1
    },
    difficulty: { 
        type: String, 
        enum: ['Easy', 'Medium', 'Hard'],
        required: true
    },
    cuisine: { 
        type: String, 
        required: [true, 'Cuisine type is required']
    },
    dietaryRestrictions: [{
        type: String,
        enum: ['Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 'Keto', 'Paleo', 'Low-Carb']
    }],
    nutrition: {
        calories: { type: Number, min: 0 },
        protein: { type: Number, min: 0 },
        carbs: { type: Number, min: 0 },
        fat: { type: Number, min: 0 },
        fiber: { type: Number, min: 0 }
    },
    image: { 
        type: String, 
        default: 'https://via.placeholder.com/400x300?text=Recipe+Image'
    },
    rating: { 
        type: Number, 
        default: 0,
        min: 0,
        max: 5
    },
    totalRatings: {
        type: Number,
        default: 0
    },
    reviews: [{
        user: { 
            type: mongoose.Schema.Types.ObjectId, 
            ref: 'User',
            required: true
        },
        userName: { type: String, required: true },
        rating: { 
            type: Number, 
            required: true,
            min: 1,
            max: 5
        },
        comment: { type: String, trim: true },
        date: { type: Date, default: Date.now }
    }],
    tags: [{ type: String, trim: true }],
    isPublic: { type: Boolean, default: true },
    createdBy: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User'
    },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

// Calculate total time
recipeSchema.virtual('totalTime').get(function() {
    return this.prepTime + this.cookTime;
});

// Update rating when review is added
recipeSchema.methods.updateRating = function() {
    if (this.reviews.length === 0) {
        this.rating = 0;
        this.totalRatings = 0;
        return;
    }
    
    const totalRating = this.reviews.reduce((sum, review) => sum + review.rating, 0);
    this.rating = Math.round((totalRating / this.reviews.length) * 10) / 10;
    this.totalRatings = this.reviews.length;
};

// Text search index
recipeSchema.index({ 
    title: 'text', 
    description: 'text', 
    'ingredients.name': 'text',
    tags: 'text'
});

module.exports = mongoose.model('Recipe', recipeSchema);