"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
} from "react";

import { useAuth } from "../../../context/AuthContext";
import { resizeProductImage } from "../../../lib/productImage";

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

const STORAGE_KEY = "crownmall-products";

const categories = [
  "Electronics",
  "Fashion",
  "Shoes",
  "Home",
  "Gadgets",
  "Beauty",
  "Vehicles",
  "Groceries",
];

function isRealImage(image: string) {
  return (
    image.startsWith("data:image/") ||
    image.startsWith("http://") ||
    image.startsWith("https://")
  );
}

export default function SellerProductsPage() {
  const { user, loading } = useAuth();

  const [products, setProducts] = useState<SellerProduct[]>([]);
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] =
    useState("Electronics");
  const [stock, setStock] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] =
    useState("");

  const [savingImage, setSavingImage] =
    useState(false);
  const [savingProduct, setSavingProduct] =
    useState(false);

  const addProductFormRef =
    useRef<HTMLElement | null>(null);

  /*
   * Load this seller's products
   */
  useEffect(() => {
    if (!user) {
      setProducts([]);
      return;
    }

    try {
      const saved = localStorage.getItem(
        STORAGE_KEY
      );

      if (!saved) {
        setProducts([]);
        return;
      }

      const allProducts = JSON.parse(saved);

      if (!Array.isArray(allProducts)) {
        setProducts([]);
        return;
      }

      const sellerProducts =
        allProducts.filter(
          (product: SellerProduct) =>
            String(product.sellerId) ===
            String(user.id)
        );

      setProducts(sellerProducts);
    } catch {
      setProducts([]);
    }
  }, [user]);

  /*
   * Automatically move to the form
   * when Add Product is opened.
   */
  useEffect(() => {
    if (!showForm) return;

    const timer = window.setTimeout(() => {
      const element =
        addProductFormRef.current;

      if (!element) return;

      const top =
        element.getBoundingClientRect().top +
        window.scrollY -
        20;

      window.scrollTo({
        top,
        behavior: "smooth",
      });
    }, 150);

    return () => {
      window.clearTimeout(timer);
    };
  }, [showForm]);

  /*
   * Save products to localStorage
   */
  function saveProducts(
    updatedProducts: SellerProduct[]
  ) {
    if (!user) return;

    try {
      const saved = localStorage.getItem(
        STORAGE_KEY
      );

      const allProducts = saved
        ? JSON.parse(saved)
        : [];

      const otherSellerProducts =
        Array.isArray(allProducts)
          ? allProducts.filter(
              (product: SellerProduct) =>
                String(product.sellerId) !==
                String(user.id)
            )
          : [];

      const finalProducts = [
        ...otherSellerProducts,
        ...updatedProducts,
      ];

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(finalProducts)
      );

      setProducts(updatedProducts);
    } catch {
      alert(
        "Could not save the product. Please try again."
      );
    }
  }

  /*
   * Product image upload
   */
  async function handleImageChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    setSavingImage(true);

    try {
      const resizedImage =
        await resizeProductImage(
          file,
          1000,
          0.75
        );

      setImage(resizedImage);
    } catch {
      alert(
        "Could not process this image. Please try another image."
      );
    } finally {
      setSavingImage(false);
    }
  }

  /*
   * Clear the form
   */
  function resetForm() {
    setName("");
    setPrice("");
    setCategory("Electronics");
    setStock("");
    setImage("");
    setDescription("");
  }

  /*
   * Add new product
   */
  function addProduct() {
    if (!user) return;

    if (!name.trim()) {
      alert("Please enter the product name.");
      return;
    }

    if (
      !price ||
      Number(price) <= 0
    ) {
      alert("Please enter a valid price.");
      return;
    }

    if (
      !stock ||
      Number(stock) < 0
    ) {
      alert("Please enter the product stock.");
      return;
    }

    setSavingProduct(true);

    try {
      const newProduct: SellerProduct = {
        id:
          "SELLER-" +
          Date.now().toString(),

        sellerId: String(user.id),

        sellerName:
          user.fullName || "CROWNMALL Seller",

        name: name.trim(),

        price: Number(price),

        category,

        description:
          description.trim(),

        stock: Number(stock),

        image:
          image ||
          "📦",

        createdAt:
          new Date().toISOString(),
      };

      saveProducts([
        ...products,
        newProduct,
      ]);

      resetForm();

      setShowForm(false);

      alert(
        "Product added successfully!"
      );
    } catch {
      alert(
        "Could not add the product. Please try again."
      );
    } finally {
      setSavingProduct(false);
    }
  }

  /*
   * Delete product
   */
  function deleteProduct(
    productId: string
  ) {
    const product =
      products.find(
        (item) =>
          String(item.id) ===
          String(productId)
      );

    if (!product) return;

    const confirmed =
      window.confirm(
        `Are you sure you want to delete "${product.name}"?`
      );

    if (!confirmed) return;

    const updatedProducts =
      products.filter(
        (item) =>
          String(item.id) !==
          String(productId)
      );

    saveProducts(updatedProducts);
  }

  const totalStock = products.reduce(
    (total, product) =>
      total + Number(product.stock || 0),
    0
  );

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-3xl bg-white p-10 text-center shadow-sm">
            <p className="text-lg text-gray-600">
              Loading your products...
            </p>
          </div>
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto max-w-2xl">
          <div className="rounded-3xl bg-white p-8 text-center shadow-sm">
            <h1 className="text-2xl font-bold text-gray-900">
              Seller Login Required
            </h1>

            <p className="mt-3 text-gray-600">
              Please log in to manage your products.
            </p>

            <Link
              href="/auth-test"
              className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white"
            >
              Go to Login
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-6xl">

        {/* Back */}
        <Link
          href="/seller"
          className="inline-block text-lg font-semibold text-blue-600 hover:underline"
        >
          ← Back to Seller Dashboard
        </Link>

        {/* Header */}
        <section className="mt-6 overflow-hidden rounded-3xl bg-blue-700 p-7 text-white shadow-lg sm:p-10">
          <p className="text-lg text-blue-100">
            Welcome, {user.fullName}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-4">
            <h1 className="text-4xl font-black sm:text-5xl">
              My Products
            </h1>

            <span className="text-5xl">
              📦
            </span>
          </div>

          <p className="mt-4 max-w-2xl text-lg leading-8 text-blue-100">
            Manage everything you are selling
            on CROWNMALL.
          </p>

          <button
            type="button"
            onClick={() =>
              setShowForm(
                (current) => !current
              )
            }
            className="mt-7 w-full rounded-2xl bg-yellow-400 px-6 py-4 text-xl font-black text-blue-900 shadow-md transition hover:bg-yellow-300 sm:w-auto sm:min-w-[260px]"
          >
            {showForm
              ? "✕ Close"
              : "+ Add Product"}
          </button>
        </section>

        {/* Statistics */}
        <section className="mt-8 grid gap-5 sm:grid-cols-3">

          <div className="rounded-3xl bg-white p-7 shadow-sm">
            <p className="text-lg font-semibold text-gray-500">
              Products
            </p>

            <p className="mt-3 text-5xl font-black text-blue-700">
              {products.length}
            </p>
          </div>

          <div className="rounded-3xl bg-white p-7 shadow-sm">
            <p className="text-lg font-semibold text-gray-500">
              Total Stock
            </p>

            <p className="mt-3 text-5xl font-black text-green-600">
              {totalStock}
            </p>
          </div>

          <div className="rounded-3xl bg-white p-7 shadow-sm">
            <p className="text-lg font-semibold text-gray-500">
              Seller
            </p>

            <p className="mt-3 break-words text-2xl font-black text-gray-900">
              {user.fullName}
            </p>
          </div>

        </section>

        {/* Add Product Form */}
        {showForm && (
          <section
            ref={addProductFormRef}
            className="mt-8 scroll-mt-6 rounded-3xl bg-white p-6 shadow-sm sm:p-8"
          >
            <h2 className="text-3xl font-black text-gray-900">
              Add New Product
            </h2>

            <p className="mt-2 text-gray-600">
              Add a product to your CROWNMALL store.
            </p>

            <div className="mt-8 grid gap-6">

              {/* Product Name */}
              <div>
                <label className="mb-2 block text-lg font-bold text-gray-900">
                  Product Name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(event) =>
                    setName(
                      event.target.value
                    )
                  }
                  placeholder="e.g. Premium Sneakers"
                  className="w-full rounded-xl border border-gray-300 px-4 py-4 text-lg text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Price + Stock */}
              <div className="grid gap-6 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-lg font-bold text-gray-900">
                    Price (₦)
                  </label>

                  <input
                    type="number"
                    min="0"
                    value={price}
                    onChange={(event) =>
                      setPrice(
                        event.target.value
                      )
                    }
                    placeholder="48500"
                    className="w-full rounded-xl border border-gray-300 px-4 py-4 text-lg text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-lg font-bold text-gray-900">
                    Stock
                  </label>

                  <input
                    type="number"
                    min="0"
                    value={stock}
                    onChange={(event) =>
                      setStock(
                        event.target.value
                      )
                    }
                    placeholder="20"
                    className="w-full rounded-xl border border-gray-300 px-4 py-4 text-lg text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

              </div>

              {/* Category */}
              <div>
                <label className="mb-2 block text-lg font-bold text-gray-900">
                  Category
                </label>

                <select
                  value={category}
                  onChange={(event) =>
                    setCategory(
                      event.target.value
                    )
                  }
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-4 text-lg text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                >
                  {categories.map(
                    (item) => (
                      <option
                        key={item}
                        value={item}
                      >
                        {item}
                      </option>
                    )
                  )}
                </select>
              </div>

              {/* Image */}
              <div>
                <label className="mb-2 block text-lg font-bold text-gray-900">
                  Product Image
                </label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={
                    handleImageChange
                  }
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-4 text-gray-900"
                />

                <p className="mt-2 text-sm text-gray-500">
                  Choose an image from your phone.
                </p>

                {savingImage && (
                  <p className="mt-3 font-semibold text-blue-600">
                    Processing image...
                  </p>
                )}

                {image &&
                  isRealImage(image) && (
                    <div className="mt-5 overflow-hidden rounded-2xl border bg-gray-50 p-3">
                      <img
                        src={image}
                        alt="Product preview"
                        className="h-64 w-full rounded-xl object-cover"
                      />
                    </div>
                  )}
              </div>

              {/* Description */}
              <div>
                <label className="mb-2 block text-lg font-bold text-gray-900">
                  Description
                </label>

                <textarea
                  value={description}
                  onChange={(event) =>
                    setDescription(
                      event.target.value
                    )
                  }
                  rows={6}
                  placeholder="Describe your product..."
                  className="w-full resize-none rounded-xl border border-gray-300 px-4 py-4 text-lg text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Save */}
              <button
                type="button"
                disabled={
                  savingProduct ||
                  savingImage
                }
                onClick={addProduct}
                className="w-full rounded-2xl bg-blue-600 px-6 py-4 text-xl font-black text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {savingProduct
                  ? "Saving Product..."
                  : "✓ Save Product"}
              </button>

            </div>
          </section>
        )}

        {/* Products */}
        <section className="mt-8 rounded-3xl bg-white p-6 shadow-sm sm:p-8">

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-black text-gray-900">
                All My Products
              </h2>

              <p className="mt-1 text-gray-500">
                Products listed by your seller account.
              </p>
            </div>

            <span className="rounded-full bg-blue-100 px-4 py-2 font-bold text-blue-700">
              {products.length} Product
              {products.length === 1
                ? ""
                : "s"}
            </span>
          </div>

          {products.length === 0 ? (
            <div className="mt-8 rounded-2xl border-2 border-dashed border-gray-300 p-10 text-center">
              <div className="text-6xl">
                📦
              </div>

              <h3 className="mt-4 text-2xl font-black text-gray-900">
                No products yet
              </h3>

              <p className="mt-2 text-gray-500">
                Tap “Add Product” above to
                create your first product.
              </p>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {products.map(
                (product) => (
                  <article
                    key={product.id}
                    className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
                  >

                    {/* Image */}
                    <div className="h-56 bg-gray-100">
                      {isRealImage(
                        product.image
                      ) ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-7xl">
                          {product.image ||
                            "📦"}
                        </div>
                      )}
                    </div>

                    <div className="p-5">

                      <p className="text-sm font-semibold text-gray-500">
                        {product.category}
                      </p>

                      <h3 className="mt-1 line-clamp-2 text-xl font-black text-gray-900">
                        {product.name}
                      </h3>

                      <p className="mt-3 text-2xl font-black text-blue-700">
                        ₦
                        {Number(
                          product.price
                        ).toLocaleString()}
                      </p>

                      <p className="mt-2 text-sm text-gray-600">
                        Stock:{" "}
                        <strong>
                          {product.stock}
                        </strong>
                      </p>

                      <p className="mt-1 truncate text-xs text-gray-400">
                        ID: {product.id}
                      </p>

                      <div className="mt-5 grid gap-2">

                        <Link
                          href={`/products/${product.id}`}
                          className="rounded-xl bg-blue-600 px-4 py-3 text-center font-bold text-white hover:bg-blue-700"
                        >
                          View Product →
                        </Link>

                        <Link
                          href={`/seller/products/edit/${product.id}`}
                          className="rounded-xl border border-gray-300 px-4 py-3 text-center font-bold text-gray-800 hover:bg-gray-50"
                        >
                          Edit Product
                        </Link>

                        <button
                          type="button"
                          onClick={() =>
                            deleteProduct(
                              product.id
                            )
                          }
                          className="rounded-xl border border-red-300 px-4 py-3 font-bold text-red-600 hover:bg-red-50"
                        >
                          Delete Product
                        </button>

                      </div>
                    </div>
                  </article>
                )
              )}

            </div>
          )}

        </section>

      </div>
    </main>
  );
}	
