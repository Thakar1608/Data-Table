import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:5000/products';

const Products = () => {
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    description: '',
    image: '',
    category: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [categories, setCategories] = useState([]);
  
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.state && location.state.product) {
      const { product } = location.state;
      setEditingId(product.id);
      setFormData({
        title: product.title,
        price: product.price,
        description: product.description,
        image: product.image,
        category: product.category || ''
      });
      // Clear state so we don't get stuck in edit mode if we navigate away and back
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  useEffect(() => {
    // Load existing categories for datalist
    const loadCategories = async () => {
      try {
        const res = await axios.get(API_URL);
        const cats = Array.from(new Set(res.data.map((p) => p.category).filter(Boolean)));
        setCategories(cats);
      } catch (err) {
        console.error('Error loading categories', err);
      }
    };
    loadCategories();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, formData);
        setEditingId(null);
        alert('Product updated successfully!');
      } else {
        await axios.post(API_URL, formData);
        alert('Product added successfully!');
      }
      setFormData({ title: '', price: '', description: '', image: '', category: '' });
      navigate('/'); // Redirect to Home to see the list
    } catch (error) {
      console.error('Error saving product:', error);
    }
  };

  return (
    <div className="products-container">
      <h2>Products Management</h2>
      
      <div className="product-form-card">
        <h3>{editingId ? 'Edit Product' : 'Add New Product'}</h3>
        <form onSubmit={handleSubmit} className="product-form">
          <input
            type="text"
            name="title"
            placeholder="Product Title"
            value={formData.title}
            onChange={handleInputChange}
            required
          />
          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleInputChange}
            required
          />
          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={formData.image}
            onChange={handleInputChange}
          />
          <input
            type="text"
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleInputChange}
            list="categories"
          />
          <datalist id="categories">
            {categories.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleInputChange}
            required
          />
          <button type="submit" className="btn-submit">
            {editingId ? 'Update Product' : 'Add Product'}
          </button>
          {editingId && (
            <button 
              type="button" 
              className="btn-cancel"
              onClick={() => {
                setEditingId(null);
                setFormData({ title: '', price: '', description: '', image: '', category: '' });
                navigate('/');
              }}
            >
              Cancel
            </button>
          )}
        </form>
      </div>
    </div>
  );
};

export default Products;
