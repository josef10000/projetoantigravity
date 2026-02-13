const { pool } = require('../config/db');

exports.createService = async (req, res) => {
    const { name, description, price, duration } = req.body;
    const user_id = req.user.id;

    try {
        const newService = await pool.query(
            'INSERT INTO services (user_id, name, description, price, duration) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [user_id, name, description, price, duration]
        );

        res.json(newService.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getServices = async (req, res) => {
    const user_id = req.user.id;

    try {
        const services = await pool.query(
            'SELECT * FROM services WHERE user_id = $1 ORDER BY created_at DESC',
            [user_id]
        );

        res.json(services.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.updateService = async (req, res) => {
    const { id } = req.params;
    const { name, description, price, duration, active } = req.body;
    const user_id = req.user.id;

    try {
        const updateService = await pool.query(
            'UPDATE services SET name = $1, description = $2, price = $3, duration = $4, active = $5 WHERE id = $6 AND user_id = $7 RETURNING *',
            [name, description, price, duration, active, id, user_id]
        );

        if (updateService.rows.length === 0) {
            return res.status(404).json({ message: 'Service not found' });
        }

        res.json(updateService.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.deleteService = async (req, res) => {
    const { id } = req.params;
    const user_id = req.user.id;

    try {
        const deleteService = await pool.query(
            'DELETE FROM services WHERE id = $1 AND user_id = $2 RETURNING *',
            [id, user_id]
        );

        if (deleteService.rows.length === 0) {
            return res.status(404).json({ message: 'Service not found' });
        }

        res.json({ message: 'Service deleted' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
