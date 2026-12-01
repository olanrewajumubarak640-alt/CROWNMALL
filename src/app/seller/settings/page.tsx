"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext";

export default function SellerSettingsPage() {
  const { user, loading, logout } = useAuth();

  const [emailNotifications, setEmailNotifications] = useState(true);
  const [orderNotifications, setOrderNotifications] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("crownmall-seller-settings");

    if (!saved) return;

    try {
      const settings = JSON.parse(saved);

      setEmailNotifications(settings.emailNotifications ?? true);
      setOrderNotifications(settings.orderNotifications ?? true);
    } catch {
      localStorage.removeItem("crownmall-seller-settings");
    }
  }, []);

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
          <div className="text-6xl">⚙️</div>

          <h1 className="mt-4 text-3xl font-black">
            Seller Login Required
          </h1>

          <p className="mt-3 text-gray-500">
            Please login before accessing Seller Settings.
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

  const saveSettings = () => {
    localStorage.setItem(
      "crownmall-seller-settings",
      JSON.stringify({
        sellerId: user.id,
        emailNotifications,
        orderNotifications,
      })
    );

    setMessage("✅ Seller settings saved successfully!");
  };

  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      {/* HEADER */}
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
            Seller Settings ⚙️
          </h1>

          <p className="mt-2 text-blue-100">
            Manage your seller account and preferences.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-8">
        {/* ACCOUNT INFORMATION */}
        <section className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-black">
            Account Information
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Your account information from CROWNMALL.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-gray-50 p-4">
              <p className="text-xs font-bold uppercase text-gray-400">
                Full Name
              </p>

              <p className="mt-1 font-bold text-gray-900">
                {user.fullName}
              </p>
            </div>

            <div className="rounded-xl bg-gray-50 p-4">
              <p className="text-xs font-bold uppercase text-gray-400">
                Email
              </p>

              <p className="mt-1 break-all font-bold text-gray-900">
                {user.email}
              </p>
            </div>

            <div className="rounded-xl bg-gray-50 p-4 sm:col-span-2">
              <p className="text-xs font-bold uppercase text-gray-400">
                Phone
              </p>

              <p className="mt-1 font-bold text-gray-900">
                {user.phone}
              </p>
            </div>
          </div>
        </section>

        {/* NOTIFICATIONS */}
        <section className="mt-6 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-black">
            Notifications 🔔
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Choose which seller notifications you want to receive.
          </p>

          <div className="mt-6 space-y-4">
            <label className="flex cursor-pointer items-center justify-between rounded-2xl bg-gray-50 p-4">
              <div>
                <p className="font-bold">
                  Email Notifications
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  Receive important seller updates by email.
                </p>
              </div>

              <input
                type="checkbox"
                checked={emailNotifications}
                onChange={(e) =>
                  setEmailNotifications(e.target.checked)
                }
                className="h-5 w-5"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between rounded-2xl bg-gray-50 p-4">
              <div>
                <p className="font-bold">
                  Order Notifications
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  Get notified when customers place orders.
                </p>
              </div>

              <input
                type="checkbox"
                checked={orderNotifications}
                onChange={(e) =>
                  setOrderNotifications(e.target.checked)
                }
                className="h-5 w-5"
              />
            </label>
          </div>

          {message && (
            <div className="mt-5 rounded-xl bg-green-50 p-4 text-center font-semibold text-green-700">
              {message}
            </div>
          )}

          <button
            onClick={saveSettings}
            className="mt-6 w-full rounded-xl bg-blue-700 py-4 font-black text-white transition hover:bg-blue-800"
          >
            💾 Save Settings
          </button>
        </section>

        {/* ACCOUNT ACTIONS */}
        <section className="mt-6 rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-black">
            Account Actions
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Manage your current seller session.
          </p>

          <button
            onClick={logout}
            className="mt-5 w-full rounded-xl border border-red-200 bg-red-50 py-3 font-black text-red-600 transition hover:bg-red-100"
          >
            🚪 Logout
          </button>
        </section>
      </div>
    </main>
  );
}
