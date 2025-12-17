import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:5000/products';

const Home = ({ searchTerm }) => {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortOption, setSortOption] = useState('default');
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(API_URL);
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchProducts();
      } catch (error) {
        console.error('Error deleting product:', error);
      }
    }
  };

  const handleEdit = (product) => {
    navigate('/products', { state: { product } });
  };

  const categoryCounts = products.reduce((acc, p) => {
    const key = p.category || 'Uncategorized';
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const categories = [
    'All',
    ...Object.keys(categoryCounts)
  ];

  const filteredProducts = products
    .filter((p) => {
      // Category filter
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      // Search filter (title + description)
      if (!searchTerm) return true;
      const term = searchTerm.toLowerCase();
      return (
        (p.title && p.title.toLowerCase().includes(term)) ||
        (p.description && p.description.toLowerCase().includes(term))
      );
    })
    .sort((a, b) => {
      if (sortOption === 'price-asc') return Number(a.price) - Number(b.price);
      if (sortOption === 'price-desc') return Number(b.price) - Number(a.price);
      if (sortOption === 'title-asc') return (a.title || '').localeCompare(b.title || '');
      if (sortOption === 'title-desc') return (b.title || '').localeCompare(a.title || '');
      return 0;
    });

  return (
    <div className="home-container">
      <h1>Welcome to E-Shop</h1>
      <p>Find the best products at the best prices.</p>

      <div className="controls">
        <div className="category-pills">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`pill ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
              title={`${cat} (${categoryCounts[cat] || 0})`}
            >
              {cat} {cat !== 'All' && <span className="pill-count">({categoryCounts[cat] || 0})</span>}
            </button>
          ))}
        </div>

        <div className="sort-select">
          <label style={{ marginRight: 8 }}><strong>Sort:</strong></label>
          <select value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
            <option value="default">Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="title-asc">Title: A - Z</option>
            <option value="title-desc">Title: Z - A</option>
          </select>
        </div>
      </div>

      <div className="products-grid">
        {filteredProducts.length === 0 ? (
          <p>No products found.</p>
        ) : (
          filteredProducts.map((product) => (
            <div key={product.id} className="product-card">
              <div className="img-wrap">
                <img
                  src={product.image || "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400'><rect width='100%' height='100%' fill='%23eef3f8'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Segoe UI, Arial' font-size='28' fill='%23999'>No Image</text></svg>"}
                  alt={product.title}
                  className="product-image"
                  onError={(e) => { e.target.classList.add('placeholder'); e.target.onerror = null; e.target.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400'><rect width='100%' height='100%' fill='%23eef3f8'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Segoe UI, Arial' font-size='28' fill='%23999'>No Image</text></svg>"; }}
                />
                <span className="category-badge">{product.category || 'N/A'}</span>
              </div>

              <div className="product-info">
                <h3>{product.title}</h3>
                <p className="price">${Number(product.price).toFixed(2)}</p>
                <p className="description">{product.description}</p>
                <div className="product-actions">
                  <button onClick={() => handleEdit(product)} className="btn-edit">Edit</button>
                  <button onClick={() => handleDelete(product.id)} className="btn-delete">Delete</button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Home;
