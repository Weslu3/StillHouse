const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');
const TransactionItem = require('../models/TransactionItems');
const verifyToken = require('../middleware/auth');

const Customer = require('../models/Customer');
const db = require('../config/database');

// GET all transactions for history page
router.get('/all', verifyToken, async (req, res) => {
    try {
        const transactions = await Transaction.getAll();
        res.json(transactions);
    } catch (error) {
        console.error("Fetch Transactions Error:", error.message);
        res.status(500).json({ error: "Failed to fetch transactions" });
    }
});

// GET history for specific equipment
router.get('/history/:equipment_id', verifyToken, async (req, res) => {
    try {
        const history = await Transaction.getEquipmentHistory(req.params.equipment_id);
        res.json(history);
    } catch (error) {
        console.error("Fetch Equipment History Error:", error.message);
        res.status(500).json({ error: "Failed to fetch equipment history" });
    }
});

router.post('/add', verifyToken, async (req, res) => {
    try {
        const {
            name,         // Frontend sends "Client Name"
            start_date,
            end_date,
            payment_method,
            model,        // Frontend sends "Model" name
            add_ons,
            fee,
            total,
            payment_status = 'Paid',
            security_deposit = 0,
            balance = 0,
            accountNo = '',
            refNo = ''
        } = req.body;

        if (!name || !model || !start_date || !end_date || !payment_method) {
            return res.status(400).json({ error: "Missing required fields." });
        }

        // 1. Resolve Customer ID using findOrCreate
        const customer_id = await Customer.findOrCreate(name);

        // 2. Resolve Equipment ID by Model String
        const [equipQuery] = await db.execute('SELECT unit_id FROM equipment WHERE model = ? LIMIT 1', [model]);
        if (equipQuery.length === 0) {
            return res.status(404).json({ error: `Equipment model '${model}' not found.` });
        }
        const equipment_id = equipQuery[0].unit_id;

        const created_by = req.user.userId;

        const transactionId = await Transaction.create({
            customer_id,
            payment_method,
            payment_status,
            security_deposit,
            balance,
            created_by,
            account_no: accountNo,
            reference_no: refNo
        });

        const itemId = await TransactionItem.add({
            transaction_id: transactionId,
            equipment_id,
            start_date,
            end_date,
            add_ons,
            fee,
            total
        });

        res.status(201).json({
            message: "Success! Rental recorded.",
            transactionId,
            itemId
        });

    } catch (error) {
        console.error("API Error:", error.message);
        res.status(500).json({ error: error.message });
    }
});

// UPDATE transaction (payment & status)
router.put('/:id', verifyToken, async (req, res) => {
    try {
        if (req.user.role !== 'owner' && req.user.role !== 'admin') {
            return res.status(403).json({ error: "Access denied." });
        }
        await Transaction.updatePayment(req.params.id, req.body);
        res.json({ message: "Transaction updated successfully" });
    } catch (error) {
        console.error("Update Transaction Error:", error.message);
        res.status(500).json({ error: "Failed to update transaction" });
    }
});

// DELETE transaction
router.delete('/:id', verifyToken, async (req, res) => {
    try {
        if (req.user.role !== 'owner') {
            return res.status(403).json({ error: "Access denied. Owners only." });
        }
        await Transaction.delete(req.params.id);
        res.json({ message: "Transaction deleted successfully" });
    } catch (error) {
        console.error("Delete Transaction Error:", error.message);
        res.status(500).json({ error: "Failed to delete transaction" });
    }
});


// Summary for displaying 
router.get('/summary', verifyToken, async (req, res) => {
    try {
        const data = await Transaction.getDashboardSummary();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;