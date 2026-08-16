import React from "react";

function ProductList() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 55000,
      category: "Electronics",
      icon: "💻",
    },
    {
      id: 2,
      name: "Smartphone",
      price: 25000,
      category: "Electronics",
      icon: "📱",
    },
    {
      id: 3,
      name: "Headphones",
      price: 2500,
      category: "Accessories",
      icon: "🎧",
    },
    {
      id: 4,
      name: "Keyboard",
      price: 1500,
      category: "Accessories",
      icon: "⌨️",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 px-6 py-10">
      <div className="mx-auto max-w-6xl">
        
        <h1 className="mb-10 text-center text-4xl font-extrabold text-gray-800">
          🛍️ Product List
        </h1>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="group rounded-2xl bg-white p-6 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="mb-5 flex h-28 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-purple-100 transition group-hover:scale-105">
                <span className="text-6xl">{product.icon}</span>
              </div>

              <h2 className="text-xl font-bold text-gray-800">
                {product.name}
              </h2>

              <p className="mt-2 inline-block rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-600">
                {product.category}
              </p>

              <p className="mt-5 text-2xl font-extrabold text-blue-600">
                ₹{product.price.toLocaleString("en-IN")}
              </p>

              <button className="mt-5 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-purple-600 active:scale-95">
                Buy Now
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default ProductList;