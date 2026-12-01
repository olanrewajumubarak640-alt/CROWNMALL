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

export type WishlistItem = {
  id: number;
  name: string;
  price: number;
  image: string;
};

type WishlistContextType = {
  wishlist: WishlistItem[];
  addToWishlist: (product: WishlistItem) => void;
  removeFromWishlist: (id: number) => void;
  toggleWishlist: (product: WishlistItem) => void;
  isInWishlist: (id: number) => boolean;
  clearWishlist: () => void;
};

const WishlistContext =
  createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({
  children,
}: {
  children: ReactNode;
}) {
  const { user, loading: authLoading } = useAuth();

  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [mounted, setMounted] = useState(false);

  const loadedKey = useRef<string | null>(null);

  const storageKey = user?.id
    ? `crownmall-wishlist-${user.id}`
    : null;

  useEffect(() => {
    if (authLoading) return;

    setMounted(true);

    if (!storageKey) {
      setWishlist([]);
      loadedKey.current = null;
      return;
    }

    const savedWishlist =
      localStorage.getItem(storageKey);

    if (savedWishlist) {
      try {
        const parsedWishlist =
          JSON.parse(savedWishlist);

        if (Array.isArray(parsedWishlist)) {
          setWishlist(parsedWishlist);
        } else {
          setWishlist([]);
        }
      } catch {
        localStorage.removeItem(storageKey);
        setWishlist([]);
      }
    } else {
      setWishlist([]);
    }

    loadedKey.current = storageKey;
  }, [storageKey, authLoading]);

  useEffect(() => {
    if (!mounted || !storageKey) return;
    if (loadedKey.current !== storageKey) return;

    localStorage.setItem(
      storageKey,
      JSON.stringify(wishlist)
    );
  }, [wishlist, mounted, storageKey]);

  const addToWishlist = (product: WishlistItem) => {
    if (!user) return;

    setWishlist((currentWishlist) => {
      if (
        currentWishlist.some(
          (item) => item.id === product.id
        )
      ) {
        return currentWishlist;
      }

      return [...currentWishlist, product];
    });
  };

  const removeFromWishlist = (id: number) => {
    setWishlist((currentWishlist) =>
      currentWishlist.filter(
        (item) => item.id !== id
      )
    );
  };

  const toggleWishlist = (product: WishlistItem) => {
    if (!user) return;

    setWishlist((currentWishlist) => {
      const exists = currentWishlist.some(
        (item) => item.id === product.id
      );

      if (exists) {
        return currentWishlist.filter(
          (item) => item.id !== product.id
        );
      }

      return [...currentWishlist, product];
    });
  };

  const isInWishlist = (id: number) => {
    return wishlist.some(
      (item) => item.id === id
    );
  };

  const clearWishlist = () => {
    setWishlist([]);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isInWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error(
      "useWishlist must be used inside WishlistProvider"
    );
  }

  return context;
}
