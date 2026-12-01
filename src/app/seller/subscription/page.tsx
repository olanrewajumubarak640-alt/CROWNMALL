"use client";

import Link from "next/link";
import { useAuth } from "../../../context/AuthContext";

export default function SellerSubscriptionPage() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 p-10 text-center">
        <div className="text-5xl">👑</div>
        <h1 className="mt-4 text-2xl font-black">
          Loading Seller Center...
        </h1>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-gray-50 px-4 py-16">
        <div className="mx-auto max-w-lg rounded-3xl bg-white p-8 text-center shadow-lg">
          <div className="text-6xl">⭐</div>

          <h1 className="mt-4 text-3xl font-black">
            Seller Login Required
          </h1>

          <p className="mt-3 text-gray-500">
            Please login before accessing your subscription.
          </p>

          <Link
            href="/auth-test"
            className="mt-6 inline-block rounded-xl bg-blue-700 px-6 py-3 font-bold text-white"
          >
            Login
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      <section className="bg-blue-700 px-4 py-8 text-white">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/seller"
            className="text-sm font-semibold text-blue-100"
          >
            ← Back to Seller Dashboard
          </Link>

          <p className="mt-5 text-blue-100">
            Welcome, {user.fullName}
          </p>

          <h1 className="mt-1 text-3xl font-black sm:text-4xl">
            Seller Subscription ⭐
          </h1>

          <p className="mt-2 text-blue-100">
            Choose the tools you need to grow your CROWNMALL business.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-8">
        <section className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
          <div className="rounded-2xl bg-yellow-50 p-5">
            <span className="rounded-full bg-yellow-400 px-3 py-1 text-xs font-black text-yellow-900">
              COMING SOON
            </span>

            <h2 className="mt-5 text-2xl font-black">
              CROWNMALL Pro 👑
            </h2>

            <p className="mt-4 text-4xl font-black">
              Premium
            </p>

            <p className="mt-1 text-sm text-blue-700">
              Advanced tools for growing sellers.
            </p>
          </div>

          <div className="mt-6 space-y-3 text-sm">
            <p>🚀 Better store visibility</p>
            <p>📊 Advanced seller analytics</p>
            <p>⭐ Premium seller badge</p>
            <p>📣 Promotional tools</p>
            <p>📍 Priority verification</p>
          </div>

          <button
            disabled
            className="mt-8 w-full rounded-xl bg-gray-200 py-4 font-black text-gray-500"
          >
            ⭐ Subscription Coming Soon
          </button>
        </section>

        <section className="mt-6 rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-black">
            Free Seller Account
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            You can continue selling on CROWNMALL with your current
            seller account while Pro features are being developed.
          </p>

          <Link
            href="/seller"
            className="mt-5 inline-block rounded-xl bg-blue-700 px-6 py-3 font-bold text-white"
          >
            Back to Seller Center
          </Link>
        </section>
      </div>
    </main>
  );
}
