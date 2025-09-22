import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Header.css';

export default function Header() {
  const { state } = useCart();
  const totalItems = state.items.reduce((s, i) => s + i.qty, 0);

  return (
    <header>
      <Link to="/" className="logo">MyShop</Link>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/cart" className="cart-link">
          Cart
          {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
        </Link>
      </nav>
    </header>
  );
}
