import React from "react";

const products = [
  {
    name: "Luxury Lipstick",
    price: "$25",
    image: "https://via.placeholder.com/200x200.png?text=Lipstick",
  },
  {
    name: "Glow Foundation",
    price: "$40",
    image: "https://via.placeholder.com/200x200.png?text=Foundation",
  },
  {
    name: "Silk Perfume",
    price: "$55",
    image: "https://via.placeholder.com/200x200.png?text=Perfume",
  },
  {
    name: "Skin Care Kit",
    price: "$75",
    image: "https://via.placeholder.com/200x200.png?text=SkinCare",
  },
];

export default function Products() {
  return (
    <section className="py-16 bg-white px-6">
      <h2 className="text-3xl font-bold text-center text-pink-900 mb-10">
        Featured Products
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {products.map((product, idx) => (
          <div
            key={idx}
            className="bg-pink-100 rounded-2xl p-4 shadow hover:scale-105 transition"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover rounded-lg"
            />
            <h3 className="text-xl font-semibold text-pink-900 mt-4">
              {product.name}
            </h3>
            <p className="text-pink-700 mt-2">{product.price}</p>
            <button className="mt-4 w-full bg-pink-600 text-white py-2 rounded-lg hover:bg-pink-700">
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
