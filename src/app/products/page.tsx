import Link from "next/link";
import { products } from "../../data/products";

export default function ProductsPage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-bold mb-8">
        All Products
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-60 object-cover"
            />

            <div className="p-5">
              <h2 className="text-xl font-semibold">
                {product.name}
              </h2>

              <p className="text-blue-700 font-bold text-lg mt-2">
                ₦{product.price.toLocaleString()}
              </p>

              <button className="mt-4 w-full bg-blue-700 text-white py-2 rounded-lg">
                View Details
              </button>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}