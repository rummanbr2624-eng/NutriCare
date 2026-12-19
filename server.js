
const express = require('express');
const connectDB = require('./db');
const Patient = require('./models/patient');
const MealPlan = require('./models/mealplan');

const app = express();

// Import routes
const foodRoutes = require('./routes/foodRoutes');
const calculatorRoutes = require('./routes/calculatorRoutes');
const patientRoutes = require('./routes/patientRoutes');
const mealPlanRoutes = require('./routes/mealPlanRoutes');

// View engine
app.set('view engine', 'ejs');

// Middleware
app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Route files
app.use(foodRoutes);
app.use(calculatorRoutes);
app.use(patientRoutes);
app.use(mealPlanRoutes);

// Dashboard
// Dashboard
app.get('/', async (req, res) => {
    try {
        const patientCount = await Patient.countDocuments();
        const mealPlanCount = await MealPlan.countDocuments();

        res.render('index', {
            patientCount,
            mealPlanCount
        });

    } catch (error) {
        console.log(error.message);
        res.status(500).send('Unable to load dashboard');
    }
});

// Food Database
app.get('/food-database', (req, res) => {
    res.render('foods');
});

// Calculators
app.get('/calculators', (req, res) => {
    res.render('calculators');
});

// Patients
app.get('/patients', async (req, res) => {
    try {
        const patients = await Patient.find().sort({ createdAt: -1 });

        res.render('patients', {
            patients,
            saved: req.query.saved,
            error: req.query.error
        });
    } catch (error) {
        console.log(error.message);
        res.status(500).send('Unable to load patients');
    }
});

// Assessment
app.get('/assessment', (req, res) => {
    res.render('assessment');
});

// Patient Progress - POST
app.post('/progress', (req, res) => {
    try {
        const { patientName, weight, height } = req.body;

        const weightValue = Number(weight);
        const heightValue = Number(height);

        if (
            !patientName ||
            !Number.isFinite(weightValue) ||
            !Number.isFinite(heightValue) ||
            weightValue <= 0 ||
            heightValue <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: 'Please enter valid patient details, weight and height.'
            });
        }

        const heightInMeters = heightValue / 100;
        const bmi = weightValue / (heightInMeters * heightInMeters);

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

        const progress = {
            patientName,
            weight: weightValue,
            height: heightValue,
            bmi: bmi.toFixed(2),
            category,
            visitDate: new Date().toLocaleDateString()
        };

        return res.json({
            success: true,
            message: 'Progress calculated successfully!',
            progress
        });

    } catch (error) {
        console.log('Progress error:', error);

        return res.status(500).json({
            success: false,
            message: 'Unable to calculate patient progress.'
        });
    }
});

// Patient Progress - GET
app.get('/progress', (req, res) => {
    res.render('progress');
});

// Start Server
connectDB()
    .then(() => {
        app.listen(3000, () => {
            console.log('NutriCare server is running on port 3000');
        });
    })
    .catch((error) => {
        console.log('Database connection failed:', error);
    });
