"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import { products } from "../../../data/products";

type SellerOrderItem = {
  id?: string;
  productId?: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  sellerId?: string;
  sellerName?: string;
};

type SellerOrder = {
  id?: string;
  orderNumber?: string;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  deliveryAddress?: string;
  city?: string;
  state?: string;
  items?: SellerOrderItem[];
  total?: number;
  subtotal?: number;
  status?: string;
  createdAt?: string;
};

export default function SellerOrdersPage() {
  const { user, loading } = useAuth();

  const sellerId = user?.sellerId;

  const [orders, setOrders] = useState<SellerOrder[]>([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    if (!user || !sellerId) {
      setOrders([]);
      return;
    }

    const saved = localStorage.getItem(
      "crownmall-orders"
    );

    if (!saved) {
      setOrders([]);
      return;
    }

    try {
      const allOrders: SellerOrder[] =
        JSON.parse(saved);

      /*
       * Only keep orders containing products
       * belonging to this seller.
       */
      const sellerOrders = allOrders
        .map((order) => {
          const sellerProductIds = new Set(
            products
              .filter((product) => product.sellerId === sellerId)
              .map((product) => String(product.id))
          );

          const storedProducts = JSON.parse(
            localStorage.getItem("crownmall-products") || "[]"
          );

          if (Array.isArray(storedProducts)) {
            storedProducts
              .filter((product: { sellerId?: string }) =>
                product.sellerId === sellerId
              )
              .forEach((product: { id: number }) => {
                sellerProductIds.add(String(product.id));
              });
          }

          const sellerItems = (order.items || []).filter(
            (item) =>
              sellerProductIds.has(String(item.id)) ||
              sellerProductIds.has(String(item.productId))
          );

          if (sellerItems.length === 0) {
            return null;
          }

          return {
            ...order,
            items: sellerItems,
            subtotal: sellerItems.reduce(
              (total, item) =>
                total +
                Number(item.price) *
                  Number(item.quantity),
              0
            ),
          };
        })
        .filter((order) => order !== null) as SellerOrder[];

      setOrders(sellerOrders);
    } catch (error) {
      console.error(
        "CROWNMALL: Failed to load seller orders:",
        error
      );

      setOrders([]);
    }
  }, [user, sellerId]);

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
          <div className="text-6xl">🏪</div>

          <h1 className="mt-4 text-3xl font-black">
            Seller Login Required
          </h1>

          <p className="mt-3 text-gray-500">
            Please login before accessing seller
            orders.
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

  const updateOrderStatus = (
    order: SellerOrder,
    newStatus: string
  ) => {
    const saved = localStorage.getItem("crownmall-orders");

    if (!saved) return;

    try {
      const allOrders = JSON.parse(saved);

      const updatedOrders = allOrders.map(
        (savedOrder: SellerOrder) => {
          const sameOrder =
            (savedOrder.orderNumber &&
              savedOrder.orderNumber === order.orderNumber) ||
            (savedOrder.id &&
              savedOrder.id === order.id);

          return sameOrder
            ? {
                ...savedOrder,
                status: newStatus,
              }
            : savedOrder;
        }
      );

      localStorage.setItem(
        "crownmall-orders",
        JSON.stringify(updatedOrders)
      );

      setOrders((currentOrders) =>
        currentOrders.map((currentOrder) => {
          const sameOrder =
            (currentOrder.orderNumber &&
              currentOrder.orderNumber === order.orderNumber) ||
            (currentOrder.id &&
              currentOrder.id === order.id);

          return sameOrder
            ? {
                ...currentOrder,
                status: newStatus,
              }
            : currentOrder;
        })
      );
    } catch (error) {
      console.error(
        "CROWNMALL: Failed to update order status:",
        error
      );
    }
  };

  const getStatus = (order: SellerOrder) => {
    const status = order.status?.toLowerCase();

    if (status === "confirmed") return "Confirmed";
    if (status === "shipped") return "Shipped";
    if (status === "delivered") return "Delivered";
    if (status === "cancelled") return "Cancelled";

    return "Pending";
  };

  const filteredOrders =
    filter === "All"
      ? orders
      : orders.filter(
          (order) => getStatus(order) === filter
        );

  const totalEarnings = orders
    .filter(
      (order) => getStatus(order) === "Delivered"
    )
    .reduce(
      (total, order) =>
        total + Number(order.subtotal || 0),
      0
    );

  const pendingCount = orders.filter(
    (order) => getStatus(order) === "Pending"
  ).length;

  const confirmedCount = orders.filter(
    (order) => getStatus(order) === "Confirmed"
  ).length;

  const shippedCount = orders.filter(
    (order) => getStatus(order) === "Shipped"
  ).length;

  const deliveredCount = orders.filter(
    (order) => getStatus(order) === "Delivered"
  ).length;

  return (
    <main className="min-h-screen bg-gray-50 pb-16">

      {/* HEADER */}
      <section className="bg-blue-700 px-4 py-8 text-white">
        <div className="mx-auto max-w-6xl">

          <Link
            href="/seller"
            className="text-sm font-semibold text-blue-100"
          >
            ← Back to Seller Dashboard
          </Link>

          <div className="mt-5">
            <p className="text-blue-100">
              Welcome, {user.fullName}
            </p>

            <h1 className="mt-1 text-3xl font-black sm:text-4xl">
              Seller Orders 🛒
            </h1>

            <p className="mt-2 text-blue-100">
              Manage orders for your CROWNMALL products.
            </p>
          </div>

        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8">

        {/* ORDER STATS */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              Total Orders
            </p>

            <p className="mt-1 text-3xl font-black text-blue-700">
              {orders.length}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              Pending
            </p>

            <p className="mt-1 text-3xl font-black text-yellow-600">
              {pendingCount}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              Confirmed
            </p>

            <p className="mt-1 text-3xl font-black text-blue-600">
              {confirmedCount}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              Shipped
            </p>

            <p className="mt-1 text-3xl font-black text-purple-600">
              {shippedCount}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              Delivered
            </p>

            <p className="mt-1 text-3xl font-black text-green-600">
              {deliveredCount}
            </p>
          </div>

        </div>

        {/* EARNINGS */}
        <div className="mt-6 rounded-3xl bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold text-gray-500">
            Delivered Sales
          </p>

          <p className="mt-2 text-3xl font-black text-green-600">
            ₦{totalEarnings.toLocaleString()}
          </p>

          <p className="mt-2 text-sm text-gray-500">
            Earnings from delivered orders.
          </p>
        </div>

        {/* FILTERS */}
        <section className="mt-8">

          <div className="flex flex-wrap gap-2">

            {[
              "All",
              "Pending",
              "Confirmed",
              "Shipped",
              "Delivered",
              "Cancelled",
            ].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                  filter === status
                    ? "bg-blue-700 text-white"
                    : "bg-white text-gray-700 shadow-sm hover:bg-blue-50"
                }`}
              >
                {status}
              </button>
            ))}

          </div>

        </section>

        {/* ORDERS */}
        <section className="mt-6">

          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black">
              Orders
            </h2>

            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-bold text-blue-700">
              {filteredOrders.length}{" "}
              {filteredOrders.length === 1
                ? "order"
                : "orders"}
            </span>
          </div>

          {filteredOrders.length === 0 ? (
            <div className="mt-5 rounded-3xl bg-white p-10 text-center shadow-sm">

              <div className="text-6xl">
                🛒
              </div>

              <h3 className="mt-4 text-xl font-black">
                No orders yet
              </h3>

              <p className="mt-2 text-gray-500">
                Orders for your products will appear
                here when customers place them.
              </p>

              <Link
                href="/seller/products"
                className="mt-5 inline-block rounded-xl bg-blue-700 px-6 py-3 font-bold text-white"
              >
                📦 Manage My Products
              </Link>

            </div>
          ) : (
            <div className="mt-5 space-y-5">

              {filteredOrders.map(
                (order, index) => {

                  const status =
                    getStatus(order);

                  const orderTotal =
                    Number(
                      order.subtotal || 0
                    );

                  return (
                    <article
                      key={
                        order.id ||
                        order.orderNumber ||
                        index
                      }
                      className="overflow-hidden rounded-3xl bg-white shadow-sm"
                    >

                      {/* ORDER HEADER */}
                      <div className="flex flex-col gap-3 border-b p-5 sm:flex-row sm:items-center sm:justify-between">

                        <div>
                          <p className="text-sm text-gray-500">
                            Order Number
                          </p>

                          <h3 className="text-lg font-black">
                            #
                            {order.orderNumber ||
                              order.id ||
                              "ORDER"}
                          </h3>
                        </div>

                        <span
                          className={`inline-flex w-fit rounded-full px-4 py-2 text-xs font-black ${
                            status === "Delivered"
                              ? "bg-green-100 text-green-700"
                              : status === "Cancelled"
                              ? "bg-red-100 text-red-700"
                              : status === "Shipped"
                              ? "bg-purple-100 text-purple-700"
                              : status === "Confirmed"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {status}
                        </span>

                      </div>

                      {/* CUSTOMER */}
                      <div className="grid gap-5 border-b p-5 sm:grid-cols-2">

                        <div>
                          <p className="text-xs font-bold uppercase text-gray-400">
                            Customer
                          </p>

                          <p className="mt-1 font-bold text-gray-900">
                            {order.customerName ||
                              "Customer"}
                          </p>

                          {order.customerPhone && (
                            <p className="mt-1 text-sm text-gray-500">
                              {order.customerPhone}
                            </p>
                          )}
                        </div>

                        <div>
                          <p className="text-xs font-bold uppercase text-gray-400">
                            Delivery
                          </p>

                          <p className="mt-1 text-sm text-gray-700">
                            {order.deliveryAddress ||
                              "Address not available"}
                          </p>

                          {(order.city ||
                            order.state) && (
                            <p className="mt-1 text-sm text-gray-500">
                              {order.city}
                              {order.city &&
                              order.state
                                ? ", "
                                : ""}
                              {order.state}
                            </p>
                          )}
                        </div>

                      </div>

                      {/* PRODUCTS */}
                      <div className="space-y-3 p-5">

                        <p className="text-sm font-black text-gray-900">
                          Products
                        </p>

                        {(order.items || []).map(
                          (item, itemIndex) => (
                            <div
                              key={
                                item.id ||
                                item.productId ||
                                itemIndex
                              }
                              className="flex items-center justify-between gap-4 rounded-xl bg-gray-50 p-3"
                            >

                              <div className="flex min-w-0 items-center gap-3">

                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-2xl">
                                  {item.image ||
                                    "📦"}
                                </div>

                                <div className="min-w-0">
                                  <p className="truncate font-bold">
                                    {item.name}
                                  </p>

                                  <p className="text-sm text-gray-500">
                                    Qty:{" "}
                                    {item.quantity}
                                  </p>
                                </div>

                              </div>

                              <p className="shrink-0 font-black text-blue-700">
                                ₦
                                {(
                                  Number(
                                    item.price
                                  ) *
                                  Number(
                                    item.quantity
                                  )
                                ).toLocaleString()}
                              </p>

                            </div>
                          )
                        )}

                      </div>

                      {/* ORDER TOTAL */}
                      <div className="flex items-center justify-between border-t bg-gray-50 p-5">

                        <div>
                          <p className="text-sm text-gray-500">
                            Seller Order Total
                          </p>

                          {order.createdAt && (
                            <p className="mt-1 text-xs text-gray-400">
                              {new Date(
                                order.createdAt
                              ).toLocaleString()}
                            </p>
                          )}
                        </div>

                        <p className="text-xl font-black text-green-600">
                          ₦
                          {orderTotal.toLocaleString()}
                        </p>

                      </div>

                      {/* ORDER ACTIONS */}
                      {status !== "Delivered" &&
                        status !== "Cancelled" && (
                          <div className="border-t p-5">
                            <p className="mb-3 text-sm font-bold text-gray-700">
                              Manage Order
                            </p>

                            <div className="flex flex-wrap gap-3">
                              {status === "Pending" && (
                                <button
                                  onClick={() =>
                                    updateOrderStatus(
                                      order,
                                      "Confirmed"
                                    )
                                  }
                                  className="rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white"
                                >
                                  ✓ Confirm Order
                                </button>
                              )}

                              {status === "Confirmed" && (
                                <button
                                  onClick={() =>
                                    updateOrderStatus(
                                      order,
                                      "Shipped"
                                    )
                                  }
                                  className="rounded-xl bg-purple-700 px-5 py-3 text-sm font-bold text-white"
                                >
                                  🚚 Mark as Shipped
                                </button>
                              )}

                              {status === "Shipped" && (
                                <button
                                  onClick={() =>
                                    updateOrderStatus(
                                      order,
                                      "Delivered"
                                    )
                                  }
                                  className="rounded-xl bg-green-600 px-5 py-3 text-sm font-bold text-white"
                                >
                                  📦 Mark as Delivered
                                </button>
                              )}

                              <button
                                onClick={() => {
                                  const confirmed =
                                    window.confirm(
                                      `Cancel order ${
                                        order.orderNumber ||
                                        order.id ||
                                        ""
                                      }?`
                                    );

                                  if (confirmed) {
                                    updateOrderStatus(
                                      order,
                                      "Cancelled"
                                    );
                                  }
                                }}
                                className="rounded-xl border border-red-500 px-5 py-3 text-sm font-bold text-red-600"
                              >
                                ✕ Cancel Order
                              </button>
                            </div>
                          </div>
                        )}

                    </article>
                  );
                }
              )}

            </div>
          )}

        </section>

      </div>
    </main>
  );
}
