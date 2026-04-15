import { CATEGORIES } from '../constants/mockData';

export const CategorySection = () => {
  return (
    <section className="container" style={{ backgroundColor: '#f9fafb', margin: '2rem 0', borderRadius: 'var(--radius)' }}>
      <h2 className="section-title" style={{ textAlign: 'center' }}>Top categories</h2>
      <div className="category-grid">
        {CATEGORIES.map(cat => (
          <div key={cat.id} className="category-card">
            <span className="category-icon">{cat.icon}</span>
            <span className="category-name">{cat.name}</span>
          </div>
        ))}
      </div>
      <style>{`
        .category-card {
          background: white;
          padding: 1.5rem;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          gap: 1rem;
          box-shadow: var(--shadow-sm);
          transition: transform 0.2s, box-shadow 0.2s;
          cursor: pointer;
          border: 1px solid var(--border);
        }
        .category-card:hover {
          transform: translateY(-3px);
          box-shadow: var(--shadow);
          border-color: var(--primary);
        }
        .category-icon { font-size: 1.5rem; }
        .category-name { font-weight: 600; font-size: 0.95rem; color: var(--text-main); }
      `}</style>
    </section>
  );
};
