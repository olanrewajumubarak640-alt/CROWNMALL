"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useWishlist } from "../context/WishlistContext";

export default function Navbar() {
  const { cart } = useCart();
  const { user, loading, logout } = useAuth();
  const { wishlist } = useWishlist();

  const [accountOpen, setAccountOpen] = useState(false);

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const wishlistCount = wishlist.length;
  const firstName =
    user?.fullName?.trim().split(/\\s+/)[0] || "there";

  console.log("CROWNMALL NAVBAR USER:", user);
  console.log("CROWNMALL NAVBAR NAME:", user?.fullName);
  console.log("CROWNMALL NAVBAR FIRST NAME:", firstName);

  const closeAccount = () => {
    setAccountOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-blue-700 text-white shadow-lg">

      {/* MAIN HEADER */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20">

        {/* LOGO */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-1 text-xl font-black tracking-tight sm:text-2xl"
        >
          <span className="text-2xl sm:text-3xl">👑</span>
          <span>CROWNMALL</span>
        </Link>

        {/* DESKTOP */}
        <nav className="hidden items-center gap-3 md:flex">

          <Link
            href="/"
            className="rounded-xl px-3 py-2 font-semibold transition hover:bg-white/10 hover:text-yellow-300"
          >
            Home
          </Link>

          <Link
            href="/products"
            className="rounded-xl px-3 py-2 font-semibold transition hover:bg-white/10 hover:text-yellow-300"
          >
            Products
          </Link>

          <Link
            href="/products"
            className="rounded-xl px-3 py-2 font-semibold transition hover:bg-white/10 hover:text-yellow-300"
          >
            Categories
          </Link>

          {/* WISHLIST */}
          <Link
            href="/wishlist"
            className="relative flex items-center gap-2 rounded-xl px-3 py-2 font-semibold transition hover:bg-white/10 hover:text-yellow-300"
          >
            <span>❤️</span>
            <span>Wishlist</span>

            {wishlistCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-black text-white">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* CART */}
          <Link
            href="/cart"
            className="relative flex items-center gap-2 rounded-xl bg-white px-4 py-2 font-bold text-blue-700 shadow-sm transition hover:bg-yellow-300"
          >
            <span>🛒</span>
            <span>Cart</span>

            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-black text-white">
                {cartCount}
              </span>
            )}
          </Link>

          {/* ACCOUNT */}
          {loading ? (
            <span className="rounded-xl bg-white/10 px-4 py-2 text-sm">
              Loading...
            </span>
          ) : user ? (
            <div className="relative">

              <button
                type="button"
                onClick={() => setAccountOpen((open) => !open)}
                className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 font-semibold transition hover:bg-white/20"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-lg text-blue-700">
                  👤
                </span>

                <span className="max-w-[110px] truncate">
                  {firstName}
                </span>

                <span className="text-xs">
                  {accountOpen ? "▲" : "▼"}
                </span>
              </button>

              {accountOpen && (
                <div className="absolute right-0 top-14 z-50 w-72 overflow-hidden rounded-2xl bg-white text-gray-900 shadow-2xl ring-1 ring-black/10">

                  {/* USER INFO */}
                  <div className="bg-blue-700 px-5 py-5 text-white">
                    <p className="text-sm text-blue-100">
                      Welcome back 👋
                    </p>

                    <p className="mt-1 truncate text-lg font-black">
                      {user.fullName}
                    </p>

                    <p className="mt-1 truncate text-xs text-blue-100">
                      {user.email}
                    </p>
                  </div>

                  <div className="p-2">

                    <Link
                      href="/account"
                      onClick={closeAccount}
                      className="flex items-center gap-3 rounded-xl px-3 py-3 font-medium transition hover:bg-gray-100"
                    >
                      <span>👤</span>
                      <span>My Account</span>
                    </Link>

                    <Link
                      href="/orders"
                      onClick={closeAccount}
                      className="flex items-center gap-3 rounded-xl px-3 py-3 font-medium transition hover:bg-gray-100"
                    >
                      <span>📦</span>
                      <span>My Orders</span>
                    </Link>

                    <Link
                      href="/wishlist"
                      onClick={closeAccount}
                      className="flex items-center gap-3 rounded-xl px-3 py-3 font-medium transition hover:bg-gray-100"
                    >
                      <span>❤️</span>
                      <span>Wishlist</span>

                      {wishlistCount > 0 && (
                        <span className="ml-auto flex h-6 min-w-6 items-center justify-center rounded-full bg-red-500 px-2 text-xs font-black text-white">
                          {wishlistCount}
                        </span>
                      )}
                    </Link>

                    <Link
                      href="/cart"
                      onClick={closeAccount}
                      className="flex items-center gap-3 rounded-xl px-3 py-3 font-medium transition hover:bg-gray-100"
                    >
                      <span>🛒</span>
                      <span>My Cart</span>

                      {cartCount > 0 && (
                        <span className="ml-auto flex h-6 min-w-6 items-center justify-center rounded-full bg-blue-700 px-2 text-xs font-black text-white">
                          {cartCount}
                        </span>
                      )}
                    </Link>

                    <Link
                      href="/seller/become"
                      onClick={closeAccount}
                      className="flex items-center gap-3 rounded-xl px-3 py-3 font-medium transition hover:bg-gray-100"
                    >
                      <span>🏪</span>
                      <span>Sell on CROWNMALL</span>
                    </Link>

                    <div className="my-2 border-t border-gray-100" />

                    <button
                      type="button"
                      onClick={() => {
                        closeAccount();
                        logout();
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-3 font-semibold text-red-600 transition hover:bg-red-50"
                    >
                      <span>🚪</span>
                      <span>Logout</span>
                    </button>

                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/auth-test"
              className="rounded-xl bg-white px-4 py-2 font-semibold text-blue-700 transition hover:bg-yellow-300"
            >
              Login
            </Link>
          )}
        </nav>

        {/* MOBILE */}
        <div className="flex items-center gap-2 md:hidden">

          {/* WISHLIST */}
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-white text-xl text-red-500 shadow-sm"
          >
            ❤️

            {wishlistCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-black text-white">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* CART */}
          <Link
            href="/cart"
            aria-label="Shopping cart"
            className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-white text-xl text-blue-700 shadow-sm"
          >
            🛒

            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-black text-white">
                {cartCount}
              </span>
            )}
          </Link>

          {/* ACCOUNT */}
          {loading ? (
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-sm">
              ...
            </div>
          ) : user ? (
            <div className="relative">

              <button
                type="button"
                aria-label="Account menu"
                onClick={() => setAccountOpen(!accountOpen)}
                className="flex h-11 items-center gap-2 rounded-xl bg-blue-600 px-3 text-white shadow-sm ring-1 ring-white/20"
              >
                <span className="text-xl">👤</span>
                <span className="max-w-[80px] truncate text-sm font-bold">
                  {firstName}
                </span>
              </button>

              {accountOpen && (
                <div className="absolute right-0 top-14 z-50 w-72 max-w-[90vw] overflow-hidden rounded-2xl bg-white text-gray-900 shadow-2xl ring-1 ring-black/10">

                  {/* MOBILE USER INFO */}
                  <div className="bg-blue-700 px-5 py-5 text-white">
                    <p className="text-sm text-blue-100">
                      Welcome back 👋
                    </p>

                    <p className="mt-1 truncate text-lg font-black">
                      {user.fullName}
                    </p>

                    <p className="mt-1 truncate text-xs text-blue-100">
                      {user.email}
                    </p>
                  </div>

                  <div className="p-2">

                    <Link
                      href="/account"
                      onClick={closeAccount}
                      className="flex items-center gap-3 rounded-xl px-3 py-3 font-medium hover:bg-gray-100"
                    >
                      <span>👤</span>
                      <span>My Account</span>
                    </Link>

                    <Link
                      href="/orders"
                      onClick={closeAccount}
                      className="flex items-center gap-3 rounded-xl px-3 py-3 font-medium hover:bg-gray-100"
                    >
                      <span>📦</span>
                      <span>My Orders</span>
                    </Link>

                    <Link
                      href="/wishlist"
                      onClick={closeAccount}
                      className="flex items-center gap-3 rounded-xl px-3 py-3 font-medium hover:bg-gray-100"
                    >
                      <span>❤️</span>
                      <span>Wishlist</span>

                      {wishlistCount > 0 && (
                        <span className="ml-auto flex h-6 min-w-6 items-center justify-center rounded-full bg-red-500 px-2 text-xs font-black text-white">
                          {wishlistCount}
                        </span>
                      )}
                    </Link>

                    <Link
                      href="/cart"
                      onClick={closeAccount}
                      className="flex items-center gap-3 rounded-xl px-3 py-3 font-medium hover:bg-gray-100"
                    >
                      <span>🛒</span>
                      <span>My Cart</span>

                      {cartCount > 0 && (
                        <span className="ml-auto flex h-6 min-w-6 items-center justify-center rounded-full bg-blue-700 px-2 text-xs font-black text-white">
                          {cartCount}
                        </span>
                      )}
                    </Link>

                    <Link
                      href="/seller/become"
                      onClick={closeAccount}
                      className="flex items-center gap-3 rounded-xl px-3 py-3 font-medium hover:bg-gray-100"
                    >
                      <span>🏪</span>
                      <span>Sell on CROWNMALL</span>
                    </Link>

                    <div className="my-2 border-t border-gray-100" />

                    <button
                      type="button"
                      onClick={() => {
                        closeAccount();
                        logout();
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-3 font-semibold text-red-600 hover:bg-red-50"
                    >
                      <span>🚪</span>
                      <span>Logout</span>
                    </button>

                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/auth-test"
              className="rounded-xl bg-white px-4 py-2 font-semibold text-blue-700"
            >
              Login
            </Link>
          )}
        </div>

      </div>

      {/* MOBILE WELCOME */}
      {!loading && user && (
        <div className="border-t border-blue-600 bg-blue-800 px-4 py-2">
          <div className="mx-auto max-w-7xl">
            <p className="text-center text-sm font-semibold text-white">
              👋 Welcome back, {firstName}!
            </p>
          </div>
        </div>
      )}

    </header>
  );
}
