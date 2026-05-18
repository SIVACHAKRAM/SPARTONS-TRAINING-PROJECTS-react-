import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  // Hardcoded cart item count
  const cartItemCount = 6; // Total quantity from cart (2 + 1 + 3)

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo">
          <h1>ShopCart</h1>
        </Link>
        
        <nav className="nav">
          <Link to="/" className="nav-link">Products</Link>
          <Link to="/cart" className="cart-icon-container">
            <svg 
              className="cart-icon" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" 
              />
            </svg>
            {cartItemCount > 0 && (
              <span className="cart-badge">{cartItemCount}</span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;

