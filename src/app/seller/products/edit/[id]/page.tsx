"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { resizeProductImage } from "../../../../../lib/productImage";

export default function EditProductPage() {
  const params = useParams();
  const router = useRouter();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [savingImage, setSavingImage] = useState(false);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const storedProducts = JSON.parse(
      localStorage.getItem(
        "crownmall-products"
      ) || "[]"
    );

    const product =
      Array.isArray(storedProducts)
        ? storedProducts.find(
            (item: { id: string | number }) =>
              String(item.id) ===
              String(params.id)
          )
        : null;

    if (!product) {
      setNotFound(true);
      return;
    }

    setName(product.name || "");
    setPrice(
      String(product.price || "")
    );
    setCategory(
      product.category || ""
    );
    setImage(product.image || "");
    setDescription(
      product.description || ""
    );
  }, [params.id]);

  const handleImageChange = async (
    file?: File
  ) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert(
        "Please select an image file."
      );
      return;
    }

    try {
      setSavingImage(true);

      const resizedImage =
        await resizeProductImage(file);

      setImage(resizedImage);
    } catch {
      alert(
        "Could not process this image."
      );
    } finally {
      setSavingImage(false);
    }
  };

  function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    const storedProducts = JSON.parse(
      localStorage.getItem(
        "crownmall-products"
      ) || "[]"
    );

    const updatedProducts =
      Array.isArray(storedProducts)
        ? storedProducts.map(
            (product: {
              id: string | number;
            }) =>
              String(product.id) ===
              String(params.id)
                ? {
                    ...product,
                    name:
                      name.trim(),
                    price:
                      Number(price),
                    category,
                    image:
                      image ||
                      "📦",
                    description:
                      description.trim(),
                  }
                : product
          )
        : [];

    localStorage.setItem(
      "crownmall-products",
      JSON.stringify(
        updatedProducts
      )
    );

    alert(
      "Product updated successfully!"
    );

    router.push(
      `/products/${params.id}`
    );
  }

  if (notFound) {
    return (
      <main className="min-h-screen bg-gray-50 p-10 text-center">
        <h1 className="text-3xl font-black">
          Product Not Found
        </h1>

        <button
          onClick={() =>
            router.push(
              "/seller/products"
            )
          }
          className="mt-6 rounded-xl bg-blue-700 px-6 py-3 font-bold text-white"
        >
          Back to My Products
        </button>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-2xl">
        <button
          onClick={() =>
            router.back()
          }
          className="mb-6 text-blue-600"
        >
          ← Back
        </button>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h1 className="text-3xl font-bold">
            Edit Product
          </h1>

          <p className="mt-2 text-gray-600">
            Update your product information.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5"
          >
            <div>
              <label className="mb-2 block font-medium">
                Product Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) =>
                  setName(
                    e.target.value
                  )
                }
                required
                className="w-full rounded-lg border px-4 py-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Price (₦)
              </label>

              <input
                type="number"
                value={price}
                onChange={(e) =>
                  setPrice(
                    e.target.value
                  )
                }
                required
                min="0"
                className="w-full rounded-lg border px-4 py-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Category
              </label>

              <select
                value={category}
                onChange={(e) =>
                  setCategory(
                    e.target.value
                  )
                }
                className="w-full rounded-lg border px-4 py-3"
              >
                <option value="">
                  Select category
                </option>
                <option value="Fashion">
                  Fashion
                </option>
                <option value="Electronics">
                  Electronics
                </option>
                <option value="Gadgets">
                  Gadgets
                </option>
                <option value="Home">
                  Home
                </option>
                <option value="Beauty">
                  Beauty
                </option>
                <option value="Sports">
                  Sports
                </option>
                <option value="Other">
                  Other
                </option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Product Image
              </label>

              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  handleImageChange(
                    e.target.files?.[0]
                  )
                }
                className="w-full rounded-lg border px-4 py-3"
              />

              {savingImage && (
                <p className="mt-2 text-sm font-semibold text-blue-600">
                  Processing image...
                </p>
              )}

              {image &&
                (image.startsWith(
                  "data:image"
                ) ||
                  image.startsWith(
                    "http"
                  )) && (
                  <div className="mt-4 overflow-hidden rounded-2xl border bg-gray-100">
                    <img
                      src={image}
                      alt="Product preview"
                      className="h-64 w-full object-contain"
                    />
                  </div>
                )}
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Description
              </label>

              <textarea
                value={description}
                onChange={(e) =>
                  setDescription(
                    e.target.value
                  )
                }
                rows={5}
                className="w-full rounded-lg border px-4 py-3"
              />
            </div>

            <button
              type="submit"
              disabled={savingImage}
              className="w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white disabled:opacity-50"
            >
              Save Changes
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
