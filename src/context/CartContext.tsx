"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
  useRef,
} from "react";

import { useAuth } from "./AuthContext";

export type CartItem = {
  id: number | string;
  name: string;
  price: number;
  image: string;
  sellerId: string;
  quantity: number;
};

type CartProduct = Omit<CartItem, "quantity">;

type CartContextType = {
  cart: CartItem[];
  addToCart: (product: CartProduct) => void;
  removeFromCart: (id: number | string) => void;
  increaseQuantity: (id: number | string) => void;
  decreaseQuantity: (id: number | string) => void;
  clearCart: () => void;
};

const CartContext =
  createContext<CartContextType | undefined>(
    undefined
  );

export function CartProvider({
  children,
}: {
  children: ReactNode;
}) {
  const { user, loading: authLoading } = useAuth();

  const [cart, setCart] = useState<CartItem[]>([]);
  const [mounted, setMounted] = useState(false);

  const loadedKey = useRef<string | null>(null);

  const storageKey = user?.id
    ? `crownmall-cart-${user.id}`
    : null;

  useEffect(() => {
    if (authLoading) return;

    setMounted(true);

    if (!storageKey) {
      setCart([]);
      loadedKey.current = null;
      return;
    }

    try {
      const saved = localStorage.getItem(storageKey);

      if (saved) {
        const parsed = JSON.parse(saved);

        setCart(Array.isArray(parsed) ? parsed : []);
      } else {
        setCart([]);
      }
    } catch (error) {
      console.error("Cart loading error:", error);
      setCart([]);
    }

    loadedKey.current = storageKey;

  }, [storageKey, authLoading]);

  useEffect(() => {
    if (!mounted || !storageKey) return;

    if (loadedKey.current !== storageKey) return;

    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify(cart)
      );
    } catch (error) {
      console.error("Cart saving error:", error);
    }

  }, [cart, mounted, storageKey]);

  function addToCart(product: CartProduct) {
    if (!user) return;

    setCart((currentCart) => {
      const existing = currentCart.find(
        (item) =>
          String(item.id) === String(product.id)
      );

      if (existing) {
        return currentCart.map((item) =>
          String(item.id) === String(product.id)
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...currentCart,
        {
          ...product,
          quantity: 1,
        },
      ];
    });
  }

  function removeFromCart(id: number | string) {
    setCart((currentCart) =>
      currentCart.filter(
        (item) => String(item.id) !== String(id)
      )
    );
  }

  function increaseQuantity(id: number | string) {
    setCart((currentCart) =>
      currentCart.map((item) =>
        String(item.id) === String(id)
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  }

  function decreaseQuantity(id: number | string) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          String(item.id) === String(id)
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function clearCart() {
    setCart([]);
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used inside CartProvider"
    );
  }

  return context;
}
