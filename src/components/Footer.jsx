import { Globe, Mail, MessageCircle, CirclePlay, Users } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="/" className="logo" style={{ color: 'white' }}>CourserTani</a>
            <p className="footer-desc">
              Empowering learners worldwide through high-quality, accessible online education.
            </p>
            <div className="social-links">
              <Globe size={20} />
              <Mail size={20} />
              <MessageCircle size={20} />
              <CirclePlay size={20} />
              <Users size={20} />
            </div>
          </div>
          <div className="footer-links-grid">
            <div className="link-col">
              <h4>CourserTani</h4>
              <a href="#">About us</a>
              <a href="#">Careers</a>
              <a href="#">Contact us</a>
              <a href="#">Blog</a>
              <a href="#">Investors</a>
            </div>
            <div className="link-col">
              <h4>Discover</h4>
              <a href="#">Get the app</a>
              <a href="#">Help and Support</a>
              <a href="#">Affiliate</a>
              <a href="#">Investors</a>
            </div>
            <div className="link-col">
              <h4>Legal</h4>
              <a href="#">Terms</a>
              <a href="#">Privacy policy</a>
              <a href="#">Cookie settings</a>
              <a href="#">Sitemap</a>
              <a href="#">Accessibility statement</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} CourserTani, Inc. All rights reserved.</p>
          <div className="lang-selector">
            <span>English</span>
          </div>
        </div>
      </div>
      <style>{`
        .footer { background: var(--dark); color: #cbd5e1; padding: 5rem 0 2rem; }
        .footer-top { display: flex; gap: 4rem; margin-bottom: 4rem; }
        .footer-brand { flex: 1; }
        .footer-desc { margin: 1.5rem 0; font-size: 0.9rem; line-height: 1.6; max-width: 300px; }
        .social-links { display: flex; gap: 1.25rem; }
        .social-links svg { cursor: pointer; transition: color 0.2s; }
        .social-links svg:hover { color: var(--accent); }
        
        .footer-links-grid { flex: 2; display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; }
        .link-col h4 { color: white; margin-bottom: 1.5rem; font-size: 1rem; }
        .link-col a { display: block; color: #94a3b8; text-decoration: none; font-size: 0.85rem; margin-bottom: 0.75rem; }
        .link-col a:hover { color: white; text-decoration: underline; }
        
        .footer-bottom { padding-top: 2rem; border-top: 1px solid #334155; display: flex; justify-content: space-between; align-items: center; font-size: 0.8rem; }
        
        @media (max-width: 768px) {
          .footer-top { flex-direction: column; gap: 3rem; }
          .footer-links-grid { grid-template-columns: 1fr; gap: 2rem; }
        }
      `}</style>
    </footer>
  );
};
