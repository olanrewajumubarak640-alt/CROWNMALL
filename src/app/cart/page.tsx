"use client";

import Link from "next/link";
import { useCart } from "../../context/CartContext";

export default function CartPage() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const itemCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-gray-50 px-4 py-10">
        <div className="mx-auto max-w-6xl">

          <h1 className="text-3xl font-black text-gray-900 sm:text-4xl">
            🛒 Your Shopping Cart
          </h1>

          <div className="mt-10 rounded-3xl bg-white px-6 py-20 text-center shadow-sm">

            <div className="text-7xl">🛍️</div>

            <h2 className="mt-6 text-2xl font-black text-gray-900">
              Your cart is empty
            </h2>

            <p className="mx-auto mt-3 max-w-md text-gray-500">
              Looks like you haven't added anything to your cart yet.
              Discover amazing products on CROWNMALL.
            </p>

            <Link
              href="/products"
              className="mt-8 inline-block rounded-xl bg-blue-700 px-7 py-3 font-bold text-white transition hover:bg-blue-800"
            >
              Continue Shopping →
            </Link>

          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:py-10">

      <div className="mx-auto max-w-6xl">

        {/* HEADER */}

        <div className="mb-8 flex items-end justify-between gap-4">

          <div>
            <p className="font-bold text-blue-700">
              CROWNMALL
            </p>

            <h1 className="mt-1 text-3xl font-black text-gray-900 sm:text-4xl">
              🛒 Shopping Cart
            </h1>

            <p className="mt-2 text-gray-500">
              {itemCount} {itemCount === 1 ? "item" : "items"} in your cart
            </p>
          </div>

          <button
            onClick={clearCart}
            className="text-sm font-semibold text-red-600 hover:underline"
          >
            Clear Cart
          </button>

        </div>

        {/* CART + SUMMARY */}

        <div className="grid gap-8 lg:grid-cols-3">

          {/* PRODUCTS */}

          <div className="space-y-4 lg:col-span-2">

            {cart.map((item) => (

              <div
                key={item.id}
                className="rounded-2xl bg-white p-4 shadow-sm sm:p-5"
              >

                <div className="flex gap-4">

                  {/* IMAGE */}

                  <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-100 sm:h-32 sm:w-32">

                    {item.image.startsWith("http") ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-5xl">
                        {item.image}
                      </span>
                    )}

                  </div>

                  {/* PRODUCT */}

                  <div className="min-w-0 flex-1">

                    <h2 className="font-bold text-gray-900 sm:text-lg">
                      {item.name}
                    </h2>

                    <p className="mt-1 font-bold text-blue-700">
                      ₦{item.price.toLocaleString()}
                    </p>

                    {/* QUANTITY */}

                    <div className="mt-4 flex items-center gap-3">

                      <button
                        type="button"
                        onClick={() => decreaseQuantity(item.id)}
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-xl font-bold transition hover:bg-gray-200"
                      >
                        −
                      </button>

                      <span className="min-w-6 text-center font-bold">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() => increaseQuantity(item.id)}
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-700 text-xl font-bold text-white transition hover:bg-blue-800"
                      >
                        +
                      </button>

                    </div>

                  </div>

                  {/* SUBTOTAL */}

                  <div className="hidden text-right sm:block">

                    <p className="font-black text-gray-900">
                      ₦{(
                        item.price * item.quantity
                      ).toLocaleString()}
                    </p>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="mt-4 text-sm font-semibold text-red-600 hover:underline"
                    >
                      Remove
                    </button>

                  </div>

                </div>

                {/* MOBILE SUBTOTAL */}

                <div className="mt-4 flex items-center justify-between border-t pt-4 sm:hidden">

                  <p className="font-black text-gray-900">
                    ₦{(
                      item.price * item.quantity
                    ).toLocaleString()}
                  </p>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="text-sm font-semibold text-red-600"
                  >
                    Remove
                  </button>

                </div>

              </div>

            ))}

          </div>

          {/* ORDER SUMMARY */}

          <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm lg:sticky lg:top-24">

            <h2 className="text-xl font-black text-gray-900">
              Order Summary
            </h2>

            <div className="mt-6 space-y-4">

              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>
                  ₦{total.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Delivery</span>
                <span className="font-semibold text-green-600">
                  Calculated at checkout
                </span>
              </div>

              <div className="border-t pt-4">

                <div className="flex justify-between">

                  <span className="text-lg font-bold">
                    Total
                  </span>

                  <span className="text-2xl font-black text-blue-700">
                    ₦{total.toLocaleString()}
                  </span>

                </div>

              </div>

            </div>

            <Link
              href="/checkout"
              className="mt-6 block w-full rounded-xl bg-blue-700 py-4 text-center font-black text-white transition hover:bg-blue-800"
            >
              Proceed to Checkout →
            </Link>

            <Link
              href="/products"
              className="mt-3 block w-full rounded-xl border border-gray-200 py-3 text-center font-bold text-gray-700 transition hover:bg-gray-50"
            >
              Continue Shopping
            </Link>

            <div className="mt-6 rounded-xl bg-blue-50 p-4 text-sm text-blue-800">
              🛡️ Your cart is saved automatically while you shop.
            </div>

          </aside>

        </div>

      </div>

    </main>
  );
}