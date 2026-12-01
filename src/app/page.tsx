"use client";

import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const categories = [
  { name: "Electronics", icon: "📱", color: "bg-blue-50" },
  { name: "Fashion", icon: "👕", color: "bg-pink-50" },
  { name: "Shoes", icon: "👟", color: "bg-orange-50" },
  { name: "Home", icon: "🏠", color: "bg-green-50" },
  { name: "Gadgets", icon: "⌚", color: "bg-purple-50" },
  { name: "Beauty", icon: "💄", color: "bg-rose-50" },
  { name: "Vehicles", icon: "🚗", color: "bg-yellow-50" },
  { name: "Groceries", icon: "🛒", color: "bg-emerald-50" },
];

const products = [
  {
    id: 1,
    name: "Premium Running Sneakers",
    price: "₦48,500",
    oldPrice: "₦65,000",
    discount: "-25%",
    icon: "👟",
  },
  {
    id: 2,
    name: "Wireless Bluetooth Headphones",
    price: "₦35,000",
    oldPrice: "₦49,000",
    discount: "-29%",
    icon: "🎧",
  },
  {
    id: 3,
    name: "Smart Watch Series 9",
    price: "₦65,000",
    oldPrice: "₦85,000",
    discount: "-24%",
    icon: "⌚",
  },
  {
    id: 4,
    name: "Premium Men's Fashion Shirt",
    price: "₦28,500",
    oldPrice: "₦40,000",
    discount: "-29%",
    icon: "👔",
  },
];

export default function Home() {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50">

        {/* TOP BRAND BAR */}
        <div className="hidden bg-blue-700 text-white md:block">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-sm">
            <p>🚚 Fast delivery across Nigeria</p>
            <p className="hidden sm:block">
              Shop smarter. Save more. 👑
            </p>
          </div>
        </div>

        {/* HERO */}
        <section className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 text-white">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 md:grid-cols-2 md:py-20">

            <div>
              <div className="mb-5 inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur">
                👑 Welcome to CROWNMALL
              </div>

              <h1 className="text-4xl font-black leading-tight sm:text-5xl md:text-6xl">
                Everything you need,
                <span className="block text-yellow-300">
                  all in one place.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-lg text-blue-100">
                Discover amazing products from trusted sellers.
                Shop electronics, fashion, gadgets, home essentials
                and much more.
              </p>

              {/* SEARCH */}
              <div className="mt-8 flex max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
                <input
                  type="text"
                  placeholder="Search for products..."
                  className="min-w-0 flex-1 px-5 py-4 text-gray-800 outline-none"
                />

                <button className="bg-yellow-400 px-6 font-bold text-gray-900 transition hover:bg-yellow-300">
                  🔍 Search
                </button>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 text-sm">
                <span className="rounded-full bg-white/10 px-4 py-2">
                  ✓ Trusted sellers
                </span>

                <span className="rounded-full bg-white/10 px-4 py-2">
                  ✓ Great prices
                </span>

                <span className="rounded-full bg-white/10 px-4 py-2">
                  ✓ Secure shopping
                </span>
              </div>
            </div>

            {/* HERO SHOPPING CARD */}
            <div className="hidden md:block">
              <div className="relative mx-auto max-w-md rounded-3xl bg-white/10 p-5 shadow-2xl backdrop-blur">

                <div className="rounded-2xl bg-white p-8 text-center text-gray-900">

                  <div className="text-7xl">🛍️</div>

                  <h2 className="mt-5 text-3xl font-black">
                    CROWNMALL
                  </h2>

                  <p className="mt-2 text-gray-500">
                    Shop your favourites today
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-3">
                    <div className="rounded-xl bg-blue-50 p-3">
                      📱
                      <p className="mt-1 text-xs font-semibold">
                        Tech
                      </p>
                    </div>

                    <div className="rounded-xl bg-pink-50 p-3">
                      👕
                      <p className="mt-1 text-xs font-semibold">
                        Fashion
                      </p>
                    </div>

                    <div className="rounded-xl bg-green-50 p-3">
                      🏠
                      <p className="mt-1 text-xs font-semibold">
                        Home
                      </p>
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </section>

        {/* CATEGORIES */}
        <section className="mx-auto max-w-7xl px-5 py-12">

          <div className="mb-7 flex items-end justify-between">
            <div>
              <p className="font-semibold text-blue-700">
                EXPLORE
              </p>

              <h2 className="text-3xl font-black text-gray-900">
                Shop by Category
              </h2>
            </div>

            <a
              href="/products"
              className="font-semibold text-blue-700 hover:underline"
            >
              View all →
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">

            {categories.map((category) => (
              <a
                key={category.name}
                href="/products"
                className={`${category.color} rounded-2xl p-5 text-center transition duration-200 hover:-translate-y-1 hover:shadow-lg`}
              >
                <div className="text-4xl">
                  {category.icon}
                </div>

                <p className="mt-3 text-sm font-bold text-gray-800">
                  {category.name}
                </p>
              </a>
            ))}

          </div>
        </section>

        {/* FLASH DEALS */}
        <section className="bg-white py-12">

          <div className="mx-auto max-w-7xl px-5">

            <div className="mb-7 flex items-center justify-between">

              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🔥</span>

                  <h2 className="text-3xl font-black text-gray-900">
                    Flash Deals
                  </h2>
                </div>

                <p className="mt-1 text-gray-500">
                  Limited-time offers. Grab them before they're gone.
                </p>
              </div>

              <a
                href="/products"
                className="hidden font-semibold text-blue-700 sm:block"
              >
                See all →
              </a>

            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">

              {products.map((product) => (
                <div
                  key={product.name}
                  className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >

                  {/* PRODUCT IMAGE AREA */}
                  <div className="relative flex h-48 items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 sm:h-56">

                    <span className="text-7xl transition duration-300 group-hover:scale-110">
                      {product.icon}
                    </span>

                    <span className="absolute left-3 top-3 rounded-lg bg-red-500 px-2 py-1 text-xs font-bold text-white">
                      {product.discount}
                    </span>

                    <button
                      type="button"
                      aria-label={
                        isInWishlist(product.id)
                          ? "Remove from wishlist"
                          : "Add to wishlist"
                      }
                      onClick={() =>
                        toggleWishlist({
                          id: product.id,
                          name: product.name,
                          price: Number(
                            product.price.replace(/[₦,]/g, "")
                          ),
                          image: product.icon,
                        })
                      }
                      className={`absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl shadow transition hover:scale-110 ${
                        isInWishlist(product.id)
                          ? "text-red-500"
                          : "text-gray-500"
                      }`}
                    >
                      {isInWishlist(product.id) ? "♥" : "♡"}
                    </button>

                  </div>

                  {/* PRODUCT INFO */}
                  <div className="p-4">

                    <h3 className="line-clamp-2 min-h-[48px] font-semibold text-gray-900">
                      {product.name}
                    </h3>

                    <div className="mt-2 text-sm text-yellow-500">
                      ⭐⭐⭐⭐⭐
                      <span className="ml-1 text-gray-400">
                        (4.8)
                      </span>
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-xl font-black text-blue-700">
                        {product.price}
                      </span>

                      <span className="text-sm text-gray-400 line-through">
                        {product.oldPrice}
                      </span>
                    </div>

<button
  type="button"
  onClick={() => {
    addToCart({
      id: product.id,
      name: product.name,
      price: Number(product.price.replace(/[₦,]/g, "")),
      image: product.icon,
      sellerId: "seller-1",
    });


  }}
  className="mt-4 w-full rounded-xl bg-blue-700 py-3 font-bold text-white transition hover:bg-blue-800"
>
  🛒 Add to Cart
</button>

                  </div>

                </div>
              ))}

            </div>
          </div>
        </section>

        {/* WHY CROWNMALL */}
        <section className="mx-auto max-w-7xl px-5 py-14">

          <div className="rounded-3xl bg-blue-50 p-8 md:p-12">

            <div className="text-center">
              <p className="font-bold text-blue-700">
                WHY CROWNMALL?
              </p>

              <h2 className="mt-2 text-3xl font-black text-gray-900">
                Shopping made simple
              </h2>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-3">

              <div className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-3xl shadow">
                  🛡️
                </div>

                <h3 className="mt-4 text-lg font-bold">
                  Trusted Shopping
                </h3>

                <p className="mt-2 text-gray-600">
                  Discover products from sellers across the marketplace.
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-3xl shadow">
                  💰
                </div>

                <h3 className="mt-4 text-lg font-bold">
                  Great Prices
                </h3>

                <p className="mt-2 text-gray-600">
                  Find competitive prices and exciting marketplace deals.
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-3xl shadow">
                  🚚
                </div>

                <h3 className="mt-4 text-lg font-bold">
                  Easy Delivery
                </h3>

                <p className="mt-2 text-gray-600">
                  Get your purchases delivered conveniently to you.
                </p>
              </div>

            </div>

          </div>
        </section>

        {/* SELL ON CROWNMALL */}
        <section className="mx-auto max-w-7xl px-5 pb-16">

          <div className="overflow-hidden rounded-3xl bg-gray-900 px-8 py-12 text-white md:px-14">

            <div className="grid items-center gap-8 md:grid-cols-2">

              <div>
                <span className="rounded-full bg-yellow-400 px-4 py-2 text-sm font-black text-gray-900">
                  FOR SELLERS
                </span>

                <h2 className="mt-5 text-3xl font-black md:text-4xl">
                  Start selling on CROWNMALL
                </h2>

                <p className="mt-4 max-w-xl text-gray-300">
                  Reach more customers, list your products and grow
                  your business with CROWNMALL.
                </p>

                <button onClick={() => window.location.href = "/seller/become"} className="mt-7 rounded-xl bg-yellow-400 px-6 py-3 font-black text-gray-900 transition hover:bg-yellow-300">
                  Start Selling →
                </button>
              </div>

              <div className="text-center text-8xl md:text-right">
                🏪
              </div>

            </div>

          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-gray-950 px-5 py-10 text-white">

          <div className="mx-auto max-w-7xl">

            <div className="grid gap-8 md:grid-cols-4">

              <div>
                <h2 className="text-2xl font-black">
                  👑 CROWNMALL
                </h2>

                <p className="mt-3 text-sm text-gray-400">
                  Shop Smart. Live Better.
                </p>
              </div>

              <div>
                <h3 className="font-bold">Marketplace</h3>

                <div className="mt-3 space-y-2 text-sm text-gray-400">
                  <p>Products</p>
                  <p>Categories</p>
                  <p>Flash Deals</p>
                </div>
              </div>

              <div>
                <h3 className="font-bold">Customer</h3>

                <div className="mt-3 space-y-2 text-sm text-gray-400">
                  <p>My Account</p>
                  <p>Orders</p>
                  <p>Wishlist</p>
                </div>
              </div>

              <div>
                <h3 className="font-bold">Sell</h3>

                <div className="mt-3 space-y-2 text-sm text-gray-400">
                  <a href="/seller/become" className="hover:text-white">Become a Seller</a>
                  <a href="/seller" className="hover:text-white">Seller Dashboard</a>
                  <a href="/seller/settings" className="hover:text-white">Seller Support</a>
                </div>
              </div>

            </div>

            <div className="mt-10 border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
              © 2026 CROWNMALL. All rights reserved.
            </div>

          </div>

        </footer>

      </main>
    </>
  );
}