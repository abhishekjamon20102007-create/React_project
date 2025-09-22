import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Checkout.css';

export default function Checkout() {
  const { state, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', address: '' });

  const subtotal = state.items.reduce((s, i) => s + i.price * i.qty, 0);

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert(`Order placed!\nName: ${form.name}\nTotal: ₹${subtotal}`);
    clearCart();
    navigate('/');
  }

  if (state.items.length === 0) {
    return (
      <div className="checkout-container">
        <div className="empty-cart-message">
          Your cart is empty.
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>
      <div className="checkout-form">
        <form onSubmit={handleSubmit}>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Full name"
          />
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="Email"
          />
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            required
            placeholder="Address"
          />
          <div className="total-section">
            <strong>Total: ₹{subtotal}</strong>
          </div>
          <button type="submit">Place Order</button>
        </form>
      </div>
    </div>
  );
}
