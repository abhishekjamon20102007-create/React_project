import React, { createContext, useContext, useReducer } from 'react';

const CartContext = createContext();

const initialState = { items: [] };

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, qty } = action.payload;
      const exists = state.items.find(i => i.id === product.id);
      if (exists) {
        return {
          ...state,
          items: state.items.map(i =>
            i.id === product.id ? { ...i, qty: i.qty + qty } : i
          ),
        };
      }
      return { ...state, items: [...state.items, { ...product, qty }] };
    }
    case 'UPDATE_QTY': {
      const { id, qty } = action.payload;
      if (qty <= 0) return { ...state, items: state.items.filter(i => i.id !== id) };
      return { ...state, items: state.items.map(i => i.id === id ? { ...i, qty } : i) };
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter(i => i.id !== action.payload.id) };
    case 'CLEAR_CART':
      return { items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addToCart = (product, qty = 1) =>
    dispatch({ type: 'ADD_ITEM', payload: { product, qty } });
  const updateQty = (id, qty) =>
    dispatch({ type: 'UPDATE_QTY', payload: { id, qty } });
  const removeItem = (id) =>
    dispatch({ type: 'REMOVE_ITEM', payload: { id } });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  return (
    <CartContext.Provider value={{ state, addToCart, updateQty, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
