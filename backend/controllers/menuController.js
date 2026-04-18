const pool = require('../config/db');

exports.getByRestaurant = async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM menu_items WHERE restaurant_id = ? AND is_available = TRUE',
      [req.params.restaurantId]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching menu', error: err.message });
  }
};