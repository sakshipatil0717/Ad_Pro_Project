const express = require('express');
const router = express.Router();
const PMediaRo = require('../models/PMediaRo');

// Post method to save or update PMediaRo
router.post('/', async (req, res) => {
    try {
        const {
            id, agencyId, financialYear, roNo, roDate, clientId, pmediaId, centers, language, caption,
            noOfRecords, paidDays, freeDays, totalCharges, comissionPercent, comissionAmount, chequeNo,
            chequeDate, bankName, roBillAmount, instructions, gstId, cgstPercent, cgstAmount, sgstPercent,
            sgstAmount, igstPercent, igstAmount, ccPercent, ccAmount, status
        } = req.body;

        const pmediaRo = new PMediaRo();
        pmediaRo.id = id || 0;  // Default to 0 if id is not provided
        pmediaRo.agencyId = agencyId;
        pmediaRo.financialYear = financialYear;
        pmediaRo.roNo = roNo;
        pmediaRo.roDate = roDate;
        pmediaRo.clientId = clientId;
        pmediaRo.pmediaId = pmediaId;
        pmediaRo.centers = centers;
        pmediaRo.language = language;
        pmediaRo.caption = caption;
        pmediaRo.noOfRecords = noOfRecords;
        pmediaRo.paidDays = paidDays;
        pmediaRo.freeDays = freeDays;
        pmediaRo.totalCharges = totalCharges;
        pmediaRo.comissionPercent = comissionPercent;
        pmediaRo.comissionAmount = comissionAmount;
        pmediaRo.chequeNo = chequeNo;
        pmediaRo.chequeDate = chequeDate;
        pmediaRo.bankName = bankName;
        pmediaRo.roBillAmount = roBillAmount;
        pmediaRo.instructions = instructions;
        pmediaRo.gstId = gstId;
        pmediaRo.cgstPercent = cgstPercent;
        pmediaRo.cgstAmount = cgstAmount;
        pmediaRo.sgstPercent = sgstPercent;
        pmediaRo.sgstAmount = sgstAmount;
        pmediaRo.igstPercent = igstPercent;
        pmediaRo.igstAmount = igstAmount;
        pmediaRo.ccPercent = ccPercent;
        pmediaRo.ccAmount = ccAmount;
        pmediaRo.status = status;

        const result = await pmediaRo.saveOrUpdate();
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ error: "Failed to save or update PMediaRo" });
    }
});

// Get all PMediaRo records
router.get('/', async (req, res) => {
    try {
        const pmediaRo = new PMediaRo();
        const pmediaRos = await pmediaRo.list();
        res.status(200).json(pmediaRos);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch PMediaRo records" });
    }
});

// Get PMediaRo by ID
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const pmediaRo = new PMediaRo();
        const result = await pmediaRo.getById(id);
        if (result) {
            res.status(200).json(result);
        } else {
            res.status(404).json({ error: "PMediaRo not found" });
        }
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch PMediaRo" });
    }
});

// Delete PMediaRo by ID
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const pmediaRo = new PMediaRo();
        await pmediaRo.deleteById(id);
        res.status(200).json({ message: "PMediaRo deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "Failed to delete PMediaRo" });
    }
});

module.exports = router;
