import React from 'react';
import ProductCard from './ProductCard';
import products from '../data/products';

export default function ProductList() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
      {products.map(p => (
        <ProductCard product={p} key={p.id} />
      ))}
    </div>
  );
}
