
const express = require('express');
const router = express.Router();

const foods = require('../data/foods');
const MealPlan = require('../models/mealplan');

// Get Meal Plans
router.get('/meal-plans', async (req, res) => {
    try {
        const mealPlans = await MealPlan.find().sort({ createdAt: -1 });

        res.render('mealplan', { mealPlans });
    } catch (error) {
        console.log(error.message);
        res.status(500).send('Unable to load meal plans');
    }
});

// Create and Save a Meal Plan
router.post('/meal-plans', async (req, res) => {
    try {
        const {
            patientName,
            breakfast,
            morningSnack,
            lunch,
            eveningSnack,
            dinner
        } = req.body;

        const mealPlan = new MealPlan({
            patientName,
            meals: {
                breakfast,
                morningSnack,
                lunch,
                eveningSnack,
                dinner
            }
        });

        await mealPlan.save();

        res.json({
            success: true,
            message: 'Meal plan saved successfully!',
            data: mealPlan
        });

    } catch (error) {
        console.log(error.message);

        res.status(500).json({
            success: false,
            message: 'Unable to save meal plan.'
        });
    }
});

// Calculate Meal Nutrition
router.post('/meal-plan/nutrition', (req, res) => {
    try {
        const { meals } = req.body;

        if (!Array.isArray(meals)) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid meals list.'
            });
        }

        let totalCalories = 0;
        let totalProtein = 0;
        let totalCarbs = 0;
        let totalFats = 0;

        for (const meal of meals) {
            const food = foods.find(item =>
                item.name.toLowerCase() === meal.name.toLowerCase()
            );

            if (!food) {
                return res.status(404).json({
                    success: false,
                    message: `Food not found: ${meal.name}`
                });
            }

            const multiplier = Number(meal.quantity) / 100;

            totalCalories += food.calories * multiplier;
            totalProtein += food.protein * multiplier;
            totalCarbs += food.carbs * multiplier;
            totalFats += food.fats * multiplier;
        }

        res.json({
            success: true,
            message: 'Meal nutrition calculated successfully!',
            totalCalories: totalCalories.toFixed(2),
            totalProtein: totalProtein.toFixed(2),
            totalCarbohydrates: totalCarbs.toFixed(2),
            totalFats: totalFats.toFixed(2)
        });

    } catch (error) {
        console.log(error.message);

        res.status(500).json({
            success: false,
            message: 'Unable to calculate meal nutrition.'
        });
    }
});

module.exports = router;
