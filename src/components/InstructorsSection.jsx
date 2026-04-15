import { INSTRUCTORS, TESTIMONIALS } from '../constants/mockData';

export const InstructorsSection = () => {
  return (
    <section className="container">
      <h2 className="section-title">Popular instructors</h2>
      <div className="grid-3">
        {INSTRUCTORS.map(ins => (
          <div key={ins.id} className="instructor-card">
            <img src={ins.avatar} alt={ins.name} className="avatar" />
            <div className="ins-info">
              <h4 className="ins-name">{ins.name}</h4>
              <p className="ins-title">{ins.title}</p>
              <div className="ins-stats">
                <strong>{ins.students}</strong> students
              </div>
            </div>
          </div>
        ))}
      </div>
      <style>{`
        .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; }
        .instructor-card { display: flex; gap: 1.5rem; align-items: center; padding: 1rem; }
        .avatar { width: 80px; height: 80px; border-radius: 50%; object-fit: cover; }
        .ins-name { font-size: 1.1rem; margin-bottom: 0.25rem; }
        .ins-title { font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.5rem; }
        .ins-stats { font-size: 0.85rem; }
      `}</style>
    </section>
  );
};

export const TestimonialsSection = () => {
  return (
    <section style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '5rem 0' }}>
      <div className="container">
        <h2 className="section-title" style={{ color: 'white', textAlign: 'center' }}>What our students say</h2>
        <div className="grid-2">
          {TESTIMONIALS.map(test => (
            <div key={test.id} className="testimonial-card">
              <p className="test-content">"{test.content}"</p>
              <div className="test-author">
                <strong>{test.author}</strong>
                <span>{test.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); gap: 3rem; margin-top: 3rem; }
        .testimonial-card { background: rgba(255,255,255,0.1); padding: 2.5rem; border-radius: var(--radius); backdrop-filter: blur(5px); }
        .test-content { font-size: 1.1rem; line-height: 1.6; font-style: italic; margin-bottom: 1.5rem; }
        .test-author { display: flex; flex-direction: column; gap: 0.25rem; }
        .test-author span { font-size: 0.85rem; opacity: 0.8; }
      `}</style>
    </section>
  );
};
