"use client";
// useCart.js
import { create } from "zustand";

// Helper to safely access localStorage
const getStoredCart = () => {
  if (typeof window === "undefined") return [];
  try {
    const stored = JSON.parse(localStorage.getItem("kal-cart-storage"));
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
};

const saveToStorage = (items) => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem("kal-cart-storage", JSON.stringify(items));
  } catch (error) {
    console.error("Failed to save cart:", error);
  }
};

export const useCart = create((set, get) => ({
  // State
  items: [],
  isInitialized: false,

  // Initialize cart from localStorage
  initialize: () => {
    const stored = getStoredCart();
    set({ items: stored, isInitialized: true });
  },

  // Add item to cart
  addToCart: (product, selectedSize = "M", selectedColor = null) => {
    const cartItem = {
      id: `${product.id}-${selectedSize}-${
        selectedColor || product.summary.color
      }`,
      productId: product.id,
      name: product.name,
      slug: product.slug,
      price: parseFloat(product.price.replace("$", "")),
      color: selectedColor || product.summary.color,
      size: selectedSize,
      quantity: 1,
      image: product.images[0],
    };

    const items = get().items;
    const existingItemIndex = items.findIndex(
      (item) => item.id === cartItem.id
    );

    let newItems;
    if (existingItemIndex > -1) {
      newItems = [...items];
      newItems[existingItemIndex].quantity += 1;
    } else {
      newItems = [...items, cartItem];
    }

    saveToStorage(newItems);
    set({ items: newItems });
  },

  // Update quantity
  updateQuantity: (id, newQuantity) => {
    if (newQuantity < 1) return;
    const newItems = get().items.map((item) =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    );
    saveToStorage(newItems);
    set({ items: newItems });
  },

  // Remove item
  removeItem: (id) => {
    const newItems = get().items.filter((item) => item.id !== id);
    saveToStorage(newItems);
    set({ items: newItems });
  },

  // Clear cart
  clearCart: () => {
    saveToStorage([]);
    set({ items: [] });
  },

  // Computed values
  get total() {
    return get().items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  },

  get itemCount() {
    return get().items.reduce((count, item) => count + item.quantity, 0);
  },
}));
