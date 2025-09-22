import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from './CartItem';
import './Cart.css';

export default function Cart() {
  const { state, updateQty, removeItem } = useCart();
  const items = state?.items || [];

  // Ensure subtotal handles missing or invalid values
  const subtotal = items.reduce(
    (s, i) => s + (Number(i.price) || 0) * (Number(i.qty) || 0),
    0
  );

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>

      {items.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <Link to="/" className="continue-btn">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {items.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onUpdate={updateQty}
                onRemove={removeItem}
              />
            ))}
          </div>

          <div className="cart-summary">
            <h3>Subtotal: ₹{subtotal.toFixed(2)}</h3>
            <Link to="/checkout" className="checkout-btn">
              Proceed to Checkout
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
