const express = require('express');
const router = express.Router();
const Emediaro = require('../models/Emediaro');

// Post method to save or update emediaro
router.post('/', async (req, res) => {
    try {
        const {
            id, agencyId, financialYear, roNo, roDate, clientId, emediaId, centers, 
            language, caption, noOfRecords, totalSpots, totalCharges, comissionPercent, 
            comissionAmount, chequeNo, chequeDate, bankName, roBillAmount, instructions, 
            gstId, cgstPercent, cgstAmount, sgstPercent, sgstAmount, igstPercent, igstAmount, 
            ccPercent, ccAmount, status
        } = req.body;

        const emediaro = new Emediaro();
        emediaro.id = id || 0; // Default to 0 if id is not provided
        emediaro.agencyId = agencyId;
        emediaro.financialYear = financialYear;
        emediaro.roNo = roNo;
        emediaro.roDate = roDate;
        emediaro.clientId = clientId;
        emediaro.emediaId = emediaId;
        emediaro.centers = centers;
        emediaro.language = language;
        emediaro.caption = caption;
        emediaro.noOfRecords = noOfRecords;
        emediaro.totalSpots = totalSpots;
        emediaro.totalCharges = totalCharges;
        emediaro.comissionPercent = comissionPercent;
        emediaro.comissionAmount = comissionAmount;
        emediaro.chequeNo = chequeNo;
        emediaro.chequeDate = chequeDate;
        emediaro.bankName = bankName;
        emediaro.roBillAmount = roBillAmount;
        emediaro.instructions = instructions;
        emediaro.gstId = gstId;
        emediaro.cgstPercent = cgstPercent;
        emediaro.cgstAmount = cgstAmount;
        emediaro.sgstPercent = sgstPercent;
        emediaro.sgstAmount = sgstAmount;
        emediaro.igstPercent = igstPercent;
        emediaro.igstAmount = igstAmount;
        emediaro.ccPercent = ccPercent;
        emediaro.ccAmount = ccAmount;
        emediaro.status = status;

        const result = await emediaro.saveOrUpdate();
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ error: "Failed to save or update emediaro" });
    }
});

// Get all emediaro records
router.get('/', async (req, res) => {
    try {
        const emediaro = new Emediaro();
        const emediaros = await emediaro.list();
        res.status(200).json(emediaros);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch emediaro records" });
    }
});

// Get emediaro by ID
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const emediaro = new Emediaro();
        const result = await emediaro.getById(id);
        if (result) {
            res.status(200).json(result);
        } else {
            res.status(404).json({ error: "Emediaro not found" });
        }
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch emediaro" });
    }
});

// Delete emediaro by ID
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const emediaro = new Emediaro();
        await emediaro.deleteById(id);
        res.status(200).json({ message: "Emediaro deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "Failed to delete emediaro" });
    }
});

module.exports = router;
