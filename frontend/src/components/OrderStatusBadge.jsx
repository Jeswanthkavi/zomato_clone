export default function OrderStatusBadge({ status }) {
  const statusColors = {
    Placed: '#f59e0b',
    Confirmed: '#3b82f6',
    Preparing: '#8b5cf6',
    'Picked Up': '#ec4899',
    Delivered: '#10b981',
    Cancelled: '#ef4444'
  };

  return (
    <span style={{
      color: statusColors[status] || '#6b7280',
      fontWeight: 'bold',
      padding: '0.25rem 0.75rem',
      borderRadius: '20px',
      backgroundColor: statusColors[status] + '20',
      fontSize: '0.9rem'
    }}>
      {status}
    </span>
  );
}