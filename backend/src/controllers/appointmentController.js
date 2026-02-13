const { pool } = require('../config/db');

exports.getAppointments = async (req, res) => {
    const user_id = req.user.id;
    const { start_date, end_date } = req.query;

    try {
        let query = `
      SELECT a.*, c.name as client_name, s.name as service_name, s.price as service_price
      FROM appointments a
      JOIN clients c ON a.client_id = c.id
      JOIN services s ON a.service_id = s.id
      WHERE a.user_id = $1
    `;
        const params = [user_id];

        if (start_date && end_date) {
            query += ` AND a.start_time >= $2 AND a.end_time <= $3`;
            params.push(start_date, end_date);
        }

        query += ` ORDER BY a.start_time ASC`;

        const appointments = await pool.query(query, params);

        res.json(appointments.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.createAppointment = async (req, res) => {
    const user_id = req.user.id;
    const { client_id, service_id, start_time, end_time, notes } = req.body;

    try {
        // Basic validation: check overlapping appointments? (Skipping for now for simplicity, can be added later)

        const newAppointment = await pool.query(
            'INSERT INTO appointments (user_id, client_id, service_id, start_time, end_time, notes) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
            [user_id, client_id, service_id, start_time, end_time, notes]
        );

        res.json(newAppointment.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.updateAppointmentStatus = async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    const user_id = req.user.id;

    try {
        const updateAppointment = await pool.query(
            'UPDATE appointments SET status = $1 WHERE id = $2 AND user_id = $3 RETURNING *',
            [status, id, user_id]
        );

        if (updateAppointment.rows.length === 0) {
            return res.status(404).json({ message: 'Appointment not found' });
        }

        res.json(updateAppointment.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.deleteAppointment = async (req, res) => {
    const { id } = req.params;
    const user_id = req.user.id;

    try {
        const deleteAppointment = await pool.query(
            'DELETE FROM appointments WHERE id = $1 AND user_id = $2 RETURNING *',
            [id, user_id]
        );

        if (deleteAppointment.rows.length === 0) {
            return res.status(404).json({ message: 'Appointment not found' });
        }

        res.json({ message: 'Appointment deleted' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
