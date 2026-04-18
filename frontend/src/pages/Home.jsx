import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import RestaurantCard from '../components/RestaurantCard';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const [restaurants, setRestaurants] = useState([]);
  const [search, setSearch] = useState('');
  const [cuisine, setCuisine] = useState('');
  const { user, logout } = useAuth();
  const nav = useNavigate();

  const fetch = async () => {
    const { data } = await api.get(`/restaurants?search=${search}&cuisine=${cuisine}`);
    setRestaurants(data);
  };

  useEffect(() => { fetch(); }, [search, cuisine]);

  return (
    <div>
      <nav className="navbar">
        <h1>🍕 Zomato Clone</h1>
        <div className="nav-right">
          <span>Hi, {user?.name}</span>
          <button onClick={() => nav('/orders')}>My Orders</button>
          <button onClick={() => nav('/cart')}>🛒 Cart</button>
          <button onClick={logout}>Logout</button>
        </div>
      </nav>
      <div className="home-hero">
        <h2>Order food you love</h2>
        <input className="search-bar" placeholder="Search restaurants or cuisines..."
          value={search} onChange={e => setSearch(e.target.value)} />
        <div className="cuisine-filters">
          {['','North Indian','Chinese','American','Fast Food','Mughlai'].map(c => (
            <button key={c} className={cuisine === c ? 'active' : ''} onClick={() => setCuisine(c)}>
              {c || 'All'}
            </button>
          ))}
        </div>
      </div>
      <div className="restaurant-grid">
        {restaurants.map(r => <RestaurantCard key={r.id} restaurant={r} />)}
      </div>
    </div>
  );
}