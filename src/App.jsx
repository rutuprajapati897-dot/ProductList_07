import React from "react";
import ProductList from "./ProductList";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-8 text-center text-4xl font-bold text-gray-800">
          🛍️ Product Store
        </h1>

        <ProductList />
      </div>
    </div>
  );
}

export default App;