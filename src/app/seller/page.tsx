"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
type SellerProduct = {
  id: string;
  sellerId: string;
  sellerName: string;
  name: string;
  price: number;
  category: string;
  description: string;
  stock: number;
  image: string;
  createdAt: string;
};

function ProductImage({
  image,
  name,
}: {
  image: string;
  name: string;
}) {
  const [failed, setFailed] = useState(false);

  const validUrl =
    typeof image === "string" &&
    /^https?:\/\//i.test(image) &&
    !image.includes("notyet.com");

  if (!validUrl || failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gray-100 text-7xl">
        📦
      </div>
    );
  }

  return (
    <img
      src={image}
      alt={name}
      className="h-full w-full object-cover"
      onError={() => setFailed(true)}
    />
  );
}

export default function SellerProductsPage() {
  const { user, loading } = useAuth();

  const [products, setProducts] = useState<SellerProduct[]>([]);
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Electronics");
  const [stock, setStock] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [debugMessage, setDebugMessage] = useState("");

  useEffect(() => {
    if (!user) return;

    const saved = localStorage.getItem(
      "crownmall-products"
    );

    if (!saved) {
      setProducts([]);
      return;
    }

    try {
      const allProducts: SellerProduct[] =
        JSON.parse(saved);

      setProducts(
        Array.isArray(allProducts)
          ? allProducts.filter(
              (product) =>
                String(product.sellerId) ===
                String(user.id)
            )
          : []
      );
    } catch {
      localStorage.removeItem(
        "crownmall-products"
      );
      setProducts([]);
    }
  }, [user]);

  const saveProducts = (
    updatedProducts: SellerProduct[]
  ) => {
    if (!user) return;

    const saved = localStorage.getItem(
      "crownmall-products"
    );

    let allProducts: SellerProduct[] = [];

    if (saved) {
      try {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          allProducts = parsed;
        }
      } catch {
        allProducts = [];
      }
    }

    const otherSellerProducts =
      allProducts.filter(
        (product) =>
          String(product.sellerId) !==
          String(user.id)
      );

    const uniqueSellerProducts =
      Array.from(
        new Map(
          updatedProducts.map((product) => [
            String(product.id),
            product,
          ])
        ).values()
      );

    localStorage.setItem(
      "crownmall-products",
      JSON.stringify([
        ...otherSellerProducts,
        ...uniqueSellerProducts,
      ])
    );

    setProducts(uniqueSellerProducts);
  };

  const addProduct = () => {
    if (!user) return;

    if (
      !name.trim() ||
      !price ||
      !stock
    ) {
      alert(
        "Please enter the product name, price and stock."
      );
      return;
    }

    const newProduct: SellerProduct = {
      id: "SELLER-" + Date.now(),
      sellerId: user.id,
      sellerName: user.fullName,
      name: name.trim(),
      price: Number(price),
      category,
      description: description.trim(),
      stock: Number(stock),

      // Invalid/empty image becomes a safe emoji fallback.
      image:
        image.trim() &&
        /^https?:\/\//i.test(image.trim()) &&
        !image.includes("notyet.com")
          ? image.trim()
          : "📦",

      createdAt: new Date().toISOString(),
    };

    console.log(
      "CROWNMALL ADD PRODUCT:",
      newProduct
    );

    setDebugMessage(
      "SAVED! USER ID: " +
        user.id +
        " | PRODUCT SELLER ID: " +
        newProduct.sellerId
    );

    saveProducts([
      ...products,
      newProduct,
    ]);

    setName("");
    setPrice("");
    setCategory("Electronics");
    setStock("");
    setImage("");
    setDescription("");
    setShowForm(false);
  };

  const deleteProduct = (id: string) => {
    if (!confirm("Delete this product?")) return;

    saveProducts(
      products.filter(
        (product) => product.id !== id
      )
    );
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 p-10 text-center text-gray-900">
        <div className="text-5xl">👑</div>

        <h1 className="mt-4 text-2xl font-black">
          Loading Seller Center...
        </h1>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-gray-50 px-4 py-16 text-gray-900">
        <div className="mx-auto max-w-lg rounded-3xl bg-white p-8 text-center shadow-lg">

          <div className="text-6xl">🏪</div>

          <h1 className="mt-4 text-3xl font-black">
            Seller Login Required
          </h1>

          <p className="mt-3 text-gray-600">
            Please login before accessing your
            seller products.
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

  const totalStock = products.reduce(
    (total, product) =>
      total + Number(product.stock || 0),
    0
  );

  return (
    <main className="min-h-screen bg-gray-50 pb-16 text-gray-900">

      {/* HEADER */}
      <section className="mt-6 bg-blue-700 px-4 py-8 text-white">

        <div className="mx-auto max-w-6xl">

          <Link
            href="/seller"
            className="text-sm font-bold text-blue-100"
          >
            ← Back to Seller Dashboard
          </Link>

          <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <p className="text-blue-100">
                Welcome, {user.fullName}
              </p>

              <h1 className="mt-1 text-3xl font-black sm:text-4xl">
                My Products 📦
              </h1>

              <p className="mt-2 text-blue-100">
                Manage everything you are selling
                on CROWNMALL.
              </p>

            </div>

            <button
              onClick={() =>
                setShowForm(!showForm)
              }
              className="rounded-xl bg-yellow-400 px-6 py-3 font-black text-blue-900 shadow-lg"
            >
              {showForm
                ? "✕ Close"
                : "＋ Add Product"}
            </button>

          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8">

        {/* STATS */}
        <div className="grid gap-4 sm:grid-cols-3">

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm font-bold text-gray-600">
              Products
            </p>

            <p className="mt-1 text-3xl font-black text-blue-700">
              {products.length}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm font-bold text-gray-600">
              Total Stock
            </p>

            <p className="mt-1 text-3xl font-black text-green-600">
              {totalStock}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm font-bold text-gray-600">
              Seller
            </p>

            <p className="mt-1 truncate text-lg font-black text-gray-900">
              {user.fullName}
            </p>
          </div>

        </div>

        {/* ADD PRODUCT */}
        {showForm && (
          <section className="mt-8 rounded-3xl bg-white p-6 shadow-lg">

            <h2 className="text-2xl font-black text-gray-900">
              Add New Product
            </h2>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">

              <div>
                <label className="mb-2 block font-bold text-gray-800">
                  Product Name
                </label>

                <input
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                  placeholder="e.g. Premium Sneakers"
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="mb-2 block font-bold text-gray-800">
                  Price (₦)
                </label>

                <input
                  type="number"
                  value={price}
                  onChange={(e) =>
                    setPrice(e.target.value)
                  }
                  placeholder="48500"
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="mb-2 block font-bold text-gray-800">
                  Category
                </label>

                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value)
                  }
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-blue-600"
                >
                  <option>Electronics</option>
                  <option>Fashion</option>
                  <option>Shoes</option>
                  <option>Home</option>
                  <option>Gadgets</option>
                  <option>Beauty</option>
                  <option>Vehicles</option>
                  <option>Groceries</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block font-bold text-gray-800">
                  Stock
                </label>

                <input
                  type="number"
                  value={stock}
                  onChange={(e) =>
                    setStock(e.target.value)
                  }
                  placeholder="10"
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-blue-600"
                />
              </div>

              <div className="sm:col-span-2">

                <label className="mb-2 block font-bold text-gray-800">
                  Product Image
                </label>

                <input
                  value={image}
                  onChange={(e) =>
                    setImage(e.target.value)
                  }
                  placeholder="Paste image URL for now"
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-blue-600"
                />

              </div>

              <div className="sm:col-span-2">

                <label className="mb-2 block font-bold text-gray-800">
                  Description
                </label>

                <textarea
                  value={description}
                  onChange={(e) =>
                    setDescription(e.target.value)
                  }
                  placeholder="Describe your product..."
                  rows={4}
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-blue-600"
                />

              </div>

            </div>

            <button
              onClick={addProduct}
              className="mt-6 w-full rounded-xl bg-blue-700 py-4 font-black text-white hover:bg-blue-800"
            >
              🚀 Publish Product
            </button>

          </section>
        )}

        {debugMessage && (
          <div className="mt-5 rounded-2xl bg-yellow-100 p-4 text-sm font-bold text-yellow-900">
            DEBUG: {debugMessage}
          </div>
        )}

        {/* PRODUCT LIST */}
        <section className="mt-10">

          <div className="flex items-center justify-between">

            <h2 className="text-2xl font-black text-gray-900">
              All My Products
            </h2>

            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-bold text-blue-700">
              {products.length}{" "}
              {products.length === 1
                ? "product"
                : "products"}
            </span>

          </div>

          {products.length === 0 ? (

            <div className="mt-5 rounded-3xl bg-white p-10 text-center shadow-sm">

              <div className="text-6xl">
                📦
              </div>

              <h3 className="mt-4 text-xl font-black text-gray-900">
                No products yet
              </h3>

              <p className="mt-2 text-gray-600">
                Add your first product and start
                selling on CROWNMALL.
              </p>

              <button
                onClick={() =>
                  setShowForm(true)
                }
                className="mt-5 rounded-xl bg-blue-700 px-6 py-3 font-bold text-white"
              >
                ＋ Add Your First Product
              </button>

            </div>

          ) : (

            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

              {products.map((product) => (

                <article
                  key={product.id}
                  className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
                >

                  {/* IMAGE */}
                  <div className="h-44 overflow-hidden bg-gray-100">

                    <ProductImage
                      image={product.image}
                      name={product.name}
                    />

                  </div>

                  {/* DETAILS */}
                  <div className="p-5">

                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                      {product.category}
                    </span>

                    <h3 className="mt-3 text-lg font-black text-gray-900">
                      {product.name}
                    </h3>

                    <p className="mt-1 text-xl font-black text-blue-700">
                      ₦{Number(product.price).toLocaleString()}
                    </p>

                    <p className="mt-2 text-sm font-semibold text-gray-700">
                      Stock: {product.stock}
                    </p>

                    {product.description && (
                      <p className="mt-3 line-clamp-2 text-sm text-gray-600">
                        {product.description}
                      </p>
                    )}

                    {/* ACTIONS */}
                    <div className="mt-5 grid grid-cols-2 gap-3">

                      <Link
                        href={`/seller/products/edit/${product.id}`}
                        className="rounded-xl border-2 border-blue-600 bg-blue-50 py-3 text-center font-black text-blue-700 hover:bg-blue-100"
                      >
                        ✏️ Edit
                      </Link>

                      <button
                        onClick={() =>
                          deleteProduct(product.id)
                        }
                        className="rounded-xl border-2 border-red-500 bg-red-50 py-3 font-black text-red-600 hover:bg-red-100"
                      >
                        🗑️ Delete
                      </button>

                    </div>

                  </div>
                </article>

              ))}

            </div>

          )}

        </section>

      </div>
    </main>
  );
}
