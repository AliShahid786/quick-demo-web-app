import React from 'react';

function ProductList({ products, onEdit, onDelete }) {
  if (products.length === 0) {
    return (
      <div className="product-list">
        <h2>Product List</h2>
        <p className="no-products">No products available. Create one to get started!</p>
      </div>
    );
  }

  return (
    <div className="product-list">
      <h2>Product List</h2>
      <table className="product-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.name}</td>
              <td>{product.description}</td>
              <td>${product.price.toFixed(2)}</td>
              <td>
                <button 
                  className="btn btn-edit" 
                  onClick={() => onEdit(product)}
                >
                  Edit
                </button>
                <button 
                  className="btn btn-delete" 
                  onClick={() => onDelete(product.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductList;
