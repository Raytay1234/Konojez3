import React from "react";

export default function Offer() {
  return (
    <section className="bg-pink-600 text-white text-center py-12">
      <h2 className="text-3xl font-bold">Special Offer</h2>
      <p className="mt-2 text-lg">Get 20% off your first purchase today!</p>
      <button className="mt-6 px-6 py-3 bg-white text-pink-600 font-semibold rounded-full hover:bg-pink-100">
        Claim Offer
      </button>
    </section>
  );
}
