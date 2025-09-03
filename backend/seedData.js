const mongoose = require('mongoose');
const Recipe = require('./models/Recipe');
const User = require('./models/User');

const sampleRecipes = [
    {
        title: "Spaghetti Carbonara",
        description: "Classic Italian pasta dish with eggs, cheese, pancetta, and pepper",
        ingredients: [
            { name: "Spaghetti", amount: "400", unit: "grams" },
            { name: "Pancetta", amount: "200", unit: "grams" },
            { name: "Eggs", amount: "4", unit: "pieces" },
            { name: "Parmesan cheese", amount: "100", unit: "grams" },
            { name: "Black pepper", amount: "1", unit: "tsp" },
            { name: "Salt", amount: "to taste", unit: "" }
        ],
        instructions: [
            { step: 1, instruction: "Boil salted water in a large pot" },
            { step: 2, instruction: "Cook spaghetti according to package directions" },
            { step: 3, instruction: "Meanwhile, cook pancetta in a large pan until crispy" },
            { step: 4, instruction: "Beat eggs with grated Parmesan and black pepper" },
            { step: 5, instruction: "Drain pasta, reserving 1 cup pasta water" },
            { step: 6, instruction: "Add hot pasta to pancetta pan" },
            { step: 7, instruction: "Remove from heat and quickly stir in egg mixture" },
            { step: 8, instruction: "Add pasta water if needed to create creamy sauce" }
        ],
        prepTime: 10,
        cookTime: 20,
        servings: 4,
        difficulty: "Medium",
        cuisine: "Italian",
        dietaryRestrictions: [],
        nutrition: {
            calories: 520,
            protein: 28,
            carbs: 45,
            fat: 22,
            fiber: 3
        },
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop",
        tags: ["pasta", "italian", "creamy", "quick"],
        rating: 4.5,
        totalRatings: 12
    },
    {
        title: "Chicken Tikka Masala",
        description: "Creamy and flavorful Indian curry with tender chicken pieces",
        ingredients: [
            { name: "Chicken breast", amount: "500", unit: "grams" },
            { name: "Yogurt", amount: "200", unit: "ml" },
            { name: "Onion", amount: "2", unit: "pieces" },
            { name: "Tomatoes", amount: "400", unit: "grams" },
            { name: "Heavy cream", amount: "200", unit: "ml" },
            { name: "Garam masala", amount: "2", unit: "tsp" },
            { name: "Turmeric", amount: "1", unit: "tsp" },
            { name: "Garlic", amount: "4", unit: "cloves" },
            { name: "Ginger", amount: "1", unit: "inch" }
        ],
        instructions: [
            { step: 1, instruction: "Cut chicken into bite-sized pieces" },
            { step: 2, instruction: "Marinate chicken in yogurt and spices for 30 minutes" },
            { step: 3, instruction: "Cook marinated chicken until golden" },
            { step: 4, instruction: "Sauté onions until golden brown" },
            { step: 5, instruction: "Add garlic, ginger, and spices" },
            { step: 6, instruction: "Add tomatoes and cook until soft" },
            { step: 7, instruction: "Add cream and cooked chicken" },
            { step: 8, instruction: "Simmer for 10 minutes and serve with rice" }
        ],
        prepTime: 45,
        cookTime: 30,
        servings: 4,
        difficulty: "Medium",
        cuisine: "Indian",
        dietaryRestrictions: [],
        nutrition: {
            calories: 380,
            protein: 32,
            carbs: 12,
            fat: 18,
            fiber: 4
        },
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop",
        tags: ["curry", "indian", "spicy", "creamy"],
        rating: 4.7,
        totalRatings: 18
    },
    {
        title: "Avocado Toast",
        description: "Simple and nutritious breakfast with smashed avocado on toast",
        ingredients: [
            { name: "Bread slices", amount: "4", unit: "pieces" },
            { name: "Ripe avocados", amount: "2", unit: "pieces" },
            { name: "Lime juice", amount: "2", unit: "tbsp" },
            { name: "Salt", amount: "1/2", unit: "tsp" },
            { name: "Black pepper", amount: "1/4", unit: "tsp" },
            { name: "Red pepper flakes", amount: "pinch", unit: "" },
            { name: "Olive oil", amount: "1", unit: "tbsp" }
        ],
        instructions: [
            { step: 1, instruction: "Toast bread slices until golden brown" },
            { step: 2, instruction: "Cut avocados in half and remove pits" },
            { step: 3, instruction: "Scoop avocado into a bowl" },
            { step: 4, instruction: "Mash with lime juice, salt, and pepper" },
            { step: 5, instruction: "Spread avocado mixture on toast" },
            { step: 6, instruction: "Drizzle with olive oil" },
            { step: 7, instruction: "Sprinkle with red pepper flakes" }
        ],
        prepTime: 10,
        cookTime: 5,
        servings: 2,
        difficulty: "Easy",
        cuisine: "American",
        dietaryRestrictions: ["Vegetarian", "Vegan"],
        nutrition: {
            calories: 320,
            protein: 8,
            carbs: 30,
            fat: 20,
            fiber: 12
        },
        image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400&h=300&fit=crop",
        tags: ["breakfast", "healthy", "vegan", "quick"],
        rating: 4.2,
        totalRatings: 8
    },
    {
        title: "Chocolate Chip Cookies",
        description: "Classic homemade chocolate chip cookies that are crispy on the outside and chewy inside",
        ingredients: [
            { name: "All-purpose flour", amount: "300", unit: "grams" },
            { name: "Butter", amount: "200", unit: "grams" },
            { name: "Brown sugar", amount: "150", unit: "grams" },
            { name: "White sugar", amount: "100", unit: "grams" },
            { name: "Eggs", amount: "2", unit: "pieces" },
            { name: "Vanilla extract", amount: "2", unit: "tsp" },
            { name: "Baking soda", amount: "1", unit: "tsp" },
            { name: "Salt", amount: "1", unit: "tsp" },
            { name: "Chocolate chips", amount: "200", unit: "grams" }
        ],
        instructions: [
            { step: 1, instruction: "Preheat oven to 375°F (190°C)" },
            { step: 2, instruction: "Cream butter with both sugars until fluffy" },
            { step: 3, instruction: "Beat in eggs and vanilla extract" },
            { step: 4, instruction: "Mix flour, baking soda, and salt in separate bowl" },
            { step: 5, instruction: "Gradually add dry ingredients to wet ingredients" },
            { step: 6, instruction: "Fold in chocolate chips" },
            { step: 7, instruction: "Drop rounded tablespoons on baking sheet" },
            { step: 8, instruction: "Bake for 9-11 minutes until golden brown" }
        ],
        prepTime: 15,
        cookTime: 11,
        servings: 24,
        difficulty: "Easy",
        cuisine: "American",
        dietaryRestrictions: ["Vegetarian"],
        nutrition: {
            calories: 180,
            protein: 3,
            carbs: 25,
            fat: 8,
            fiber: 1
        },
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop",
        tags: ["dessert", "cookies", "chocolate", "baking"],
        rating: 4.8,
        totalRatings: 25
    }
];

const seedDatabase = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/recipedb');
        

        console.log('Connected to MongoDB');

        // Clear existing data
        await Recipe.deleteMany({});
        console.log('Cleared existing recipes');

        // Insert sample recipes
        const createdRecipes = await Recipe.insertMany(sampleRecipes);
        console.log(`Added ${createdRecipes.length} sample recipes`);

        console.log('Database seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

// Run if called directly
if (require.main === module) {
    seedDatabase();
}

module.exports = { sampleRecipes, seedDatabase };