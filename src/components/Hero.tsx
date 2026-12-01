export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto py-20 px-6 text-center">
      <h2 className="text-5xl font-extrabold text-gray-900">
        Nigeria's Smart Marketplace
      </h2>

      <p className="mt-6 text-lg text-gray-600">
        Buy, Sell and Discover amazing products from trusted sellers.
      </p>

      <div className="mt-10 flex justify-center">
        <input
          type="text"
          placeholder="Search products..."
          className="w-full max-w-md rounded-l-lg border p-4"
        />

        <button className="bg-blue-700 text-white px-6 rounded-r-lg">
          Search
        </button>
      </div>
    </section>
  );
}