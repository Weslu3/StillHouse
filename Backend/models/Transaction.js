const db = require('../config/database');

// Your 13-character randomizer
const generateTransactionId = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < 13; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
};

const Transaction = {
    // --- 1. CREATE TRANSACTION (Now with Audit Trail) ---
    create: async (data) => {
        const {
            customer_id, payment_method, payment_status,
            security_deposit = 0, balance = 0, created_by,
            account_no = '', reference_no = ''
        } = data;

        const customId = generateTransactionId();

        const query = `
            INSERT INTO transactions 
            (transaction_id, customer_id, transaction_date, payment_method, payment_status, security_deposit, balance, created_by, account_no, reference_no)
            VALUES (?, ?, NOW(), ?, ?, ?, ?, ?, ?, ?)`;

        await db.execute(query, [
            customId,
            customer_id,
            payment_method,
            payment_status,
            security_deposit,
            balance,
            created_by, // <-- Saving the Maker's ID
            account_no,
            reference_no
        ]);

        return customId;
    },

    // --- 2. DASHBOARD SUMMARY (Now fetching the Maker's Name) ---
    getDashboardSummary: async () => {
        // Query 1: Recent Transactions
        const queryTxns = `
            SELECT 
                DATE_FORMAT(t.transaction_date, '%b %d, %Y') as date,
                c.full_name AS name,
                e.model AS model,
                ti.add_ons AS addOns,
                ti.daily_rental_fee AS daily,
                ti.total_cost AS total,
                DATEDIFF(ti.end_date, ti.start_date) + 1 AS days
            FROM transactions t
            JOIN customers c ON t.customer_id = c.customer_id
            JOIN transaction_items ti ON t.transaction_id = ti.transaction_id
            JOIN equipment e ON ti.equipment_id = e.unit_id
            ORDER BY t.transaction_date DESC
            LIMIT 5`;

        // Query 2: Active Rentals
        const queryRentals = `
            SELECT 
                t.transaction_id AS id,
                e.unit_id AS unit,
                e.model AS model,
                c.full_name AS renter,
                t.payment_status AS status,
                t.balance AS balance,
                ti.end_date AS dueDate
            FROM transactions t
            JOIN customers c ON t.customer_id = c.customer_id
            JOIN transaction_items ti ON t.transaction_id = ti.transaction_id
            JOIN equipment e ON ti.equipment_id = e.unit_id
            WHERE t.payment_status != 'Paid' OR t.balance > 0
            LIMIT 5`;

        const [txnsRows] = await db.execute(queryTxns);
        const [rentalsRows] = await db.execute(queryRentals);

        return {
            transactions: txnsRows,
            rentals: rentalsRows
        };
    },

    // --- 3. GET ALL TRANSACTIONS (For Transaction History Page) ---
    getAll: async () => {
        const query = `
            SELECT 
                t.transaction_id as id,
                DATE_FORMAT(t.transaction_date, '%c/%e/%Y') as date,
                DATE_FORMAT(t.transaction_date, '%H:%i:%s') as time,
                c.full_name AS name,
                e.model AS model,
                ti.add_ons AS addons,
                ti.daily_rental_fee AS fee,
                ti.total_cost AS total,
                DATEDIFF(ti.end_date, ti.start_date) + 1 AS days,
                DATE_FORMAT(ti.start_date, '%Y-%m-%d') as start,
                DATE_FORMAT(ti.end_date, '%Y-%m-%d') as end,
                t.payment_method as method,
                (ti.total_cost - t.balance) as paid,
                t.balance as balance,
                t.payment_status as status,
                t.account_no as accountNo,
                t.reference_no as refNo,
                u.username AS inputBy
            FROM transactions t
            JOIN customers c ON t.customer_id = c.customer_id
            JOIN transaction_items ti ON t.transaction_id = ti.transaction_id
            JOIN equipment e ON ti.equipment_id = e.unit_id
            LEFT JOIN users u ON t.created_by = u.user_id
            ORDER BY t.transaction_date DESC`;

        const [rows] = await db.execute(query);
        return rows;
    },

    // --- 4. GET EQUIPMENT HISTORY ---
    getEquipmentHistory: async (equipment_id) => {
        const query = `
            SELECT 
                t.transaction_id as code,
                DATE_FORMAT(t.transaction_date, '%b %d, %Y') as date,
                DATEDIFF(ti.end_date, ti.start_date) + 1 as days,
                DATE_FORMAT(ti.start_date, '%Y-%m-%d') as start,
                DATE_FORMAT(ti.end_date, '%Y-%m-%d') as end,
                CASE 
                    WHEN t.payment_status = 'Paid' THEN 'Completed'
                    ELSE 'Ongoing'
                END as status
            FROM transactions t
            JOIN transaction_items ti ON t.transaction_id = ti.transaction_id
            WHERE ti.equipment_id = ?
            ORDER BY t.transaction_date DESC`;
        
        const [rows] = await db.execute(query, [equipment_id]);
        return rows;
    },

    // --- 5. UPDATE TRANSACTION PAYMENT ---
    updatePayment: async (id, data) => {
        const { balance, status, refNo, accountNo } = data;
        
        let query = `UPDATE transactions SET balance = ?, payment_status = ?`;
        let params = [balance, status];

        if (refNo !== undefined) {
            query += `, reference_no = ?`;
            params.push(refNo);
        }
        if (accountNo !== undefined) {
            query += `, account_no = ?`;
            params.push(accountNo);
        }

        query += ` WHERE transaction_id = ?`;
        params.push(id);

        await db.execute(query, params);

        return id;
    },

    // --- 5. DELETE TRANSACTION ---
    delete: async (id) => {
        // Because of foreign keys, delete from items first
        await db.execute(`DELETE FROM transaction_items WHERE transaction_id = ?`, [id]);

        // Then delete the parent transaction
        await db.execute(`DELETE FROM transactions WHERE transaction_id = ?`, [id]);

        return id;
    }
};

module.exports = Transaction;