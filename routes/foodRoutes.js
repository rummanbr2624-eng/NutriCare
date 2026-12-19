
const express = require('express');
const router = express.Router();

const foods = require('../data/foods');

// Get all foods
router.get('/foods', (req, res) => {
    res.send(foods);
});

// Get a specific food
router.get('/foods/:name', (req, res) => {
    const foodName = req.params.name.toLowerCase();

    const food = foods.find(item =>
        item.name.toLowerCase() === foodName
    );

    if (!food) {
        return res.status(404).send('Food not found');
    }

    res.send(food);
});

// Get foods by category
router.get('/category/:category', (req, res) => {
    const categoryName = req.params.category.toLowerCase();

    const filteredFoods = foods.filter(item =>
        item.category.toLowerCase() === categoryName
    );

    if (filteredFoods.length === 0) {
        return res.status(404).send('Category not found');
    }

    res.send(filteredFoods);
});

// Calculate nutrients by serving size
router.post('/serving-size', (req, res) => {
    const { name, quantity } = req.body;

    const food = foods.find(item =>
        item.name.toLowerCase() === name.toLowerCase()
    );

    if (!food) {
        return res.status(404).send('Food not found');
    }

    const multiplier = quantity / 100;

    const result = {
        food: food.name,
        quantity: quantity + ' g',
        calories: (food.calories * multiplier).toFixed(2),
        protein: (food.protein * multiplier).toFixed(2),
        carbohydrates: (food.carbs * multiplier).toFixed(2),
        fats: (food.fats * multiplier).toFixed(2)
    };

    res.send(result);
});

module.exports = router;
