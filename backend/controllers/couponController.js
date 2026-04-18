const pool = require('../config/db');

exports.validate = async (req, res) => {
  try {
    const { code, order_value } = req.body;
    const [rows] = await pool.query(
      'SELECT * FROM coupons WHERE code = ? AND expiry_date > NOW() AND min_order_value <= ?',
      [code, order_value]
    );
    if (!rows.length) return res.status(404).json({ message: 'Invalid or expired coupon' });
    const coupon = rows[0];
    const discount = Math.min((order_value * coupon.discount_percentage) / 100, coupon.max_discount_amount);
    res.json({ valid: true, coupon, discount });
  } catch (err) {
    res.status(500).json({ message: 'Error validating coupon', error: err.message });
  }
};