import React from "react";

export default function Footer() {
  return (
    <footer className="bg-pink-900 text-pink-100 py-6 text-center">
      <p>&copy; {new Date().getFullYear()} Glow Beauty Store. All rights reserved.</p>
      <div className="mt-2 space-x-4">
        <a href="#" className="hover:text-pink-300">Instagram</a>
        <a href="#" className="hover:text-pink-300">Facebook</a>
        <a href="#" className="hover:text-pink-300">Twitter</a>
      </div>
    </footer>
  );
}
