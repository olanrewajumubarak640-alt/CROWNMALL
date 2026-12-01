"use client";

import { useState } from "react";
import { useCart } from "../context/CartContext";

type Props = {
  product: {
    id: number | string;
    name: string;
    price: number;
    image: string;
    sellerId: string;
  };
};

export default function AddToCartButton({
  product,
}: Props) {
  const { addToCart } = useCart();

  const [added, setAdded] = useState(false);

  function handleAddToCart() {
    addToCart(product);

    setAdded(true);

    window.setTimeout(() => {
      setAdded(false);
    }, 2000);
  }

  return (
    <button
      type="button"
      onClick={handleAddToCart}
      className={`w-full rounded-xl px-8 py-4 font-bold text-white transition ${
        added
          ? "bg-green-600 hover:bg-green-700"
          : "bg-blue-700 hover:bg-blue-800"
      }`}
    >
      {added
        ? "✓ Added to Cart"
        : "🛒 Add to Cart"}
    </button>
  );
}
