const { pool } = require('../config/db');

exports.getTransactions = async (req, res) => {
    const user_id = req.user.id;
    const { start_date, end_date } = req.query;

    try {
        let query = `SELECT * FROM transactions WHERE user_id = $1`;
        const params = [user_id];

        if (start_date && end_date) {
            query += ` AND date >= $2 AND date <= $3`;
            params.push(start_date, end_date);
        }

        query += ` ORDER BY date DESC, created_at DESC`;

        const transactions = await pool.query(query, params);

        res.json(transactions.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.addTransaction = async (req, res) => {
    const user_id = req.user.id;
    const { type, amount, category, description, date } = req.body;

    try {
        const newTransaction = await pool.query(
            'INSERT INTO transactions (user_id, type, amount, category, description, date) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
            [user_id, type, amount, category, description, date || new Date()]
        );

        res.json(newTransaction.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getDashboardStats = async (req, res) => {
    const user_id = req.user.id;
    const { start_date, end_date } = req.query; // Optional filter

    try {
        // Basic stats: Income, Expenses, Balance
        let queryArgs = [user_id];
        let dateFilter = '';

        if (start_date && end_date) {
            dateFilter = `AND date >= $2 AND date <= $3`;
            queryArgs.push(start_date, end_date);
        }

        const incomeQuery = `SELECT COALESCE(SUM(amount), 0) as total FROM transactions WHERE user_id = $1 AND type = 'income' ${dateFilter}`;
        const expenseQuery = `SELECT COALESCE(SUM(amount), 0) as total FROM transactions WHERE user_id = $1 AND type = 'expense' ${dateFilter}`;

        // Monthly breakdown (last 6 months) - Simplified for now
        // We can add more complex charts data later

        const [incomeRes, expenseRes] = await Promise.all([
            pool.query(incomeQuery, queryArgs),
            pool.query(expenseQuery, queryArgs)
        ]);

        const totalIncome = parseFloat(incomeRes.rows[0].total);
        const totalExpense = parseFloat(expenseRes.rows[0].total);
        const balance = totalIncome - totalExpense;

        res.json({
            totalIncome,
            totalExpense,
            balance
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.deleteTransaction = async (req, res) => {
    const { id } = req.params;
    const user_id = req.user.id;

    try {
        const deleteTransaction = await pool.query(
            'DELETE FROM transactions WHERE id = $1 AND user_id = $2 RETURNING *',
            [id, user_id]
        );

        if (deleteTransaction.rows.length === 0) {
            return res.status(404).json({ message: 'Transaction not found' });
        }

        res.json({ message: 'Transaction deleted' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
