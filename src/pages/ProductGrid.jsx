import React from "react";
import ProductCard from "../components/ProductCard.jsx";

const products = [
  { id: 1, name: "Velvet Lipstick", price: 15, image: "https://via.placeholder.com/250x250/ffb6c1/333?text=Lipstick" },
  { id: 2, name: "Radiant Foundation", price: 25, image: "https://via.placeholder.com/250x250/fccccc/333?text=Foundation" },
  { id: 3, name: "Luxury Perfume", price: 45, image: "https://via.placeholder.com/250x250/fadadd/333?text=Perfume" },
  { id: 4, name: "Skincare Set", price: 60, image: "https://via.placeholder.com/250x250/ffe4e1/333?text=Skincare+Set" },
];

export default function ProductGrid() {
  return (
    <section className="bg-pink-50 py-16 px-6">
      <h2 className="text-3xl font-bold text-center text-pink-900 mb-10">
        Our Bestsellers
      </h2>
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
