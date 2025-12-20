'use client';
// useCart.js
import { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([
    {
      id: 1,
      name: 'WAISTCOAT WITH CONTRAST PIPING',
      ref: '3123/009',
      price: 24,
      color: 'NAVY BLUE',
      size: 'M',
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&q=80'
    },
    {
      id: 2,
      name: 'PRINTED FLOWING TROUSERS',
      ref: '9470/221',
      price: 20,
      color: 'PURPLE',
      size: 'M',
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1624206112918-0ed17f2f6e25?w=400&q=80'
    },
    {
      id: 3,
      name: 'TRACK SOLE ANKLE BOOTS',
      ref: '7712/312',
      price: 32,
      color: 'BLACK',
      size: '38',
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&q=80'
    },
    {
      id: 4,
      name: 'WHITE SHIRT WITH FEATHERS',
      ref: '0323/287',
      price: 16,
      originalPrice: 20,
      color: 'BLACK',
      size: 'S',
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&q=80'
    }
  ]);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setItems(items.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setItems([]);
  };

  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{ items, updateQuantity, removeItem, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
};
