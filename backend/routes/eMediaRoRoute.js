const express = require('express');
const router = express.Router();
const EmediaRo = require('../models/EMediaRo');

// POST: Save or update EmediaRo
router.post('/', async (req, res) => {
    try {
        const {
            id, agencyId, financialYear, roNo, roDate, clientId, emediaId, centers,
            language, caption, noOfRecords, totalSpots, totalCharges, comissionPercent,
            comissionAmount, chequeNo, chequeDate, bankName, roBillAmount, instructions,
            gstId, cgstPercent, cgstAmount, sgstPercent, sgstAmount, igstPercent, igstAmount,
            ccPercent, ccAmount, status
        } = req.body;

        const emediaRo = new EmediaRo();
        emediaRo.id = id || 0;
        emediaRo.agencyId = agencyId;
        emediaRo.financialYear = financialYear;
        emediaRo.roNo = roNo;
        emediaRo.roDate = roDate;
        emediaRo.clientId = clientId;
        emediaRo.emediaId = emediaId;
        emediaRo.centers = centers;
        emediaRo.language = language;
        emediaRo.caption = caption;
        emediaRo.noOfRecords = noOfRecords;
        emediaRo.totalSpots = totalSpots;
        emediaRo.totalCharges = totalCharges;
        emediaRo.comissionPercent = comissionPercent;
        emediaRo.comissionAmount = comissionAmount;
        emediaRo.chequeNo = chequeNo;
        emediaRo.chequeDate = chequeDate;
        emediaRo.bankName = bankName;
        emediaRo.roBillAmount = roBillAmount;
        emediaRo.instructions = instructions;
        emediaRo.gstId = gstId;
        emediaRo.cgstPercent = cgstPercent;
        emediaRo.cgstAmount = cgstAmount;
        emediaRo.sgstPercent = sgstPercent;
        emediaRo.sgstAmount = sgstAmount;
        emediaRo.igstPercent = igstPercent;
        emediaRo.igstAmount = igstAmount;
        emediaRo.ccPercent = ccPercent;
        emediaRo.ccAmount = ccAmount;
        emediaRo.status = status;

        const result = await emediaRo.saveOrUpdate();
        res.status(200).json(result);
    } catch (error) {
        console.error('Error saving/updating EmediaRo:', error);
        res.status(500).json({ error: error.message || "Failed to save or update emediaro" });
    }
});

// GET: All EmediaRo records
router.get('/', async (req, res) => {
    try {
        const emediaRo = new EmediaRo();
        const emediaRos = await emediaRo.list();
        res.status(200).json(emediaRos);
    } catch (error) {
        console.error('Error fetching EmediaRo list:', error);
        res.status(500).json({ error: error.message || "Failed to fetch emediaros" });
    }
});

// GET: EmediaRo by ID
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const emediaRo = new EmediaRo();
        const result = await emediaRo.getById(id);
        if (result) {
            res.status(200).json(result);
        } else {
            res.status(404).json({ error: "EmediaRo not found" });
        }
    } catch (error) {
        console.error('Error fetching EmediaRo by ID:', error);
        res.status(500).json({ error: error.message || "Failed to fetch emediaro" });
    }
});

// DELETE: EmediaRo by ID
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const emediaRo = new EmediaRo();
        await emediaRo.deleteById(id);
        res.status(200).json({ message: "EmediaRo deleted successfully" });
    } catch (error) {
        console.error('Error deleting EmediaRo:', error);
        res.status(500).json({ error: error.message || "Failed to delete emediaro" });
    }
});

module.exports = router;
