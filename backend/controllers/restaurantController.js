const pool = require('../config/db');

exports.getAll = async (req, res) => {
  try {
    const { search, cuisine } = req.query;
    let query = 'SELECT * FROM restaurants WHERE 1=1';
    const params = [];
    if (search) { query += ' AND name LIKE ?'; params.push(`%${search}%`); }
    if (cuisine) { query += ' AND cuisine_type LIKE ?'; params.push(`%${cuisine}%`); }
    const [rows] = await pool.query(query, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching restaurants', error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM restaurants WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: 'Not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching restaurant', error: err.message });
  }
};