import { useEffect, useState } from 'react';
import api from '../api/axios';

const statusColors = {
  Placed: '#f59e0b', Confirmed: '#3b82f6', Preparing: '#8b5cf6',
  'Picked Up': '#ec4899', Delivered: '#10b981', Cancelled: '#ef4444'
};

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get('/orders/my').then(r => setOrders(r.data));
  }, []);

  return (
    <div className="orders-page">
      <h2>My Orders</h2>
      {!orders.length && <p>No orders yet. Start ordering! 🍕</p>}
      {orders.map(o => (
        <div key={o.id} className="order-card">
          <div className="order-header">
            <h3>{o.restaurant_name}</h3>
            <span style={{ color: statusColors[o.order_status], fontWeight: 'bold' }}>
              {o.order_status}
            </span>
          </div>
          <p>Total: ₹{o.grand_total} • {o.payment_mode}</p>
          <p className="order-date">{new Date(o.order_time).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
}