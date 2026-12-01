export default function FeaturedProducts() {
  const products = [
    {
      id: 1,
      name: "iPhone 15 Pro",
      price: "₦1,850,000",
      image: "📱",
    },
    {
      id: 2,
      name: "Nike Air Max",
      price: "₦95,000",
      image: "👟",
    },
    {
      id: 3,
      name: "Gaming Laptop",
      price: "₦1,250,000",
      image: "💻",
    },
    {
      id: 4,
      name: "Luxury Sofa",
      price: "₦650,000",
      image: "🛋️",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <h2 className="text-3xl font-bold mb-8">
        Featured Products
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition"
          >
            <div className="text-6xl text-center mb-4">
              {product.image}
            </div>

            <h3 className="font-bold">
              {product.name}
            </h3>

            <p className="text-blue-700 font-bold mt-2">
              {product.price}
            </p>

            <button className="mt-4 w-full bg-blue-700 text-white py-2 rounded-lg">
              View Product
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}