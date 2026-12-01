"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type OrderItem = {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

type Order = {
  orderNumber: string;
  customer: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
  };
  paymentMethod: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: string;
  createdAt: string;
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("crownmall-orders");

    if (saved) {
      try {
        setOrders(JSON.parse(saved));
      } catch {
        setOrders([]);
      }
    }
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:py-10">
      <div className="mx-auto max-w-5xl">

        {/* HEADER */}

        <div className="mb-8">
          <p className="font-bold text-blue-700">
            CROWNMALL
          </p>

          <h1 className="mt-1 text-3xl font-black text-gray-900 sm:text-4xl">
            My Orders
          </h1>

          <p className="mt-2 text-gray-500">
            View your CROWNMALL order history.
          </p>
        </div>

        {/* EMPTY */}

        {orders.length === 0 ? (
          <div className="rounded-3xl bg-white px-6 py-16 text-center shadow-sm">

            <div className="text-7xl">
              📦
            </div>

            <h2 className="mt-6 text-2xl font-black text-gray-900">
              No orders yet
            </h2>

            <p className="mt-3 text-gray-500">
              Your completed orders will appear here.
            </p>

            <Link
              href="/products"
              className="mt-7 inline-block rounded-xl bg-blue-700 px-7 py-3 font-bold text-white transition hover:bg-blue-800"
            >
              Start Shopping →
            </Link>

          </div>
        ) : (

          /* ORDERS */

          <div className="space-y-6">

            {orders
              .slice()
              .reverse()
              .map((order) => (

                <div
                  key={order.orderNumber}
                  className="overflow-hidden rounded-2xl bg-white shadow-sm"
                >

                  {/* ORDER HEADER */}

                  <div className="flex flex-col gap-4 border-b bg-gray-50 p-5 sm:flex-row sm:items-center sm:justify-between">

                    <div>
                      <p className="text-sm text-gray-500">
                        Order Number
                      </p>

                      <p className="text-xl font-black text-blue-700">
                        {order.orderNumber}
                      </p>
                    </div>

                    <div className="sm:text-right">

                      <span className="inline-block rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                        ✓ {order.status}
                      </span>

                      <p className="mt-2 text-sm text-gray-500">
                        {new Date(order.createdAt).toLocaleString()}
                      </p>

                    </div>

                  </div>

                  {/* PRODUCTS */}

                  <div className="divide-y">

                    {order.items.map((item) => (

                      <div
                        key={item.id}
                        className="flex items-center gap-4 p-5"
                      >

                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-3xl">
                          {item.image}
                        </div>

                        <div className="min-w-0 flex-1">

                          <p className="font-bold text-gray-900">
                            {item.name}
                          </p>

                          <p className="mt-1 text-sm text-gray-500">
                            Qty: {item.quantity}
                          </p>

                        </div>

                        <p className="font-black text-gray-900">
                          ₦{(
                            item.price * item.quantity
                          ).toLocaleString()}
                        </p>

                      </div>

                    ))}

                  </div>

                  {/* ORDER FOOTER */}

                  <div className="border-t p-5">

                    <div className="space-y-3">

                      <div className="flex justify-between text-gray-600">
                        <span>Subtotal</span>
                        <span>
                          ₦{order.subtotal.toLocaleString()}
                        </span>
                      </div>

                      <div className="flex justify-between text-gray-600">
                        <span>Delivery</span>
                        <span>
                          ₦{order.deliveryFee.toLocaleString()}
                        </span>
                      </div>

                      <div className="flex justify-between border-t pt-4">

                        <span className="text-lg font-black">
                          Total
                        </span>

                        <span className="text-2xl font-black text-blue-700">
                          ₦{order.total.toLocaleString()}
                        </span>

                      </div>

                    </div>

                    <div className="mt-5 rounded-xl bg-blue-50 p-4">

                      <p className="text-sm font-bold text-blue-700">
                        Payment
                      </p>

                      <p className="mt-1 text-sm text-gray-600">
                        {order.paymentMethod === "card"
                          ? "💳 Card / Bank Transfer"
                          : "💵 Pay on Delivery"}
                      </p>

                    </div>

                    <div className="mt-4 rounded-xl bg-gray-50 p-4">

                      <p className="text-sm font-bold text-gray-700">
                        Delivery Address
                      </p>

                      <p className="mt-1 text-sm text-gray-500">
                        {order.customer.address},{" "}
                        {order.customer.city},{" "}
                        {order.customer.state}
                      </p>

                    </div>

                  </div>

                </div>

              ))}

          </div>
        )}

        {/* BOTTOM */}

        <div className="mt-8 text-center">

          <Link
            href="/products"
            className="font-bold text-blue-700 hover:underline"
          >
            ← Continue Shopping
          </Link>

        </div>

      </div>
    </main>
  );
}
