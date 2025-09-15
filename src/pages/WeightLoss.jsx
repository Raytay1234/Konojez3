import React from "react";
import ProductCard from "../components/ProductCard.jsx";

const weightLossProducts = [
  {
    id: 301,
    name: "Green Tea Extract",
    price: 30,
    image: "https://via.placeholder.com/250x250/ffe4e1/333?text=Green+Tea+Extract",
  },
  {
    id: 302,
    name: "Protein Shake",
    price: 50,
    image: "https://via.placeholder.com/250x250/fadadd/333?text=Protein+Shake",
  },
  {
    id: 303,
    name: "Keto Gummies",
    price: 35,
    image: "https://via.placeholder.com/250x250/ffb6c1/333?text=Keto+Gummies",
  },
  {
    id: 304,
    name: "Fitness Bundle",
    price: 90,
    image: "https://via.placeholder.com/250x250/fccccc/333?text=Fitness+Bundle",
  },
];

export default function WeightLoss() {
  return (
    <section className="bg-pink-50 min-h-screen">
      {/* Hero */}
      <div className="text-center py-16 bg-gradient-to-r from-pink-200 via-pink-100 to-pink-200">
        <h1 className="text-4xl font-bold text-pink-900 mb-4">
          Healthy Weight Loss 🍵💪
        </h1>
        <p className="text-lg text-gray-700">
          Discover our range of products designed to support your fitness journey.
        </p>
      </div>

      {/* Product Grid */}
      <div className="container mx-auto py-12 px-6">
        <h2 className="text-3xl font-semibold text-center text-pink-900 mb-10">
          Weight Loss Essentials
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {weightLossProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center py-16 bg-pink-100">
        <h2 className="text-2xl font-bold text-pink-900 mb-4">
          Start Your Health Journey Today
        </h2>
        <button
          onClick={() => (window.location.href = "/products")}
          className="bg-pink-600 hover:bg-pink-700 text-white py-2 px-6 rounded-lg transition"
        >
          Shop More
        </button>
      </div>
    </section>
  );
}
