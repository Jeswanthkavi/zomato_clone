import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

export default function MenuItem({ item, restaurantId }) {
  const { addItem, cart } = useCart();

  const getQty = () => cart.find(i => i.id === item.id)?.quantity || 0;

  return (
    <div className="menu-item">
      <div>
        <span className={item.is_veg ? 'veg-badge' : 'nonveg-badge'}>
          {item.is_veg ? '🟢' : '🔴'}
        </span>
        <strong>{item.item_name}</strong>
        <p>{item.description}</p>
        <p>₹{item.price}</p>
      </div>
      <button onClick={() => {
        addItem(item, restaurantId);
        toast.success('Added to cart!');
      }}>
        {getQty() > 0 ? `Added (${getQty()})` : 'Add +'}
      </button>
    </div>
  );
}