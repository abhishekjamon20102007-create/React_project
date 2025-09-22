import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ProductPage from './pages/ProductPage'; // ✅ Correct
import Checkout from './pages/Checkout';
import Header from './components/Header';
import Cart from './components/Cart';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";


import './App.css';

export default function App() {
  return (
    <div className="app">
      <Header />
      <main className="main">
        <Routes>
          {/* Home Page */}
          <Route path="/" element={<Home />} />

          {/* Products by Category */}
          <Route path="/products/:category" element={<ProductPage />} />

          {/* Cart Page */}
          <Route path="/cart" element={<Cart />} />

          {/* Checkout Page */}
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </main>
    </div>
  );
}
