import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SearchContext } from './context/SearchContext';
import { useCart } from './context/CartContext';

const Header = () => {
  const { setSearchTerm } = useContext(SearchContext);
  const { totalItems } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    if (window.location.pathname !== '/') {
      navigate('/');
    }
  };

  return (
    <header className="top-header glass">
      <Link to="/" className="logo">🛍️ DarkStore</Link>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search products..."
          onChange={handleSearch}
        />
      </div>

      <div className="icons">
        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <Link to="/about" className="nav-link" onClick={() => setMenuOpen(false)}>About</Link>
          <Link to="/contact" className="nav-link" onClick={() => setMenuOpen(false)}>Contact</Link>
          <Link to="/login" className="nav-link" onClick={() => setMenuOpen(false)}>Login</Link>
          <Link to="/cart" className="nav-link cart-icon" onClick={() => setMenuOpen(false)}>
            🛒
            {totalItems > 0 && (
              <span className="cart-badge">{totalItems}</span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
