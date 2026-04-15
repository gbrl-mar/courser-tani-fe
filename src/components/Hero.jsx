import heroImg from '../assets/hero-elearning.png';

export const Hero = () => {
  return (
    <section className="hero-section">
      <div className="container hero-container">
        <div className="hero-content animate-fade-in">
          <h1>Learn from the best, <br /><span className="text-primary">anywhere, anytime</span>.</h1>
          <p>
            Unlock your potential with over 210,000 online courses taught by world-class experts. Join 62M+ learners today.
          </p>
          <div className="hero-cta">
            <button className="btn btn-accent btn-lg">Explore Courses</button>
            <button className="btn btn-outline btn-lg">View Plans</button>
          </div>
        </div>
        <div className="hero-illustration animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <img src={heroImg} alt="E-learning Illustration" />
        </div>
      </div>
      <style>{`
        .hero-section { padding: 5rem 0; background: var(--bg-main); overflow: hidden; }
        .hero-container { display: flex; align-items: center; gap: 4rem; }
        .hero-content { flex: 1.2; }
        .hero-illustration { flex: 1; display: flex; justify-content: flex-end; }
        .hero-illustration img { width: 100%; max-width: 550px; height: auto; border-radius: 2rem; }
        
        .hero-content h1 { font-size: 3.5rem; margin-bottom: 1.5rem; }
        .hero-content p { font-size: 1.2rem; color: var(--text-muted); margin-bottom: 2.5rem; max-width: 550px; line-height: 1.6; }
        .hero-cta { display: flex; gap: 1rem; }
        .btn-lg { padding: 1rem 2rem; font-size: 1rem; }
        
        @media (max-width: 1024px) {
          .hero-container { flex-direction: column; text-align: center; gap: 3rem; }
          .hero-content p { margin-left: auto; margin-right: auto; }
          .hero-cta { justify-content: center; }
          .hero-content h1 { font-size: 2.75rem; }
          .hero-illustration { justify-content: center; }
        }
      `}</style>
    </section>
  );
};
