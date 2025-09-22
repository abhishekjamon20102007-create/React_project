import React from 'react';
import './CartItem.css';

export default function CartItem({ item, onUpdate, onRemove }) {
  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} />
      <div>
        <div>{item.name}</div>
        <div>₹{item.price} each</div>
      </div>
      <div>
        <button onClick={() => onUpdate(item.id, item.qty - 1)}>-</button>
        <span>{item.qty}</span>
        <button onClick={() => onUpdate(item.id, item.qty + 1)}>+</button>
      </div>
      <div>₹{item.qty * item.price}</div>
      <button onClick={() => onRemove(item.id)}>Remove</button>
    </div>
  );
}
