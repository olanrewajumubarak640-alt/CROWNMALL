"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../../../context/AuthContext";

export default function NewProductPage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (loading) return;

    if (!user?.sellerId) {
      alert("Please become a seller before adding products.");
      router.push("/seller/become");
      return;
    }

    if (!name || !price || !category || !image || !description) {
      alert("Please fill in all fields.");
      return;
    }

    const existingProducts = JSON.parse(
      localStorage.getItem("crownmall-products") || "[]"
    );

    const newProduct = {
      id: Date.now(),
      name: name.trim(),
      price: Number(price),
      image: image.trim(),
      description: description.trim(),
      category,
      seller: user.fullName,
      sellerId: user.sellerId,
    };

    localStorage.setItem(
      "crownmall-products",
      JSON.stringify([...existingProducts, newProduct])
    );

    alert("Product added successfully!");

    router.push("/seller");
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 text-center shadow-sm">
          Loading your seller account...
        </div>
      </main>
    );
  }

  if (!user?.sellerId) {
    return (
      <main className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 text-center shadow-sm">
          <div className="text-5xl">🏪</div>

          <h1 className="mt-4 text-2xl font-black">
            Become a Seller First
          </h1>

          <p className="mt-2 text-gray-600">
            You need a seller account before you can add products.
          </p>

          <button
            onClick={() => router.push("/seller/become")}
            className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-bold text-white hover:bg-blue-700"
          >
            Become a Seller
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-2xl">
        <button
          onClick={() => router.push("/seller")}
          className="mb-6 text-blue-600"
        >
          ← Back to Seller Dashboard
        </button>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h1 className="text-3xl font-bold text-gray-900">
            Add New Product
          </h1>

          <p className="mt-2 text-gray-600">
            Add a product to your CROWNMALL store.
          </p>

          <div className="mt-4 rounded-xl bg-blue-50 p-4 text-sm text-blue-800">
            Seller: <strong>{user.fullName}</strong>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label className="mb-2 block font-medium">
                Product Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Premium Leather Shoes"
                className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Price (₦)
              </label>

              <input
                type="number"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="50000"
                className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Category
              </label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-600"
              >
                <option value="">Select category</option>
                <option value="Fashion">Fashion</option>
                <option value="Electronics">Electronics</option>
                <option value="Gadgets">Gadgets</option>
                <option value="Home">Home</option>
                <option value="Beauty">Beauty</option>
                <option value="Sports">Sports</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Product Image URL
              </label>

              <input
                type="url"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="https://..."
                className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Description
              </label>

              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your product..."
                rows={5}
                className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Add Product
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
