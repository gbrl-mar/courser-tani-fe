import { StarRating } from './common/StarRating';

export const CourseCard = ({ course }) => {
  return (
    <div className="course-card">
      <div className="card-thumb">
        <img src={course.thumbnail} alt={course.title} />
      </div>
      <div className="card-content">
        <h3 className="card-title">{course.title}</h3>
        <p className="card-instructor">{course.instructor}</p>
        <StarRating rating={course.rating} reviews={course.reviews} />
        <div className="card-price-container">
          <span className="card-price">{course.price}</span>
          {course.oldPrice && <span className="card-old-price">{course.oldPrice}</span>}
          {course.isFree && <span className="badge-free">Free</span>}
        </div>
      </div>
      <style>{`
        .course-card {
          min-width: 280px;
          flex: 0 0 auto;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          overflow: hidden;
          transition: transform 0.2s, box-shadow 0.2s;
          cursor: pointer;
        }
        .course-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-hover);
        }
        .card-thumb {
          width: 100%;
          aspect-ratio: 16/9;
          overflow: hidden;
          background: #eee;
        }
        .card-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .card-content {
          padding: 1rem;
        }
        .card-title {
          font-size: 0.95rem;
          font-weight: 700;
          margin-bottom: 0.25rem;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          height: 2.4rem;
          line-height: 1.2;
        }
        .card-instructor {
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-bottom: 0.25rem;
        }
        .card-price-container {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .card-price {
          font-weight: 700;
          font-size: 1rem;
          color: var(--text-main);
        }
        .card-old-price {
          font-size: 0.85rem;
          color: var(--text-muted);
          text-decoration: line-through;
        }
        .badge-free {
          background: #22c55e;
          color: white;
          font-size: 0.7rem;
          font-weight: 700;
          padding: 0.1rem 0.4rem;
          border-radius: 4px;
          text-transform: uppercase;
        }
      `}</style>
    </div>
  );
};
