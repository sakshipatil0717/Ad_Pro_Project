const express = require('express');
const router = express.Router();
const InvoiceDetails = require('../models/InvoiceDetails');

// Create or Update InvoiceDetail
router.post('/', async (req, res) => {
    try {
        const { id, invoiceId, srno, name, description, quantity, rate, amount } = req.body;

        const invoiceDetail = new InvoiceDetails();

        // Assign values
        invoiceDetail.id = id || 0;
        invoiceDetail.invoiceId = invoiceId;
        invoiceDetail.srno = srno;
        invoiceDetail.name = name;
        invoiceDetail.description = description;
        invoiceDetail.quantity = quantity;
        invoiceDetail.rate = rate;
        invoiceDetail.amount = amount;

        const result = await invoiceDetail.saveOrUpdate();
        res.status(200).json(result);
    } catch (error) {
        console.error("Error saving/updating invoice detail:", error);
        res.status(500).json({ error: "Failed to save or update invoice detail" });
    }
});

// Get all InvoiceDetails
router.get('/', async (req, res) => {
    try {
        const invoiceDetail = new InvoiceDetails();
        const result = await invoiceDetail.list();
        res.status(200).json(result);
    } catch (error) {
        console.error("Error fetching invoice details:", error);
        res.status(500).json({ error: "Failed to fetch invoice details" });
    }
});

// Get InvoiceDetail by ID
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const invoiceDetail = new InvoiceDetails();
        const result = await invoiceDetail.getById(id);
        if (result) {
            res.status(200).json(result);
        } else {
            res.status(404).json({ error: "Invoice detail not found" });
        }
    } catch (error) {
        console.error("Error fetching invoice detail by ID:", error);
        res.status(500).json({ error: "Failed to fetch invoice detail" });
    }
});

// Delete InvoiceDetail by ID
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const invoiceDetail = new InvoiceDetails();
        const result = await invoiceDetail.deleteById(id);
        res.status(200).json({ message: "Invoice detail deleted successfully", result });
    } catch (error) {
        console.error("Error deleting invoice detail:", error);
        res.status(500).json({ error: "Failed to delete invoice detail" });
    }
});

module.exports = router;
