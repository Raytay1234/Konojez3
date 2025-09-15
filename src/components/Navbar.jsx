import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-pink-600 text-white shadow-md fixed w-full top-0 z-50">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-wide">
          Konojez
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-6">
          <Link to="/" className="hover:text-pink-200 transition">Home</Link>
          <Link to="/products" className="hover:text-pink-200 transition">Bestsellers</Link>
          <Link to="/fashion" className="hover:text-pink-200 transition">Fashion</Link>
          <Link to="/weight-loss" className="hover:text-pink-200 transition">Weight Loss</Link>
          <Link to="/contact" className="hover:text-pink-200 transition">Contact</Link>
          <Link to="/checkout" className="hover:text-pink-200 transition">Cart / Checkout</Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-pink-700 text-white flex flex-col space-y-4 py-4 px-6">
          <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/products" onClick={() => setIsOpen(false)}>Bestsellers</Link>
          <Link to="/fashion" onClick={() => setIsOpen(false)}>Fashion</Link>
          <Link to="/weight-loss" onClick={() => setIsOpen(false)}>Weight Loss</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
          <Link to="/checkout" onClick={() => setIsOpen(false)}>Cart / Checkout</Link>
        </div>
      )}
    </nav>
  );
}
