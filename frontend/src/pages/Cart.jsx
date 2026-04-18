import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const { cart, updateQty, removeItem, total } = useCart();
  const nav = useNavigate();

  if (!cart.length) return (
    <div className="empty-cart">
      <h2>🛒 Your cart is empty</h2>
      <button onClick={() => nav('/')}>Browse Restaurants</button>
    </div>
  );

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>
      {cart.map(item => (
        <div key={item.id} className="cart-item">
          <span>{item.item_name}</span>
          <div className="qty-controls">
            <button onClick={() => updateQty(item.id, item.quantity - 1)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => updateQty(item.id, item.quantity + 1)}>+</button>
          </div>
          <span>₹{item.price * item.quantity}</span>
          <button onClick={() => removeItem(item.id)}>🗑️</button>
        </div>
      ))}
      <div className="cart-total">
        <p>Item Total: ₹{total}</p>
        <p>Delivery: ₹30</p>
        <p>Taxes (5%): ₹{(total * 0.05).toFixed(2)}</p>
        <h3>Grand Total: ₹{(total + 30 + total * 0.05).toFixed(2)}</h3>
      </div>
      <button className="checkout-btn" onClick={() => nav('/checkout')}>Proceed to Checkout</button>
    </div>
  );
}