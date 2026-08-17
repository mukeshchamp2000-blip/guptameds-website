import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ProductWithBatch } from '../types/database';

export interface CartItem extends ProductWithBatch {
  quantity: number;
  autoRefill?: boolean;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: ProductWithBatch) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  toggleAutoRefill: (productId: string) => void;
  clearCart: () => void;
  isDrawerOpen: boolean;
  toggleDrawer: () => void;
  cartTotal: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const addToCart = (product: ProductWithBatch) => {
    setItems((prev) => {
      const existingItem = prev.find((item) => item.product.id === product.product.id);
      if (existingItem) {
        return prev.map((item) =>
          item.product.id === product.product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsDrawerOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const toggleAutoRefill = (productId: string) => {
    setItems((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, autoRefill: !item.autoRefill } : item))
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const toggleDrawer = () => setIsDrawerOpen(!isDrawerOpen);

  const cartTotal = items.reduce((acc, item) => acc + (item.batch.selling_price * item.quantity), 0);
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        toggleAutoRefill,
        clearCart,
        isDrawerOpen,
        toggleDrawer,
        cartTotal,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
