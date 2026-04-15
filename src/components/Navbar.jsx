import { Search, ShoppingCart, Globe, Menu } from 'lucide-react';

export const Navbar = () => {
  return (
    <header className="header">
      <div className="container nav">
        <Menu className="mobile-menu" size={24} />
        <a href="/" className="logo">CourserTani</a>
        
        <nav className="desktop-nav">
          <ul className="nav-links">
            <li><a href="#">Categories</a></li>
          </ul>
        </nav>

        <div className="search-container">
          <Search className="search-icon" size={18} />
          <input type="text" placeholder="Search for anything" className="search-input" />
        </div>

        <div className="nav-actions">
          <a href="#" className="nav-link hide-mobile">CourserTani Business</a>
          <a href="#" className="nav-link hide-mobile">Teach on CourserTani</a>
          <ShoppingCart size={22} className="icon-btn" />
          <button className="btn btn-outline hide-mobile">Log in</button>
          <button className="btn btn-primary hide-mobile">Sign up</button>
          <div className="icon-btn border-btn hide-mobile">
            <Globe size={18} />
          </div>
        </div>
      </div>
      <style>{`
        .desktop-nav { margin-left: 1rem; }
        .mobile-menu { display: none; cursor: pointer; }
        .search-icon { position: absolute; left: 1.25rem; top: 50%; transform: translateY(-50%); color: var(--text-muted); pointer-events: none; }
        .search-input { padding-left: 3.5rem !important; height: 48px; }
        .nav-actions { display: flex; align-items: center; gap: 1.25rem; margin-left: auto; }
        .nav-link { font-size: 0.9rem; font-weight: 500; color: var(--text-main); text-decoration: none; }
        .nav-link:hover { color: var(--primary); }
        .icon-btn { cursor: pointer; color: var(--text-main); }
        .icon-btn:hover { color: var(--primary); }
        .border-btn { border: 1px solid var(--text-main); padding: 0.5rem; border-radius: 4px; display: flex; align-items: center; }
        
        @media (max-width: 900px) {
          .desktop-nav, .hide-mobile { display: none; }
          .mobile-menu { display: block; }
          .search-container { max-width: none; }
        }
      `}</style>
    </header>
  );
};
