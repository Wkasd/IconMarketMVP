import React, { createContext, useContext, useMemo, useState } from 'react';

const CartContext = createContext(null);

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]); // [{iconId, quantity, iconName, price, imageUrl}]

  const addToCart = (icon, quantity = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex((x) => x.iconId === icon.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [...prev, { iconId: icon.id, quantity, iconName: icon.name, price: icon.price, imageUrl: icon.imageUrl }];
    });
  };

  const removeFromCart = (iconId) => {
    setItems((prev) => prev.filter((x) => x.iconId !== iconId));
  };

  const updateQuantity = (iconId, quantity) => {
    const q = Math.max(0, Number(quantity) || 0);
    setItems((prev) => {
      if (q <= 0) return prev.filter((x) => x.iconId !== iconId);
      return prev.map((x) => (x.iconId === iconId ? { ...x, quantity: q } : x));
    });
  };

  const clearCart = () => setItems([]);

  const totalItems = useMemo(() => items.reduce((s, x) => s + x.quantity, 0), [items]);
  const totalPrice = useMemo(() => items.reduce((s, x) => s + x.quantity * x.price, 0), [items]);

  const value = useMemo(
    () => ({ items, addToCart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice }),
    [items, totalItems, totalPrice]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

