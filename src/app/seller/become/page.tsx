"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../../context/AuthContext";

export default function BecomeSellerPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [working, setWorking] = useState(false);

  function becomeSeller() {
    if (!user) {
      router.push("/auth-test");
      return;
    }

    if (user.sellerId) {
      router.push("/seller");
      return;
    }

    setWorking(true);

    const sellerId =
      "seller-" + Date.now().toString().slice(-8);

    const updatedUser = {
      ...user,
      sellerId,
    };

    const savedUsers = localStorage.getItem(
      "crownmall-users"
    );

    const users = savedUsers
      ? JSON.parse(savedUsers)
      : [];

    const updatedUsers = users.map(
      (item: typeof user) =>
        item.id === user.id ? updatedUser : item
    );

    localStorage.setItem(
      "crownmall-users",
      JSON.stringify(updatedUsers)
    );

    localStorage.setItem(
      "crownmall-logged-in-user",
      JSON.stringify(updatedUser)
    );

    window.location.href = "/seller";
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 px-5 py-12">
        <div className="mx-auto max-w-2xl rounded-3xl bg-white p-10 text-center shadow-sm">
          <div className="text-5xl">👑</div>
          <p className="mt-4 text-gray-500">
            Loading your account...
          </p>
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-gray-50 px-5 py-12">
        <div className="mx-auto max-w-2xl rounded-3xl bg-white p-10 text-center shadow-sm">
          <div className="text-6xl">🔐</div>

          <h1 className="mt-5 text-3xl font-black">
            Login Required
          </h1>

          <p className="mt-3 text-gray-600">
            Please log in before becoming a seller.
          </p>

          <button
            onClick={() => router.push("/auth-test")}
            className="mt-7 rounded-xl bg-blue-700 px-7 py-3 font-bold text-white hover:bg-blue-800"
          >
            Login
          </button>
        </div>
      </main>
    );
  }

  if (user.sellerId) {
    return (
      <main className="min-h-screen bg-gray-50 px-5 py-12">
        <div className="mx-auto max-w-2xl rounded-3xl bg-white p-10 text-center shadow-sm">
          <div className="text-6xl">🏪</div>

          <h1 className="mt-5 text-3xl font-black">
            You're Already a Seller
          </h1>

          <p className="mt-3 text-gray-600">
            Your CROWNMALL seller account is ready.
          </p>

          <button
            onClick={() => router.push("/seller")}
            className="mt-7 rounded-xl bg-blue-700 px-7 py-3 font-bold text-white hover:bg-blue-800"
          >
            Open Seller Center
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-5 py-12">
      <div className="mx-auto max-w-3xl">
        <button
          onClick={() => router.push("/")}
          className="mb-6 text-sm font-semibold text-blue-700 hover:underline"
        >
          ← Back to CROWNMALL
        </button>

        <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
          <div className="bg-gradient-to-br from-blue-700 to-indigo-700 px-6 py-12 text-center text-white md:px-12">
            <div className="text-7xl">🏪</div>

            <h1 className="mt-5 text-4xl font-black">
              Become a CROWNMALL Seller
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-blue-100">
              Turn your account into a seller account and
              start listing your products on CROWNMALL.
            </p>
          </div>

          <div className="p-6 md:p-10">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-blue-50 p-5 text-center">
                <div className="text-3xl">📦</div>
                <h3 className="mt-3 font-bold">
                  List Products
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  Add and manage your products.
                </p>
              </div>

              <div className="rounded-2xl bg-green-50 p-5 text-center">
                <div className="text-3xl">👥</div>
                <h3 className="mt-3 font-bold">
                  Reach Customers
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  Sell to customers across the marketplace.
                </p>
              </div>

              <div className="rounded-2xl bg-yellow-50 p-5 text-center">
                <div className="text-3xl">📊</div>
                <h3 className="mt-3 font-bold">
                  Manage Sales
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  Track products and orders from one place.
                </p>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-gray-200 p-5">
              <p className="text-sm text-gray-500">
                Seller account
              </p>

              <p className="mt-1 text-lg font-bold">
                {user.fullName}
              </p>

              <p className="text-sm text-gray-500">
                {user.email}
              </p>
            </div>

            <button
              onClick={becomeSeller}
              disabled={working}
              className="mt-8 w-full rounded-xl bg-blue-700 py-4 text-lg font-black text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {working
                ? "Creating Seller Account..."
                : "🏪 Become a Seller"}
            </button>

            <p className="mt-4 text-center text-xs text-gray-500">
              You can continue shopping as normal after
              becoming a seller.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
