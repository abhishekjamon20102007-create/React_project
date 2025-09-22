import React from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import products from '../data/products';
import './ProductPage.css';

function ProductPage() {
  const { category } = useParams();
  const { addToCart } = useCart();

  // Filter products by category if category is specified
  const filteredProducts = category
    ? products.filter(product => product.category === category)
    : products;

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="products-page">
      <h2>
        {category
          ? `${category.charAt(0).toUpperCase() + category.slice(1)} Products`
          : 'All Products'
        }
      </h2>
      {filteredProducts.length === 0 ? (
        <div className="no-products">
          No products found in this category.
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map(product => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <div className="price">₹{product.price}</div>
              <button onClick={() => handleAddToCart(product)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductPage;
