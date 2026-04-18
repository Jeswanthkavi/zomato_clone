import { useNavigate } from 'react-router-dom';

export default function RestaurantCard({ restaurant: r }) {
  const nav = useNavigate();
  return (
    <div className="restaurant-card" onClick={() => nav(`/restaurant/${r.id}`)}>
      <div className="card-img">🍽️</div>
      <div className="card-body">
        <h3>{r.name}</h3>
        <p>{r.cuisine_type}</p>
        <div className="card-meta">
          <span>⭐ {r.avg_rating || 'New'}</span>
          <span>₹{r.cost_for_two} for two</span>
          <span className={r.is_open ? 'open' : 'closed'}>{r.is_open ? 'Open' : 'Closed'}</span>
        </div>
        <p className="location">📍 {r.location_name}</p>
      </div>
    </div>
  );
}