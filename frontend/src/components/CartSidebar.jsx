import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartSidebar() {
  const { cart, total } = useCart();
  const nav = useNavigate();

  return (
    <div className="cart-sidebar">
      <h3>Cart ({cart.length})</h3>
      {cart.length > 0 ? (
        <>
          {cart.map(item => (
            <div key={item.id} className="sidebar-item">
              <span>{item.item_name}</span>
              <span>x{item.quantity}</span>
            </div>
          ))}
          <div className="sidebar-total">
            <strong>₹{total.toFixed(2)}</strong>
          </div>
          <button onClick={() => nav('/cart')}>View Cart</button>
        </>
      ) : (
        <p>Cart is empty</p>
      )}
    </div>
  );
}