import React, { useState, useEffect } from 'react';

function ProductForm({ onSubmit, editingProduct, onCancel }) {
  const [product, setProduct] = useState({
    name: '',
    description: '',
    price: ''
  });

  useEffect(() => {
    if (editingProduct) {
      setProduct({
        name: editingProduct.name,
        description: editingProduct.description,
        price: editingProduct.price
      });
    } else {
      setProduct({ name: '', description: '', price: '' });
    }
  }, [editingProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!product.name || !product.price) {
      alert('Please fill in all required fields');
      return;
    }

    const productData = {
      name: product.name,
      description: product.description,
      price: parseFloat(product.price)
    };

    if (editingProduct) {
      onSubmit(editingProduct.id, productData);
    } else {
      onSubmit(productData);
    }

    setProduct({ name: '', description: '', price: '' });
  };

  const handleCancel = () => {
    setProduct({ name: '', description: '', price: '' });
    onCancel();
  };

  return (
    <div className="product-form">
      <h2>{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Product Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={product.name}
            onChange={handleChange}
            placeholder="Enter product name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={product.description}
            onChange={handleChange}
            placeholder="Enter product description"
            rows="3"
          />
        </div>

        <div className="form-group">
          <label htmlFor="price">Price *</label>
          <input
            type="number"
            id="price"
            name="price"
            value={product.price}
            onChange={handleChange}
            placeholder="0.00"
            step="0.01"
            min="0"
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingProduct ? 'Update Product' : 'Add Product'}
          </button>
          {editingProduct && (
            <button type="button" className="btn btn-secondary" onClick={handleCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default ProductForm;
