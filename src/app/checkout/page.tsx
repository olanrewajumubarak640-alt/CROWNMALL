"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "../../context/CartContext";

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [payment, setPayment] = useState("card");
  const [error, setError] = useState("");

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const deliveryFee = subtotal > 0 ? 2500 : 0;
  const total = subtotal + deliveryFee;

  const placeOrder = () => {
    setError("");

    if (
      !fullName ||
      !email ||
      !phone ||
      !address ||
      !city ||
      !state
    ) {
      setError("Please complete all delivery and contact information.");
      return;
    }

    const orderNumber =
      "CM-" + Date.now().toString().slice(-8);

    const order = {
      orderNumber,
      customer: {
        fullName,
        email,
        phone,
        address,
        city,
        state,
      },
      paymentMethod: payment,
      items: cart,
      subtotal,
      deliveryFee,
      total,
      status: "Order Placed",
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "crownmall-last-order",
      JSON.stringify(order)
    );

    const existingOrders = JSON.parse(
      localStorage.getItem("crownmall-orders") || "[]"
    );

    localStorage.setItem(
      "crownmall-orders",
      JSON.stringify([...existingOrders, order])
    );

    clearCart();

    window.location.href = `/order-success?order=${orderNumber}`;
  };

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-gray-50 px-4 py-10">
        <div className="mx-auto max-w-3xl text-center">
          <div className="rounded-3xl bg-white px-6 py-16 shadow-sm">

            <div className="text-7xl">🛒</div>

            <h1 className="mt-6 text-3xl font-black text-gray-900">
              Your cart is empty
            </h1>

            <p className="mt-3 text-gray-500">
              Add some products before proceeding to checkout.
            </p>

            <Link
              href="/products"
              className="mt-8 inline-block rounded-xl bg-blue-700 px-7 py-3 font-bold text-white"
            >
              Start Shopping →
            </Link>

          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:py-10">

      <div className="mx-auto max-w-6xl">

        <div className="mb-8">
          <p className="font-bold text-blue-700">
            CROWNMALL
          </p>

          <h1 className="mt-1 text-3xl font-black text-gray-900 sm:text-4xl">
            Checkout
          </h1>

          <p className="mt-2 text-gray-500">
            Complete your order securely.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">

          {/* CUSTOMER INFORMATION */}

          <section className="space-y-6 lg:col-span-2">

            {/* CONTACT */}

            <div className="rounded-2xl bg-white p-6 shadow-sm">

              <h2 className="text-xl font-black text-gray-900">
                1. Contact Information
              </h2>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Full Name
                  </label>

                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) =>
                      setFullName(e.target.value)
                    }
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email Address
                  </label>

                  <input
                    type="email"
                    value={email}
                    onChange={(e) =>
                      setEmail(e.target.value)
                    }
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value)
                    }
                    placeholder="08012345678"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-blue-600"
                  />
                </div>

              </div>
            </div>

            {/* DELIVERY */}

            <div className="rounded-2xl bg-white p-6 shadow-sm">

              <h2 className="text-xl font-black text-gray-900">
                2. Delivery Address
              </h2>

              <div className="mt-5 space-y-4">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Street Address
                  </label>

                  <input
                    type="text"
                    value={address}
                    onChange={(e) =>
                      setAddress(e.target.value)
                    }
                    placeholder="House number and street"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-blue-600"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      City
                    </label>

                    <input
                      type="text"
                      value={city}
                      onChange={(e) =>
                        setCity(e.target.value)
                      }
                      placeholder="City"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      State
                    </label>

                    <select
                      value={state}
                      onChange={(e) =>
                        setState(e.target.value)
                      }
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-blue-600"
                    >
                      <option value="">
                        Select state
                      </option>
                      <option>Kwara</option>
                      <option>Lagos</option>
                      <option>Abuja (FCT)</option>
                      <option>Oyo</option>
                      <option>Osun</option>
                      <option>Ogun</option>
                      <option>Kano</option>
                      <option>Kaduna</option>
                      <option>Rivers</option>
                      <option>Enugu</option>
                      <option>Other</option>
                    </select>
                  </div>

                </div>
              </div>
            </div>

            {/* PAYMENT */}

            <div className="rounded-2xl bg-white p-6 shadow-sm">

              <h2 className="text-xl font-black text-gray-900">
                3. Payment Method
              </h2>

              <div className="mt-5 space-y-3">

                <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-blue-600 bg-blue-50 p-4">

                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={payment === "card"}
                    onChange={() => setPayment("card")}
                  />

                  <div>
                    <p className="font-bold text-gray-900">
                      💳 Card / Bank Transfer
                    </p>

                    <p className="text-sm text-gray-500">
                      Secure online payment
                    </p>
                  </div>

                </label>

                <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-gray-200 p-4">

                  <input
                    type="radio"
                    name="payment"
                    value="delivery"
                    checked={payment === "delivery"}
                    onChange={() => setPayment("delivery")}
                  />

                  <div>
                    <p className="font-bold text-gray-900">
                      💵 Pay on Delivery
                    </p>

                    <p className="text-sm text-gray-500">
                      Pay when your order arrives
                    </p>
                  </div>

                </label>

              </div>
            </div>

          </section>

          {/* ORDER SUMMARY */}

          <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm lg:sticky lg:top-24">

            <h2 className="text-xl font-black text-gray-900">
              Order Summary
            </h2>

            <div className="mt-5 space-y-4">

              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3"
                >

                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-3xl">
                    {item.image}
                  </div>

                  <div className="min-w-0 flex-1">

                    <p className="truncate font-semibold text-gray-900">
                      {item.name}
                    </p>

                    <p className="text-sm text-gray-500">
                      Qty: {item.quantity}
                    </p>

                  </div>

                  <p className="font-bold text-gray-900">
                    ₦{(
                      item.price * item.quantity
                    ).toLocaleString()}
                  </p>

                </div>
              ))}

            </div>

            <div className="mt-6 space-y-3 border-t pt-5">

              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>
                  ₦{subtotal.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Delivery</span>
                <span>
                  ₦{deliveryFee.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between border-t pt-4">

                <span className="text-lg font-black">
                  Total
                </span>

                <span className="text-2xl font-black text-blue-700">
                  ₦{total.toLocaleString()}
                </span>

              </div>

            </div>

            {error && (
              <div className="mt-5 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-600">
                ⚠️ {error}
              </div>
            )}

            <button
              type="button"
              onClick={placeOrder}
              className="mt-6 w-full rounded-xl bg-blue-700 py-4 font-black text-white transition hover:bg-blue-800"
            >
              🔒 Place Order
            </button>

            <p className="mt-4 text-center text-xs text-gray-500">
              🛡️ Your information is protected.
            </p>

          </aside>

        </div>
      </div>
    </main>
  );
}