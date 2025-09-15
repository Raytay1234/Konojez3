import React from "react";
import ProductCard from "../components/ProductCard.jsx";

const fashionProducts = [
  { id: 201, name: "Summer Dress", price: 40, image: "https://via.placeholder.com/250x250/fadadd/333?text=Summer+Dress" },
  { id: 202, name: "Leather Jacket", price: 120, image: "https://via.placeholder.com/250x250/ffe4e1/333?text=Leather+Jacket" },
  { id: 203, name: "Sneakers", price: 75, image: "https://via.placeholder.com/250x250/ffb6c1/333?text=Sneakers" },
  { id: 204, name: "Handbag", price: 95, image: "https://via.placeholder.com/250x250/fccccc/333?text=Handbag" },
];

export default function Fashion() {
  return (
    <section className="bg-pink-50 min-h-screen">
      {/* Hero */}
      <div className="text-center py-16 bg-gradient-to-r from-pink-200 via-pink-100 to-pink-200">
        <h1 className="text-4xl font-bold text-pink-900 mb-4">
          Style Meets Elegance 👗✨
        </h1>
        <p className="text-lg text-gray-700">
          Explore our latest collection of fashion essentials.
        </p>
      </div>

      {/* Product Grid */}
      <div className="container mx-auto py-12 px-6">
        <h2 className="text-3xl font-semibold text-center text-pink-900 mb-10">
          Our Top Fashion Picks
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {fashionProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center py-16 bg-pink-100">
        <h2 className="text-2xl font-bold text-pink-900 mb-4">
          Upgrade Your Wardrobe Today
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
