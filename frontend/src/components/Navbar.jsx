import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const nav = useNavigate();

  return (
    <nav className="navbar">
      <h1 onClick={() => nav('/')}>🍕 Zomato Clone</h1>
      <div className="nav-right">
        {user && (
          <>
            <span>Hi, {user.name}</span>
            <button onClick={() => nav('/orders')}>My Orders</button>
            <button onClick={() => nav('/cart')}>🛒 Cart ({cart.length})</button>
            <button onClick={() => { logout(); nav('/login'); }}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}