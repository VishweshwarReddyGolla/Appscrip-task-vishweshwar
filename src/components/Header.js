import { Link } from 'react-router-dom';

/**
 * Full header for PLP: sticky, responsive, semantic
 * Props:
 * - searchValue, onSearchChange, cartCount
 */
export default function Header({ searchValue = '', onSearchChange = () => {}, cartCount = 0 }) {
  return (
    <header className="header-container" role="banner">
      <div className="header-left">
        <div className="header-logo">Appscrip Store</div>
        <nav className="header-links" aria-label="main navigation">
          <Link to="/">Home</Link>
          <Link to="/">Shop</Link>
          <Link to="/seller">Seller</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </div>

      <div className="header-center">
        <label htmlFor="site-search" className="sr-only">Search products</label>
        <div className="search-wrapper">
          <input id="site-search" className="header-search" type="search" placeholder="Search products..." aria-label="search products" value={searchValue} onChange={(e)=>onSearchChange(e.target.value)} />
          <button className="search-button" aria-label="search" type="button">
            {/* search icon (SVG) */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
        </div>
      </div>

      <nav className="header-nav" aria-label="user navigation">
        <button type="button" aria-label="account" className="icon-btn">{/* user icon */}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button type="button" aria-label="wishlist" className="icon-btn">{/* heart */}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <path d="M20.8 8.6c0 6.4-8.8 11-8.8 11S3.2 15 3.2 8.6C3.2 5.6 5.5 3.4 8.2 3.4c1.9 0 3.1 1 3.7 1.8.6-.8 1.8-1.8 3.7-1.8 2.7 0 5 2.2 5 5.2z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button type="button" aria-label="cart" className="icon-btn" aria-live="polite">
          {/* cart */}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <path d="M6 6h15l-1.5 9h-12z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="9" cy="20" r="1" />
            <circle cx="19" cy="20" r="1" />
          </svg>
          <span className="cart-count" aria-hidden>{cartCount}</span>
        </button>
      </nav>
    </header>
  );
}
