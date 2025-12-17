import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

const Navbar = ({ searchTerm, setSearchTerm }) => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">E-Shop</Link>
      </div>
      
      <div className="search-container">
        <span className="search-icon" aria-hidden>🔍</span>
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
          aria-label="Search products"
        />
      </div>

      <ul className="navbar-links">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/products">Add Product</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
