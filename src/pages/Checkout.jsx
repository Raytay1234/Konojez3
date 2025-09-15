import React, { useState } from "react";
import { useCart } from "../context/useCart.jsx";

export default function Checkout() {
  const { cartItems, total, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);

  const handleCheckout = () => {
    clearCart();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-pink-50 flex items-center justify-center px-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-lg">
        <h2 className="text-2xl font-bold text-pink-900 mb-6">Checkout</h2>

        {submitted ? (
          <div className="text-center">
            <p className="text-lg text-pink-700 font-medium">
              🎉 Thank you for your purchase!
            </p>
          </div>
        ) : cartItems.length === 0 ? (
          <p className="text-gray-600">Your cart is empty.</p>
        ) : (
          <>
            <ul className="mb-4 space-y-2">
              {cartItems.map((item, i) => (
                <li
                  key={i}
                  className="flex justify-between border-b border-gray-200 pb-2 text-gray-700"
                >
                  <span>
                    {item.title} × {item.quantity}
                  </span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>

            <p className="text-lg font-semibold text-pink-900 mb-4">
              Total: ${total.toFixed(2)}
            </p>

            <button
              onClick={handleCheckout}
              className="w-full bg-pink-600 hover:bg-pink-700 text-white py-2 px-4 rounded-lg transition"
            >
              Confirm Purchase
            </button>
          </>
        )}
      </div>
    </div>
  );
}
