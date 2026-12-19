
const mongoose = require('mongoose');

const mealPlanSchema = new mongoose.Schema({
    patientName: {
        type: String,
        required: true
    },

    meals: {
        breakfast: String,
        morningSnack: String,
        lunch: String,
        eveningSnack: String,
        dinner: String
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});

const MealPlan = mongoose.model('MealPlan', mealPlanSchema);

module.exports = MealPlan;
