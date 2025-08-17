const Database = require('../config/DBClass');

class PMediaRo {
    constructor() {
        this.id = 0;
        this.agencyId = 0;
        this.financialYear = "";
        this.roNo = "";
        this.roDate = "";
        this.clientId = 0;
        this.pmediaId = 0;
        this.centers = "";
        this.language = "";
        this.caption = "";
        this.noOfRecords = 0;
        this.paidDays = 0;
        this.freeDays = 0;
        this.totalCharges = 0;
        this.comissionPercent = 0;
        this.comissionAmount = 0;
        this.chequeNo = "";
        this.chequeDate = "";
        this.bankName = "";
        this.roBillAmount = 0;
        this.instructions = "";
        this.gstId = 0;
        this.cgstPercent = 0;
        this.cgstAmount = 0;
        this.sgstPercent = 0;
        this.sgstAmount = 0;
        this.igstPercent = 0;
        this.igstAmount = 0;
        this.ccPercent = 0;
        this.ccAmount = 0;
        this.status = "";
        this.db = new Database();
    }

    // Save or update PMediaRo
    async saveOrUpdate() {
        if (this.id && this.id > 0) {
            // Update existing PMediaRo
            const query = `
                UPDATE pmediaros SET 
                    agencyId = ?, financialYear = ?, roNo = ?, roDate = ?, clientId = ?, 
                    pmediaId = ?, centers = ?, language = ?, caption = ?, noOfRecords = ?, 
                    paidDays = ?, freeDays = ?, totalCharges = ?, comissionPercent = ?, 
                    comissionAmount = ?, chequeNo = ?, chequeDate = ?, bankName = ?, 
                    roBillAmount = ?, instructions = ?, gstId = ?, cgstPercent = ?, 
                    cgstAmount = ?, sgstPercent = ?, sgstAmount = ?, igstPercent = ?, 
                    igstAmount = ?, ccPercent = ?, ccAmount = ?, status = ? 
                WHERE id = ?`;
            try {
                const result = await this.db.execute(query, [
                    this.agencyId, this.financialYear, this.roNo, this.roDate, this.clientId,
                    this.pmediaId, this.centers, this.language, this.caption, this.noOfRecords,
                    this.paidDays, this.freeDays, this.totalCharges, this.comissionPercent,
                    this.comissionAmount, this.chequeNo, this.chequeDate, this.bankName, this.roBillAmount,
                    this.instructions, this.gstId, this.cgstPercent, this.cgstAmount, this.sgstPercent,
                    this.sgstAmount, this.igstPercent, this.igstAmount, this.ccPercent, this.ccAmount,
                    this.status, this.id
                ]);
                return { message: "PMediaRo updated successfully", result };
            } catch (error) {
                console.error("Error updating PMediaRo:", error);
                throw error;
            }
        } else {
            // Insert new PMediaRo
            const query = `
                INSERT INTO pmediaros (agencyId, financialYear, roNo, roDate, clientId, 
                pmediaId, centers, language, caption, noOfRecords, paidDays, freeDays, 
                totalCharges, comissionPercent, comissionAmount, chequeNo, chequeDate, bankName, 
                roBillAmount, instructions, gstId, cgstPercent, cgstAmount, sgstPercent, 
                sgstAmount, igstPercent, igstAmount, ccPercent, ccAmount, status) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

            try {
                const result = await this.db.execute(query, [
                    this.agencyId, this.financialYear, this.roNo, this.roDate, this.clientId,
                    this.pmediaId, this.centers, this.language, this.caption, this.noOfRecords,
                    this.paidDays, this.freeDays, this.totalCharges, this.comissionPercent,
                    this.comissionAmount, this.chequeNo, this.chequeDate, this.bankName, this.roBillAmount,
                    this.instructions, this.gstId, this.cgstPercent, this.cgstAmount, this.sgstPercent,
                    this.sgstAmount, this.igstPercent, this.igstAmount, this.ccPercent, this.ccAmount,
                    this.status
                ]);
                return { message: "PMediaRo added successfully", result };
            } catch (error) {
                console.error("Error inserting PMediaRo:", error);
                throw error;
            }
        }
    }

    // Get all PMediaRo records
    async list() {
        const query = "SELECT * FROM pmediaros";
        try {
            const result = await this.db.execute(query);
            return result;
        } catch (error) {
            console.error("Error fetching PMediaRo records:", error);
            throw error;
        }
    }

    // Get PMediaRo by ID
    async getById(id) {
        const query = "SELECT * FROM pmediaros WHERE id = ?";
        try {
            const result = await this.db.execute(query, [id]);
            return result.length > 0 ? result[0] : null;
        } catch (error) {
            console.error("Error fetching PMediaRo by ID:", error);
            throw error;
        }
    }

    // Delete PMediaRo by ID
    async deleteById(id) {
        const query = "DELETE FROM pmediaros WHERE id = ?";
        try {
            const result = await this.db.execute(query, [id]);
            return result;
        } catch (error) {
            console.error("Error deleting PMediaRo by ID:", error);
            throw error;
        }
    }
}

module.exports = PMediaRo;
