import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

export default function RestaurantPage() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [menu, setMenu] = useState([]);
  const { addItem, cart } = useCart();

  useEffect(() => {
    api.get(`/restaurants/${id}`).then(r => setRestaurant(r.data));
    api.get(`/menu/${id}`).then(r => setMenu(r.data));
  }, [id]);

  const getQty = itemId => cart.find(i => i.id === itemId)?.quantity || 0;

  return (
    <div className="restaurant-page">
      {restaurant && (
        <div className="rest-header">
          <h2>{restaurant.name}</h2>
          <p>{restaurant.cuisine_type} • ₹{restaurant.cost_for_two} for two</p>
          <p>⭐ {restaurant.avg_rating} • 📍 {restaurant.location_name}</p>
        </div>
      )}
      <div className="menu-list">
        <h3>Menu</h3>
        {['Starter','Main Course','Beverage','Dessert'].map(cat => {
          const items = menu.filter(i => i.category === cat);
          if (!items.length) return null;
          return (
            <div key={cat}>
              <h4 className="menu-category">{cat}</h4>
              {items.map(item => (
                <div key={item.id} className="menu-item">
                  <div>
                    <span className={item.is_veg ? 'veg-badge' : 'nonveg-badge'}>
                      {item.is_veg ? '🟢' : '🔴'}
                    </span>
                    <strong>{item.item_name}</strong>
                    <p>{item.description}</p>
                    <p>₹{item.price}</p>
                  </div>
                  <button onClick={() => { addItem(item, parseInt(id)); toast.success('Added to cart!'); }}>
                    {getQty(item.id) > 0 ? `Added (${getQty(item.id)})` : 'Add +'}
                  </button>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}