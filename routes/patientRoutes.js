

const express = require('express');
const router = express.Router();

const Patient = require('../models/patient');

// Register and save patient
router.post('/patients', async (req, res) => {
    try {
        const { name, age, gender, weight, height } = req.body;

        const patientAge = Number(age);
        const patientWeight = Number(weight);
        const patientHeight = Number(height);

        if (
            !name?.trim() ||
            !age ||
            !weight ||
            !height ||
            !Number.isFinite(patientAge) ||
            !Number.isFinite(patientWeight) ||
            !Number.isFinite(patientHeight) ||
            patientAge <= 0 ||
            patientWeight <= 0 ||
            patientHeight <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: 'Please enter valid information in all required fields.'
            });
        }

        const newPatient = new Patient({
            name: name.trim(),
            age: patientAge,
            gender,
            weight: patientWeight,
            height: patientHeight
        });

        await newPatient.save();

        return res.status(201).json({
            success: true,
            message: 'Patient registered successfully!',
            patient: newPatient
        });

    } catch (error) {
        console.log('Patient saving error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Unable to register patient. Please try again.'
        });
    }
});


// Nutrition assessment
router.post('/assessment', (req, res) => {
    const assessment = req.body;

    return res.json({
        success: true,
        message: 'Nutrition assessment received successfully!',
        data: assessment
    });
});

module.exports = router;
