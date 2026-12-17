"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

const ShopContext = createContext(null);

export function ShopProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setCart(JSON.parse(localStorage.getItem("noir-cart") || "[]"));
      setWishlist(JSON.parse(localStorage.getItem("noir-wishlist") || "[]"));
    } catch {
      setCart([]);
      setWishlist([]);
    }
    setReady(true);
  }, []);

  useEffect(() => { if (ready) localStorage.setItem("noir-cart", JSON.stringify(cart)); }, [cart, ready]);
  useEffect(() => { if (ready) localStorage.setItem("noir-wishlist", JSON.stringify(wishlist)); }, [wishlist, ready]);

  const addToCart = (product, quantity = 1) => {
    setCart((current) => {
      const found = current.find((item) => item.id === product.id);
      return found
        ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item)
        : [...current, { ...product, quantity }];
    });
    toast.success("Added to your bag");
  };
  const removeFromCart = (id) => setCart((current) => current.filter((item) => item.id !== id));
  const updateQuantity = (id, quantity) => setCart((current) => current.map((item) => item.id === id ? { ...item, quantity: Math.max(1, Math.min(20, quantity)) } : item));
  const toggleWishlist = (product) => {
    const exists = wishlist.some((item) => item.id === product.id);
    setWishlist((current) => exists ? current.filter((item) => item.id !== product.id) : [...current, product]);
    toast.success(exists ? "Removed from wishlist" : "Saved to wishlist");
  };
  const clearCart = useCallback(() => setCart([]), []);
  const isWishlisted = (id) => wishlist.some((item) => item.id === id);
  const value = useMemo(() => ({
    cart, wishlist, ready, addToCart, removeFromCart, updateQuantity, toggleWishlist, clearCart, isWishlisted,
    cartCount: cart.reduce((sum, item) => sum + item.quantity, 0),
    wishlistCount: wishlist.length,
    subtotal: cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  }), [cart, wishlist, ready]);
  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}
export function useShop() {
  const context = useContext(ShopContext);
  if (!context) throw new Error("useShop must be used inside ShopProvider");
  return context;
}
