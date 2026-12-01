"use client";

import Link from "next/link";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

export default function WishlistPage() {
  const {
    wishlist,
    removeFromWishlist,
    clearWishlist,
  } = useWishlist();

  const { addToCart } = useCart();

  const handleAddToCart = (item: (typeof wishlist)[number]) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      sellerId: "seller-1",
    });
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* HEADER */}
      <section className="bg-blue-700 px-5 py-10 text-white">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/"
            className="text-sm font-semibold text-blue-100 hover:text-white"
          >
            ← Back to shopping
          </Link>

          <div className="mt-5 flex items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-black sm:text-4xl">
                ❤️ My Wishlist
              </h1>

              <p className="mt-2 text-blue-100">
                Products you want to keep an eye on.
              </p>
            </div>

            {wishlist.length > 0 && (
              <button
                onClick={clearWishlist}
                className="rounded-xl bg-white/10 px-4 py-2 text-sm font-bold transition hover:bg-white/20"
              >
                Clear All
              </button>
            )}
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-7xl px-5 py-10">

        {wishlist.length === 0 ? (
          <div className="rounded-3xl bg-white p-10 text-center shadow-sm">
            <div className="text-7xl">♡</div>

            <h2 className="mt-5 text-2xl font-black text-gray-900">
              Your wishlist is empty
            </h2>

            <p className="mx-auto mt-3 max-w-md text-gray-500">
              Tap the heart on products you love and they will appear here.
            </p>

            <Link
              href="/products"
              className="mt-7 inline-block rounded-xl bg-blue-700 px-6 py-3 font-bold text-white transition hover:bg-blue-800"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-6 flex items-center justify-between">
              <p className="font-semibold text-gray-600">
                {wishlist.length}{" "}
                {wishlist.length === 1 ? "item" : "items"} saved
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {wishlist.map((item) => (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
                >
                  {/* PRODUCT IMAGE */}
                  <div className="relative flex h-48 items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                    <span className="text-7xl">
                      {item.image}
                    </span>

                    <button
                      type="button"
                      onClick={() => removeFromWishlist(item.id)}
                      aria-label="Remove from wishlist"
                      className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl text-red-500 shadow"
                    >
                      ♥
                    </button>
                  </div>

                  {/* PRODUCT INFO */}
                  <div className="p-4">
                    <h2 className="min-h-[48px] font-bold text-gray-900">
                      {item.name}
                    </h2>

                    <p className="mt-2 text-xl font-black text-blue-700">
                      ₦{item.price.toLocaleString()}
                    </p>

                    <button
                      type="button"
                      onClick={() => handleAddToCart(item)}
                      className="mt-4 w-full rounded-xl bg-blue-700 py-3 font-bold text-white transition hover:bg-blue-800"
                    >
                      🛒 Add to Cart
                    </button>

                    <button
                      type="button"
                      onClick={() => removeFromWishlist(item.id)}
                      className="mt-2 w-full rounded-xl border border-gray-200 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

      </section>
    </main>
  );
}
