
const express = require('express');
const router = express.Router();

// BMI Calculator
router.post('/bmi', (req, res) => {
    const { weight, height } = req.body;

    if (!weight || !height || weight <= 0 || height <= 0) {
        return res.status(400).send({
            message: 'Please provide valid weight and height'
        });
    }

    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);

    let category;

    if (bmi < 18.5) {
        category = 'Underweight';
    } else if (bmi < 25) {
        category = 'Normal weight';
    } else if (bmi < 30) {
        category = 'Overweight';
    } else {
        category = 'Obesity';
    }

    res.send({
        bmi: bmi.toFixed(2),
        category: category
    });
});

// BMR Calculator
router.post('/bmr', (req, res) => {
    const { weight, height, age, gender } = req.body;

    let bmr;

    if (gender === 'male') {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else if (gender === 'female') {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    } else {
        return res.send('Invalid gender');
    }

    res.send({
        message: 'BMR calculated successfully',
        bmr: Math.round(bmr),
        calories: 'kcal/day'
    });
});

// TDEE Calculator
router.post('/tdee', (req, res) => {
    const { bmr, activity } = req.body;

    let activityFactor;

    if (activity === 'sedentary') {
        activityFactor = 1.2;
    } else if (activity === 'light') {
        activityFactor = 1.375;
    } else if (activity === 'moderate') {
        activityFactor = 1.55;
    } else if (activity === 'active') {
        activityFactor = 1.725;
    } else if (activity === 'very active') {
        activityFactor = 1.9;
    } else {
        return res.send('Invalid activity level');
    }

    const tdee = bmr * activityFactor;

    res.send({
        message: 'Daily calorie requirement calculated',
        maintenanceCalories: Math.round(tdee),
        activityLevel: activity
    });
});

// Ideal Body Weight Calculator
router.post('/ibw', (req, res) => {
    const { height, gender } = req.body;

    let ibw;

    const inches = height / 2.54;
    const extraInches = inches - 60;

    if (gender === 'male') {
        ibw = 50 + (2.3 * extraInches);
    } else if (gender === 'female') {
        ibw = 45.5 + (2.3 * extraInches);
    } else {
        return res.send('Invalid gender');
    }

    res.send({
        message: 'Ideal body weight calculated successfully',
        idealBodyWeight: ibw.toFixed(2) + ' kg'
    });
});

module.exports = router;
