
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

function Navbar() {
  const { totalItems, wishlistCount } = useCart();
  const { darkMode, toggleTheme } = useTheme();

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        ShopEase
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/wishlist">
          Wishlist ♡ ({wishlistCount})
        </Link>

        <Link to="/cart">
          Cart 🛒 ({totalItems})
        </Link>

        <button className="theme-toggle" onClick={toggleTheme}>
          {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
