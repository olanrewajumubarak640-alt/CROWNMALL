"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("order");

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <div className="rounded-3xl bg-white px-6 py-14 text-center shadow-sm">

          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100 text-5xl">
            ✓
          </div>

          <p className="mt-6 font-bold text-green-600">
            ORDER CONFIRMED
          </p>

          <h1 className="mt-2 text-3xl font-black text-gray-900 sm:text-4xl">
            Thank you for your order! 🎉
          </h1>

          <p className="mx-auto mt-4 max-w-lg text-gray-500">
            Your CROWNMALL order has been successfully placed.
            We'll keep you updated about your delivery.
          </p>

          <div className="mx-auto mt-8 max-w-md rounded-2xl bg-blue-50 p-5">
            <p className="text-sm font-semibold text-gray-500">
              ORDER NUMBER
            </p>

            <p className="mt-1 text-2xl font-black text-blue-700">
              {orderNumber || "CROWNMALL"}
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/products"
              className="rounded-xl bg-blue-700 px-7 py-3 font-bold text-white hover:bg-blue-800"
            >
              Continue Shopping
            </Link>

            <Link
              href="/"
              className="rounded-xl border border-gray-200 px-7 py-3 font-bold text-gray-700 hover:bg-gray-50"
            >
              Back Home
            </Link>
          </div>

        </div>
      </div>
    </main>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen flex items-center justify-center bg-gray-50">
          <p className="font-semibold text-gray-600">
            Loading order confirmation...
          </p>
        </main>
      }
    >
      <OrderSuccessContent />
    </Suspense>
  );
}
