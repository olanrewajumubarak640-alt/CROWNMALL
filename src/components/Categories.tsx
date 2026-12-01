export default function Categories() {
  const categories = [
    "📱 Electronics",
    "👕 Fashion",
    "🏠 Home",
    "🚗 Vehicles",
    "💻 Computers",
    "🛋️ Furniture",
    "🍔 Food",
    "📚 Books",
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold mb-8">Categories</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((category) => (
          <div
            key={category}
            className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl transition"
          >
            {category}
          </div>
        ))}
      </div>
    </section>
  );
}