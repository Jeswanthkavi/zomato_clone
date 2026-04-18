const pool = require('../config/db');

exports.placeOrder = async (req, res) => {
  const { restaurant_id, address_id, coupon_id, items, item_total, delivery_fee, taxes, grand_total, payment_mode } = req.body;
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const [result] = await conn.query(
      `INSERT INTO orders (user_id, restaurant_id, address_id, coupon_id, item_total, delivery_fee, taxes, grand_total, payment_mode, payment_status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'Paid')`,
      [req.user.id, restaurant_id, address_id, coupon_id || null, item_total, delivery_fee, taxes, grand_total, payment_mode]
    );
    const orderId = result.insertId;
    for (const item of items) {
      await conn.query(
        'INSERT INTO order_items (order_id, menu_item_id, quantity, price_per_unit) VALUES (?, ?, ?, ?)',
        [orderId, item.id, item.quantity, item.price]
      );
    }
    await conn.commit();
    res.status(201).json({ message: 'Order placed!', orderId });
  } catch (err) {
    await conn.rollback();
    res.status(500).json({ message: 'Order failed', error: err.message });
  } finally {
    conn.release();
  }
};

exports.getMyOrders = async (req, res) => {
  const [rows] = await pool.query(
    `SELECT o.*, r.name AS restaurant_name FROM orders o
     JOIN restaurants r ON o.restaurant_id = r.id
     WHERE o.user_id = ? ORDER BY o.order_time DESC`,
    [req.user.id]
  );
  res.json(rows);
};