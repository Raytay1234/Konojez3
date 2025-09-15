import React from "react";

export default function Hero() {
  return (
    <section className="bg-pink-200 text-center py-20 mt-16">
      <h1 className="text-5xl font-bold text-pink-900">Glow Beauty Store</h1>
      <p className="text-lg text-pink-800 mt-4">
        Discover luxury beauty products made to enhance your natural glow.
      </p>
      <button className="mt-6 px-6 py-3 bg-pink-600 text-white rounded-full shadow-lg hover:bg-pink-700">
        Shop Now
      </button>
    </section>
  );
}
