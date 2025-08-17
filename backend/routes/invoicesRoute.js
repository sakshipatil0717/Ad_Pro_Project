const express = require('express');
const router = express.Router();
const Invoice = require('../models/DesginPrintInvoices');

// Create or Update Invoice
router.post('/', async (req, res) => {
    try {
        const {
            id, agencyId, financialYear, invoiceNo, invoiceDate, clientId,
            itemCount, amount, discount, taxableAmount, gstId,
            cgstPercent, cgstAmount, sgstPercent, sgstAmount,
            igstPercent, igstAmount, billAmount
        } = req.body;

        const invoice = new Invoice();

        // Assign values
        invoice.id = id || 0;
        invoice.agencyId = agencyId || null;
        invoice.financialYear = financialYear;
        invoice.invoiceNo = invoiceNo;
        invoice.invoiceDate = invoiceDate;
        invoice.clientId = clientId;
        invoice.itemCount = itemCount;
        invoice.amount = amount;
        invoice.discount = discount;
        invoice.taxableAmount = taxableAmount;
        invoice.gstId = gstId;
        invoice.cgstPercent = cgstPercent;
        invoice.cgstAmount = cgstAmount;
        invoice.sgstPercent = sgstPercent;
        invoice.sgstAmount = sgstAmount;
        invoice.igstPercent = igstPercent;
        invoice.igstAmount = igstAmount;
        invoice.billAmount = billAmount;

        const result = await invoice.saveOrUpdate();
        res.status(200).json(result);
    } catch (error) {
        console.error("Error saving/updating invoice:", error);
        res.status(500).json({ error: "Failed to save or update invoice" });
    }
});

// Get all Invoices
router.get('/', async (req, res) => {
    try {
        const invoice = new Invoice();
        const result = await invoice.list();
        res.status(200).json(result);
    } catch (error) {
        console.error("Error fetching invoices:", error);
        res.status(500).json({ error: "Failed to fetch invoices" });
    }
});

// Get Invoice by ID
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const invoice = new Invoice();
        const result = await invoice.getById(id);
        if (result) {
            res.status(200).json(result);
        } else {
            res.status(404).json({ error: "Invoice not found" });
        }
    } catch (error) {
        console.error("Error fetching invoice by ID:", error);
        res.status(500).json({ error: "Failed to fetch invoice" });
    }
});

// Delete Invoice by ID
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const invoice = new Invoice();
        const result = await invoice.deleteById(id);
        res.status(200).json({ message: "Invoice deleted successfully", result });
    } catch (error) {
        console.error("Error deleting invoice:", error);
        res.status(500).json({ error: "Failed to delete invoice" });
    }
});

module.exports = router;
