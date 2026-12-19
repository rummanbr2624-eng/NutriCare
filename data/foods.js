const foods = [
    // FRUITS
    { name: 'Apple', category: 'Fruits', calories: 52, protein: 0.3, carbs: 14, fats: 0.2 },
    { name: 'Banana', category: 'Fruits', calories: 89, protein: 1.1, carbs: 22.8, fats: 0.3 },
    { name: 'Mango', category: 'Fruits', calories: 60, protein: 0.8, carbs: 15, fats: 0.4 },
    { name: 'Orange', category: 'Fruits', calories: 47, protein: 0.9, carbs: 11.8, fats: 0.1 },
    { name: 'Grapes', category: 'Fruits', calories: 69, protein: 0.7, carbs: 18.1, fats: 0.2 },
    { name: 'Guava', category: 'Fruits', calories: 68, protein: 2.6, carbs: 14.3, fats: 1 },
    { name: 'Papaya', category: 'Fruits', calories: 43, protein: 0.5, carbs: 10.8, fats: 0.3 },
    { name: 'Watermelon', category: 'Fruits', calories: 30, protein: 0.6, carbs: 7.6, fats: 0.2 },

    // VEGETABLES
    { name: 'Carrot', category: 'Vegetables', calories: 41, protein: 0.9, carbs: 9.6, fats: 0.2 },
    { name: 'Potato', category: 'Vegetables', calories: 77, protein: 2, carbs: 17.5, fats: 0.1 },
    { name: 'Spinach', category: 'Vegetables', calories: 23, protein: 2.9, carbs: 3.6, fats: 0.4 },
    { name: 'Tomato', category: 'Vegetables', calories: 18, protein: 0.9, carbs: 3.9, fats: 0.2 },
    { name: 'Cucumber', category: 'Vegetables', calories: 15, protein: 0.7, carbs: 3.6, fats: 0.1 },
    { name: 'Broccoli', category: 'Vegetables', calories: 34, protein: 2.8, carbs: 6.6, fats: 0.4 },
    { name: 'Cauliflower', category: 'Vegetables', calories: 25, protein: 1.9, carbs: 5, fats: 0.3 },

    // CEREALS AND GRAINS
    { name: 'White Rice', category: 'Cereals', calories: 365, protein: 7.1, carbs: 80, fats: 0.7 },
    { name: 'Brown Rice', category: 'Cereals', calories: 370, protein: 7.5, carbs: 77, fats: 2.7 },
    { name: 'Whole Wheat Flour', category: 'Cereals', calories: 340, protein: 13.2, carbs: 72, fats: 2.5 },
    { name: 'Oats', category: 'Cereals', calories: 389, protein: 16.9, carbs: 66.3, fats: 6.9 },
    { name: 'Barley', category: 'Cereals', calories: 354, protein: 12.5, carbs: 73.5, fats: 2.3 },
    { name: 'Corn', category: 'Cereals', calories: 86, protein: 3.3, carbs: 19, fats: 1.4 },

    // MILK AND DAIRY
    { name: 'Whole Milk', category: 'Dairy', calories: 61, protein: 3.2, carbs: 4.8, fats: 3.3 },
    { name: 'Yogurt', category: 'Dairy', calories: 61, protein: 3.5, carbs: 4.7, fats: 3.3 },
    { name: 'Cheddar Cheese', category: 'Dairy', calories: 403, protein: 25, carbs: 1.3, fats: 33 },
    { name: 'Paneer', category: 'Dairy', calories: 265, protein: 18.3, carbs: 1.2, fats: 20.8 },

    // MEAT, POULTRY AND FISH
    { name: 'Chicken Breast', category: 'Meat', calories: 165, protein: 31, carbs: 0, fats: 3.6 },
    { name: 'Beef', category: 'Meat', calories: 250, protein: 26, carbs: 0, fats: 15 },
    { name: 'Fish', category: 'Meat', calories: 128, protein: 26, carbs: 0, fats: 2.7 },
    { name: 'Chicken Thigh', category: 'Meat', calories: 209, protein: 26, carbs: 0, fats: 10.9 },

    // PULSES AND LEGUMES
    { name: 'Lentils', category: 'Pulses', calories: 352, protein: 24.6, carbs: 63.4, fats: 1.1 },
    { name: 'Chickpeas', category: 'Pulses', calories: 364, protein: 19.3, carbs: 60.7, fats: 6 },
    { name: 'Kidney Beans', category: 'Pulses', calories: 333, protein: 23.6, carbs: 60, fats: 0.8 },
    { name: 'Black Gram', category: 'Pulses', calories: 341, protein: 25.2, carbs: 58.9, fats: 1.6 },

    // NUTS AND SEEDS
    { name: 'Almonds', category: 'Nuts and Seeds', calories: 579, protein: 21.2, carbs: 21.6, fats: 49.9 },
    { name: 'Walnuts', category: 'Nuts and Seeds', calories: 654, protein: 15.2, carbs: 13.7, fats: 65.2 },
    { name: 'Peanuts', category: 'Nuts and Seeds', calories: 567, protein: 25.8, carbs: 16.1, fats: 49.2 },
    { name: 'Chia Seeds', category: 'Nuts and Seeds', calories: 486, protein: 16.5, carbs: 42.1, fats: 30.7 },

    // FATS AND OILS
    { name: 'Olive Oil', category: 'Fats and Oils', calories: 884, protein: 0, carbs: 0, fats: 100 },
    { name: 'Butter', category: 'Fats and Oils', calories: 717, protein: 0.9, carbs: 0.1, fats: 81.1 },
    { name: 'Ghee', category: 'Fats and Oils', calories: 900, protein: 0, carbs: 0, fats: 100 },

    // EGGS
    { name: 'Whole Egg', category: 'Eggs', calories: 143, protein: 12.6, carbs: 0.7, fats: 9.5 },

    // BEVERAGES
    { name: 'Orange Juice', category: 'Beverages', calories: 45, protein: 0.7, carbs: 10.4, fats: 0.2 },
    { name: 'Tea with Milk', category: 'Beverages', calories: 30, protein: 1, carbs: 4, fats: 1 }
];

module.exports = foods;