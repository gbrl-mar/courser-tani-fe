export const StarRating = ({ rating, reviews }) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
      <span style={{ fontWeight: 700, color: '#b4690e', fontSize: '0.9rem' }}>{rating}</span>
      <div style={{ display: 'flex', color: 'var(--accent)' }}>
        {[...Array(5)].map((_, i) => (
          <span key={i} style={{ fontSize: '0.8rem' }}>
            {i + 1 <= Math.floor(rating) ? '★' : '☆'}
          </span>
        ))}
      </div>
      <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>({reviews.toLocaleString()})</span>
    </div>
  );
};
