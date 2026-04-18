import { useState } from 'react';
import { useCart } from '../context/CartContext';
import api from '../api/axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

export default function Checkout() {
  const { cart, total, restaurantId, clearCart } = useCart();
  const [address, setAddress] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponId, setCouponId] = useState(null);
  const [paymentMode, setPaymentMode] = useState('UPI');
  const nav = useNavigate();

  const delivery = 30, taxes = parseFloat((total * 0.05).toFixed(2));
  const grandTotal = (total + delivery + taxes - discount).toFixed(2);

  const applyCoupon = async () => {
    try {
      const { data } = await api.post('/coupons/validate', { code: couponCode, order_value: total });
      setDiscount(data.discount);
      setCouponId(data.coupon.id);
      toast.success(`Coupon applied! You save ₹${data.discount}`);
    } catch {
      toast.error('Invalid or expired coupon');
    }
  };

  const placeOrder = async () => {
    if (!address) return toast.error('Please enter delivery address');
    try {
      // For demo, address_id = 1; in production, save address first
      await api.post('/orders', {
        restaurant_id: restaurantId, address_id: 1,
        coupon_id: couponId, items: cart,
        item_total: total, delivery_fee: delivery,
        taxes, grand_total: grandTotal, payment_mode: paymentMode
      });
      clearCart();
      toast.success('Order placed successfully! 🎉');
      nav('/orders');
    } catch {
      toast.error('Failed to place order');
    }
  };

  return (
    <div className="checkout-page">
      <h2>Checkout</h2>
      <div className="checkout-section">
        <h3>📍 Delivery Address</h3>
        <textarea placeholder="Enter full address..." value={address}
          onChange={e => setAddress(e.target.value)} />
      </div>
      <div className="checkout-section">
        <h3>🎟️ Apply Coupon</h3>
        <div className="coupon-row">
          <input placeholder="Enter coupon code" value={couponCode}
            onChange={e => setCouponCode(e.target.value)} />
          <button onClick={applyCoupon}>Apply</button>
        </div>
        <p className="hint">Try: WELCOME50 or ZOMATOIT</p>
      </div>
      <div className="checkout-section">
        <h3>💳 Payment Mode</h3>
        {['UPI','COD','Card','Wallet'].map(m => (
          <label key={m}>
            <input type="radio" value={m} checked={paymentMode === m}
              onChange={() => setPaymentMode(m)} /> {m}
          </label>
        ))}
      </div>
      <div className="order-summary">
        <p>Item Total: ₹{total}</p>
        <p>Delivery: ₹{delivery}</p>
        <p>Taxes: ₹{taxes}</p>
        {discount > 0 && <p className="discount">Discount: -₹{discount}</p>}
        <h3>Grand Total: ₹{grandTotal}</h3>
      </div>
      <button className="checkout-btn" onClick={placeOrder}>Place Order 🚀</button>
    </div>
  );
}