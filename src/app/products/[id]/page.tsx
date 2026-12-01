"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { products as seedProducts } from "../../../data/products";
import AddToCartButton from "../../../components/AddToCartButton";

type Product = {
  id: number | string;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
  seller: string;
  sellerId: string;
  stock?: number;
};

export default function ProductDetails() {
  const params = useParams();
  const id = String(params.id);

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const originalProduct = seedProducts.find(
        (item) => String(item.id) === id
      );

      const savedProducts = JSON.parse(
        localStorage.getItem("crownmall-products") || "[]"
      );

      const sellerProduct = savedProducts.find(
        (item: Product) => String(item.id) === id
      );

      if (sellerProduct) {
        setProduct({
          id: sellerProduct.id,
          name: sellerProduct.name,
          price: Number(sellerProduct.price),
          image: sellerProduct.image || "📦",
          description:
            sellerProduct.description || "Quality product from a CROWNMALL seller.",
          category: sellerProduct.category || "General",
          seller:
            sellerProduct.sellerName ||
            sellerProduct.seller ||
            "CROWNMALL Seller",
          sellerId: String(sellerProduct.sellerId || ""),
          stock: Number(sellerProduct.stock ?? 0),
        });
      } else if (originalProduct) {
        setProduct({
          ...originalProduct,
          id: originalProduct.id,
          seller: originalProduct.seller,
          stock: undefined,
        });
      } else {
        setProduct(null);
      }
    } catch (error) {
      console.error("Unable to load product:", error);
      setProduct(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen px-4 py-16 text-center">
        <p className="text-lg font-semibold text-gray-600">
          Loading product...
        </p>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="min-h-screen px-4 py-16 text-center">
        <h1 className="text-3xl font-black text-gray-900">
          Product not found
        </h1>

        <p className="mt-3 text-gray-600">
          This product may have been removed or is no longer available.
        </p>

        <Link
          href="/products"
          className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 font-bold text-white"
        >
          Back to Products
        </Link>
      </main>
    );
  }

const imageIsUrl =
  product.image.startsWith("data:image/") ||
  product.image.startsWith("https://") ||
  product.image.startsWith("http://") ||
  product.image.startsWith("/");
  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <Link
        href="/products"
        className="font-semibold text-blue-600 hover:underline"
      >
        ← Back to Products
      </Link>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div className="flex min-h-80 items-center justify-center overflow-hidden rounded-3xl bg-gray-50 p-4">
          {imageIsUrl ? (
            <img
              src={product.image}
              alt={product.name}
              className="max-h-[550px] w-full rounded-2xl object-contain"
            />
          ) : (
            <span className="text-8xl" role="img" aria-label={product.name}>
              {product.image || "📦"}
            </span>
          )}
        </div>

        <div className="py-2">
          <span className="inline-block rounded-full bg-green-100 px-3 py-1 text-sm font-bold text-green-700">
            {product.stock !== undefined
              ? product.stock > 0
                ? "In Stock"
                : "Out of Stock"
              : "Available"}
          </span>

          <h1 className="mt-4 text-3xl font-black text-gray-900 md:text-4xl">
            {product.name}
          </h1>

          <p className="mt-3 text-sm font-semibold text-gray-500">
            Category: {product.category}
          </p>

          <p className="mt-5 text-3xl font-black text-blue-700">
            ₦{product.price.toLocaleString("en-NG")}
          </p>

          <div className="mt-6 border-t border-gray-200 pt-6">
            <h2 className="text-lg font-bold text-gray-900">
              Product Description
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              {product.description || "No description provided yet."}
            </p>
          </div>

          {product.stock !== undefined && (
            <p className="mt-4 text-sm text-gray-600">
              Stock available:{" "}
              <strong>{product.stock}</strong>
            </p>
          )}

          <div className="mt-8">
            {product.stock === 0 && product.stock !== undefined ? (
              <button
                disabled
                className="w-full cursor-not-allowed rounded-xl bg-gray-300 px-6 py-4 font-bold text-gray-600"
              >
                Out of Stock
              </button>
            ) : (
              <AddToCartButton
                product={{
                  id: product.id as number,
                  name: product.name,
                  price: product.price,
                  image: product.image,
                  sellerId: product.sellerId,
                }}
              />
            )}
          </div>

          <div className="mt-8 rounded-2xl border border-gray-200 p-5">
            <h2 className="font-bold text-gray-900">
              Seller Information
            </h2>

            <p className="mt-3 text-gray-700">
              <strong>Seller:</strong> {product.seller}
            </p>

            <p className="mt-2 text-gray-700">
              <strong>Category:</strong> {product.category}
            </p>

            <p className="mt-2 text-gray-700">
              <strong>Delivery:</strong> 2–5 business days
            </p>

            <p className="mt-2 text-gray-700">
              <strong>Payment:</strong> Secure checkout
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
