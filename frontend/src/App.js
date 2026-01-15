import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductList from './components/ProductList';
import ProductForm from './components/ProductForm';
import './App.css';

const API_URL = 'http://localhost:8081/api/products';

function App() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch all products
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get(API_URL);
      setProducts(response.data);
    } catch (err) {
      setError('Failed to fetch products. Make sure the backend is running.');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  // Create product
  const createProduct = async (product) => {
    setError('');
    try {
      const response = await axios.post(API_URL, product);
      setProducts([...products, response.data]);
    } catch (err) {
      setError('Failed to create product.');
      console.error('Error creating product:', err);
    }
  };

  // Update product
  const updateProduct = async (id, product) => {
    setError('');
    try {
      const response = await axios.put(`${API_URL}/${id}`, product);
      setProducts(products.map(p => p.id === id ? response.data : p));
      setEditingProduct(null);
    } catch (err) {
      setError('Failed to update product.');
      console.error('Error updating product:', err);
    }
  };

  // Delete product
  const deleteProduct = async (id) => {
    setError('');
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        setProducts(products.filter(p => p.id !== id));
      } catch (err) {
        setError('Failed to delete product.');
        console.error('Error deleting product:', err);
      }
    }
  };

  // Edit product
  const handleEdit = (product) => {
    setEditingProduct(product);
  };

  // Cancel edit
  const handleCancelEdit = () => {
    setEditingProduct(null);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Product Management System</h1>
      </header>

      <div className="container">
        {error && <div className="error-message">{error}</div>}

        <ProductForm 
          onSubmit={editingProduct ? updateProduct : createProduct}
          editingProduct={editingProduct}
          onCancel={handleCancelEdit}
        />

        {loading ? (
          <div className="loading">Loading products...</div>
        ) : (
          <ProductList 
            products={products}
            onEdit={handleEdit}
            onDelete={deleteProduct}
          />
        )}
      </div>
    </div>
  );
}

export default App;
