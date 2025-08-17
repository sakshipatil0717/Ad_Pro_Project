const Database = require('../config/DBClass');

class InvoiceDetails {
    constructor() {
        this.id = 0;
        this.invoiceId = 0; // Foreign key referencing invoices
        this.srno = 0; // Serial number of the item in the invoice
        this.name = "";
        this.description = "";
        this.quantity = 0.0;
        this.rate = 0.0;
        this.amount = 0.0;
        this.db = new Database();
    }

    async saveOrUpdate() {
        if (this.id && this.id > 0) {
            // Update existing invoice detail
            const query = `
                UPDATE invoice_details SET
                    invoiceId = ?, srno = ?, name = ?, description = ?, quantity = ?, 
                    rate = ?, amount = ?
                WHERE id = ?
            `;
            try {
                const values = [
                    this.invoiceId, this.srno, this.name, this.description, this.quantity, 
                    this.rate, this.amount, this.id
                ];
                const result = await this.db.execute(query, values);
                return { message: "Invoice detail updated successfully", result };
            } catch (error) {
                console.error("Error updating invoice detail:", error);
                throw error;
            }
        } else {
            // Insert new invoice detail
            const query = `
                INSERT INTO invoice_details (
                    invoiceId, srno, name, description, quantity, rate, amount
                ) VALUES (?, ?, ?, ?, ?, ?, ?)
            `;
            try {
                const values = [
                    this.invoiceId, this.srno, this.name, this.description, this.quantity,
                    this.rate, this.amount
                ];
                const result = await this.db.execute(query, values);
                return { message: "Invoice detail added successfully", result };
            } catch (error) {
                console.error("Error inserting invoice detail:", error);
                throw error;
            }
        }
    }

    async list() {
        const query = "SELECT * FROM invoice_details";
        try {
            const result = await this.db.execute(query);
            return result;
        } catch (error) {
            console.error("Error fetching invoice details:", error);
            throw error;
        }
    }

    async getById(id) {
        const query = "SELECT * FROM invoice_details WHERE id = ?";
        try {
            const result = await this.db.execute(query, [id]);
            return result.length > 0 ? result[0] : null;
        } catch (error) {
            console.error("Error fetching invoice detail by ID:", error);
            throw error;
        }
    }

    async deleteById(id) {
        const query = "DELETE FROM invoice_details WHERE id = ?";
        try {
            const result = await this.db.execute(query, [id]);
            return result;
        } catch (error) {
            console.error("Error deleting invoice detail by ID:", error);
            throw error;
        }
    }
}

module.exports = InvoiceDetails;
