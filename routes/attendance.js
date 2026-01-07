const express = require('express');
const router = express.Router();
const pool = require('../db/db');

/**
 * Mark attendance (NO duplicates per day)
 */
router.post('/mark', async (req, res) => {
  const { name } = req.body;

  if (!name || name === 'unknown') {
    return res.json({ message: 'Invalid face' });
  }

  try {
    // Get employee
    const emp = await pool.query(
      'SELECT id FROM employees WHERE name = $1',
      [name]
    );

    if (emp.rowCount === 0) {
      return res.json({ message: 'Employee not registered' });
    }

    const employeeId = emp.rows[0].id;

    // Insert attendance (DB unique constraint protects duplicates)
    await pool.query(
      'INSERT INTO attendance (employee_id) VALUES ($1)',
      [employeeId]
    );

    res.json({ message: 'Attendance marked' });

  } catch (err) {
    if (err.code === '23505') {
      return res.json({ message: 'Already marked today' });
    }
    res.status(500).json({ error: err.message });
  }
});

/**
 * Attendance dashboard
 */
router.get('/list', async (req, res) => {
  const result = await pool.query(`
    SELECT e.name, a.date, a.time
    FROM attendance a
    JOIN employees e ON e.id = a.employee_id
    ORDER BY a.date DESC, a.time DESC
  `);

  res.render('dashboard', { records: result.rows });
});

module.exports = router;
