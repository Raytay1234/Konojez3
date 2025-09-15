import React from "react";
import { useCart } from "../context/useCart.jsx";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-4 flex flex-col items-center">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-56 object-cover rounded-lg mb-4"
      />
      <h3 className="text-lg font-bold text-gray-800">{product.name}</h3>
      <p className="text-pink-700 font-semibold mb-3">${product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="bg-pink-600 hover:bg-pink-700 text-white py-2 px-4 rounded-lg transition"
      >
        Add to Cart
      </button>
    </div>
  );
}
